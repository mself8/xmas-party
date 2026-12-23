var bm=Object.defineProperty;var uh=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(s){throw e=[s],s}};var Tm=(n,t)=>{for(var e in t)bm(n,e,{get:t[e],enumerable:!0})};function vm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Sm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ep(){let n=aa("canvas");return n.style.display="block",n}function la(...n){let t="THREE."+n.shift();ar?ar("log",t,...n):console.log(t,...n)}function np(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Re(...n){n=np(n);let t="THREE."+n.shift();if(ar)ar("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ke(...n){n=np(n);let t="THREE."+n.shift();if(ar)ar("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Qr(...n){let t=n.join(" ");t in Gu||(Gu[t]=!0,Re(...n))}function sp(n,t,e){return new Promise(function(s,o){function i(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:s()}}setTimeout(i,e)})}function Co(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[s&255]+Yn[s>>8&255]+Yn[s>>16&255]+Yn[s>>24&255]).toLowerCase()}function Ue(n,t,e){return Math.max(t,Math.min(e,n))}function Tf(n,t){return(n%t+t)%t}function Rm(n,t,e,s,o){return s+(n-t)*(o-s)/(e-t)}function _m(n,t,e){return n!==t?(e-n)/(t-n):0}function ea(n,t,e){return(1-e)*n+e*t}function Am(n,t,e,s){return ea(n,t,1-Math.exp(-e*s))}function Hm(n,t=1){return t-Math.abs(Tf(n,t*2)-t)}function Cm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function zm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Pm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Im(n,t){return n+Math.random()*(t-n)}function Lm(n){return n*(.5-Math.random())}function km(n){n!==void 0&&(Ou=n);let t=Ou+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bm(n){return n*ta}function Nm(n){return n*lr}function Dm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Fm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gm(n,t,e,s,o){let i=Math.cos,r=Math.sin,a=i(e/2),l=r(e/2),c=i((t+s)/2),h=r((t+s)/2),f=i((t-s)/2),d=r((t-s)/2),u=i((s-t)/2),p=r((s-t)/2);switch(o){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*u,a*h,a*c);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function p0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(n,t){if(t.constructor===Float32Array)return n;let e=p0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Rf(n,t){if(t.constructor===Float32Array)return n;let e=p0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Om(){let n={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(o,i,r){return this.enabled===!1||i===r||!i||!r||(this.spaces[i].transfer===nn&&(o.r=Eo(o.r),o.g=Eo(o.g),o.b=Eo(o.b)),this.spaces[i].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[i].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===nn&&(o.r=sr(o.r),o.g=sr(o.g),o.b=sr(o.b))),o},workingToColorSpace:function(o,i){return this.convert(o,this.workingColorSpace,i)},colorSpaceToWorking:function(o,i){return this.convert(o,i,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ho?ra:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,i=this.workingColorSpace){return o.fromArray(this.spaces[i].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,i,r){return o.copy(this.spaces[r].fromXYZ).multiply(this.spaces[i].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],s=[.3127,.329];return n.define({[ia]:{primaries:t,whitePoint:s,transfer:ra,toXYZ:Vu,fromXYZ:Wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:re},outputColorSpaceConfig:{drawingBufferColorSpace:re}},[re]:{primaries:t,whitePoint:s,transfer:nn,toXYZ:Vu,fromXYZ:Wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:re}}}),n}function Eo(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function mh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}function Mh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function Rh(n,t,e,s,o){for(let i=0,r=n.length-3;i<=r;i+=3){di.fromArray(n,i);let a=o.x*Math.abs(di.x)+o.y*Math.abs(di.y)+o.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),h=s.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Qu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Co()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function s2(n,t,e,s,o,i,r,a){let l;if(t.side===Tn?l=s.intersectTriangle(r,i,o,!0,a):l=s.intersectTriangle(o,i,r,t.side===Ro,a),l===null)return null;kl.copy(a),kl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(kl);return c<e.near||c>e.far?null:{distance:c,point:kl.clone(),object:n}}function Bl(n,t,e,s,o,i,r,a,l,c){n.getVertexPosition(a,zl),n.getVertexPosition(l,Pl),n.getVertexPosition(c,Il);let h=s2(n,t,e,s,zl,Pl,Il,nd);if(h){let f=new C;Uo.getBarycoord(nd,zl,Pl,Il,f),o&&(h.uv=Uo.getInterpolatedAttribute(o,a,l,c,f,new wt)),i&&(h.uv1=Uo.getInterpolatedAttribute(i,a,l,c,f,new wt)),r&&(h.normal=Uo.getInterpolatedAttribute(r,a,l,c,f,new C),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};Uo.getNormal(zl,Pl,Il,d.normal),h.face=d,h.barycoord=f}return h}function Fl(n,t,e,s,o,i,r){let a=n.geometry.attributes.position;if(lc.fromBufferAttribute(a,o),cc.fromBufferAttribute(a,i),e.distanceSqToSegment(lc,cc,Ph,id)>s)return;Ph.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ph);if(!(c<t.near||c>t.far))return{distance:c,point:id.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}function cd(n,t,e,s,o,i,r){let a=Oh.distanceSqToPoint(n);if(a<e){let l=new C;Oh.closestPointToPoint(n,l),l.applyMatrix4(s);let c=o.ray.origin.distanceTo(l);if(c<o.near||c>o.far)return;i.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}function _f(){let n=0,t=0,e=0,s=0;function o(i,r,a,l){n=i,t=a,e=-3*i+3*r-2*a-l,s=2*i-2*r+a+l}return{initCatmullRom:function(i,r,a,l,c){o(r,a,c*(a-i),c*(l-r))},initNonuniformCatmullRom:function(i,r,a,l,c,h,f){let d=(r-i)/c-(a-i)/(c+h)+(a-r)/h,u=(a-r)/h-(l-r)/(h+f)+(l-a)/f;d*=h,u*=h,o(r,a,d,u)},calc:function(i){let r=i*i,a=r*i;return n+t*i+e*r+s*a}}}function ud(n,t,e,s,o){let i=(s-t)*.5,r=(o-e)*.5,a=n*n,l=n*a;return(2*e-2*s+i+r)*l+(-3*e+3*s-2*i-r)*a+i*n+e}function i2(n,t){let e=1-n;return e*e*t}function r2(n,t){return 2*(1-n)*n*t}function a2(n,t){return n*n*t}function na(n,t,e,s){return i2(n,t)+r2(n,e)+a2(n,s)}function l2(n,t){let e=1-n;return e*e*e*t}function c2(n,t){let e=1-n;return 3*e*e*n*t}function h2(n,t){return 3*(1-n)*n*n*t}function f2(n,t){return n*n*n*t}function sa(n,t,e,s,o){return l2(n,t)+c2(n,e)+h2(n,s)+f2(n,o)}function u2(n,t,e=2){let s=t&&t.length,o=s?t[0]*e:n.length,i=rp(n,0,o,e,!0),r=[];if(!i||i.next===i.prev)return r;let a,l,c;if(s&&(i=x2(n,t,i,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let d=e;d<o;d+=e){let u=n[d],p=n[d+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Sa(i,r,e,a,l,c,0),r}function rp(n,t,e,s,o){let i;if(o===A2(n,t,e,s)>0)for(let r=t;r<e;r+=s)i=dd(r/s|0,n[r],n[r+1],i);else for(let r=e-s;r>=t;r-=s)i=dd(r/s|0,n[r],n[r+1],i);return i&&xr(i,i.next)&&(_a(i),i=i.next),i}function Mi(n,t){if(!n)return n;t||(t=n);let e=n,s;do if(s=!1,!e.steiner&&(xr(e,e.next)||En(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;s=!0}else e=e.next;while(s||e!==t);return t}function Sa(n,t,e,s,o,i,r){if(!n)return;!r&&i&&b2(n,s,o,i);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(i?p2(n,s,o,i):d2(n)){t.push(l.i,n.i,c.i),_a(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=m2(Mi(n),t),Sa(n,t,e,s,o,i,2)):r===2&&g2(n,t,e,s,o,i):Sa(Mi(n),t,e,s,o,i,1);break}}}function d2(n){let t=n.prev,e=n,s=n.next;if(En(t,e,s)>=0)return!1;let o=t.x,i=e.x,r=s.x,a=t.y,l=e.y,c=s.y,h=Math.min(o,i,r),f=Math.min(a,l,c),d=Math.max(o,i,r),u=Math.max(a,l,c),p=s.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Jr(o,a,i,l,r,c,p.x,p.y)&&En(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function p2(n,t,e,s){let o=n.prev,i=n,r=n.next;if(En(o,i,r)>=0)return!1;let a=o.x,l=i.x,c=r.x,h=o.y,f=i.y,d=r.y,u=Math.min(a,l,c),p=Math.min(h,f,d),x=Math.max(a,l,c),m=Math.max(h,f,d),g=Uh(u,p,t,e,s),y=Uh(x,m,t,e,s),w=n.prevZ,M=n.nextZ;for(;w&&w.z>=g&&M&&M.z<=y;){if(w.x>=u&&w.x<=x&&w.y>=p&&w.y<=m&&w!==o&&w!==r&&Jr(a,h,l,f,c,d,w.x,w.y)&&En(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=u&&M.x<=x&&M.y>=p&&M.y<=m&&M!==o&&M!==r&&Jr(a,h,l,f,c,d,M.x,M.y)&&En(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=u&&w.x<=x&&w.y>=p&&w.y<=m&&w!==o&&w!==r&&Jr(a,h,l,f,c,d,w.x,w.y)&&En(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=y;){if(M.x>=u&&M.x<=x&&M.y>=p&&M.y<=m&&M!==o&&M!==r&&Jr(a,h,l,f,c,d,M.x,M.y)&&En(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function m2(n,t){let e=n;do{let s=e.prev,o=e.next.next;!xr(s,o)&&lp(s,e,e.next,o)&&Ra(s,o)&&Ra(o,s)&&(t.push(s.i,e.i,o.i),_a(e),_a(e.next),e=n=o),e=e.next}while(e!==n);return Mi(e)}function g2(n,t,e,s,o,i){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&S2(r,a)){let l=cp(r,a);r=Mi(r,r.next),l=Mi(l,l.next),Sa(r,t,e,s,o,i,0),Sa(l,t,e,s,o,i,0);return}a=a.next}r=r.next}while(r!==n)}function x2(n,t,e,s){let o=[];for(let i=0,r=t.length;i<r;i++){let a=t[i]*s,l=i<r-1?t[i+1]*s:n.length,c=rp(n,a,l,s,!1);c===c.next&&(c.steiner=!0),o.push(v2(c))}o.sort(M2);for(let i=0;i<o.length;i++)e=E2(o[i],e);return e}function M2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let s=(n.next.y-n.y)/(n.next.x-n.x),o=(t.next.y-t.y)/(t.next.x-t.x);e=s-o}return e}function E2(n,t){let e=y2(n,t);if(!e)return t;let s=cp(e,n);return Mi(s,s.next),Mi(e,e.next)}function y2(n,t){let e=t,s=n.x,o=n.y,i=-1/0,r;if(xr(n,e))return e;do{if(xr(n,e.next))return e.next;if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>i&&(i=f,r=e.x<e.next.x?e:e.next,f===s))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0;e=r;do{if(s>=e.x&&e.x>=l&&s!==e.x&&ap(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)){let f=Math.abs(o-e.y)/(s-e.x);Ra(e,n)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&w2(r,e)))&&(r=e,h=f)}e=e.next}while(e!==a);return r}function w2(n,t){return En(n.prev,n,t.prev)<0&&En(t.next,n,n.next)<0}function b2(n,t,e,s){let o=n;do o.z===0&&(o.z=Uh(o.x,o.y,t,e,s)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,T2(o)}function T2(n){let t,e=1;do{let s=n,o;n=null;let i=null;for(t=0;s;){t++;let r=s,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||s.z<=r.z)?(o=s,s=s.nextZ,a--):(o=r,r=r.nextZ,l--),i?i.nextZ=o:n=o,o.prevZ=i,i=o;s=r}i.nextZ=null,e*=2}while(t>1);return n}function Uh(n,t,e,s,o){return n=(n-e)*o|0,t=(t-s)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function v2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ap(n,t,e,s,o,i,r,a){return(o-r)*(t-a)>=(n-r)*(i-a)&&(n-r)*(s-a)>=(e-r)*(t-a)&&(e-r)*(i-a)>=(o-r)*(s-a)}function Jr(n,t,e,s,o,i,r,a){return!(n===r&&t===a)&&ap(n,t,e,s,o,i,r,a)}function S2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!R2(n,t)&&(Ra(n,t)&&Ra(t,n)&&_2(n,t)&&(En(n.prev,n,t.prev)||En(n,t.prev,t))||xr(n,t)&&En(n.prev,n,n.next)>0&&En(t.prev,t,t.next)>0)}function En(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function xr(n,t){return n.x===t.x&&n.y===t.y}function lp(n,t,e,s){let o=Vl(En(n,t,e)),i=Vl(En(n,t,s)),r=Vl(En(e,s,n)),a=Vl(En(e,s,t));return!!(o!==i&&r!==a||o===0&&Ul(n,e,t)||i===0&&Ul(n,s,t)||r===0&&Ul(e,n,s)||a===0&&Ul(e,t,s))}function Ul(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Vl(n){return n>0?1:n<0?-1:0}function R2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&lp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ra(n,t){return En(n.prev,n,n.next)<0?En(n,t,n.next)>=0&&En(n,n.prev,t)>=0:En(n,t,n.prev)<0||En(n,n.next,t)<0}function _2(n,t){let e=n,s=!1,o=(n.x+t.x)/2,i=(n.y+t.y)/2;do e.y>i!=e.next.y>i&&e.next.y!==e.y&&o<(e.next.x-e.x)*(i-e.y)/(e.next.y-e.y)+e.x&&(s=!s),e=e.next;while(e!==n);return s}function cp(n,t){let e=Vh(n.i,n.x,n.y),s=Vh(t.i,t.x,t.y),o=n.next,i=t.prev;return n.next=t,t.prev=n,e.next=o,o.prev=e,s.next=e,e.prev=s,i.next=s,s.prev=i,s}function dd(n,t,e,s){let o=Vh(n,t,e);return s?(o.next=s.next,o.prev=s,s.next.prev=o,s.next=o):(o.prev=o,o.next=o),o}function _a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A2(n,t,e,s){let o=0;for(let i=t,r=e-s;i<e;i+=s)o+=(n[r]-n[i])*(n[i+1]+n[r+1]),r=i;return o}function pd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function md(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function C2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let s=0,o=n.length;s<o;s++){let i=n[s];e.shapes.push(i.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function z2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,s=n.length;e<s;e++){let o=n[e];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t}function Ti(n){let t={};for(let e in n){t[e]={};for(let s in n[e]){let o=n[e][s];if(gd(o))o.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][s]=null):t[e][s]=o.clone();else if(Array.isArray(o))if(gd(o[0])){let i=[];for(let r=0,a=o.length;r<a;r++)i[r]=o[r].clone();t[e][s]=i}else t[e][s]=o.slice();else t[e][s]=o}}return t}function Kn(n){let t={};for(let e=0;e<n.length;e++){let s=Ti(n[e]);for(let o in s)t[o]=s[o]}return t}function gd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function P2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Af(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}function tr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function fp(n,t,e,s,o){let i=1-n;return i*i*i*t+3*i*i*n*e+3*i*n*n*s+n*n*n*o}function k2(n,t,e,s,o){let i=1-n;return 3*i*i*(e-t)+6*i*n*(s-e)+3*n*n*(o-s)}function B2(n,t,e,s,o){let i=(n-t)/(o-t);for(let r=0;r<8;r++){let a=fp(i,t,e,s,o)-n;if(Math.abs(a)<1e-10)break;let l=k2(i,t,e,s,o);if(Math.abs(l)<1e-10)break;i=Math.max(0,Math.min(1,i-a/l))}return i}function xd(n,t){for(let e=0,s=n.length;e!==s;e+=2)n[e]+=t}function Md(n,t){for(let e=0,s=n.length;e!==s;e+=2)n[e]*=t}function zf(n,t,e,s){let o=X2(s);switch(e){case df:return n*t;case mf:return n*t/o.components*o.byteLength;case Ic:return n*t/o.components*o.byteLength;case $o:return n*t*2/o.components*o.byteLength;case Lc:return n*t*2/o.components*o.byteLength;case pf:return n*t*3/o.components*o.byteLength;case Us:return n*t*4/o.components*o.byteLength;case kc:return n*t*4/o.components*o.byteLength;case Na:case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nc:case Fc:return Math.max(n,16)*Math.max(t,8)/4;case Bc:case Dc:return Math.max(n,8)*Math.max(t,8)/2;case Gc:case Oc:case Vc:case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Oa:case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case t0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case e0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case n0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case s0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case o0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case i0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case r0:case a0:case l0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case c0:case h0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ua:case f0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X2(n){switch(n){case us:case cf:return{byteLength:1,components:1};case Tr:case hf:case Os:return{byteLength:2,components:1};case zc:case Pc:return{byteLength:2,components:4};case Fs:case Cc:case Gs:return{byteLength:4,components:1};case ff:case uf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Td,$h,vd,La,Sd,yr,Ro,Tn,ze,Ei,wr,no,Kh,Zh,Rd,yi,_d,Ad,Hd,Cd,zd,Pd,Id,Ld,Jh,Qh,kd,Bd,Nd,Dd,Fd,Gd,Od,Ud,Vd,$l,Kl,Zl,or,Jl,Ql,ir,tc,tf,Wd,Xd,so,ef,nf,sf,ka,of,rf,af,lf,wi,br,_c,Ac,Ve,gs,ec,Gn,Yd,Ba,ss,Hc,_o,us,cf,hf,Tr,Cc,Fs,Gs,Os,zc,Pc,bi,ff,uf,df,pf,Us,yo,Ao,mf,Ic,$o,Lc,kc,Na,Da,Fa,Ga,Bc,Nc,Dc,Fc,Gc,Oc,Uc,Vc,Wc,Oa,Xc,Yc,qc,jc,$c,Kc,Zc,Jc,Qc,t0,e0,n0,s0,o0,i0,r0,a0,l0,c0,h0,Ua,f0,oa,nc,ql,Nh,Dh,Fh,Gh,gf,xf,u0,qd,d0,jd,Ho,re,ia,ra,nn,jl,$d,Kd,Zd,Jd,Mf,Qd,tp,Ef,yf,wf,bf,bs,rr,Gu,ar,op,eo,Yn,Ou,ta,lr,Ko,wt,yn,C,dh,Uu,Be,ph,Vu,Wu,$e,Wi,sc,Um,cr,Vm,gh,os,un,oc,xs,ca,ic,He,Xi,zs,Wm,Xm,No,wl,ps,Xu,Yu,ks,ha,Ym,qu,Yi,po,bl,qr,qm,jm,ju,$u,Ku,Zu,$m,qi,xh,zn,bt,Km,hr,ip,Do,Tl,Gt,qn,fa,wo,Ps,mo,Eh,go,ji,$i,Ju,yh,wh,bh,Th,vh,Sh,Uo,Vo,xo,Is,vl,Ki,Zi,Ji,Fo,Go,ui,jr,Sl,Rl,di,Cn,_l,Zm,Ce,fr,ur,Bt,Jm,$r,_h,bo,Qm,ws,Ah,Qi,ms,Kr,Fn,ne,ua,ns,da,Hh,t2,e2,Ls,n2,Ts,Mo,Ch,Al,Hl,dr,me,td,pi,Cl,ed,zl,Pl,Il,zh,Ll,nd,kl,_,rc,pr,mi,o2,Nl,Wo,sd,ac,gi,lc,cc,od,Zr,Dl,Ph,id,hc,rd,ad,mr,xi,ld,Oh,Gl,Ol,To,pa,be,vo,ma,ga,W,hs,Pn,Tt,cn,Ms,gr,fc,hd,fd,Ih,Lh,kh,Vn,xa,uc,Ma,Ea,ya,wa,ba,dc,Ta,va,In,Wh,$n,Bs,H2,Ns,ue,Xo,Ds,pe,Ke,fs,hp,I2,L2,is,pc,Ot,Aa,mc,Yo,gc,xc,Mc,Ec,Es,qo,yc,wc,bc,Ha,jo,Tc,vc,up,Sc,Mr,So,Bh,Ed,yd,Ca,Xl,Yl,to,za,Oo,wd,bd,jn,Xh,sn,Pa,Yh,Ia,er,nr,Er,Rc,Hf,N2,Cf,D2,F2,G2,O2,U2,V2,W2,qh,dn,dw,jh,Va=uh(()=>{Td=0,$h=1,vd=2,La=1,Sd=2,yr=3,Ro=0,Tn=1,ze=2,Ei=0,wr=1,no=2,Kh=3,Zh=4,Rd=5,yi=100,_d=101,Ad=102,Hd=103,Cd=104,zd=200,Pd=201,Id=202,Ld=203,Jh=204,Qh=205,kd=206,Bd=207,Nd=208,Dd=209,Fd=210,Gd=211,Od=212,Ud=213,Vd=214,$l=0,Kl=1,Zl=2,or=3,Jl=4,Ql=5,ir=6,tc=7,tf=0,Wd=1,Xd=2,so=0,ef=1,nf=2,sf=3,ka=4,of=5,rf=6,af=7,lf=300,wi=301,br=302,_c=303,Ac=304,Ve=1e3,gs=1001,ec=1002,Gn=1003,Yd=1004,Ba=1005,ss=1006,Hc=1007,_o=1008,us=1009,cf=1010,hf=1011,Tr=1012,Cc=1013,Fs=1014,Gs=1015,Os=1016,zc=1017,Pc=1018,bi=1020,ff=35902,uf=35899,df=1021,pf=1022,Us=1023,yo=1026,Ao=1027,mf=1028,Ic=1029,$o=1030,Lc=1031,kc=1033,Na=33776,Da=33777,Fa=33778,Ga=33779,Bc=35840,Nc=35841,Dc=35842,Fc=35843,Gc=36196,Oc=37492,Uc=37496,Vc=37488,Wc=37489,Oa=37490,Xc=37491,Yc=37808,qc=37809,jc=37810,$c=37811,Kc=37812,Zc=37813,Jc=37814,Qc=37815,t0=37816,e0=37817,n0=37818,s0=37819,o0=37820,i0=37821,r0=36492,a0=36494,l0=36495,c0=36283,h0=36284,Ua=36285,f0=36286,oa=2300,nc=2301,ql=2302,Nh=2303,Dh=2400,Fh=2401,Gh=2402,gf=0,xf=1,u0=2,qd=3200,d0=0,jd=1,Ho="",re="srgb",ia="srgb-linear",ra="linear",nn="srgb",jl=7680,$d=519,Kd=512,Zd=513,Jd=514,Mf=515,Qd=516,tp=517,Ef=518,yf=519,wf=35044,bf="300 es",bs=2e3,rr=2001;Gu={},ar=null;op={[$l]:$l,[Zl]:ir,[Jl]:Jl,[or]:Ql,[Kl]:Kl,[ir]:Zl,[tc]:tc,[Ql]:or},eo=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){let s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){let s=this._listeners;if(s===void 0)return;let o=s[t];if(o!==void 0){let i=o.indexOf(e);i!==-1&&o.splice(i,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let s=e[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let i=0,r=o.length;i<r;i++)o[i].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=1234567,ta=Math.PI/180,lr=180/Math.PI;Ko={DEG2RAD:ta,RAD2DEG:lr,generateUUID:Co,clamp:Ue,euclideanModulo:Tf,mapLinear:Rm,inverseLerp:_m,lerp:ea,damp:Am,pingpong:Hm,smoothstep:Cm,smootherstep:zm,randInt:Pm,randFloat:Im,randFloatSpread:Lm,seededRandom:km,degToRad:Bm,radToDeg:Nm,isPowerOfTwo:Dm,ceilPowerOfTwo:Fm,floorPowerOfTwo:vf,setQuaternionFromProperEuler:Gm,normalize:Rf,denormalize:Sf},wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,s=this.y,o=t.elements;return this.x=o[0]*e+o[3]*s+o[6],this.y=o[1]*e+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Ue(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(Ue(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let s=Math.cos(e),o=Math.sin(e),i=this.x-t.x,r=this.y-t.y;return this.x=i*s-r*o+t.x,this.y=i*o+r*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(t=0,e=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=o}static slerpFlat(t,e,s,o,i,r,a){let l=s[o+0],c=s[o+1],h=s[o+2],f=s[o+3],d=i[r+0],u=i[r+1],p=i[r+2],x=i[r+3];if(f!==x||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*x;m<0&&(d=-d,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a}else{l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,s,o,i,r){let a=s[o],l=s[o+1],c=s[o+2],h=s[o+3],f=i[r],d=i[r+1],u=i[r+2],p=i[r+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,o){return this._x=t,this._y=e,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let s=t._x,o=t._y,i=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(s/2),h=a(o/2),f=a(i/2),d=l(s/2),u=l(o/2),p=l(i/2);switch(r){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let s=e/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,s=e[0],o=e[4],i=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=s+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(i-c)*u,this._z=(r-o)*u}else if(s>a&&s>f){let u=2*Math.sqrt(1+s-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(o+r)/u,this._z=(i+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-s-f);this._w=(i-c)/u,this._x=(o+r)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-s-a);this._w=(r-o)/u,this._x=(i+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,e/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let s=t._x,o=t._y,i=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=s*h+r*a+o*c-i*l,this._y=o*h+r*l+i*a-s*c,this._z=i*h+r*c+s*l-o*a,this._w=r*h-s*a-o*l-i*c,this._onChangeCallback(),this}slerp(t,e){let s=t._x,o=t._y,i=t._z,r=t._w,a=this.dot(t);a<0&&(s=-s,o=-o,i=-i,r=-r,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+s*e,this._y=this._y*l+o*e,this._z=this._z*l+i*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+s*e,this._y=this._y*l+o*e,this._z=this._z*l+i*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),i=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,s=0){this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,s=this.y,o=this.z,i=t.elements;return this.x=i[0]*e+i[3]*s+i[6]*o,this.y=i[1]*e+i[4]*s+i[7]*o,this.z=i[2]*e+i[5]*s+i[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,s=this.y,o=this.z,i=t.elements,r=1/(i[3]*e+i[7]*s+i[11]*o+i[15]);return this.x=(i[0]*e+i[4]*s+i[8]*o+i[12])*r,this.y=(i[1]*e+i[5]*s+i[9]*o+i[13])*r,this.z=(i[2]*e+i[6]*s+i[10]*o+i[14])*r,this}applyQuaternion(t){let e=this.x,s=this.y,o=this.z,i=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*o-a*s),h=2*(a*e-i*o),f=2*(i*s-r*e);return this.x=e+l*c+r*f-a*h,this.y=s+l*h+a*c-i*f,this.z=o+l*f+i*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,s=this.y,o=this.z,i=t.elements;return this.x=i[0]*e+i[4]*s+i[8]*o,this.y=i[1]*e+i[5]*s+i[9]*o,this.z=i[2]*e+i[6]*s+i[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Ue(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let s=t.x,o=t.y,i=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-i*a,this.y=i*r-s*l,this.z=s*a-o*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return dh.copy(this).projectOnVector(t),this.sub(dh)}reflect(t){return this.sub(dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(Ue(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return e*e+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){let o=Math.sin(e)*t;return this.x=o*Math.sin(s),this.y=Math.cos(e)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dh=new C,Uu=new yn,Be=class{static{this.prototype.isMatrix3=!0}constructor(t,e,s,o,i,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,o,i,r,a,l,c)}set(t,e,s,o,i,r,a,l,c){let h=this.elements;return h[0]=t,h[1]=o,h[2]=a,h[3]=e,h[4]=i,h[5]=l,h[6]=s,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,o=e.elements,i=this.elements,r=s[0],a=s[3],l=s[6],c=s[1],h=s[4],f=s[7],d=s[2],u=s[5],p=s[8],x=o[0],m=o[3],g=o[6],y=o[1],w=o[4],M=o[7],b=o[2],v=o[5],E=o[8];return i[0]=r*x+a*y+l*b,i[3]=r*m+a*w+l*v,i[6]=r*g+a*M+l*E,i[1]=c*x+h*y+f*b,i[4]=c*m+h*w+f*v,i[7]=c*g+h*M+f*E,i[2]=d*x+u*y+p*b,i[5]=d*m+u*w+p*v,i[8]=d*g+u*M+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[1],o=t[2],i=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-s*i*h+s*a*l+o*i*c-o*r*l}invert(){let t=this.elements,e=t[0],s=t[1],o=t[2],i=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*r-a*c,d=a*l-h*i,u=c*i-r*l,p=e*f+s*d+o*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(o*c-h*s)*x,t[2]=(a*s-o*r)*x,t[3]=d*x,t[4]=(h*e-o*l)*x,t[5]=(o*i-a*e)*x,t[6]=u*x,t[7]=(s*l-c*e)*x,t[8]=(r*e-s*i)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,o,i,r,a){let l=Math.cos(i),c=Math.sin(i);return this.set(s*l,s*c,-s*(l*r+c*a)+r+t,-o*c,o*l,-o*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return Qr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ph.makeScale(t,e)),this}rotate(t){return Qr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ph.makeRotation(-t)),this}translate(t,e){return Qr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,s=t.elements;for(let o=0;o<9;o++)if(e[o]!==s[o])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ph=new Be,Vu=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$e=Om();sc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Wi===void 0&&(Wi=aa("canvas")),Wi.width=t.width,Wi.height=t.height;let o=Wi.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),s=Wi}return s.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),i=o.data;for(let r=0;r<i.length;r++)i[r]=Eo(i[r]/255)*255;return s.putImageData(o,0,0),e}else if(t.data){let e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(Eo(e[s]/255)*255):e[s]=Eo(e[s]);return{data:e,width:t.width,height:t.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Um=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Co(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let i;if(Array.isArray(o)){i=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?i.push(mh(o[r].image)):i.push(mh(o[r]))}else i=mh(o);s.url=i}return e||(t.images[this.uuid]=s),s}};Vm=0,gh=new C,os=class n extends eo{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,s=gs,o=gs,i=ss,r=_o,a=Us,l=us,c=n.DEFAULT_ANISOTROPY,h=Ho){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Co(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=i,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let s=t[e];if(s===void 0){Re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){Re(`Texture.setValues(): property '${e}' does not exist.`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ve:t.x=t.x-Math.floor(t.x);break;case gs:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ve:t.y=t.y-Math.floor(t.y);break;case gs:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};os.DEFAULT_IMAGE=null;os.DEFAULT_MAPPING=lf;os.DEFAULT_ANISOTROPY=1;un=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,s=0,o=1){this.x=t,this.y=e,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,o){return this.x=t,this.y=e,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,s=this.y,o=this.z,i=this.w,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*o+r[12]*i,this.y=r[1]*e+r[5]*s+r[9]*o+r[13]*i,this.z=r[2]*e+r[6]*s+r[10]*o+r[14]*i,this.w=r[3]*e+r[7]*s+r[11]*o+r[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,o,i,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(u+1)/2,b=(g+1)/2,v=(h+d)/4,E=(f+x)/4,S=(p+m)/4;return w>M&&w>b?w<.01?(s=0,o=.707106781,i=.707106781):(s=Math.sqrt(w),o=v/s,i=E/s):M>b?M<.01?(s=.707106781,o=0,i=.707106781):(o=Math.sqrt(M),s=v/o,i=S/o):b<.01?(s=.707106781,o=.707106781,i=0):(i=Math.sqrt(b),s=E/i,o=S/i),this.set(s,o,i,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Ue(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends eo{constructor(t=1,e=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ss,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=s.depth,this.scissor=new un(0,0,t,e),this.scissorTest=!1,this.viewport=new un(0,0,t,e),this.textures=[];let o=s.count;for(let i=0;i<o;i++)this.textures[i]=new os({width:t,height:e,depth:s.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ss,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,s=1){if(this.width!==t||this.height!==e||this.depth!==s){this.width=t,this.height=e,this.depth=s;for(let o=0,i=this.textures.length;o<i;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=s,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,s=t.textures.length;e<s;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let o=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(o)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xs=class extends oc{constructor(t=1,e=1,s={}){super(t,e,s),this.isWebGLRenderTarget=!0}},ca=class extends os{constructor(t=null,e=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:s,depth:o},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ic=class extends os{constructor(t=null,e=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:s,depth:o},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},He=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,s,o,i,r,a,l,c,h,f,d,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,o,i,r,a,l,c,h,f,d,u,p,x,m)}set(t,e,s,o,i,r,a,l,c,h,f,d,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=s,g[12]=o,g[1]=i,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){let e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,s=t.elements,o=1/Xi.setFromMatrixColumn(t,0).length(),i=1/Xi.setFromMatrixColumn(t,1).length(),r=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=s[0]*o,e[1]=s[1]*o,e[2]=s[2]*o,e[3]=0,e[4]=s[4]*i,e[5]=s[5]*i,e[6]=s[6]*i,e[7]=0,e[8]=s[8]*r,e[9]=s[9]*r,e[10]=s[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,s=t.x,o=t.y,i=t.z,r=Math.cos(s),a=Math.sin(s),l=Math.cos(o),c=Math.sin(o),h=Math.cos(i),f=Math.sin(i);if(t.order==="XYZ"){let d=r*h,u=r*f,p=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+u*c,e[10]=r*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d+x*a,e[4]=p*a-u,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=u*a-p,e[6]=x+d*a,e[10]=r*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d-x*a,e[4]=-r*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let d=r*h,u=r*f,p=a*h,x=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,u=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=r*l,u=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=r*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wm,t,Xm)}lookAt(t,e,s){let o=this.elements;return ps.subVectors(t,e),ps.lengthSq()===0&&(ps.z=1),ps.normalize(),No.crossVectors(s,ps),No.lengthSq()===0&&(Math.abs(s.z)===1?ps.x+=1e-4:ps.z+=1e-4,ps.normalize(),No.crossVectors(s,ps)),No.normalize(),wl.crossVectors(ps,No),o[0]=No.x,o[4]=wl.x,o[8]=ps.x,o[1]=No.y,o[5]=wl.y,o[9]=ps.y,o[2]=No.z,o[6]=wl.z,o[10]=ps.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,o=e.elements,i=this.elements,r=s[0],a=s[4],l=s[8],c=s[12],h=s[1],f=s[5],d=s[9],u=s[13],p=s[2],x=s[6],m=s[10],g=s[14],y=s[3],w=s[7],M=s[11],b=s[15],v=o[0],E=o[4],S=o[8],I=o[12],z=o[1],B=o[5],F=o[9],G=o[13],L=o[2],U=o[6],J=o[10],X=o[14],gt=o[3],Y=o[7],K=o[11],ht=o[15];return i[0]=r*v+a*z+l*L+c*gt,i[4]=r*E+a*B+l*U+c*Y,i[8]=r*S+a*F+l*J+c*K,i[12]=r*I+a*G+l*X+c*ht,i[1]=h*v+f*z+d*L+u*gt,i[5]=h*E+f*B+d*U+u*Y,i[9]=h*S+f*F+d*J+u*K,i[13]=h*I+f*G+d*X+u*ht,i[2]=p*v+x*z+m*L+g*gt,i[6]=p*E+x*B+m*U+g*Y,i[10]=p*S+x*F+m*J+g*K,i[14]=p*I+x*G+m*X+g*ht,i[3]=y*v+w*z+M*L+b*gt,i[7]=y*E+w*B+M*U+b*Y,i[11]=y*S+w*F+M*J+b*K,i[15]=y*I+w*G+M*X+b*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[4],o=t[8],i=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*u-c*d,w=a*u-c*f,M=a*d-l*f,b=r*u-c*h,v=r*d-l*h,E=r*f-a*h;return e*(x*y-m*w+g*M)-s*(p*y-m*b+g*v)+o*(p*w-x*b+g*E)-i*(p*M-x*v+m*E)}determinantAffine(){let t=this.elements,e=t[0],s=t[4],o=t[8],i=t[1],r=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-a*c)-s*(i*h-a*l)+o*(i*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){let o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=s),this}invert(){let t=this.elements,e=t[0],s=t[1],o=t[2],i=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-s*r,w=e*l-o*r,M=e*c-i*r,b=s*l-o*a,v=s*c-i*a,E=o*c-i*l,S=h*x-f*p,I=h*m-d*p,z=h*g-u*p,B=f*m-d*x,F=f*g-u*x,G=d*g-u*m,L=y*G-w*F+M*B+b*z-v*I+E*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(a*G-l*F+c*B)*U,t[1]=(o*F-s*G-i*B)*U,t[2]=(x*E-m*v+g*b)*U,t[3]=(d*v-f*E-u*b)*U,t[4]=(l*z-r*G-c*I)*U,t[5]=(e*G-o*z+i*I)*U,t[6]=(m*M-p*E-g*w)*U,t[7]=(h*E-d*M+u*w)*U,t[8]=(r*F-a*z+c*S)*U,t[9]=(s*z-e*F-i*S)*U,t[10]=(p*v-x*M+g*y)*U,t[11]=(f*M-h*v-u*y)*U,t[12]=(a*I-r*B-l*S)*U,t[13]=(e*B-s*I+o*S)*U,t[14]=(x*w-p*b-m*y)*U,t[15]=(h*b-f*w+d*y)*U,this}scale(t){let e=this.elements,s=t.x,o=t.y,i=t.z;return e[0]*=s,e[4]*=o,e[8]*=i,e[1]*=s,e[5]*=o,e[9]*=i,e[2]*=s,e[6]*=o,e[10]*=i,e[3]*=s,e[7]*=o,e[11]*=i,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,o))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let s=Math.cos(e),o=Math.sin(e),i=1-s,r=t.x,a=t.y,l=t.z,c=i*r,h=i*a;return this.set(c*r+s,c*a-o*l,c*l+o*a,0,c*a+o*l,h*a+s,h*l-o*r,0,c*l-o*a,h*l+o*r,i*l*l+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,o,i,r){return this.set(1,s,i,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,s){let o=this.elements,i=e._x,r=e._y,a=e._z,l=e._w,c=i+i,h=r+r,f=a+a,d=i*c,u=i*h,p=i*f,x=r*h,m=r*f,g=a*f,y=l*c,w=l*h,M=l*f,b=s.x,v=s.y,E=s.z;return o[0]=(1-(x+g))*b,o[1]=(u+M)*b,o[2]=(p-w)*b,o[3]=0,o[4]=(u-M)*v,o[5]=(1-(d+g))*v,o[6]=(m+y)*v,o[7]=0,o[8]=(p+w)*E,o[9]=(m-y)*E,o[10]=(1-(d+x))*E,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,s){let o=this.elements;t.x=o[12],t.y=o[13],t.z=o[14];let i=this.determinantAffine();if(i===0)return s.set(1,1,1),e.identity(),this;let r=Xi.set(o[0],o[1],o[2]).length(),a=Xi.set(o[4],o[5],o[6]).length(),l=Xi.set(o[8],o[9],o[10]).length();i<0&&(r=-r),zs.copy(this);let c=1/r,h=1/a,f=1/l;return zs.elements[0]*=c,zs.elements[1]*=c,zs.elements[2]*=c,zs.elements[4]*=h,zs.elements[5]*=h,zs.elements[6]*=h,zs.elements[8]*=f,zs.elements[9]*=f,zs.elements[10]*=f,e.setFromRotationMatrix(zs),s.x=r,s.y=a,s.z=l,this}makePerspective(t,e,s,o,i,r,a=bs,l=!1){let c=this.elements,h=2*i/(e-t),f=2*i/(s-o),d=(e+t)/(e-t),u=(s+o)/(s-o),p,x;if(l)p=i/(r-i),x=r*i/(r-i);else if(a===bs)p=-(r+i)/(r-i),x=-2*r*i/(r-i);else if(a===rr)p=-r/(r-i),x=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,s,o,i,r,a=bs,l=!1){let c=this.elements,h=2/(e-t),f=2/(s-o),d=-(e+t)/(e-t),u=-(s+o)/(s-o),p,x;if(l)p=1/(r-i),x=r/(r-i);else if(a===bs)p=-2/(r-i),x=-(r+i)/(r-i);else if(a===rr)p=-1/(r-i),x=-i/(r-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,s=t.elements;for(let o=0;o<16;o++)if(e[o]!==s[o])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}},Xi=new C,zs=new He,Wm=new C(0,0,0),Xm=new C(1,1,1),No=new C,wl=new C,ps=new C,Xu=new He,Yu=new yn,ks=class n{constructor(t=0,e=0,s=0,o=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,o=this._order){return this._x=t,this._y=e,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){let o=t.elements,i=o[0],r=o[4],a=o[8],l=o[1],c=o[5],h=o[9],f=o[2],d=o[6],u=o[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,i),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,i));break;case"ZYX":this._y=Math.asin(-Ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,i)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,i)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,i)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return Xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xu,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ks.DEFAULT_ORDER="XYZ";ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ym=0,qu=new C,Yi=new yn,po=new He,bl=new C,qr=new C,qm=new C,jm=new yn,ju=new C(1,0,0),$u=new C(0,1,0),Ku=new C(0,0,1),Zu={type:"added"},$m={type:"removed"},qi={type:"childadded",child:null},xh={type:"childremoved",child:null},zn=class n extends eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new C,e=new ks,s=new yn,o=new C(1,1,1);function i(){s.setFromEuler(e,!1)}function r(){e.setFromQuaternion(s,void 0,!1)}e._onChange(i),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new He},normalMatrix:{value:new Be}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis($u,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis($u,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(po.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?bl.copy(t):bl.set(t,e,s);let o=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?po.lookAt(qr,bl,this.up):po.lookAt(bl,qr,this.up),this.quaternion.setFromRotationMatrix(po),o&&(po.extractRotation(o.matrixWorld),Yi.setFromRotationMatrix(po),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zu),qi.child=t,this.dispatchEvent(qi),qi.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($m),xh.child=t,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),po.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),po.multiply(t.parent.matrixWorld)),t.applyMatrix4(po),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zu),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,o=this.children.length;s<o;s++){let r=this.children[s].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);let o=this.children;for(let i=0,r=o.length;i<r;i++)o[i].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let s=0,o=e.length;s<o;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let s=0,o=e.length;s<o;s++)e[s].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,s=t.y,o=t.z,i=this.matrix.elements;i[12]+=e-i[0]*e-i[4]*s-i[8]*o,i[13]+=s-i[1]*e-i[5]*s-i[9]*o,i[14]+=o-i[2]*e-i[6]*s-i[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let s=0,o=e.length;s<o;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e,s=!1){let o=this.parent;if(t===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0,s)}}toJSON(t){let e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function i(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=i(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];i(t.shapes,f)}else i(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(i(t.materials,this.material[l]));o.material=a}else o.material=i(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];o.animations.push(i(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),p=r(t.nodes);a.length>0&&(s.geometries=a),l.length>0&&(s.materials=l),c.length>0&&(s.textures=c),h.length>0&&(s.images=h),f.length>0&&(s.shapes=f),d.length>0&&(s.skeletons=d),u.length>0&&(s.animations=u),p.length>0&&(s.nodes=p)}return s.object=o,s;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zn.DEFAULT_UP=new C(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;bt=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Km={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let s of t.hand.values())this._getHandJoint(e,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,s){let o=null,i=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,s),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(o=e.getPose(t.targetRaySpace,s),o===null&&i!==null&&(o=i),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=i!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let s=new bt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[e.jointName]=s,t.add(s)}return t.joints[e.jointName]}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Do={h:0,s:0,l:0},Tl={h:0,s:0,l:0};Gt=class{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){let o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$e.colorSpaceToWorking(this,e),this}setRGB(t,e,s,o=$e.workingColorSpace){return this.r=t,this.g=e,this.b=s,$e.colorSpaceToWorking(this,o),this}setHSL(t,e,s,o=$e.workingColorSpace){if(t=Tf(t,1),e=Ue(e,0,1),s=Ue(s,0,1),e===0)this.r=this.g=this.b=s;else{let i=s<=.5?s*(1+e):s+e-s*e,r=2*s-i;this.r=Mh(r,i,t+1/3),this.g=Mh(r,i,t),this.b=Mh(r,i,t-1/3)}return $e.colorSpaceToWorking(this,o),this}setStyle(t,e=re){function s(i){i!==void 0&&parseFloat(i)<1&&Re("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let i,r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return s(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return s(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,e);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return s(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:Re("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let i=o[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(i,16),e);Re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=re){let s=ip[t.toLowerCase()];return s!==void 0?this.setHex(s,e):Re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Eo(t.r),this.g=Eo(t.g),this.b=Eo(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=re){return $e.workingToColorSpace(qn.copy(this),t),Math.round(Ue(qn.r*255,0,255))*65536+Math.round(Ue(qn.g*255,0,255))*256+Math.round(Ue(qn.b*255,0,255))}getHexString(t=re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$e.workingColorSpace){$e.workingToColorSpace(qn.copy(this),e);let s=qn.r,o=qn.g,i=qn.b,r=Math.max(s,o,i),a=Math.min(s,o,i),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let f=r-a;switch(c=h<=.5?f/(r+a):f/(2-r-a),r){case s:l=(o-i)/f+(o<i?6:0);break;case o:l=(i-s)/f+2;break;case i:l=(s-o)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$e.workingColorSpace){return $e.workingToColorSpace(qn.copy(this),e),t.r=qn.r,t.g=qn.g,t.b=qn.b,t}getStyle(t=re){$e.workingToColorSpace(qn.copy(this),t);let e=qn.r,s=qn.g,o=qn.b;return t!==re?`color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,e,s){return this.getHSL(Do),this.setHSL(Do.h+t,Do.s+e,Do.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(Do),t.getHSL(Tl);let s=ea(Do.h,Tl.h,e),o=ea(Do.s,Tl.s,e),i=ea(Do.l,Tl.l,e);return this.setHSL(s,o,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,s=this.g,o=this.b,i=t.elements;return this.r=i[0]*e+i[3]*s+i[6]*o,this.g=i[1]*e+i[4]*s+i[7]*o,this.b=i[2]*e+i[5]*s+i[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Gt;Gt.NAMES=ip;fa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},wo=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ks,this.environmentIntensity=1,this.environmentRotation=new ks,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ps=new C,mo=new C,Eh=new C,go=new C,ji=new C,$i=new C,Ju=new C,yh=new C,wh=new C,bh=new C,Th=new un,vh=new un,Sh=new un,Uo=class n{constructor(t=new C,e=new C,s=new C){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,o){o.subVectors(s,e),Ps.subVectors(t,e),o.cross(Ps);let i=o.lengthSq();return i>0?o.multiplyScalar(1/Math.sqrt(i)):o.set(0,0,0)}static getBarycoord(t,e,s,o,i){Ps.subVectors(o,e),mo.subVectors(s,e),Eh.subVectors(t,e);let r=Ps.dot(Ps),a=Ps.dot(mo),l=Ps.dot(Eh),c=mo.dot(mo),h=mo.dot(Eh),f=r*c-a*a;if(f===0)return i.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(r*h-a*l)*d;return i.set(1-u-p,p,u)}static containsPoint(t,e,s,o){return this.getBarycoord(t,e,s,o,go)===null?!1:go.x>=0&&go.y>=0&&go.x+go.y<=1}static getInterpolation(t,e,s,o,i,r,a,l){return this.getBarycoord(t,e,s,o,go)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(i,go.x),l.addScaledVector(r,go.y),l.addScaledVector(a,go.z),l)}static getInterpolatedAttribute(t,e,s,o,i,r){return Th.setScalar(0),vh.setScalar(0),Sh.setScalar(0),Th.fromBufferAttribute(t,e),vh.fromBufferAttribute(t,s),Sh.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(Th,i.x),r.addScaledVector(vh,i.y),r.addScaledVector(Sh,i.z),r}static isFrontFacing(t,e,s,o){return Ps.subVectors(s,e),mo.subVectors(t,e),Ps.cross(mo).dot(o)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,o){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,s,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ps.subVectors(this.c,this.b),mo.subVectors(this.a,this.b),Ps.cross(mo).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,o,i){return n.getInterpolation(t,this.a,this.b,this.c,e,s,o,i)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let s=this.a,o=this.b,i=this.c,r,a;ji.subVectors(o,s),$i.subVectors(i,s),yh.subVectors(t,s);let l=ji.dot(yh),c=$i.dot(yh);if(l<=0&&c<=0)return e.copy(s);wh.subVectors(t,o);let h=ji.dot(wh),f=$i.dot(wh);if(h>=0&&f<=h)return e.copy(o);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(s).addScaledVector(ji,r);bh.subVectors(t,i);let u=ji.dot(bh),p=$i.dot(bh);if(p>=0&&u<=p)return e.copy(i);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(s).addScaledVector($i,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return Ju.subVectors(i,o),a=(f-h)/(f-h+(u-p)),e.copy(o).addScaledVector(Ju,a);let g=1/(m+x+d);return r=x*g,a=d*g,e.copy(s).addScaledVector(ji,r).addScaledVector($i,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vo=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(Is.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(Is.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let s=Is.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let i=s.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=i.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Is):Is.fromBufferAttribute(i,r),Is.applyMatrix4(t.matrixWorld),this.expandByPoint(Is);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vl.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),vl.copy(s.boundingBox)),vl.applyMatrix4(t.matrixWorld),this.union(vl)}let o=t.children;for(let i=0,r=o.length;i<r;i++)this.expandByObject(o[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Is),Is.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jr),Sl.subVectors(this.max,jr),Ki.subVectors(t.a,jr),Zi.subVectors(t.b,jr),Ji.subVectors(t.c,jr),Fo.subVectors(Zi,Ki),Go.subVectors(Ji,Zi),ui.subVectors(Ki,Ji);let e=[0,-Fo.z,Fo.y,0,-Go.z,Go.y,0,-ui.z,ui.y,Fo.z,0,-Fo.x,Go.z,0,-Go.x,ui.z,0,-ui.x,-Fo.y,Fo.x,0,-Go.y,Go.x,0,-ui.y,ui.x,0];return!Rh(e,Ki,Zi,Ji,Sl)||(e=[1,0,0,0,1,0,0,0,1],!Rh(e,Ki,Zi,Ji,Sl))?!1:(Rl.crossVectors(Fo,Go),e=[Rl.x,Rl.y,Rl.z],Rh(e,Ki,Zi,Ji,Sl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Is).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Is).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xo),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xo=[new C,new C,new C,new C,new C,new C,new C,new C],Is=new C,vl=new Vo,Ki=new C,Zi=new C,Ji=new C,Fo=new C,Go=new C,ui=new C,jr=new C,Sl=new C,Rl=new C,di=new C;Cn=new C,_l=new wt,Zm=0,Ce=class extends eo{constructor(t,e,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=wf,this.updateRanges=[],this.gpuType=Gs,this.version=0,this._normalizationScale=t!==void 0?p0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let o=0,i=this.itemSize;o<i;o++)this.array[t+o]=e.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)_l.fromBufferAttribute(this,e),_l.applyMatrix3(t),this.setXY(e,_l.x,_l.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix3(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,e,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,e,s,o,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.array)}},fr=class extends Ce{constructor(t,e,s){super(new Uint16Array(t),e,s)}},ur=class extends Ce{constructor(t,e,s){super(new Uint32Array(t),e,s)}},Bt=class extends Ce{constructor(t,e,s){super(new Float32Array(t),e,s)}},Jm=new Vo,$r=new C,_h=new C,bo=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let s=this.center;e!==void 0?s.copy(e):Jm.setFromPoints(t).getCenter(s);let o=0;for(let i=0,r=t.length;i<r;i++)o=Math.max(o,s.distanceToSquared(t[i]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);let e=$r.lengthSq();if(e>this.radius*this.radius){let s=Math.sqrt(e),o=(s-this.radius)*.5;this.center.addScaledVector($r,o/s),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(_h)),this.expandByPoint($r.copy(t.center).sub(_h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qm=0,ws=new He,Ah=new zn,Qi=new C,ms=new Vo,Kr=new Vo,Fn=new C,ne=class n extends eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vm(t)?ur:fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let i=new Be().getNormalMatrix(t);s.applyNormalMatrix(i),s.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ws.makeRotationFromQuaternion(t),this.applyMatrix4(ws),this}rotateX(t){return ws.makeRotationX(t),this.applyMatrix4(ws),this}rotateY(t){return ws.makeRotationY(t),this.applyMatrix4(ws),this}rotateZ(t){return ws.makeRotationZ(t),this.applyMatrix4(ws),this}translate(t,e,s){return ws.makeTranslation(t,e,s),this.applyMatrix4(ws),this}scale(t,e,s){return ws.makeScale(t,e,s),this.applyMatrix4(ws),this}lookAt(t){return Ah.lookAt(t),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let s=[];for(let o=0,i=t.length;o<i;o++){let r=t[o];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bt(s,3))}else{let s=Math.min(t.length,e.count);for(let o=0;o<s;o++){let i=t[o];e.setXYZ(o,i.x,i.y,i.z||0)}t.length>e.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vo);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let i=e[s];ms.setFromBufferAttribute(i),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,ms.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,ms.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(ms.min),this.boundingBox.expandByPoint(ms.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let s=this.boundingSphere.center;if(ms.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let a=e[i];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(ms.min,Kr.min),ms.expandByPoint(Fn),Fn.addVectors(ms.max,Kr.max),ms.expandByPoint(Fn)):(ms.expandByPoint(Kr.min),ms.expandByPoint(Kr.max))}ms.getCenter(s);let o=0;for(let i=0,r=t.count;i<r;i++)Fn.fromBufferAttribute(t,i),o=Math.max(o,s.distanceToSquared(Fn));if(e)for(let i=0,r=e.length;i<r;i++){let a=e[i],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fn.fromBufferAttribute(a,c),l&&(Qi.fromBufferAttribute(t,c),Fn.add(Qi)),o=Math.max(o,s.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=e.position,o=e.normal,i=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==s.count)&&(r=new Ce(new Float32Array(4*s.count),4),this.setAttribute("tangent",r));let a=[],l=[],c=new Uint8Array(s.count);for(let I=0;I<s.count;I++)a[I]=new C,l[I]=new C;let h=new C,f=new C,d=new C,u=new wt,p=new wt,x=new wt,m=new C,g=new C;function y(I,z,B){c[I]=c[z]=c[B]=1,h.fromBufferAttribute(s,I),f.fromBufferAttribute(s,z),d.fromBufferAttribute(s,B),u.fromBufferAttribute(i,I),p.fromBufferAttribute(i,z),x.fromBufferAttribute(i,B),f.sub(h),d.sub(h),p.sub(u),x.sub(u);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(F),a[I].add(m),a[z].add(m),a[B].add(m),l[I].add(g),l[z].add(g),l[B].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,z=w.length;I<z;++I){let B=w[I],F=B.start,G=B.count;for(let L=F,U=F+G;L<U;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new C,b=new C,v=new C,E=new C;function S(I){v.fromBufferAttribute(o,I),E.copy(v);let z=a[I];M.copy(z),M.sub(v.multiplyScalar(v.dot(z))).normalize(),b.crossVectors(E,z);let F=b.dot(l[I])<0?-1:1;r.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,z=s.count;I<z;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==e.count)s=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let d=0,u=s.count;d<u;d++)s.setXYZ(d,0,0,0);let o=new C,i=new C,r=new C,a=new C,l=new C,c=new C,h=new C,f=new C;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);o.fromBufferAttribute(e,p),i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,i),f.subVectors(o,i),h.cross(f),a.fromBufferAttribute(s,p),l.fromBufferAttribute(s,x),c.fromBufferAttribute(s,m),a.add(h),l.add(h),c.add(h),s.setXYZ(p,a.x,a.y,a.z),s.setXYZ(x,l.x,l.y,l.z),s.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)o.fromBufferAttribute(e,d+0),i.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,i),f.subVectors(o,i),h.cross(f),s.setXYZ(d+0,h.x,h.y,h.z),s.setXYZ(d+1,h.x,h.y,h.z),s.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[u++]}return new Ce(d,h,f)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,s=this.index.array,o=this.attributes;for(let a in o){let l=o[a],c=t(l,s);e.setAttribute(a,c)}let i=this.morphAttributes;for(let a in i){let l=[],c=i[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,s);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let s=this.attributes;for(let l in s){let c=s[l];t.data.attributes[l]=c.toJSON(t.data)}let o={},i=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(o[l]=h,i=!0)}i&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let s=t.index;s!==null&&this.setIndex(s.clone());let o=t.attributes;for(let c in o){let h=o[c];this.setAttribute(c,h.clone(e))}let i=t.morphAttributes;for(let c in i){let h=[],f=i[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ua=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wf,this.updateRanges=[],this.version=0,this.uuid=Co()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,s){t*=this.stride,s*=e.stride;for(let o=0,i=this.stride;o<i;o++)this.array[t+o]=e.array[s+o];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let s=new this.array.constructor(t.arrayBuffers[e]),o=new this.constructor(s,this.stride);return o.setUsage(this.usage),o}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let s={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}};ns=new C,da=class n{constructor(t,e,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=s,this.normalized=o,this._normalizationScale=t!==void 0?p0(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,s=this.data.count;e<s;e++)ns.fromBufferAttribute(this,e),ns.applyMatrix4(t),this.setXYZ(e,ns.x,ns.y,ns.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)ns.fromBufferAttribute(this,e),ns.applyNormalMatrix(t),this.setXYZ(e,ns.x,ns.y,ns.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)ns.fromBufferAttribute(this,e),ns.transformDirection(t),this.setXYZ(e,ns.x,ns.y,ns.z);return this}getComponent(t,e){let s=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,e,s){return this.normalized&&(s=this._normalize(s)),this.data.array[t*this.data.stride+this.offset+e]=s,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=s,this}setXYZ(t,e,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,e,s,o,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=i,this}clone(t){if(t===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[o+i])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[o+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.data.array)}},Hh=new C,t2=new C,e2=new Be,Ls=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,s,o){return this.normal.set(t,e,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,s){let o=Hh.subVectors(s,e).cross(t2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,s=!0){let o=t.delta(Hh),i=this.normal.dot(o);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return s===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(o,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return e<0&&s>0||s<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let s=e||e2.getNormalMatrix(t),o=this.coplanarPoint(Hh).applyMatrix4(t),i=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},n2=0,Ts=class extends eo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=wr,this.side=Ro,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=Qh,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jl,this.stencilZFail=jl,this.stencilZPass=jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let s=t[e];if(s===void 0){Re(`Material: parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){Re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector2&&s&&s.isVector2||o&&o.isEuler&&s&&s.isEuler||o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(i){let r=[];for(let a in i){let l=i[a];delete l.metadata,r.push(l)}return r}if(e){let i=o(t.textures),r=o(t.images);i.length>0&&(s.textures=i),r.length>0&&(s.images=r)}return s}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new Ls().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new wt().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,s=null;if(e!==null){let o=e.length;s=new Array(o);for(let i=0;i!==o;++i)s[i]=e[i].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mo=new C,Ch=new C,Al=new C,Hl=new C,dr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mo)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mo.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mo.copy(this.origin).addScaledVector(this.direction,e),Mo.distanceToSquared(t))}distanceSqToSegment(t,e,s,o){Ch.copy(t).add(e).multiplyScalar(.5),Al.copy(e).sub(t).normalize(),Hl.copy(this.origin).sub(Ch);let i=t.distanceTo(e)*.5,r=-this.direction.dot(Al),a=Hl.dot(this.direction),l=-Hl.dot(Al),c=Hl.lengthSq(),h=Math.abs(1-r*r),f,d,u,p;if(h>0)if(f=r*l-a,d=r*a-l,p=i*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+r*d+2*a)+d*(r*f+d+2*l)+c}else d=i,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*l)+c;else d=-i,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-r*i+a)),d=f>0?-i:Math.min(Math.max(-i,-l),i),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-i,-l),i),u=d*(d+2*l)+c):(f=Math.max(0,-(r*i+a)),d=f>0?i:Math.min(Math.max(-i,-l),i),u=-f*f+d*(d+2*l)+c);else d=r>0?-i:i,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*l)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,f),o&&o.copy(Ch).addScaledVector(Al,d),u}intersectSphere(t,e){if(t.radius<0)return null;Mo.subVectors(t.center,this.origin);let s=Mo.dot(this.direction),o=Mo.dot(Mo)-s*s,i=t.radius*t.radius;if(o>i)return null;let r=Math.sqrt(i-o),a=s-r,l=s+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){let s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,o,i,r,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(s=(t.min.x-d.x)*c,o=(t.max.x-d.x)*c):(s=(t.max.x-d.x)*c,o=(t.min.x-d.x)*c),h>=0?(i=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(i=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),s>r||i>o||((i>s||isNaN(s))&&(s=i),(r<o||isNaN(o))&&(o=r),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),s>l||a>o)||((a>s||s!==s)&&(s=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(s>=0?s:o,e)}intersectsBox(t){return this.intersectBox(t,Mo)!==null}intersectTriangle(t,e,s,o,i){let r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-r.x,d=t.y-r.y,u=t.z-r.z,p=e.x-r.x,x=e.y-r.y,m=e.z-r.z,g=s.x-r.x,y=s.y-r.y,w=s.z-r.z,M=Math.abs(l),b=Math.abs(c),v=Math.abs(h),E,S,I,z,B,F,G,L,U,J,X,gt;if(M>=b&&M>=v?(I=l,F=f,U=p,gt=g,l>=0?(E=c,S=h,z=d,B=u,G=x,L=m,J=y,X=w):(E=h,S=c,z=u,B=d,G=m,L=x,J=w,X=y)):b>=v?(I=c,F=d,U=x,gt=y,c>=0?(E=h,S=l,z=u,B=f,G=m,L=p,J=w,X=g):(E=l,S=h,z=f,B=u,G=p,L=m,J=g,X=w)):(I=h,F=u,U=m,gt=w,h>=0?(E=l,S=c,z=f,B=d,G=p,L=x,J=g,X=y):(E=c,S=l,z=d,B=f,G=x,L=p,J=y,X=g)),I===0)return null;let Y=E/I,K=S/I,ht=1/I,xt=z-Y*F,Wt=B-K*F,st=G-Y*U,q=L-K*U,dt=J-Y*gt,Et=X-K*gt,ot=dt*q-Et*st,rt=xt*Et-Wt*dt,$t=st*Wt-q*xt;if(o){if(ot<0||rt<0||$t<0)return null}else if((ot<0||rt<0||$t<0)&&(ot>0||rt>0||$t>0))return null;let Dt=ot+rt+$t;if(Dt===0)return null;let Qt=ht*(ot*F+rt*U+$t*gt);return(Dt>0?Qt<0:Qt>0)?null:this.at(Qt/Dt,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ks,this.combine=tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},td=new He,pi=new dr,Cl=new bo,ed=new C,zl=new C,Pl=new C,Il=new C,zh=new C,Ll=new C,nd=new C,kl=new C,_=class extends zn{constructor(t=new ne,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let o=e[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=o.length;i<r;i++){let a=o[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(t,e){let s=this.geometry,o=s.attributes.position,i=s.morphAttributes.position,r=s.morphTargetsRelative;e.fromBufferAttribute(o,t);let a=this.morphTargetInfluences;if(i&&a){Ll.set(0,0,0);for(let l=0,c=i.length;l<c;l++){let h=a[l],f=i[l];h!==0&&(zh.fromBufferAttribute(f,t),r?Ll.addScaledVector(zh,h):Ll.addScaledVector(zh.sub(e),h))}e.add(Ll)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,o=this.material,i=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Cl.copy(s.boundingSphere),Cl.applyMatrix4(i),pi.copy(t.ray).recast(t.near),!(Cl.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Cl,ed)===null||pi.origin.distanceToSquared(ed)>(t.far-t.near)**2))&&(td.copy(i).invert(),pi.copy(t.ray).applyMatrix4(td),!(s.boundingBox!==null&&pi.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,s){let o,i=this.geometry,r=this.material,a=i.index,l=i.attributes.position,c=i.attributes.uv,h=i.attributes.uv1,f=i.attributes.normal,d=i.groups,u=i.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,b=w;M<b;M+=3){let v=a.getX(M),E=a.getX(M+1),S=a.getX(M+2);o=Bl(this,g,t,s,c,h,f,v,E,S),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);o=Bl(this,r,t,s,c,h,f,y,w,M),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,b=w;M<b;M+=3){let v=M,E=M+1,S=M+2;o=Bl(this,g,t,s,c,h,f,v,E,S),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=m,w=m+1,M=m+2;o=Bl(this,r,t,s,c,h,f,y,w,M),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}}};rc=class extends os{constructor(t=null,e=1,s=1,o,i,r,a,l,c=Gn,h=Gn,f,d){super(null,r,a,l,c,h,o,i,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pr=class extends Ce{constructor(t,e,s,o=1){super(t,e,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mi=new bo,o2=new wt(.5,.5),Nl=new C,Wo=class{constructor(t=new Ls,e=new Ls,s=new Ls,o=new Ls,i=new Ls,r=new Ls){this.planes=[t,e,s,o,i,r]}set(t,e,s,o,i,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(s),a[3].copy(o),a[4].copy(i),a[5].copy(r),this}copy(t){let e=this.planes;for(let s=0;s<6;s++)e[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,e=bs,s=!1){let o=this.planes,i=t.elements,r=i[0],a=i[1],l=i[2],c=i[3],h=i[4],f=i[5],d=i[6],u=i[7],p=i[8],x=i[9],m=i[10],g=i[11],y=i[12],w=i[13],M=i[14],b=i[15];if(o[0].setComponents(c-r,u-h,g-p,b-y).normalize(),o[1].setComponents(c+r,u+h,g+p,b+y).normalize(),o[2].setComponents(c+a,u+f,g+x,b+w).normalize(),o[3].setComponents(c-a,u-f,g-x,b-w).normalize(),s)o[4].setComponents(l,d,m,M).normalize(),o[5].setComponents(c-l,u-d,g-m,b-M).normalize();else if(o[4].setComponents(c-l,u-d,g-m,b-M).normalize(),e===bs)o[5].setComponents(c+l,u+d,g+m,b+M).normalize();else if(e===rr)o[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){mi.center.set(0,0,0);let e=o2.distanceTo(t.center);return mi.radius=.7071067811865476+e,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,s=t.center,o=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let e=this.planes;for(let s=0;s<6;s++){let o=e[s];if(Nl.x=o.normal.x>0?t.max.x:t.min.x,Nl.y=o.normal.y>0?t.max.y:t.min.y,Nl.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sd=new He,ac=class n{constructor(){this.coordinateSystem=bs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,s=this._frustums;for(let o=0;o<e.length;o++){let i=e[o];sd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),s[o]===void 0&&(s[o]=new Wo),s[o].setFromProjectionMatrix(sd,i.coordinateSystem,i.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,s=t._frustums;for(let o=0;o<t._count;o++)e[o]===void 0&&(e[o]=new Wo),e[o].copy(s[o]);return this._count=t._count,this}clone(){return new n().copy(this)}},gi=class extends Ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},lc=new C,cc=new C,od=new He,Zr=new dr,Dl=new bo,Ph=new C,id=new C,hc=class extends zn{constructor(t=new ne,e=new gi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,s=[0];for(let o=1,i=e.count;o<i;o++)lc.fromBufferAttribute(e,o-1),cc.fromBufferAttribute(e,o),s[o]=s[o-1],s[o]+=lc.distanceTo(cc);t.setAttribute("lineDistance",new Bt(s,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,o=this.matrixWorld,i=t.params.Line.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Dl.copy(s.boundingSphere),Dl.applyMatrix4(o),Dl.radius+=i,t.ray.intersectsSphere(Dl)===!1)return;od.copy(o).invert(),Zr.copy(t.ray).applyMatrix4(od);let a=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=s.index,d=s.attributes.position;if(h!==null){let u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let x=u,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),w=Fl(this,t,Zr,l,g,y,x);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(u),g=Fl(this,t,Zr,l,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let x=u,m=p-1;x<m;x+=c){let g=Fl(this,t,Zr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Fl(this,t,Zr,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let o=e[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=o.length;i<r;i++){let a=o[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};rd=new C,ad=new C,mr=class extends hc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,s=[];for(let o=0,i=e.count;o<i;o+=2)rd.fromBufferAttribute(e,o),ad.fromBufferAttribute(e,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+rd.distanceTo(ad);t.setAttribute("lineDistance",new Bt(s,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xi=class extends Ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ld=new He,Oh=new dr,Gl=new bo,Ol=new C,To=class extends zn{constructor(t=new ne,e=new xi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,o=this.matrixWorld,i=t.params.Points.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Gl.copy(s.boundingSphere),Gl.applyMatrix4(o),Gl.radius+=i,t.ray.intersectsSphere(Gl)===!1)return;ld.copy(o).invert(),Oh.copy(t.ray).applyMatrix4(ld);let a=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=s.index,f=s.attributes.position;if(c!==null){let d=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let p=d,x=u;p<x;p++){let m=c.getX(p);Ol.fromBufferAttribute(f,m),cd(Ol,m,l,o,t,e,this)}}else{let d=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let p=d,x=u;p<x;p++)Ol.fromBufferAttribute(f,p),cd(Ol,p,l,o,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let o=e[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=o.length;i<r;i++){let a=o[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};pa=class extends os{constructor(t=[],e=wi,s,o,i,r,a,l,c,h){super(t,e,s,o,i,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},be=class extends os{constructor(t,e,s,o,i,r,a,l,c){super(t,e,s,o,i,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vo=class extends os{constructor(t,e,s=Fs,o,i,r,a=Gn,l=Gn,c,h=yo,f=1){if(h!==yo&&h!==Ao)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,o,i,r,a,l,h,s,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ma=class extends vo{constructor(t,e=Fs,s=wi,o,i,r=Gn,a=Gn,l,c=yo){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,s,o,i,r,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends os{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},W=class n extends ne{constructor(t=1,e=1,s=1,o=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:o,heightSegments:i,depthSegments:r};let a=this;o=Math.floor(o),i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,s,e,t,r,i,0),p("z","y","x",1,-1,s,e,-t,r,i,1),p("x","z","y",1,1,t,s,e,o,r,2),p("x","z","y",1,-1,t,s,-e,o,r,3),p("x","y","z",1,-1,t,e,s,o,i,4),p("x","y","z",-1,-1,t,e,-s,o,i,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2));function p(x,m,g,y,w,M,b,v,E,S,I){let z=M/E,B=b/S,F=M/2,G=b/2,L=v/2,U=E+1,J=S+1,X=0,gt=0,Y=new C;for(let K=0;K<J;K++){let ht=K*B-G;for(let xt=0;xt<U;xt++){let Wt=xt*z-F;Y[x]=Wt*y,Y[m]=ht*w,Y[g]=L,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=v>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(xt/E),f.push(1-K/S),X+=1}}for(let K=0;K<S;K++)for(let ht=0;ht<E;ht++){let xt=d+ht+U*K,Wt=d+ht+U*(K+1),st=d+(ht+1)+U*(K+1),q=d+(ht+1)+U*K;l.push(xt,Wt,q),l.push(Wt,st,q),gt+=6}a.addGroup(u,gt,I),u+=gt,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hs=class n extends ne{constructor(t=1,e=1,s=4,o=8,i=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:s,radialSegments:o,heightSegments:i},e=Math.max(0,e),s=Math.max(1,Math.floor(s)),o=Math.max(3,Math.floor(o)),i=Math.max(1,Math.floor(i));let r=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,d=e,u=2*f+d,p=s*2+i,x=o+1,m=new C,g=new C;for(let y=0;y<=p;y++){let w=0,M=0,b=0,v=0;if(y<=s){let I=y/s,z=I*Math.PI/2;M=-h-t*Math.cos(z),b=t*Math.sin(z),v=-t*Math.cos(z),w=I*f}else if(y<=s+i){let I=(y-s)/i;M=-h+I*e,b=t,v=0,w=f+I*d}else{let I=(y-s-i)/s,z=I*Math.PI/2;M=h+t*Math.sin(z),b=t*Math.cos(z),v=t*Math.sin(z),w=f+d+I*f}let E=Math.max(0,Math.min(1,w/u)),S=0;y===0?S=.5/o:y===p&&(S=-.5/o);for(let I=0;I<=o;I++){let z=I/o,B=z*Math.PI*2,F=Math.sin(B),G=Math.cos(B);g.x=-b*G,g.y=M,g.z=b*F,a.push(g.x,g.y,g.z),m.set(-b*G,v,b*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(z+S,E)}if(y>0){let I=(y-1)*x;for(let z=0;z<o;z++){let B=I+z,F=I+z+1,G=y*x+z,L=y*x+z+1;r.push(B,F,G),r.push(F,L,G)}}}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Pn=class n extends ne{constructor(t=1,e=32,s=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:s,thetaLength:o},e=Math.max(3,e);let i=[],r=[],a=[],l=[],c=new C,h=new wt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=s+f/e*o;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)i.push(f,f+1,0);this.setIndex(i),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tt=class n extends ne{constructor(t=1,e=1,s=1,o=32,i=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:o,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:l};let c=this;o=Math.floor(o),i=Math.floor(i);let h=[],f=[],d=[],u=[],p=0,x=[],m=s/2,g=0;y(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(u,2));function y(){let M=new C,b=new C,v=0,E=(e-t)/s;for(let S=0;S<=i;S++){let I=[],z=S/i,B=z*(e-t)+t;for(let F=0;F<=o;F++){let G=F/o,L=G*l+a,U=Math.sin(L),J=Math.cos(L);b.x=B*U,b.y=-z*s+m,b.z=B*J,f.push(b.x,b.y,b.z),M.set(U,E,J).normalize(),d.push(M.x,M.y,M.z),u.push(G,1-z),I.push(p++)}x.push(I)}for(let S=0;S<o;S++)for(let I=0;I<i;I++){let z=x[I][S],B=x[I+1][S],F=x[I+1][S+1],G=x[I][S+1];(t>0||I!==0)&&(h.push(z,B,G),v+=3),(e>0||I!==i-1)&&(h.push(B,F,G),v+=3)}c.addGroup(g,v,0),g+=v}function w(M){let b=p,v=new wt,E=new C,S=0,I=M===!0?t:e,z=M===!0?1:-1;for(let F=1;F<=o;F++)f.push(0,m*z,0),d.push(0,z,0),u.push(.5,.5),p++;let B=p;for(let F=0;F<=o;F++){let L=F/o*l+a,U=Math.cos(L),J=Math.sin(L);E.x=I*J,E.y=m*z,E.z=I*U,f.push(E.x,E.y,E.z),d.push(0,z,0),v.x=U*.5+.5,v.y=J*.5*z+.5,u.push(v.x,v.y),p++}for(let F=0;F<o;F++){let G=b+F,L=B+F;M===!0?h.push(L,L+1,G):h.push(L+1,L,G),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cn=class n extends Tt{constructor(t=1,e=1,s=32,o=1,i=!1,r=0,a=Math.PI*2){super(0,t,e,s,o,i,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:s,heightSegments:o,openEnded:i,thetaStart:r,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ms=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let s=this.getUtoTmapping(t);return this.getPoint(s,e)}getPoints(t=5){let e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return e}getSpacedPoints(t=5){let e=[];for(let s=0;s<=t;s++)e.push(this.getPointAt(s/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],s,o=this.getPoint(0),i=0;e.push(0);for(let r=1;r<=t;r++)s=this.getPoint(r/t),i+=s.distanceTo(o),e.push(i),o=s;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let s=this.getLengths(),o=0,i=s.length,r;e?r=e:r=t*s[i-1];let a=0,l=i-1,c;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),c=s[o]-r,c<0)a=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,s[o]===r)return o/(i-1);let h=s[o],d=s[o+1]-h,u=(r-h)/d;return(o+u)/(i-1)}getTangent(t,e){let o=t-1e-4,i=t+1e-4;o<0&&(o=0),i>1&&(i=1);let r=this.getPoint(o),a=this.getPoint(i),l=e||(r.isVector2?new wt:new C);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let s=this.getUtoTmapping(t);return this.getTangent(s,e)}computeFrenetFrames(t,e=!1){let s=new C,o=[],i=[],r=[],a=new C,l=new He;for(let u=0;u<=t;u++){let p=u/t;o[u]=this.getTangentAt(p,new C)}i[0]=new C,r[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(o[0].x),f=Math.abs(o[0].y),d=Math.abs(o[0].z);h<=c&&(c=h,s.set(1,0,0)),f<=c&&(c=f,s.set(0,1,0)),d<=c&&s.set(0,0,1),a.crossVectors(o[0],s).normalize(),i[0].crossVectors(o[0],a),r[0].crossVectors(o[0],i[0]);for(let u=1;u<=t;u++){if(i[u]=i[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(o[u-1],o[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ue(o[u-1].dot(o[u]),-1,1));i[u].applyMatrix4(l.makeRotationAxis(a,p))}r[u].crossVectors(o[u],i[u])}if(e===!0){let u=Math.acos(Ue(i[0].dot(i[t]),-1,1));u/=t,o[0].dot(a.crossVectors(i[0],i[t]))>0&&(u=-u);for(let p=1;p<=t;p++)i[p].applyMatrix4(l.makeRotationAxis(o[p],u*p)),r[p].crossVectors(o[p],i[p])}return{tangents:o,normals:i,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Ms{constructor(t=0,e=0,s=1,o=1,i=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=s,this.yRadius=o,this.aStartAngle=i,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){let s=e,o=Math.PI*2,i=this.aEndAngle-this.aStartAngle,r=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=o;for(;i>o;)i-=o;i<Number.EPSILON&&(r?i=0:i=o),this.aClockwise===!0&&!r&&(i===o?i=-o:i=i-o);let a=this.aStartAngle+t*i,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return s.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fc=class extends gr{constructor(t,e,s,o,i,r){super(t,e,s,s,o,i,r),this.isArcCurve=!0,this.type="ArcCurve"}};hd=new C,fd=new C,Ih=new _f,Lh=new _f,kh=new _f,Vn=class extends Ms{constructor(t=[],e=!1,s="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=s,this.tension=o}getPoint(t,e=new C){let s=e,o=this.points,i=o.length,r=(i-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/i)+1)*i:l===0&&a===i-1&&(a=i-2,l=1);let c,h;this.closed||a>0?c=o[(a-1)%i]:(fd.subVectors(o[0],o[1]).add(o[0]),c=fd);let f=o[a%i],d=o[(a+1)%i];if(this.closed||a+2<i?h=o[(a+2)%i]:(hd.subVectors(o[i-1],o[i-2]).add(o[i-1]),h=hd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ih.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,x,m),Lh.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,x,m),kh.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Lh.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),kh.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return s.set(Ih.calc(l),Lh.calc(l),kh.calc(l)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){let o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let o=t.points[e];this.points.push(new C().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};xa=class extends Ms{constructor(t=new wt,e=new wt,s=new wt,o=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=s,this.v3=o}getPoint(t,e=new wt){let s=e,o=this.v0,i=this.v1,r=this.v2,a=this.v3;return s.set(sa(t,o.x,i.x,r.x,a.x),sa(t,o.y,i.y,r.y,a.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uc=class extends Ms{constructor(t=new C,e=new C,s=new C,o=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=s,this.v3=o}getPoint(t,e=new C){let s=e,o=this.v0,i=this.v1,r=this.v2,a=this.v3;return s.set(sa(t,o.x,i.x,r.x,a.x),sa(t,o.y,i.y,r.y,a.y),sa(t,o.z,i.z,r.z,a.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends Ms{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Ms{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Ms{constructor(t=new wt,e=new wt,s=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new wt){let s=e,o=this.v0,i=this.v1,r=this.v2;return s.set(na(t,o.x,i.x,r.x),na(t,o.y,i.y,r.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends Ms{constructor(t=new C,e=new C,s=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new C){let s=e,o=this.v0,i=this.v1,r=this.v2;return s.set(na(t,o.x,i.x,r.x),na(t,o.y,i.y,r.y),na(t,o.z,i.z,r.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Ms{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let s=e,o=this.points,i=(o.length-1)*t,r=Math.floor(i),a=i-r,l=o[r===0?r:r-1],c=o[r],h=o[r>o.length-2?o.length-1:r+1],f=o[r>o.length-3?o.length-1:r+2];return s.set(ud(a,l.x,c.x,h.x,f.x),ud(a,l.y,c.y,h.y,f.y)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let o=t.points[e];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){let o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let o=t.points[e];this.points.push(new wt().fromArray(o))}return this}},dc=Object.freeze({__proto__:null,ArcCurve:fc,CatmullRomCurve3:Vn,CubicBezierCurve:xa,CubicBezierCurve3:uc,EllipseCurve:gr,LineCurve:Ma,LineCurve3:Ea,QuadraticBezierCurve:ya,QuadraticBezierCurve3:wa,SplineCurve:ba}),Ta=class extends Ms{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dc[s](e,t))}return this}getPoint(t,e){let s=t*this.getLength(),o=this.getCurveLengths(),i=0;for(;i<o.length;){if(o[i]>=s){let r=o[i]-s,a=this.curves[i],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}i++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let s=0,o=this.curves.length;s<o;s++)e+=this.curves[s].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],s;for(let o=0,i=this.curves;o<i.length;o++){let r=i[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];s&&s.equals(h)||(e.push(h),s=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){let o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,s=this.curves.length;e<s;e++){let o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){let o=t.curves[e];this.curves.push(new dc[o.type]().fromJSON(o))}return this.cacheLengths=null,this}},va=class extends Ta{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,s=t.length;e<s;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let s=new Ma(this.currentPoint.clone(),new wt(t,e));return this.curves.push(s),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,s,o){let i=new ya(this.currentPoint.clone(),new wt(t,e),new wt(s,o));return this.curves.push(i),this.currentPoint.set(s,o),this}bezierCurveTo(t,e,s,o,i,r){let a=new xa(this.currentPoint.clone(),new wt(t,e),new wt(s,o),new wt(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),s=new ba(e);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,s,o,i,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,s,o,i,r),this}absarc(t,e,s,o,i,r){return this.absellipse(t,e,s,s,o,i,r),this}ellipse(t,e,s,o,i,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,s,o,i,r,a,l),this}absellipse(t,e,s,o,i,r,a,l){let c=new gr(t,e,s,o,i,r,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},In=class extends va{constructor(t){super(t),this.uuid=Co(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let s=0,o=this.holes.length;s<o;s++)e[s]=this.holes[s].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){let o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,s=this.holes.length;e<s;e++){let o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){let o=t.holes[e];this.holes.push(new va().fromJSON(o))}return this}};Wh=class{static triangulate(t,e,s=2){return u2(t,e,s)}},$n=class n{static area(t){let e=t.length,s=0;for(let o=e-1,i=0;i<e;o=i++)s+=t[o].x*t[i].y-t[i].x*t[o].y;return s*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let s=[],o=[],i=[];pd(t),md(s,t);let r=t.length;e.forEach(pd);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,md(s,e[l]);let a=Wh.triangulate(s,o);for(let l=0;l<a.length;l+=3)i.push(a.slice(l,l+3));return i}};Bs=class n extends ne{constructor(t=new In([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let s=this,o=[],i=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];r(c)}this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(i,2)),this.computeVertexNormals();function r(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:H2,w,M=!1,b,v,E,S;if(g){w=g.getSpacedPoints(h),M=!0,d=!1;let Z=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,Z),v=new C,E=new C,S=new C}d||(m=0,u=0,p=0,x=0);let I=a.extractPoints(c),z=I.shape,B=I.holes;if(!$n.isClockWise(z)){z=z.reverse();for(let Z=0,Rt=B.length;Z<Rt;Z++){let At=B[Z];$n.isClockWise(At)&&(B[Z]=At.reverse())}}function G(Z){let At=10000000000000001e-36,_t=Z[0];for(let kt=1;kt<=Z.length;kt++){let Ee=kt%Z.length,te=Z[Ee],le=te.x-_t.x,ve=te.y-_t.y,it=le*le+ve*ve,P=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(_t.x),Math.abs(_t.y)),Xt=At*P*P;if(it<=Xt){Z.splice(Ee,1),kt--;continue}_t=te}}G(z),B.forEach(G);let L=B.length,U=z;for(let Z=0;Z<L;Z++){let Rt=B[Z];z=z.concat(Rt)}function J(Z,Rt,At){return Rt||ke("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(Rt,At)}let X=z.length;function gt(Z,Rt,At){let _t,kt,Ee,te=Z.x-Rt.x,le=Z.y-Rt.y,ve=At.x-Z.x,it=At.y-Z.y,P=te*te+le*le,Xt=te*it-le*ve;if(Math.abs(Xt)>Number.EPSILON){let qt=Math.sqrt(P),Pe=Math.sqrt(ve*ve+it*it),vt=Rt.x-le/qt,Fe=Rt.y+te/qt,lt=At.x-it/Pe,Q=At.y+ve/Pe,H=((lt-vt)*it-(Q-Fe)*ve)/(te*it-le*ve);_t=vt+te*H-Z.x,kt=Fe+le*H-Z.y;let R=_t*_t+kt*kt;if(R<=2)return new wt(_t,kt);Ee=Math.sqrt(R/2)}else{let qt=!1;te>Number.EPSILON?ve>Number.EPSILON&&(qt=!0):te<-Number.EPSILON?ve<-Number.EPSILON&&(qt=!0):Math.sign(le)===Math.sign(it)&&(qt=!0),qt?(_t=-le,kt=te,Ee=Math.sqrt(P)):(_t=te,kt=le,Ee=Math.sqrt(P/2))}return new wt(_t/Ee,kt/Ee)}let Y=[];for(let Z=0,Rt=U.length,At=Rt-1,_t=Z+1;Z<Rt;Z++,At++,_t++)At===Rt&&(At=0),_t===Rt&&(_t=0),Y[Z]=gt(U[Z],U[At],U[_t]);let K=[],ht,xt=Y.concat();for(let Z=0,Rt=L;Z<Rt;Z++){let At=B[Z];ht=[];for(let _t=0,kt=At.length,Ee=kt-1,te=_t+1;_t<kt;_t++,Ee++,te++)Ee===kt&&(Ee=0),te===kt&&(te=0),ht[_t]=gt(At[_t],At[Ee],At[te]);K.push(ht),xt=xt.concat(ht)}let Wt;if(m===0)Wt=$n.triangulateShape(U,B);else{let Z=[],Rt=[];for(let At=0;At<m;At++){let _t=At/m,kt=u*Math.cos(_t*Math.PI/2),Ee=p*Math.sin(_t*Math.PI/2)+x;for(let te=0,le=U.length;te<le;te++){let ve=J(U[te],Y[te],Ee);rt(ve.x,ve.y,-kt),_t===0&&Z.push(ve)}for(let te=0,le=L;te<le;te++){let ve=B[te];ht=K[te];let it=[];for(let P=0,Xt=ve.length;P<Xt;P++){let qt=J(ve[P],ht[P],Ee);rt(qt.x,qt.y,-kt),_t===0&&it.push(qt)}_t===0&&Rt.push(it)}}Wt=$n.triangulateShape(Z,Rt)}let st=Wt.length,q=p+x;for(let Z=0;Z<X;Z++){let Rt=d?J(z[Z],xt[Z],q):z[Z];M?(E.copy(b.normals[0]).multiplyScalar(Rt.x),v.copy(b.binormals[0]).multiplyScalar(Rt.y),S.copy(w[0]).add(E).add(v),rt(S.x,S.y,S.z)):rt(Rt.x,Rt.y,0)}for(let Z=1;Z<=h;Z++)for(let Rt=0;Rt<X;Rt++){let At=d?J(z[Rt],xt[Rt],q):z[Rt];M?(E.copy(b.normals[Z]).multiplyScalar(At.x),v.copy(b.binormals[Z]).multiplyScalar(At.y),S.copy(w[Z]).add(E).add(v),rt(S.x,S.y,S.z)):rt(At.x,At.y,f/h*Z)}for(let Z=m-1;Z>=0;Z--){let Rt=Z/m,At=u*Math.cos(Rt*Math.PI/2),_t=p*Math.sin(Rt*Math.PI/2)+x;for(let kt=0,Ee=U.length;kt<Ee;kt++){let te=J(U[kt],Y[kt],_t);rt(te.x,te.y,f+At)}for(let kt=0,Ee=B.length;kt<Ee;kt++){let te=B[kt];ht=K[kt];for(let le=0,ve=te.length;le<ve;le++){let it=J(te[le],ht[le],_t);M?rt(it.x,it.y+w[h-1].y,w[h-1].x+At):rt(it.x,it.y,f+At)}}}dt(),Et();function dt(){let Z=o.length/3;if(d){let Rt=0,At=X*Rt;for(let _t=0;_t<st;_t++){let kt=Wt[_t];$t(kt[2]+At,kt[1]+At,kt[0]+At)}Rt=h+m*2,At=X*Rt;for(let _t=0;_t<st;_t++){let kt=Wt[_t];$t(kt[0]+At,kt[1]+At,kt[2]+At)}}else{for(let Rt=0;Rt<st;Rt++){let At=Wt[Rt];$t(At[2],At[1],At[0])}for(let Rt=0;Rt<st;Rt++){let At=Wt[Rt];$t(At[0]+X*h,At[1]+X*h,At[2]+X*h)}}s.addGroup(Z,o.length/3-Z,0)}function Et(){let Z=o.length/3,Rt=0;ot(U,Rt),Rt+=U.length;for(let At=0,_t=B.length;At<_t;At++){let kt=B[At];ot(kt,Rt),Rt+=kt.length}s.addGroup(Z,o.length/3-Z,1)}function ot(Z,Rt){let At=Z.length;for(;--At>=0;){let _t=At,kt=At-1;kt<0&&(kt=Z.length-1);for(let Ee=0,te=h+m*2;Ee<te;Ee++){let le=X*Ee,ve=X*(Ee+1),it=Rt+_t+le,P=Rt+kt+le,Xt=Rt+kt+ve,qt=Rt+_t+ve;Dt(it,P,Xt,qt)}}}function rt(Z,Rt,At){l.push(Z),l.push(Rt),l.push(At)}function $t(Z,Rt,At){Qt(Z),Qt(Rt),Qt(At);let _t=o.length/3,kt=y.generateTopUV(s,o,_t-3,_t-2,_t-1);de(kt[0]),de(kt[1]),de(kt[2])}function Dt(Z,Rt,At,_t){Qt(Z),Qt(Rt),Qt(_t),Qt(Rt),Qt(At),Qt(_t);let kt=o.length/3,Ee=y.generateSideWallUV(s,o,kt-6,kt-3,kt-2,kt-1);de(Ee[0]),de(Ee[1]),de(Ee[3]),de(Ee[1]),de(Ee[2]),de(Ee[3])}function Qt(Z){o.push(l[Z*3+0]),o.push(l[Z*3+1]),o.push(l[Z*3+2])}function de(Z){i.push(Z.x),i.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,s=this.parameters.options;return C2(e,s,t)}static fromJSON(t,e){let s=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];s.push(a)}let o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new dc[o.type]().fromJSON(o)),new n(s,t.options)}},H2={generateTopUV:function(n,t,e,s,o){let i=t[e*3],r=t[e*3+1],a=t[s*3],l=t[s*3+1],c=t[o*3],h=t[o*3+1];return[new wt(i,r),new wt(a,l),new wt(c,h)]},generateSideWallUV:function(n,t,e,s,o,i){let r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[s*3],h=t[s*3+1],f=t[s*3+2],d=t[o*3],u=t[o*3+1],p=t[o*3+2],x=t[i*3],m=t[i*3+1],g=t[i*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new wt(r,1-l),new wt(c,1-f),new wt(d,1-p),new wt(x,1-g)]:[new wt(a,1-l),new wt(h,1-f),new wt(u,1-p),new wt(m,1-g)]}};Ns=class n extends ne{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,s=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:s,phiLength:o},e=Math.floor(e),o=Ue(o,0,Math.PI*2);let i=[],r=[],a=[],l=[],c=[],h=1/e,f=new C,d=new wt,u=new C,p=new C,x=new C,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let y=0;y<=e;y++){let w=s+y*h*o,M=Math.sin(w),b=Math.cos(w);for(let v=0;v<=t.length-1;v++){f.x=t[v].x*M,f.y=t[v].y,f.z=t[v].x*b,r.push(f.x,f.y,f.z),d.x=y/e,d.y=v/(t.length-1),a.push(d.x,d.y);let E=l[3*v+0]*M,S=l[3*v+1],I=l[3*v+0]*b;c.push(E,S,I)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let M=w+y*t.length,b=M,v=M+t.length,E=M+t.length+1,S=M+1;i.push(b,v,S),i.push(E,S,v)}this.setIndex(i),this.setAttribute("position",new Bt(r,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ue=class n extends ne{constructor(t=1,e=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:o};let i=t/2,r=e/2,a=Math.floor(s),l=Math.floor(o),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-r;for(let w=0;w<c;w++){let M=w*f-i;p.push(M,-y,0),x.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let w=y+c*g,M=y+c*(g+1),b=y+1+c*(g+1),v=y+1+c*g;u.push(w,M,v),u.push(M,b,v)}this.setIndex(u),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Xo=class n extends ne{constructor(t=.5,e=1,s=32,o=1,i=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:s,phiSegments:o,thetaStart:i,thetaLength:r},s=Math.max(3,s),o=Math.max(1,o);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/o,u=new C,p=new wt;for(let x=0;x<=o;x++){for(let m=0;m<=s;m++){let g=i+m/s*r;u.x=f*Math.cos(g),u.y=f*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let x=0;x<o;x++){let m=x*(s+1);for(let g=0;g<s;g++){let y=g+m,w=y,M=y+s+1,b=y+s+2,v=y+1;a.push(w,M,v),a.push(M,b,v)}}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ds=class n extends ne{constructor(t=new In([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let s=[],o=[],i=[],r=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(s),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(i,3)),this.setAttribute("uv",new Bt(r,2));function c(h){let f=o.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;$n.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];$n.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=$n.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];u=u.concat(y)}for(let m=0,g=u.length;m<g;m++){let y=u[m];o.push(y.x,y.y,0),i.push(0,0,1),r.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],w=y[0]+f,M=y[1]+f,b=y[2]+f;s.push(w,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return z2(e,t)}static fromJSON(t,e){let s=[];for(let o=0,i=t.shapes.length;o<i;o++){let r=e[t.shapes[o]];s.push(r)}return new n(s,t.curveSegments)}};pe=class n extends ne{constructor(t=1,e=32,s=16,o=0,i=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:o,phiLength:i,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));let l=Math.min(r+a,Math.PI),c=0,h=[],f=new C,d=new C,u=[],p=[],x=[],m=[];for(let g=0;g<=s;g++){let y=[],w=g/s,M=r+w*a,b=t*Math.cos(M),v=Math.sqrt(t*t-b*b),E=0;g===0&&r===0?E=.5/e:g===s&&l===Math.PI&&(E=-.5/e);for(let S=0;S<=e;S++){let I=S/e,z=o+I*i;f.x=-v*Math.cos(z),f.y=b,f.z=v*Math.sin(z),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(I+E,1-w),y.push(c++)}h.push(y)}for(let g=0;g<s;g++)for(let y=0;y<e;y++){let w=h[g][y+1],M=h[g][y],b=h[g+1][y],v=h[g+1][y+1];(g!==0||r>0)&&u.push(w,M,v),(g!==s-1||l<Math.PI)&&u.push(M,b,v)}this.setIndex(u),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ke=class n extends ne{constructor(t=1,e=.4,s=12,o=48,i=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:s,tubularSegments:o,arc:i,thetaStart:r,thetaLength:a},s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=new C,u=new C,p=new C;for(let x=0;x<=s;x++){let m=r+x/s*a;for(let g=0;g<=o;g++){let y=g/o*i;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(g/o),f.push(x/s)}}for(let x=1;x<=s;x++)for(let m=1;m<=o;m++){let g=(o+1)*x+m-1,y=(o+1)*(x-1)+m-1,w=(o+1)*(x-1)+m,M=(o+1)*x+m;l.push(g,y,M),l.push(y,w,M)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},fs=class n extends ne{constructor(t=new wa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,s=1,o=8,i=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:s,radialSegments:o,closed:i};let r=t.computeFrenetFrames(e,i);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new C,l=new C,c=new wt,h=new C,f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(u,2));function x(){for(let w=0;w<e;w++)m(w);m(i===!1?e:0),y(),g()}function m(w){h=t.getPointAt(w/e,h);let M=r.normals[w],b=r.binormals[w];for(let v=0;v<=o;v++){let E=v/o*Math.PI*2,S=Math.sin(E),I=-Math.cos(E);l.x=I*M.x+S*b.x,l.y=I*M.y+S*b.y,l.z=I*M.z+S*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+s*l.x,a.y=h.y+s*l.y,a.z=h.z+s*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=e;w++)for(let M=1;M<=o;M++){let b=(o+1)*(w-1)+(M-1),v=(o+1)*w+(M-1),E=(o+1)*w+M,S=(o+1)*(w-1)+M;p.push(b,v,S),p.push(v,E,S)}}function y(){for(let w=0;w<=e;w++)for(let M=0;M<=o;M++)c.x=w/e,c.y=M/o,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new dc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};hp={clone:Ti,merge:Kn},I2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,is=class extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I2,this.fragmentShader=L2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ti(t.uniforms),this.uniformsGroups=P2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let o in this.uniforms){let r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let s={};for(let o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(e.extensions=s),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let s in t.uniforms){let o=t.uniforms[s];switch(this.uniforms[s]={},o.type){case"t":this.uniforms[s].value=e[o.value]||null;break;case"c":this.uniforms[s].value=new Gt().setHex(o.value);break;case"v2":this.uniforms[s].value=new wt().fromArray(o.value);break;case"v3":this.uniforms[s].value=new C().fromArray(o.value);break;case"v4":this.uniforms[s].value=new un().fromArray(o.value);break;case"m3":this.uniforms[s].value=new Be().fromArray(o.value);break;case"m4":this.uniforms[s].value=new He().fromArray(o.value);break;default:this.uniforms[s].value=o.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pc=class extends is{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends Ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=d0,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ks,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Aa=class extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mc=class extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Yo=class{constructor(t,e,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new e.constructor(s),this.sampleValues=e,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,s=this._cachedIndex,o=e[s],i=e[s-1];n:{t:{let r;e:{s:if(!(t<o)){for(let a=s+2;;){if(o===void 0){if(t<i)break s;return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===a)break;if(i=o,o=e[++s],t<o)break t}r=e.length;break e}if(!(t>=i)){let a=e[1];t<a&&(s=2,i=a);for(let l=s-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===l)break;if(o=i,i=e[--s-1],t>=i)break t}r=s,s=0;break e}break n}for(;s<r;){let a=s+r>>>1;t<e[a]?r=a:s=a+1}if(o=e[s],i=e[s-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,i,o)}return this.interpolate_(s,i,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,s=this.sampleValues,o=this.valueSize,i=t*o;for(let r=0;r!==o;++r)e[r]=s[i+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gc=class extends Yo{constructor(t,e,s,o){super(t,e,s,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,s){let o=this.parameterPositions,i=t-2,r=t+1,a=o[i],l=o[r];if(a===void 0)switch(this.getSettings_().endingStart){case Fh:i=t,a=2*e-s;break;case Gh:i=o.length-2,a=e+o[i]-o[i+1];break;default:i=t,a=s}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:r=t,l=2*s-e;break;case Gh:r=1,l=s+o[1]-o[0];break;default:r=t-1,l=e}let c=(s-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-s),this._offsetPrev=i*h,this._offsetNext=r*h}interpolate_(t,e,s,o){let i=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(s-e)/(o-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-u)*m+(1.5+u)*x+.5*p,M=u*m-u*x;for(let b=0;b!==a;++b)i[b]=g*r[h+b]+y*r[c+b]+w*r[l+b]+M*r[f+b];return i}},xc=class extends Yo{constructor(t,e,s,o){super(t,e,s,o)}interpolate_(t,e,s,o){let i=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(s-e)/(o-e),f=1-h;for(let d=0;d!==a;++d)i[d]=r[c+d]*f+r[l+d]*h;return i}},Mc=class extends Yo{constructor(t,e,s,o){super(t,e,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}},Ec=class extends Yo{interpolate_(t,e,s,o){let i=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(s-e)/(o-e),x=1-p;for(let m=0;m!==a;++m)i[m]=r[c+m]*x+r[l+m]*p;return i}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let x=r[c+p],m=r[l+p],g=u*d+p*2,y=f[g],w=f[g+1],M=t*d+p*2,b=h[M],v=h[M+1],E=B2(s,e,y,b,o);i[p]=fp(E,x,w,v,m)}return i}};Es=class{constructor(t,e,s,o){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,s;if(e.toJSON!==this.toJSON)s=e.toJSON(t);else{s={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let o=t.getInterpolation();o!==t.DefaultInterpolation&&(s.interpolation=o),Wl(t.settings)&&(s.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ec(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case nc:e=this.InterpolantFactoryMethodLinear;break;case ql:e=this.InterpolantFactoryMethodSmooth;break;case Nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return Re("KeyframeTrack:",s),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return ql;case this.InterpolantFactoryMethodBezier:return Nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let s=0,o=e.length;s!==o;++s)e[s]+=t;Wl(this.settings)&&(xd(this.settings.inTangents,t),xd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let s=0,o=e.length;s!==o;++s)e[s]*=t;Wl(this.settings)&&(Md(this.settings.inTangents,t),Md(this.settings.outTangents,t))}return this}trim(t,e){let s=this.times,o=s.length,i=0,r=o-1;for(;i!==o&&s[i]<t;)++i;for(;r!==-1&&s[r]>e;)--r;if(++r,i!==0||r!==o){i>=r&&(r=Math.max(r,1),i=r-1);let a=this.getValueSize();this.times=s.slice(i,r),this.values=this.values.slice(i*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),t=!1);let s=this.times,o=this.values,i=s.length;i===0&&(ke("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==i;a++){let l=s[a];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){ke("KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(o!==void 0&&Sm(o))for(let a=0,l=o.length;a!==l;++a){let c=o[a];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===ql,i=t.length-1,r=1;for(let a=1;a<i;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(o)l=!0;else{let f=a*s,d=f-s,u=f+s;for(let p=0;p!==s;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let f=a*s,d=r*s;for(let u=0;u!==s;++u)e[d+u]=e[f+u]}++r}}if(i>0){t[r]=t[i];for(let a=i*s,l=r*s,c=0;c!==s;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*s)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),s=this.constructor,o=new s(this.name,t,e);return o.createInterpolant=this.createInterpolant,Wl(this.settings)&&(o.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),o}};Es.prototype.ValueTypeName="";Es.prototype.TimeBufferType=Float32Array;Es.prototype.ValueBufferType=Float32Array;Es.prototype.DefaultInterpolation=nc;qo=class extends Es{constructor(t,e,s){super(t,e,s)}};qo.prototype.ValueTypeName="bool";qo.prototype.ValueBufferType=Array;qo.prototype.DefaultInterpolation=oa;qo.prototype.InterpolantFactoryMethodLinear=void 0;qo.prototype.InterpolantFactoryMethodSmooth=void 0;yc=class extends Es{constructor(t,e,s,o){super(t,e,s,o)}};yc.prototype.ValueTypeName="color";wc=class extends Es{constructor(t,e,s,o){super(t,e,s,o)}};wc.prototype.ValueTypeName="number";bc=class extends Yo{constructor(t,e,s,o){super(t,e,s,o)}interpolate_(t,e,s,o){let i=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(s-e)/(o-e),c=t*a;for(let h=c+a;c!==h;c+=4)yn.slerpFlat(i,0,r,c-a,r,c,l);return i}},Ha=class extends Es{constructor(t,e,s,o){super(t,e,s,o)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;jo=class extends Es{constructor(t,e,s){super(t,e,s)}};jo.prototype.ValueTypeName="string";jo.prototype.ValueBufferType=Array;jo.prototype.DefaultInterpolation=oa;jo.prototype.InterpolantFactoryMethodLinear=void 0;jo.prototype.InterpolantFactoryMethodSmooth=void 0;Tc=class extends Es{constructor(t,e,s,o){super(t,e,s,o)}};Tc.prototype.ValueTypeName="vector";vc=class{constructor(t,e,s){let o=this,i=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=s,this._abortController=null,this.itemStart=function(h){a++,i===!1&&o.onStart!==void 0&&o.onStart(h,r,a),i=!0},this.itemEnd=function(h){r++,o.onProgress!==void 0&&o.onProgress(h,r,a),r===a&&(i=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(h){o.onError!==void 0&&o.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},up=new vc,Sc=class{constructor(t){this.manager=t!==void 0?t:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let s=this;return new Promise(function(o,i){s.load(t,o,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";Mr=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},So=class extends Mr{constructor(t,e,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bh=new He,Ed=new C,yd=new C,Ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=us,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wo,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ed),yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,s,o){Bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(Bh,t.coordinateSystem,t.reversedDepth);let i=this._frameExtents,r=o?o.z/i.x:1,a=o?o.w/i.y:1,l=o?o.x/i.x:0,c=o?o.y/i.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xl=new C,Yl=new yn,to=new C,za=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=bs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xl,Yl,to),to.x===1&&to.y===1&&to.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,Yl,to.set(1,1,1)).invert()}updateWorldMatrix(t,e,s=!1){super.updateWorldMatrix(t,e,s),this.matrixWorld.decompose(Xl,Yl,to),to.x===1&&to.y===1&&to.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,Yl,to.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Oo=new C,wd=new wt,bd=new wt,jn=class extends za{constructor(t=50,e=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,s){Oo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oo.x,Oo.y).multiplyScalar(-t/Oo.z),Oo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Oo.x,Oo.y).multiplyScalar(-t/Oo.z)}getViewSize(t,e){return this.getViewBounds(t,wd,bd),e.subVectors(bd,wd)}setViewOffset(t,e,s,o,i,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=o,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,s=2*e,o=this.aspect*s,i=-.5*o,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;i+=r.offsetX*o/l,e-=r.offsetY*s/c,o*=r.width/l,s*=r.height/c}let a=this.filmOffset;a!==0&&(i+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+o,e,e-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xh=class extends Ca{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}},sn=class extends Mr{constructor(t,e,s=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new Xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Pa=class extends za{constructor(t=-1,e=1,s=1,o=-1,i=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=s,this.bottom=o,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,s,o,i,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=o,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,i=s-t,r=s+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=c*this.view.offsetX,r=i+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(i,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yh=class extends Ca{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ia=class extends Mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new Yh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},er=-90,nr=1,Er=class extends zn{constructor(t,e,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new jn(er,nr,t,e);o.layers=this.layers,this.add(o);let i=new jn(er,nr,t,e);i.layers=this.layers,this.add(i);let r=new jn(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new jn(er,nr,t,e);a.layers=this.layers,this.add(a);let l=new jn(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new jn(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[s,o,i,r,a,l]=e;for(let c of e)this.remove(c);if(t===bs)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[i,r,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(s,0,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,i),t.setRenderTarget(s,1,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(s,2,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(s,3,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(s,4,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),s.texture.mipmapsAutoUpdate=x,t.setRenderTarget(s,5,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,s.texture.needsPMREMUpdate=!0}},Rc=class extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Hf="\\[\\]\\.:\\/",N2=new RegExp("["+Hf+"]","g"),Cf="[^"+Hf+"]",D2="[^"+Hf.replace("\\.","")+"]",F2=/((?:WC+[\/:])*)/.source.replace("WC",Cf),G2=/(WCOD+)?/.source.replace("WCOD",D2),O2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cf),U2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cf),V2=new RegExp("^"+F2+G2+O2+U2+"$"),W2=["material","materials","bones","map"],qh=class{constructor(t,e,s){let o=s||dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,o)}getValue(t,e){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];o!==void 0&&o.getValue(t,e)}setValue(t,e){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,i=s.length;o!==i;++o)s[o].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].unbind()}},dn=class n{constructor(t,e,s){this.path=e,this.parsedPath=s||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,s){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,s):new n(t,e,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N2,"")}static parseTrackName(t){let e=V2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let i=s.nodeName.substring(o+1);W2.indexOf(i)!==-1&&(s.nodeName=s.nodeName.substring(0,o),s.objectName=i)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(e);if(s!==void 0)return s}if(t.children){let s=function(i){for(let r=0;r<i.length;r++){let a=i[r];if(a.name===e||a.uuid===e)return a;let l=s(a.children);if(l)return l}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let s=this.resolvedProperty;for(let o=0,i=s.length;o!==i;++o)t[e++]=s[o]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let s=this.resolvedProperty;for(let o=0,i=s.length;o!==i;++o)s[o]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let s=this.resolvedProperty;for(let o=0,i=s.length;o!==i;++o)s[o]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let s=this.resolvedProperty;for(let o=0,i=s.length;o!==i;++o)s[o]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,s=e.objectName,o=e.propertyName,i=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let c=e.objectIndex;switch(s){case"materials":if(!t.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(c!==void 0){if(t[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[o];if(r===void 0){let c=e.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+o+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(i!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[i]!==void 0&&(i=t.morphTargetDictionary[i])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=i}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=o;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=qh;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];dw=new Float32Array(1),jh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,s,o){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,s,o)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let s=0;s<4;s++)this.elements[s]=t[s+e];return this}set(t,e,s,o){let i=this.elements;return i[0]=t,i[2]=e,i[1]=s,i[3]=o,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Np(){let n=null,t=!1,e=null,s=null;function o(i,r){s=n.requestAnimationFrame(o),e(i,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(s=n.requestAnimationFrame(o),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){n=i}}}function K2(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function s(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function i(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,a,l),c.version=a.version}}return{get:o,remove:i,update:r}}function z3(n,t,e,s,o,i){let r=new Gt(0),a=o===!0?0:1,l,c,h=null,f=0,d=null;function u(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let M=y.backgroundBlurriness>0;w=t.get(w,M)}return w}function p(y){let w=!1,M=u(y);M===null?m(r,a):M&&M.isColor&&(m(M,1),w=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,i):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,i),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,w){let M=u(w);M&&M.isCubeTexture?(c===void 0&&(c=new _(new W(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:Ti(io.backgroundCube.uniforms),vertexShader:io.backgroundCube.vertexShader,fragmentShader:io.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,v,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C3.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dp),c.material.toneMapped=$e.getTransfer(M.colorSpace)!==nn,(h!==M||f!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new _(new ue(2,2),new is({name:"BackgroundMaterial",uniforms:Ti(io.background.uniforms),vertexShader:io.background.vertexShader,fragmentShader:io.background.fragmentShader,side:Ro,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=$e.getTransfer(M.colorSpace)!==nn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(m0,Af(n)),e.buffers.color.setClear(m0.r,m0.g,m0.b,w,i)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,w=1){r.set(y),a=w,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(r,a)},render:p,addToRenderList:x,dispose:g}}function P3(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),s={},o=d(null),i=o,r=!1;function a(B,F,G,L,U){let J=!1,X=f(B,L,G,F);i!==X&&(i=X,c(i.object)),J=u(B,L,G,U),J&&p(B,L,G,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,M(B,F,G,L),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function f(B,F,G,L){let U=L.wireframe===!0,J=s[F.id];J===void 0&&(J={},s[F.id]=J);let X=B.isInstancedMesh===!0?B.id:0,gt=J[X];gt===void 0&&(gt={},J[X]=gt);let Y=gt[G.id];Y===void 0&&(Y={},gt[G.id]=Y);let K=Y[U];return K===void 0&&(K=d(l()),Y[U]=K),K}function d(B){let F=[],G=[],L=[];for(let U=0;U<e;U++)F[U]=0,G[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:L,object:B,attributes:{},index:null}}function u(B,F,G,L){let U=i.attributes,J=F.attributes,X=0,gt=G.getAttributes();for(let Y in gt)if(gt[Y].location>=0){let ht=U[Y],xt=J[Y];if(xt===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(xt=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(xt=B.instanceColor)),ht===void 0||ht.attribute!==xt||xt&&ht.data!==xt.data)return!0;X++}return i.attributesNum!==X||i.index!==L}function p(B,F,G,L){let U={},J=F.attributes,X=0,gt=G.getAttributes();for(let Y in gt)if(gt[Y].location>=0){let ht=J[Y];ht===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(ht=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(ht=B.instanceColor));let xt={};xt.attribute=ht,ht&&ht.data&&(xt.data=ht.data),U[Y]=xt,X++}i.attributes=U,i.attributesNum=X,i.index=L}function x(){let B=i.newAttributes;for(let F=0,G=B.length;F<G;F++)B[F]=0}function m(B){g(B,0)}function g(B,F){let G=i.newAttributes,L=i.enabledAttributes,U=i.attributeDivisors;G[B]=1,L[B]===0&&(n.enableVertexAttribArray(B),L[B]=1),U[B]!==F&&(n.vertexAttribDivisor(B,F),U[B]=F)}function y(){let B=i.newAttributes,F=i.enabledAttributes;for(let G=0,L=F.length;G<L;G++)F[G]!==B[G]&&(n.disableVertexAttribArray(G),F[G]=0)}function w(B,F,G,L,U,J,X){X===!0?n.vertexAttribIPointer(B,F,G,U,J):n.vertexAttribPointer(B,F,G,L,U,J)}function M(B,F,G,L){x();let U=L.attributes,J=G.getAttributes(),X=F.defaultAttributeValues;for(let gt in J){let Y=J[gt];if(Y.location>=0){let K=U[gt];if(K===void 0&&(gt==="instanceMatrix"&&B.instanceMatrix&&(K=B.instanceMatrix),gt==="instanceColor"&&B.instanceColor&&(K=B.instanceColor)),K!==void 0){let ht=K.normalized,xt=K.itemSize,Wt=t.get(K);if(Wt===void 0)continue;let st=Wt.buffer,q=Wt.type,dt=Wt.bytesPerElement,Et=q===n.INT||q===n.UNSIGNED_INT||K.gpuType===Cc;if(K.isInterleavedBufferAttribute){let ot=K.data,rt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,$t=K.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Dt=0;Dt<Y.locationSize;Dt++)g(Y.location+Dt,ot.meshPerAttribute);B.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Dt=0;Dt<Y.locationSize;Dt++)m(Y.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Dt=0;Dt<Y.locationSize;Dt++)w(Y.location+Dt,xt/Y.locationSize,q,ht,rt*dt,($t+xt/Y.locationSize*Dt)*dt,Et)}else{if(K.isInstancedBufferAttribute){for(let ot=0;ot<Y.locationSize;ot++)g(Y.location+ot,K.meshPerAttribute);B.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ot=0;ot<Y.locationSize;ot++)m(Y.location+ot);n.bindBuffer(n.ARRAY_BUFFER,st);for(let ot=0;ot<Y.locationSize;ot++)w(Y.location+ot,xt/Y.locationSize,q,ht,xt*dt,xt/Y.locationSize*ot*dt,Et)}}else if(X!==void 0){let ht=X[gt];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(Y.location,ht);break;case 3:n.vertexAttrib3fv(Y.location,ht);break;case 4:n.vertexAttrib4fv(Y.location,ht);break;default:n.vertexAttrib1fv(Y.location,ht)}}}}y()}function b(){I();for(let B in s){let F=s[B];for(let G in F){let L=F[G];for(let U in L){let J=L[U];for(let X in J)h(J[X].object),delete J[X];delete L[U]}}delete s[B]}}function v(B){if(s[B.id]===void 0)return;let F=s[B.id];for(let G in F){let L=F[G];for(let U in L){let J=L[U];for(let X in J)h(J[X].object),delete J[X];delete L[U]}}delete s[B.id]}function E(B){for(let F in s){let G=s[F];for(let L in G){let U=G[L];if(U[B.id]===void 0)continue;let J=U[B.id];for(let X in J)h(J[X].object),delete J[X];delete U[B.id]}}}function S(B){for(let F in s){let G=s[F],L=B.isInstancedMesh===!0?B.id:0,U=G[L];if(U!==void 0){for(let J in U){let X=U[J];for(let gt in X)h(X[gt].object),delete X[gt];delete U[J]}delete G[L],Object.keys(G).length===0&&delete s[F]}}}function I(){z(),r=!0,i!==o&&(i=o,c(i.object))}function z(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:I,resetDefaultState:z,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function I3(n,t,e){let s;function o(l){s=l}function i(l,c){n.drawArrays(s,l,c),e.update(c,s,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(s,l,c,h),e.update(c,s,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,s,1)}this.setMode=o,this.render=i,this.renderInstances=r,this.renderMultiDraw=a}function L3(n,t,e,s){let o;function i(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(E){return!(E!==Us&&s.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let S=E===Os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==us&&E!==Gs&&!S&&s.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:b,samples:v}}function k3(n){let t=this,e=null,s=0,o=!1,i=!1,r=new Ls,a=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||s!==0||o;return o=d,s=f.length,u},this.beginShadows=function(){i=!0,h(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!o||p===null||p.length===0||i&&!m)i?h(null):c();else{let y=i?0:s,w=y*4,M=g.clippingState||null;l.value=M,M=h(p,d,w,u);for(let b=0;b!==w;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=u;w!==x;++w,M+=4)r.copy(f[w]).applyMatrix4(y,a),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function mp(n,t,e){return new Ya(n,{minFilter:_o,generateMipmaps:t,type:Os,colorSpace:ia,depthBuffer:e})}function qa(n,t,e){return new is({name:n,uniforms:t,vertexShader:Oe.cube_vert,fragmentShader:e,side:Tn,blending:Ei,depthTest:!1,depthWrite:!1})}function O3(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function U3(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function V3(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function gp(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xp(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function W3(n){let t=new WeakMap,e=new WeakMap,s=null;function o(d,u=!1){return d==null?null:u?r(d):i(d)}function i(d){if(d&&d.isTexture){let u=d.mapping;if(u===_c||u===Ac)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ya(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===_c||u===Ac,x=u===wi||u===br;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return s===null&&(s=new x0(n)),m=p?s.fromEquirectangular(d,m):s.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(s===null&&(s=new x0(n)),m=p?s.fromEquirectangular(d):s.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===_c?d.mapping=wi:u===Ac&&(d.mapping=br),d}function l(d){let u=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:o,dispose:f}}function X3(n){let t={};function e(s){if(t[s]!==void 0)return t[s];let o=n.getExtension(s);return t[s]=o,o}return{has:function(s){return e(s)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(s){let o=e(s);return o===null&&Qr("WebGLRenderer: "+s+" extension not supported."),o}}}function Y3(n,t,e,s){let o={},i=new WeakMap,r=new FinalizationRegistry(p=>delete o[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete o[p.id],r.unregister(p);let x=i.get(p);x&&(t.remove(x),i.delete(p)),s.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return o[x.id]!==void 0||(x.addEventListener("dispose",a),o[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,w=m.count>=65535?ur:fr,M=new w(Math.ceil(y/3)*6,1),b=M.array;if(x!==null){let E=x.array;g=x.version;for(let S=0,I=0;S<y;S+=3){let z=E[S+0],B=E[S+1],F=E[S+2];b[I++]=z,b[I++]=B,b[I++]=B,b[I++]=F,b[I++]=F,b[I++]=z}}else{g=m.version;for(let E=0,S=0;E<y;E+=3){let I=E+0,z=E+1,B=E+2;b[S++]=I,b[S++]=z,b[S++]=z,b[S++]=B,b[S++]=B,b[S++]=I}}M.version=g;let v=i.get(p);v&&t.remove(v),i.set(p,M)}function d(p){let x=i.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return i.get(p)}function u(){for(let p in o){let x=o[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function q3(n,t,e){let s;function o(f){s=f}let i,r;function a(f){i=f.type,r=f.bytesPerElement}function l(f,d){n.drawElements(s,d,i,f*r),e.update(d,s,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(s,d,i,f*r,u),e.update(d,s,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,d,0,i,f,0,u);let x=0;for(let m=0;m<u;m++)x+=d[m];e.update(x,s,1)}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function j3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function s(i,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(i/3);break;case n.LINES:e.lines+=a*(i/2);break;case n.LINE_STRIP:e.lines+=a*(i-1);break;case n.LINE_LOOP:e.lines+=a*i;break;case n.POINTS:e.points+=a*i;break;default:ke("WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:s}}function $3(n,t,e){let s=new WeakMap,o=new un;function i(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=s.get(a);if(d===void 0||d.count!==f){let I=function(){E.dispose(),s.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;u===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let M=a.attributes.position.count*w,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*b*4*f),E=new ca(v,M,b,f);E.type=Gs,E.needsUpdate=!0;let S=w*4;for(let z=0;z<f;z++){let B=m[z],F=g[z],G=y[z],L=M*b*4*z;for(let U=0;U<B.count;U++){let J=U*S;u===!0&&(o.fromBufferAttribute(B,U),v[L+J+0]=o.x,v[L+J+1]=o.y,v[L+J+2]=o.z,v[L+J+3]=0),p===!0&&(o.fromBufferAttribute(F,U),v[L+J+4]=o.x,v[L+J+5]=o.y,v[L+J+6]=o.z,v[L+J+7]=0),x===!0&&(o.fromBufferAttribute(G,U),v[L+J+8]=o.x,v[L+J+9]=o.y,v[L+J+10]=o.z,v[L+J+11]=G.itemSize===4?o.w:1)}}d={count:f,texture:E,size:new wt(M,b)},s.set(a,d),a.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:i}}function K3(n,t,e,s,o){let i=new WeakMap;function r(c){let h=o.render.frame,f=c.geometry,d=t.get(c,f);if(i.get(d)!==h&&(t.update(d),i.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),i.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),i.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==h&&(u.update(),i.set(u,h))}return d}function a(){i=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),s.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}function J3(n,t,e,s,o,i){let r=new xs(t,e,{type:n,depthBuffer:o,stencilBuffer:i,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ne;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let f=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new _(h,f),u=new Pa(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,w=[],M=!1;this.setSize=function(b,v){r.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let E=0;E<w.length;E++){let S=w[E];S.setSize&&S.setSize(b,v)}},this.setEffects=function(b){w=b,M=w.length>0&&w[0].isRenderPass===!0;let v=r.width,E=r.height;w.length>0&&a===null&&(a=new xs(v,E,{type:Os,depthBuffer:!1,stencilBuffer:!1}),l=new xs(v,E,{type:Os,depthBuffer:!1,stencilBuffer:!1}));let S=o===!0&&w.some(I=>I.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&c===null&&(c=new vo(v,E),i===!0&&(c.format=Ao,c.type=bi)),r.dispose(),r.depthTexture=S?c:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let I=0;I<w.length;I++){let z=w[I];z.setSize&&z.setSize(v,E),S&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(b,v){if(m||b.toneMapping===so&&w.length===0)return!1;if(y=v,v!==null){let E=v.width,S=v.height;(r.width!==E||r.height!==S)&&this.setSize(E,S)}return M===!1&&b.setRenderTarget(r),g=b.toneMapping,b.toneMapping=so,!0},this.hasRenderPass=function(){return M},this.end=function(b,v){b.toneMapping=g,m=!0;let E=r,S=a;for(let I=0;I<w.length;I++){let z=w[I];z.enabled!==!1&&(z.render(b,S,E,v),z.needsSwap!==!1&&(E=S,S=S===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},$e.getTransfer(p)===nn&&(f.defines.SRGB_TRANSFER="");let I=Z3[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(y),b.render(d,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function Sr(n,t,e){let s=n[0];if(s<=0||s>0)return n;let o=t*e,i=Mp[o];if(i===void 0&&(i=new Float32Array(o),Mp[o]=i),t!==0){s.toArray(i,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(i,a)}return i}function Bn(n,t){if(n.length!==t.length)return!1;for(let e=0,s=n.length;e<s;e++)if(n[e]!==t[e])return!1;return!0}function Nn(n,t){for(let e=0,s=t.length;e<s;e++)n[e]=t[e]}function E0(n,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let s=0;s!==t;++s)e[s]=n.allocateTextureUnit();return e}function Q3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function t5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;n.uniform2fv(this.addr,t),Nn(e,t)}}function e5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Bn(e,t))return;n.uniform3fv(this.addr,t),Nn(e,t)}}function n5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;n.uniform4fv(this.addr,t),Nn(e,t)}}function s5(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(Bn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Nn(e,t)}else{if(Bn(e,s))return;bp.set(s),n.uniformMatrix2fv(this.addr,!1,bp),Nn(e,s)}}function o5(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(Bn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Nn(e,t)}else{if(Bn(e,s))return;wp.set(s),n.uniformMatrix3fv(this.addr,!1,wp),Nn(e,s)}}function i5(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(Bn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Nn(e,t)}else{if(Bn(e,s))return;yp.set(s),n.uniformMatrix4fv(this.addr,!1,yp),Nn(e,s)}}function r5(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function a5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;n.uniform2iv(this.addr,t),Nn(e,t)}}function l5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;n.uniform3iv(this.addr,t),Nn(e,t)}}function c5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;n.uniform4iv(this.addr,t),Nn(e,t)}}function h5(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function f5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;n.uniform2uiv(this.addr,t),Nn(e,t)}}function u5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;n.uniform3uiv(this.addr,t),Nn(e,t)}}function d5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;n.uniform4uiv(this.addr,t),Nn(e,t)}}function y0(n){return n.version===0&&(n.compareFunction=yf,n.needsUpdate=!0),n}function p5(n,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o);let i;this.type===n.SAMPLER_2D_SHADOW?i=y0(Up):i=Op,e.setTexture2D(t||i,o)}function m5(n,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o),e.setTexture3D(t||Xp,o)}function g5(n,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o);let i;this.type===n.SAMPLER_CUBE_SHADOW?i=y0(Vp):i=Yp,e.setTextureCube(t||i,o)}function x5(n,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o),e.setTexture2DArray(t||Wp,o)}function M5(n){switch(n){case 5126:return Q3;case 35664:return t5;case 35665:return e5;case 35666:return n5;case 35674:return s5;case 35675:return o5;case 35676:return i5;case 5124:case 35670:return r5;case 35667:case 35671:return a5;case 35668:case 35672:return l5;case 35669:case 35673:return c5;case 5125:return h5;case 36294:return f5;case 36295:return u5;case 36296:return d5;case 35678:case 36198:case 36298:case 36306:case 35682:return p5;case 35679:case 36299:case 36307:return m5;case 35680:case 36300:case 36308:case 36293:return g5;case 36289:case 36303:case 36311:case 36292:return x5}}function E5(n,t){n.uniform1fv(this.addr,t)}function y5(n,t){let e=Sr(t,this.size,2);n.uniform2fv(this.addr,e)}function w5(n,t){let e=Sr(t,this.size,3);n.uniform3fv(this.addr,e)}function b5(n,t){let e=Sr(t,this.size,4);n.uniform4fv(this.addr,e)}function T5(n,t){let e=Sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function v5(n,t){let e=Sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function S5(n,t){let e=Sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function R5(n,t){n.uniform1iv(this.addr,t)}function _5(n,t){n.uniform2iv(this.addr,t)}function A5(n,t){n.uniform3iv(this.addr,t)}function H5(n,t){n.uniform4iv(this.addr,t)}function C5(n,t){n.uniform1uiv(this.addr,t)}function z5(n,t){n.uniform2uiv(this.addr,t)}function P5(n,t){n.uniform3uiv(this.addr,t)}function I5(n,t){n.uniform4uiv(this.addr,t)}function L5(n,t,e){let s=this.cache,o=t.length,i=E0(e,o);Bn(s,i)||(n.uniform1iv(this.addr,i),Nn(s,i));let r;this.type===n.SAMPLER_2D_SHADOW?r=y0(Up):r=Op;for(let a=0;a!==o;++a)e.setTexture2D(t[a]||r,i[a])}function k5(n,t,e){let s=this.cache,o=t.length,i=E0(e,o);Bn(s,i)||(n.uniform1iv(this.addr,i),Nn(s,i));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||Xp,i[r])}function B5(n,t,e){let s=this.cache,o=t.length,i=E0(e,o);Bn(s,i)||(n.uniform1iv(this.addr,i),Nn(s,i));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=y0(Vp):r=Yp;for(let a=0;a!==o;++a)e.setTextureCube(t[a]||r,i[a])}function N5(n,t,e){let s=this.cache,o=t.length,i=E0(e,o);Bn(s,i)||(n.uniform1iv(this.addr,i),Nn(s,i));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||Wp,i[r])}function D5(n){switch(n){case 5126:return E5;case 35664:return y5;case 35665:return w5;case 35666:return b5;case 35674:return T5;case 35675:return v5;case 35676:return S5;case 5124:case 35670:return R5;case 35667:case 35671:return _5;case 35668:case 35672:return A5;case 35669:case 35673:return H5;case 5125:return C5;case 36294:return z5;case 36295:return P5;case 36296:return I5;case 35678:case 36198:case 36298:case 36306:case 35682:return L5;case 35679:case 36299:case 36307:return k5;case 35680:case 36300:case 36308:case 36293:return B5;case 36289:case 36303:case 36311:case 36292:return N5}}function Tp(n,t){n.seq.push(t),n.map[t.id]=t}function F5(n,t,e){let s=n.name,o=s.length;for(Pf.lastIndex=0;;){let i=Pf.exec(s),r=Pf.lastIndex,a=i[1],l=i[2]==="]",c=i[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){Tp(e,c===void 0?new Lf(a,n,t):new kf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Bf(a),Tp(e,f)),e=f}}}function vp(n,t,e){let s=n.createShader(t);return n.shaderSource(s,e),n.compileShader(s),s}function U5(n,t){let e=n.split(`
`),s=[],o=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let r=o;r<i;r++){let a=r+1;s.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return s.join(`
`)}function V5(n){$e._getMatrix(Sp,$e.workingColorSpace,n);let t=`mat3( ${Sp.elements.map(e=>e.toFixed(4))} )`;switch($e.getTransfer(n)){case ra:return[t,"LinearTransferOETF"];case nn:return[t,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rp(n,t,e){let s=n.getShaderParameter(t,n.COMPILE_STATUS),i=(n.getShaderInfoLog(t)||"").trim();if(s&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+U5(n.getShaderSource(t),a)}else return i}function W5(n,t){let e=V5(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Y5(n,t){let e=X5[t];return e===void 0?(Re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function q5(){$e.getLuminanceCoefficients(g0);let n=g0.x.toFixed(4),t=g0.y.toFixed(4),e=g0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j5(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function $5(n){let t=[];for(let e in n){let s=n[e];s!==!1&&t.push("#define "+e+" "+s)}return t.join(`
`)}function K5(n,t){let e={},s=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){let i=n.getActiveAttrib(t,o),r=i.name,a=1;i.type===n.FLOAT_MAT2&&(a=2),i.type===n.FLOAT_MAT3&&(a=3),i.type===n.FLOAT_MAT4&&(a=4),e[r]={type:i.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Xa(n){return n!==""}function _p(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ap(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Nf(n){return n.replace(Z5,J5)}function J5(n,t){let e=Oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nf(e)}function Hp(n){return n.replace(Q5,tM)}function tM(n,t,e,s){let o="";for(let i=parseInt(t);i<parseInt(e);i++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return o}function Cp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function nM(n){return eM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function oM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function rM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iM[n.combine]||"ENVMAP_BLENDING_NONE"}function aM(n,t,e,s){let o=n.getContext(),i=e.defines,r=e.vertexShader,a=e.fragmentShader,l=nM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=oM(e),f=rM(e),d=j5(e),u=$5(i),p=o.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xa).join(`
`),m.length>0&&(m+=`
`)):(x=[Cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),m=[Cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==so?"#define TONE_MAPPING":"",e.toneMapping!==so?Oe.tonemapping_pars_fragment:"",e.toneMapping!==so?Y5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,W5("linearToOutputTexel",e.outputColorSpace),q5(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xa).join(`
`)),r=Nf(r),r=_p(r,e),r=Ap(r,e),a=Nf(a),a=_p(a,e),a=Ap(a,e),r=Hp(r),a=Hp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+r,w=g+m+a,M=vp(o,o.VERTEX_SHADER,y),b=vp(o,o.FRAGMENT_SHADER,w);o.attachShader(p,M),o.attachShader(p,b),e.index0AttributeName!==void 0?o.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&o.bindAttribLocation(p,0,"position"),o.linkProgram(p);function v(z){if(n.debug.checkShaderErrors){let B=o.getProgramInfoLog(p)||"",F=o.getShaderInfoLog(M)||"",G=o.getShaderInfoLog(b)||"",L=B.trim(),U=F.trim(),J=G.trim(),X=!0,gt=!0;if(o.getProgramParameter(p,o.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,p,M,b);else{let Y=Rp(o,M,"vertex"),K=Rp(o,b,"fragment");ke("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(p,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+L+`
`+Y+`
`+K)}else L!==""?Re("WebGLProgram: Program Info Log:",L):(U===""||J==="")&&(gt=!1);gt&&(z.diagnostics={runnable:X,programLog:L,vertexShader:{log:U,prefix:x},fragmentShader:{log:J,prefix:m}})}o.deleteShader(M),o.deleteShader(b),E=new vr(o,p),S=K5(o,p)}let E;this.getUniforms=function(){return E===void 0&&v(this),E};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=o.getProgramParameter(p,G5)),I},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O5++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}function cM(n){return n===$o||n===Oa||n===Ua}function hM(n,t,e,s,o,i){let r=new ha,a=new Df,l=new Set,c=[],h=new Map,f=s.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(E){return l.add(E),E===0?"uv":`uv${E}`}function p(E,S,I,z,B,F){let G=z.fog,L=B.geometry,U=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,J=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,X=t.get(E.envMap||U,J),gt=d[E.type],Y=s.precision;E.precision!==null&&(Y=s.getMaxPrecision(E.precision),Y!==E.precision&&Re("WebGLProgram.getParameters:",E.precision,"not supported, using",Y,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ht=K!==void 0?K.length:0,xt=0;L.morphAttributes.position!==void 0&&(xt=1),L.morphAttributes.normal!==void 0&&(xt=2),L.morphAttributes.color!==void 0&&(xt=3);let Wt,st,q,dt;if(gt){let jt=io[gt];Wt=jt.vertexShader,st=jt.fragmentShader}else{Wt=E.vertexShader,st=E.fragmentShader;let jt=a.getVertexShaderStage(E),Xe=a.getFragmentShaderStage(E);a.update(E,jt,Xe),q=jt.id,dt=Xe.id}let Et=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),rt=B.isInstancedMesh===!0,$t=B.isBatchedMesh===!0,Dt=!!E.map,Qt=!!E.matcap,de=!!X,Z=de&&X.isPMREMTexture===!0,Rt=!!E.aoMap,At=!!E.lightMap,_t=!!E.bumpMap&&E.wireframe===!1,kt=!!E.normalMap,Ee=!!E.displacementMap,te=!!E.emissiveMap,le=!!E.metalnessMap,ve=!!E.roughnessMap,it=E.anisotropy>0,P=E.clearcoat>0,Xt=E.diffuseRoughness>0,qt=E.dispersion>0,Pe=E.retroreflectivity>0,vt=E.iridescence>0,Fe=E.sheen>0,lt=E.transmission>0,Q=it&&!!E.anisotropyMap,H=P&&!!E.clearcoatMap,R=P&&!!E.clearcoatNormalMap,O=P&&!!E.clearcoatRoughnessMap,k=Xt&&!!E.diffuseRoughnessMap,ft=vt&&!!E.iridescenceMap,Ht=vt&&!!E.iridescenceThicknessMap,Ct=Fe&&!!E.sheenColorMap,et=Fe&&!!E.sheenRoughnessMap,ct=!!E.specularMap,Pt=!!E.specularColorMap,N=!!E.specularIntensityMap,pt=lt&&!!E.transmissionMap,at=lt&&!!E.thicknessMap,Nt=!!E.gradientMap,It=!!E.alphaMap,Lt=E.alphaTest>0,ce=!!E.alphaHash,Ae=!!E.extensions,yt=so;E.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(yt=n.toneMapping);let se=Z?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ne={shaderID:gt,shaderType:E.type,shaderName:E.name,vertexShader:Wt,fragmentShader:st,defines:E.defines,customVertexShaderID:q,customFragmentShaderID:dt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:Y,batching:$t,batchingColor:$t&&B._colorsTexture!==null,instancing:rt,instancingColor:rt&&B.instanceColor!==null,instancingMorph:rt&&B.morphTexture!==null,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Dt,matcap:Qt,envMap:de,envMapMode:de&&X.mapping,envMapPMREM:Z,envMapMaxLod:Z?se.length-1:null,envMapSize:Z?se[0].width:null,aoMap:Rt,lightMap:At,bumpMap:_t,normalMap:kt,displacementMap:Ee,emissiveMap:te,normalMapObjectSpace:kt&&E.normalMapType===jd,normalMapTangentSpace:kt&&E.normalMapType===d0,packedNormalMap:kt&&E.normalMapType===d0&&cM(E.normalMap.format),metalnessMap:le,roughnessMap:ve,anisotropy:it,anisotropyMap:Q,clearcoat:P,clearcoatMap:H,clearcoatNormalMap:R,clearcoatRoughnessMap:O,diffuseRoughness:Xt,diffuseRoughnessMap:k,dispersion:qt,retroreflection:Pe,iridescence:vt,iridescenceMap:ft,iridescenceThicknessMap:Ht,sheen:Fe,sheenColorMap:Ct,sheenRoughnessMap:et,specularMap:ct,specularColorMap:Pt,specularIntensityMap:N,transmission:lt,transmissionMap:pt,thicknessMap:at,gradientMap:Nt,opaque:E.transparent===!1&&E.blending===wr&&E.alphaToCoverage===!1,alphaMap:It,alphaTest:Lt,alphaHash:ce,combine:E.combine,mapUv:Dt&&u(E.map.channel),aoMapUv:Rt&&u(E.aoMap.channel),lightMapUv:At&&u(E.lightMap.channel),bumpMapUv:_t&&u(E.bumpMap.channel),normalMapUv:kt&&u(E.normalMap.channel),displacementMapUv:Ee&&u(E.displacementMap.channel),emissiveMapUv:te&&u(E.emissiveMap.channel),metalnessMapUv:le&&u(E.metalnessMap.channel),roughnessMapUv:ve&&u(E.roughnessMap.channel),anisotropyMapUv:Q&&u(E.anisotropyMap.channel),clearcoatMapUv:H&&u(E.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&u(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:k&&u(E.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&u(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&u(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&u(E.sheenColorMap.channel),sheenRoughnessMapUv:et&&u(E.sheenRoughnessMap.channel),specularMapUv:ct&&u(E.specularMap.channel),specularColorMapUv:Pt&&u(E.specularColorMap.channel),specularIntensityMapUv:N&&u(E.specularIntensityMap.channel),transmissionMapUv:pt&&u(E.transmissionMap.channel),thicknessMapUv:at&&u(E.thicknessMap.channel),alphaMapUv:It&&u(E.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(kt||it),vertexNormals:!!L.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!L.attributes.uv&&(Dt||It),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||L.attributes.normal===void 0&&kt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ot,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:xt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(jt=>jt.texture!==null).length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:Dt&&E.map.isVideoTexture===!0&&$e.getTransfer(E.map.colorSpace)===nn,decodeVideoTextureEmissive:te&&E.emissiveMap.isVideoTexture===!0&&$e.getTransfer(E.emissiveMap.colorSpace)===nn,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ze,flipSided:E.side===Tn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ae&&E.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&E.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function x(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let I in E.defines)S.push(I),S.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(m(S,E),g(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function m(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapPMREM),E.push(S.envMapMaxLod),E.push(S.envMapSize),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.diffuseRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.numSunLights),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numSunLightShadows),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.numLightProbeGrids),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function g(E,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),E.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),E.push(r.mask)}function y(E){let S=d[E.type],I;if(S){let z=io[S];I=hp.clone(z.uniforms)}else I=E.uniforms;return I}function w(E,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new aM(n,S,E,o),c.push(I),h.set(S,I)),I}function M(E){if(--E.usedTimes===0){let S=c.indexOf(E);c[S]=c[c.length-1],c.pop(),h.delete(E.cacheKey),E.destroy()}}function b(E){a.remove(E)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:v}}function fM(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function s(r){n.delete(r)}function o(r,a,l){n.get(r)[a]=l}function i(){n=new WeakMap}return{has:t,get:e,remove:s,update:o,dispose:i}}function uM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function zp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pp(){let n=[],t=0,e=[],s=[],o=[];function i(){t=0,e.length=0,s.length=0,o.length=0}function r(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,x,m,g){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=p,y.materialVariant=r(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,u,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let w=a(d,u,p,x,m,g);p.transmission>0?s.push(w):p.transparent===!0?o.push(w):e.push(w)}function c(d,u,p,x,m,g){let y=a(d,u,p,x,m,g);p.transmission>0?s.unshift(y):p.transparent===!0?o.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||uM),s.length>1&&s.sort(u||zp),o.length>1&&o.sort(u||zp)}function f(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:s,transparent:o,init:i,push:l,unshift:c,finish:f,sort:h}}function dM(){let n=new WeakMap;function t(s,o){let i=n.get(s),r;return i===void 0?(r=new Pp,n.set(s,[r])):o>=i.length?(r=new Pp,i.push(r)):r=i[o],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function pM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Gt};break;case"SpotLight":e={position:new C,direction:new C,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new C,halfWidth:new C,halfHeight:new C};break}return n[t.id]=e,e}}}function mM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function xM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function MM(n){let t=new pM,e=mM(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new C);let o=new C,i=new He,r=new He;function a(c){let h=0,f=0,d=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,y=0,w=0,M=0,b=0,v=0,E=0,S=0,I=0,z=0;c.sort(xM);for(let F=0,G=c.length;F<G;F++){let L=c[F],U=L.color,J=L.intensity,X=L.distance,gt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===$o?gt=L.shadow.map.texture:gt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*J,f+=U.g*J,d+=U.b*J;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(L.sh.coefficients[Y],J);z++}else if(L.isSunLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ht=e.get(L);ht.shadowIntensity=K.intensity,ht.shadowBias=K.bias,ht.shadowNormalBias=K.normalBias,ht.shadowRadius=K.radius,ht.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),s.sunShadow[p]=ht,s.sunShadowMap[p]=gt;let xt=K.getViewportCount();for(let Wt=0;Wt<xt;Wt++)s.sunShadowMatrix[x+Wt]=K.getMatrix(Wt),s.sunShadowCascade[x+Wt]=K._cascadeData[Wt];x+=xt,p++}s.sun[u]=Y,u++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ht=e.get(L);ht.shadowIntensity=K.intensity,ht.shadowBias=K.bias,ht.shadowNormalBias=K.normalBias,ht.shadowRadius=K.radius,ht.shadowMapSize=K.mapSize,s.directionalShadow[m]=ht,s.directionalShadowMap[m]=gt,s.directionalShadowMatrix[m]=L.shadow.matrix,b++}s.directional[m]=Y,m++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(U).multiplyScalar(J),Y.distance=X,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,s.spot[y]=Y;let K=L.shadow;if(L.map&&(s.spotLightMap[S]=L.map,S++,K.updateMatrices(L),L.castShadow&&I++),s.spotLightMatrix[y]=K.matrix,L.castShadow){let ht=e.get(L);ht.shadowIntensity=K.intensity,ht.shadowBias=K.bias,ht.shadowNormalBias=K.normalBias,ht.shadowRadius=K.radius,ht.shadowMapSize=K.mapSize,s.spotShadow[y]=ht,s.spotShadowMap[y]=gt,E++}y++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(U).multiplyScalar(J),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),s.rectArea[w]=Y,w++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let K=L.shadow,ht=e.get(L);ht.shadowIntensity=K.intensity,ht.shadowBias=K.bias,ht.shadowNormalBias=K.normalBias,ht.shadowRadius=K.radius,ht.shadowMapSize=K.mapSize,ht.shadowCameraNear=K.camera.near,ht.shadowCameraFar=K.camera.far,s.pointShadow[g]=ht,s.pointShadowMap[g]=gt,s.pointShadowMatrix[g]=L.shadow.matrix,v++}s.point[g]=Y,g++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(J),Y.groundColor.copy(L.groundColor).multiplyScalar(J),s.hemi[M]=Y,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Jt.LTC_FLOAT_1,s.rectAreaLTC2=Jt.LTC_FLOAT_2):(s.rectAreaLTC1=Jt.LTC_HALF_1,s.rectAreaLTC2=Jt.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=f,s.ambient[2]=d;let B=s.hash;(B.sunLength!==u||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==y||B.rectAreaLength!==w||B.hemiLength!==M||B.numSunShadows!==p||B.numDirectionalShadows!==b||B.numPointShadows!==v||B.numSpotShadows!==E||B.numSpotMaps!==S||B.numLightProbes!==z)&&(s.sun.length=u,s.directional.length=m,s.spot.length=y,s.rectArea.length=w,s.point.length=g,s.hemi.length=M,s.sunShadow.length=p,s.sunShadowMap.length=p,s.sunShadowMatrix.length=x,s.sunShadowCascade.length=x,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.directionalShadowMatrix.length=b,s.pointShadow.length=v,s.pointShadowMap.length=v,s.pointShadowMatrix.length=v,s.spotShadow.length=E,s.spotShadowMap.length=E,s.spotLightMatrix.length=E+S-I,s.spotLightMap.length=S,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=z,B.sunLength=u,B.directionalLength=m,B.pointLength=g,B.spotLength=y,B.rectAreaLength=w,B.hemiLength=M,B.numSunShadows=p,B.numDirectionalShadows=b,B.numPointShadows=v,B.numSpotShadows=E,B.numSpotMaps=S,B.numLightProbes=z,s.version=gM++)}function l(c,h){let f=0,d=0,u=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let M=c[y];if(M.isSunLight){let b=s.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let b=s.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(g),d++}else if(M.isSpotLight){let b=s.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let b=s.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),r.identity(),i.copy(M.matrixWorld),i.premultiply(g),r.extractRotation(i),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),x++}else if(M.isPointLight){let b=s.point[u];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let b=s.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:s}}function Ip(n){let t=new MM(n),e=[],s=[],o=[];function i(f){h.camera=f,e.length=0,s.length=0,o.length=0}function r(f){f.isLightProbeGrid?o.push(f):e.push(f)}function a(f){s.push(f)}function l(){t.setup(e),o.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:s,lightProbeGridArray:o,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function EM(n){let t=new WeakMap;function e(o,i=0){let r=t.get(o),a;return r===void 0?(a=new Ip(n),t.set(o,[a])):i>=r.length?(a=new Ip(n),r.push(a)):a=r[i],a}function s(){t=new WeakMap}return{get:e,dispose:s}}function vM(n,t,e){let s=new Wo,o=new wt,i=new wt,r=new un,a=new Aa,l=new mc,c={},h=e.maxTextureSize,f={[Ro]:Tn,[Tn]:Ro,[ze]:ze},d=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:yM,fragmentShader:wM}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new ne;p.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=La;let g=this.type;this.render=function(v,E,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Sd&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=La);let I=n.getRenderTarget(),z=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ei),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=g!==this.type;G&&E.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=v.length;L<U;L++){let J=v[L],X=J.shadow;if(X===void 0){Re("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;o.copy(X.mapSize);let gt=X.getFrameExtents();o.multiply(gt),i.copy(X.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(i.x=Math.floor(h/gt.x),o.x=i.x*gt.x,X.mapSize.x=i.x),o.y>h&&(i.y=Math.floor(h/gt.y),o.y=i.y*gt.y,X.mapSize.y=i.y));let Y=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||G===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===yr){if(J.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new xs(o.x,o.y,{format:$o,type:Os,minFilter:ss,magFilter:ss,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new vo(o.x,o.y,Gs),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=yo,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gn,X.map.depthTexture.magFilter=Gn}else J.isPointLight?(X.map=new Ya(o.x),X.map.depthTexture=new ma(o.x,Fs)):(X.map=new xs(o.x,o.y),X.map.depthTexture=new vo(o.x,o.y,Fs)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=yo,this.type===La?(X.map.depthTexture.compareFunction=Y?Ef:Mf,X.map.depthTexture.minFilter=ss,X.map.depthTexture.magFilter=ss):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gn,X.map.depthTexture.magFilter=Gn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==o.x||X.map.height!==o.y)&&X.map.setSize(o.x,o.y);let K=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,S);let ht=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let xt=0;xt<K;xt++){let Wt=X.getCamera(xt);if(J.isPointLight){let st=X.camera,q=X.matrix,dt=J.distance||st.far;dt!==st.far&&(st.far=dt,st.updateProjectionMatrix()),Wa.setFromMatrixPosition(J.matrixWorld),st.position.copy(Wa),If.copy(st.position),If.add(bM[xt]),st.up.copy(TM[xt]),st.lookAt(If),st.updateMatrixWorld(),q.makeTranslation(-Wa.x,-Wa.y,-Wa.z),Lp.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Lp,st.coordinateSystem,st.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,xt),n.clear();else{xt===0&&(n.setRenderTarget(X.map),n.clear());let st=X.getViewport(xt);r.set(i.x*st.x,i.y*st.y,i.x*st.z,i.y*st.w),F.viewport(r)}s=X.getFrustum(xt),M(E,S,Wt,J,ht,this.type)}X.isPointLightShadow!==!0&&this.type===yr&&y(X,S),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(I,z,B)};function y(v,E){let S=t.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null?v.mapPass=new xs(o.x,o.y,{format:$o,type:Os}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(E,null,S,d,x,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(E,null,S,u,x,null)}function w(v,E,S,I){let z=null,B=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(B!==void 0)z=B;else if(z=S.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=z.uuid,G=E.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let U=L[G];U===void 0&&(U=z.clone(),L[G]=U,E.addEventListener("dispose",b)),z=U}if(z.visible=E.visible,z.wireframe=E.wireframe,I===yr?z.side=E.shadowSide!==null?E.shadowSide:E.side:z.side=E.shadowSide!==null?E.shadowSide:f[E.side],z.alphaMap=E.alphaMap,z.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,z.map=E.map,z.clipShadows=E.clipShadows,z.clippingPlanes=E.clippingPlanes,z.clipIntersection=E.clipIntersection,z.displacementMap=E.displacementMap,z.displacementScale=E.displacementScale,z.displacementBias=E.displacementBias,z.wireframeLinewidth=E.wireframeLinewidth,z.linewidth=E.linewidth,S.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let F=n.properties.get(z);F.light=S}return z}function M(v,E,S,I,z,B){if(v.visible===!1)return;if(v.layers.test(z)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&B===yr)&&(!v.frustumCulled||v.intersectsFrustum(s))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let L=t.update(v),U=v.material;if(Array.isArray(U)){let J=L.groups;for(let X=0,gt=J.length;X<gt;X++){let Y=J[X],K=U[Y.materialIndex];if(K&&K.visible){let ht=w(v,K,I,B);v.onBeforeShadow(n,v,E,S,L,ht,Y),n.renderBufferDirect(S,null,L,ht,v,Y),v.onAfterShadow(n,v,E,S,L,ht,Y)}}}else if(U.visible){let J=w(v,U,I,B);v.onBeforeShadow(n,v,E,S,L,J,null),n.renderBufferDirect(S,null,L,J,v,null),v.onAfterShadow(n,v,E,S,L,J,null)}}let G=v.children;for(let L=0,U=G.length;L<U;L++)M(G[L],E,S,I,z,B)}function b(v){v.target.removeEventListener("dispose",b);for(let S in c){let I=c[S],z=v.target.uuid;z in I&&(I[z].dispose(),delete I[z])}}}function SM(n,t){function e(){let N=!1,pt=new un,at=null,Nt=new un(0,0,0,0);return{setMask:function(It){at!==It&&!N&&(n.colorMask(It,It,It,It),at=It)},setLocked:function(It){N=It},setClear:function(It,Lt,ce,Ae,yt){yt===!0&&(It*=Ae,Lt*=Ae,ce*=Ae),pt.set(It,Lt,ce,Ae),Nt.equals(pt)===!1&&(n.clearColor(It,Lt,ce,Ae),Nt.copy(pt))},reset:function(){N=!1,at=null,Nt.set(-1,0,0,0)}}}function s(){let N=!1,pt=!1,at=null,Nt=null,It=null;return{setReversed:function(Lt){if(pt!==Lt){let ce=t.get("EXT_clip_control");Lt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),pt=Lt;let Ae=It;It=null,this.setClear(Ae)}},getReversed:function(){return pt},setTest:function(Lt){Lt?ot(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(Lt){at!==Lt&&!N&&(n.depthMask(Lt),at=Lt)},setFunc:function(Lt){if(pt&&(Lt=op[Lt]),Nt!==Lt){switch(Lt){case $l:n.depthFunc(n.NEVER);break;case Kl:n.depthFunc(n.ALWAYS);break;case Zl:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case Jl:n.depthFunc(n.EQUAL);break;case Ql:n.depthFunc(n.GEQUAL);break;case ir:n.depthFunc(n.GREATER);break;case tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=Lt}},setLocked:function(Lt){N=Lt},setClear:function(Lt){It!==Lt&&(It=Lt,pt&&(Lt=1-Lt),n.clearDepth(Lt))},reset:function(){N=!1,at=null,Nt=null,It=null,pt=!1}}}function o(){let N=!1,pt=null,at=null,Nt=null,It=null,Lt=null,ce=null,Ae=null,yt=null;return{setTest:function(se){N||(se?ot(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(se){pt!==se&&!N&&(n.stencilMask(se),pt=se)},setFunc:function(se,Ne,jt){(at!==se||Nt!==Ne||It!==jt)&&(n.stencilFunc(se,Ne,jt),at=se,Nt=Ne,It=jt)},setOp:function(se,Ne,jt){(Lt!==se||ce!==Ne||Ae!==jt)&&(n.stencilOp(se,Ne,jt),Lt=se,ce=Ne,Ae=jt)},setLocked:function(se){N=se},setClear:function(se){yt!==se&&(n.clearStencil(se),yt=se)},reset:function(){N=!1,pt=null,at=null,Nt=null,It=null,Lt=null,ce=null,Ae=null,yt=null}}}let i=new e,r=new s,a=new o,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,w=null,M=null,b=null,v=null,E=null,S=new Gt(0,0,0),I=0,z=!1,B=null,F=null,G=null,L=null,U=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,gt=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=gt>=1):Y.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=gt>=2);let K=null,ht={},xt=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),st=new un().fromArray(xt),q=new un().fromArray(Wt);function dt(N,pt,at,Nt){let It=new Uint8Array(4),Lt=n.createTexture();n.bindTexture(N,Lt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<at;ce++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(pt+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return Lt}let Et={};Et[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),r.setFunc(or),_t(!1),kt($h),ot(n.CULL_FACE),Rt(Ei);function ot(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function rt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function $t(N,pt){return d[N]!==pt?(n.bindFramebuffer(N,pt),d[N]=pt,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=pt),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function Dt(N,pt){let at=p,Nt=!1;if(N){at=u.get(pt),at===void 0&&(at=[],u.set(pt,at));let It=N.textures;if(at.length!==It.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Lt=0,ce=It.length;Lt<ce;Lt++)at[Lt]=n.COLOR_ATTACHMENT0+Lt;at.length=It.length,Nt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(at)}function Qt(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let de={[yi]:n.FUNC_ADD,[_d]:n.FUNC_SUBTRACT,[Ad]:n.FUNC_REVERSE_SUBTRACT};de[Hd]=n.MIN,de[Cd]=n.MAX;let Z={[zd]:n.ZERO,[Pd]:n.ONE,[Id]:n.SRC_COLOR,[Jh]:n.SRC_ALPHA,[Fd]:n.SRC_ALPHA_SATURATE,[Nd]:n.DST_COLOR,[kd]:n.DST_ALPHA,[Ld]:n.ONE_MINUS_SRC_COLOR,[Qh]:n.ONE_MINUS_SRC_ALPHA,[Dd]:n.ONE_MINUS_DST_COLOR,[Bd]:n.ONE_MINUS_DST_ALPHA,[Gd]:n.CONSTANT_COLOR,[Od]:n.ONE_MINUS_CONSTANT_COLOR,[Ud]:n.CONSTANT_ALPHA,[Vd]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(N,pt,at,Nt,It,Lt,ce,Ae,yt,se){if(N===Ei){m===!0&&(rt(n.BLEND),m=!1);return}if(m===!1&&(ot(n.BLEND),m=!0),N!==Rd){if(N!==g||se!==z){if((y!==yi||b!==yi)&&(n.blendEquation(n.FUNC_ADD),y=yi,b=yi),se)switch(N){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case no:n.blendFunc(n.ONE,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ke("WebGLState: Invalid blending: ",N);break}else switch(N){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case no:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kh:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",N);break}w=null,M=null,v=null,E=null,S.set(0,0,0),I=0,g=N,z=se}return}It=It||pt,Lt=Lt||at,ce=ce||Nt,(pt!==y||It!==b)&&(n.blendEquationSeparate(de[pt],de[It]),y=pt,b=It),(at!==w||Nt!==M||Lt!==v||ce!==E)&&(n.blendFuncSeparate(Z[at],Z[Nt],Z[Lt],Z[ce]),w=at,M=Nt,v=Lt,E=ce),(Ae.equals(S)===!1||yt!==I)&&(n.blendColor(Ae.r,Ae.g,Ae.b,yt),S.copy(Ae),I=yt),g=N,z=!1}function At(N,pt){N.side===ze?rt(n.CULL_FACE):ot(n.CULL_FACE);let at=N.side===Tn;pt&&(at=!at),_t(at),N.blending===wr&&N.transparent===!1?Rt(Ei):Rt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),i.setMask(N.colorWrite);let Nt=N.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),te(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function _t(N){B!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),B=N)}function kt(N){N!==Td?(ot(n.CULL_FACE),N!==F&&(N===$h?n.cullFace(n.BACK):N===vd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),F=N}function Ee(N){N!==G&&(X&&n.lineWidth(N),G=N)}function te(N,pt,at){N?(ot(n.POLYGON_OFFSET_FILL),(L!==pt||U!==at)&&(L=pt,U=at,r.getReversed()&&(pt=-pt,at=-at),n.polygonOffset(pt,at))):rt(n.POLYGON_OFFSET_FILL)}function le(N){N?ot(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function ve(N){N===void 0&&(N=n.TEXTURE0+J-1),K!==N&&(n.activeTexture(N),K=N)}function it(N,pt,at){at===void 0&&(K===null?at=n.TEXTURE0+J-1:at=K);let Nt=ht[at];Nt===void 0&&(Nt={type:void 0,texture:void 0},ht[at]=Nt),(Nt.type!==N||Nt.texture!==pt)&&(K!==at&&(n.activeTexture(at),K=at),n.bindTexture(N,pt||Et[N]),Nt.type=N,Nt.texture=pt)}function P(){let N=ht[K];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Xt(){try{n.compressedTexImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function qt(){try{n.compressedTexImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function Pe(){try{n.texSubImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function vt(){try{n.texSubImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function Fe(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function lt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function Q(){try{n.texStorage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function H(){try{n.texStorage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function R(){try{n.texImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function O(){try{n.texImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function k(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function ft(N,pt){f[N]!==pt&&(n.pixelStorei(N,pt),f[N]=pt)}function Ht(N){st.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),st.copy(N))}function Ct(N){q.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),q.copy(N))}function et(N,pt){let at=c.get(pt);at===void 0&&(at=new WeakMap,c.set(pt,at));let Nt=at.get(N);Nt===void 0&&(Nt=n.getUniformBlockIndex(pt,N.name),n.uniformBlockBinding(pt,Nt,Nt),at.set(N,Nt))}function ct(N,pt,at){let It=c.get(pt).get(N);l[It]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,It,at),l[It]=at)}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,ht={},d={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,w=null,M=null,b=null,v=null,E=null,S=new Gt(0,0,0),I=0,z=!1,B=null,F=null,G=null,L=null,U=null,st.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:ot,disable:rt,bindFramebuffer:$t,drawBuffers:Dt,useProgram:Qt,setBlending:Rt,setMaterial:At,setFlipSided:_t,setCullFace:kt,setLineWidth:Ee,setPolygonOffset:te,setScissorTest:le,activeTexture:ve,bindTexture:it,unbindTexture:P,compressedTexImage2D:Xt,compressedTexImage3D:qt,texImage2D:R,texImage3D:O,pixelStorei:ft,getParameter:k,updateUBOMapping:et,uniformBlockBinding:ct,texStorage2D:Q,texStorage3D:H,texSubImage2D:Pe,texSubImage3D:vt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:lt,scissor:Ht,viewport:Ct,reset:Pt}}function RM(n,t,e,s,o,i,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,x=new FinalizationRegistry(H=>p.delete(H)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(H,R){return m?new OffscreenCanvas(H,R):aa("canvas")}function y(H,R,O){let k=1,ft=Q(H);if((ft.width>O||ft.height>O)&&(k=O/Math.max(ft.width,ft.height)),k<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Ht=Math.floor(k*ft.width),Ct=Math.floor(k*ft.height);d===void 0&&(d=g(Ht,Ct));let et=R?g(Ht,Ct):d;return et.width=Ht,et.height=Ct,et.getContext("2d").drawImage(H,0,0,Ht,Ct),Re("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Ht+"x"+Ct+")."),et}else return"data"in H&&Re("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),H;return H}function w(H){return H.generateMipmaps}function M(H){n.generateMipmap(H)}function b(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(H,R,O,k,ft,Ht=!1){if(H!==null){if(n[H]!==void 0)return n[H];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Ct;k&&(Ct=t.get("EXT_texture_norm16"),Ct||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=R;if(R===n.RED&&(O===n.FLOAT&&(et=n.R32F),O===n.HALF_FLOAT&&(et=n.R16F),O===n.UNSIGNED_BYTE&&(et=n.R8),O===n.UNSIGNED_SHORT&&Ct&&(et=Ct.R16_EXT),O===n.SHORT&&Ct&&(et=Ct.R16_SNORM_EXT)),R===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(et=n.R8UI),O===n.UNSIGNED_SHORT&&(et=n.R16UI),O===n.UNSIGNED_INT&&(et=n.R32UI),O===n.BYTE&&(et=n.R8I),O===n.SHORT&&(et=n.R16I),O===n.INT&&(et=n.R32I)),R===n.RG&&(O===n.FLOAT&&(et=n.RG32F),O===n.HALF_FLOAT&&(et=n.RG16F),O===n.UNSIGNED_BYTE&&(et=n.RG8),O===n.UNSIGNED_SHORT&&Ct&&(et=Ct.RG16_EXT),O===n.SHORT&&Ct&&(et=Ct.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(et=n.RG8UI),O===n.UNSIGNED_SHORT&&(et=n.RG16UI),O===n.UNSIGNED_INT&&(et=n.RG32UI),O===n.BYTE&&(et=n.RG8I),O===n.SHORT&&(et=n.RG16I),O===n.INT&&(et=n.RG32I)),R===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(et=n.RGB8UI),O===n.UNSIGNED_SHORT&&(et=n.RGB16UI),O===n.UNSIGNED_INT&&(et=n.RGB32UI),O===n.BYTE&&(et=n.RGB8I),O===n.SHORT&&(et=n.RGB16I),O===n.INT&&(et=n.RGB32I)),R===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),O===n.UNSIGNED_INT&&(et=n.RGBA32UI),O===n.BYTE&&(et=n.RGBA8I),O===n.SHORT&&(et=n.RGBA16I),O===n.INT&&(et=n.RGBA32I)),R===n.RGB&&(O===n.UNSIGNED_SHORT&&Ct&&(et=Ct.RGB16_EXT),O===n.SHORT&&Ct&&(et=Ct.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),R===n.RGBA){let ct=Ht?ra:$e.getTransfer(ft);O===n.FLOAT&&(et=n.RGBA32F),O===n.HALF_FLOAT&&(et=n.RGBA16F),O===n.UNSIGNED_BYTE&&(et=ct===nn?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&Ct&&(et=Ct.RGBA16_EXT),O===n.SHORT&&Ct&&(et=Ct.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function E(H,R){let O;return H?R===null||R===Fs||R===bi?O=n.DEPTH24_STENCIL8:R===Gs?O=n.DEPTH32F_STENCIL8:R===Tr&&(O=n.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Fs||R===bi?O=n.DEPTH_COMPONENT24:R===Gs?O=n.DEPTH_COMPONENT32F:R===Tr&&(O=n.DEPTH_COMPONENT16),O}function S(H,R){return w(H)===!0||H.isFramebufferTexture&&H.minFilter!==Gn&&H.minFilter!==ss?Math.log2(Math.max(R.width,R.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?R.mipmaps.length:1}function I(H){let R=new WeakRef(H);s.get(H).__ref=R,p.add(R),x.register(H,R,R)}function z(H){let R=s.get(H).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function B(H){G(H.target)}function F(H){L(H.target)}function G(H){H.removeEventListener("dispose",B),z(H),J(H),H.isVideoTexture&&h.delete(H),H.isHTMLTexture&&f.delete(H)}function L(H){H.removeEventListener("dispose",F),z(H),gt(H)}function U(){for(let H of p){let R=H.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):G(R))}p.clear(),f.clear()}function J(H){let R=s.get(H);if(R.__webglInit===void 0)return;let O=H.source,k=u.get(O);if(k){let ft=k[R.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&X(H),Object.keys(k).length===0&&u.delete(O)}s.remove(H)}function X(H){let R=s.get(H);n.deleteTexture(R.__webglTexture);let O=H.source,k=u.get(O);delete k[R.__cacheKey],r.memory.textures--}function gt(H){let R=s.get(H);R.__depthDisposeCallback&&R.__depthDisposeCallback();let O=H.depthTexture;if(O&&O.renderTarget===H&&G(O),H.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(R.__webglFramebuffer[ft]))for(let Ht=0;Ht<R.__webglFramebuffer[ft].length;Ht++)n.deleteFramebuffer(R.__webglFramebuffer[ft][Ht]);else n.deleteFramebuffer(R.__webglFramebuffer[ft]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ft])}else{if(Array.isArray(R.__webglFramebuffer))for(let ft=0;ft<R.__webglFramebuffer.length;ft++)n.deleteFramebuffer(R.__webglFramebuffer[ft]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ft=0;ft<R.__webglColorRenderbuffer.length;ft++)R.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ft]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let k=H.textures;for(let ft=0,Ht=k.length;ft<Ht;ft++){let Ct=s.get(k[ft]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),r.memory.textures--),s.remove(k[ft])}s.remove(H)}let Y=0;function K(){Y=0}function ht(){return Y}function xt(H){Y=H}function Wt(){let H=Y;return H>=o.maxTextures&&Re("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+o.maxTextures),Y+=1,H}function st(H){let R=[];return R.push(H.wrapS),R.push(H.wrapT),R.push(H.wrapR||0),R.push(H.magFilter),R.push(H.minFilter),R.push(H.anisotropy),R.push(H.internalFormat),R.push(H.format),R.push(H.type),R.push(H.generateMipmaps),R.push(H.mipmapsAutoUpdate),R.push(H.premultiplyAlpha),R.push(H.flipY),R.push(H.unpackAlignment),R.push(H.colorSpace),R.join()}function q(H,R){let O=s.get(H);if(H.isVideoTexture&&Fe(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&O.__version!==H.version){let k=H.image;if(k===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{At(O,H,R);return}}else H.isExternalTexture&&(O.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+R)}function dt(H,R){let O=s.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&O.__version!==H.version){At(O,H,R);return}else H.isExternalTexture&&(O.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+R)}function Et(H,R){let O=s.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&O.__version!==H.version){At(O,H,R);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+R)}function ot(H,R){let O=s.get(H);if(H.version>0&&O.__version!==H.version){_t(O,H,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+R)}let rt={[Ve]:n.REPEAT,[gs]:n.CLAMP_TO_EDGE,[ec]:n.MIRRORED_REPEAT},$t={[Gn]:n.NEAREST,[Yd]:n.NEAREST_MIPMAP_NEAREST,[Ba]:n.NEAREST_MIPMAP_LINEAR,[ss]:n.LINEAR,[Hc]:n.LINEAR_MIPMAP_NEAREST,[_o]:n.LINEAR_MIPMAP_LINEAR},Dt={[Kd]:n.NEVER,[yf]:n.ALWAYS,[Zd]:n.LESS,[Mf]:n.LEQUAL,[Jd]:n.EQUAL,[Ef]:n.GEQUAL,[Qd]:n.GREATER,[tp]:n.NOTEQUAL};function Qt(H,R){if(R.type===Gs&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ss||R.magFilter===Hc||R.magFilter===Ba||R.magFilter===_o||R.minFilter===ss||R.minFilter===Hc||R.minFilter===Ba||R.minFilter===_o)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,rt[R.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,rt[R.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,rt[R.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,$t[R.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,$t[R.minFilter]),R.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,Dt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gn||R.minFilter!==Ba&&R.minFilter!==_o||R.type===Gs&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function de(H,R){let O=!1;H.__webglInit===void 0&&(H.__webglInit=!0,R.addEventListener("dispose",B),I(R));let k=R.source,ft=u.get(k);ft===void 0&&(ft={},u.set(k,ft));let Ht=st(R);if(Ht!==H.__cacheKey){ft[Ht]===void 0&&(ft[Ht]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),ft[Ht].usedTimes++;let Ct=ft[H.__cacheKey];Ct!==void 0&&(ft[H.__cacheKey].usedTimes--,Ct.usedTimes===0&&X(R)),H.__cacheKey=Ht,H.__webglTexture=ft[Ht].texture}return O}function Z(H,R,O){return Math.floor(Math.floor(H/O)/R)}function Rt(H,R,O,k){let Ht=H.updateRanges;if(Ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,O,k,R.data);else{Ht.sort((N,pt)=>N.start-pt.start);let Ct=0;for(let N=1;N<Ht.length;N++){let pt=Ht[Ct],at=Ht[N],Nt=pt.start+pt.count,It=Z(at.start,R.width,4),Lt=Z(pt.start,R.width,4);at.start<=Nt+1&&It===Lt&&Z(at.start+at.count-1,R.width,4)===It?pt.count=Math.max(pt.count,at.start+at.count-pt.start):(++Ct,Ht[Ct]=at)}Ht.length=Ct+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),ct=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let N=0,pt=Ht.length;N<pt;N++){let at=Ht[N],Nt=Math.floor(at.start/4),It=Math.ceil(at.count/4),Lt=Nt%R.width,ce=Math.floor(Nt/R.width),Ae=It,yt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,ce),e.texSubImage2D(n.TEXTURE_2D,0,Lt,ce,Ae,yt,O,k,R.data)}H.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function At(H,R,O){let k=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(k=n.TEXTURE_3D);let ft=de(H,R),Ht=R.source;e.bindTexture(k,H.__webglTexture,n.TEXTURE0+O);let Ct=s.get(Ht);if(Ht.version!==Ct.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let yt=$e.getPrimaries($e.workingColorSpace),se=R.colorSpace===Ho?null:$e.getPrimaries(R.colorSpace),Ne=R.colorSpace===Ho||yt===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let ct=y(R.image,!1,o.maxTextureSize);ct=lt(R,ct);let Pt=i.convert(R.format,R.colorSpace),N=i.convert(R.type),pt=v(R.internalFormat,Pt,N,R.normalized,R.colorSpace,R.isVideoTexture);Qt(k,R);let at,Nt=R.mipmaps,It=R.isVideoTexture!==!0,Lt=Ct.__version===void 0||ft===!0,ce=Ht.dataReady,Ae=S(R,ct);if(R.isDepthTexture)pt=E(R.format===Ao,R.type),Lt&&(It?e.texStorage2D(n.TEXTURE_2D,1,pt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,pt,ct.width,ct.height,0,Pt,N,null));else if(R.isDataTexture)if(Nt.length>0){It&&Lt&&e.texStorage2D(n.TEXTURE_2D,Ae,pt,Nt[0].width,Nt[0].height);for(let yt=0,se=Nt.length;yt<se;yt++)at=Nt[yt],It?ce&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,at.width,at.height,Pt,N,at.data):e.texImage2D(n.TEXTURE_2D,yt,pt,at.width,at.height,0,Pt,N,at.data);R.generateMipmaps=!1}else It?(Lt&&e.texStorage2D(n.TEXTURE_2D,Ae,pt,ct.width,ct.height),ce&&Rt(R,ct,Pt,N)):e.texImage2D(n.TEXTURE_2D,0,pt,ct.width,ct.height,0,Pt,N,ct.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){It&&Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,pt,Nt[0].width,Nt[0].height,ct.depth);for(let yt=0,se=Nt.length;yt<se;yt++)if(at=Nt[yt],R.format!==Us)if(Pt!==null)if(It){if(ce)if(R.layerUpdates.size>0){let Ne=zf(at.width,at.height,R.format,R.type);for(let jt of R.layerUpdates){let Xe=at.data.subarray(jt*Ne/at.data.BYTES_PER_ELEMENT,(jt+1)*Ne/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,jt,at.width,at.height,1,Pt,Xe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,at.width,at.height,ct.depth,Pt,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,pt,at.width,at.height,ct.depth,0,at.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?ce&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,at.width,at.height,ct.depth,Pt,N,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,pt,at.width,at.height,ct.depth,0,Pt,N,at.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{It&&Lt&&e.texStorage2D(n.TEXTURE_2D,Ae,pt,Nt[0].width,Nt[0].height);for(let yt=0,se=Nt.length;yt<se;yt++)at=Nt[yt],R.format!==Us?Pt!==null?It?ce&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,at.width,at.height,Pt,at.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,pt,at.width,at.height,0,at.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?ce&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,at.width,at.height,Pt,N,at.data):e.texImage2D(n.TEXTURE_2D,yt,pt,at.width,at.height,0,Pt,N,at.data)}else if(R.isDataArrayTexture)if(It){if(Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,pt,ct.width,ct.height,ct.depth),ce)if(R.layerUpdates.size>0){let yt=zf(ct.width,ct.height,R.format,R.type);for(let se of R.layerUpdates){let Ne=ct.data.subarray(se*yt/ct.data.BYTES_PER_ELEMENT,(se+1)*yt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,ct.width,ct.height,1,Pt,N,Ne)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Pt,N,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,pt,ct.width,ct.height,ct.depth,0,Pt,N,ct.data);else if(R.isData3DTexture)It?(Lt&&e.texStorage3D(n.TEXTURE_3D,Ae,pt,ct.width,ct.height,ct.depth),ce&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Pt,N,ct.data)):e.texImage3D(n.TEXTURE_3D,0,pt,ct.width,ct.height,ct.depth,0,Pt,N,ct.data);else if(R.isFramebufferTexture){if(Lt)if(It)e.texStorage2D(n.TEXTURE_2D,Ae,pt,ct.width,ct.height);else{let yt=ct.width,se=ct.height;for(let Ne=0;Ne<Ae;Ne++)e.texImage2D(n.TEXTURE_2D,Ne,pt,yt,se,0,Pt,N,null),yt>>=1,se>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let yt=n.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),ct.parentNode!==yt){yt.appendChild(ct),f.add(R),yt.onpaint=se=>{let Ne=se.changedElements;for(let jt of f)Ne.includes(jt.image)&&(jt.needsUpdate=!0)},yt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ct);else{let Ne=n.RGBA,jt=n.RGBA,Xe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ne,jt,Xe,ct)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(It&&Lt){let yt=Q(Nt[0]);e.texStorage2D(n.TEXTURE_2D,Ae,pt,yt.width,yt.height)}for(let yt=0,se=Nt.length;yt<se;yt++)at=Nt[yt],It?ce&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Pt,N,at):e.texImage2D(n.TEXTURE_2D,yt,pt,Pt,N,at);R.generateMipmaps=!1}else if(It){if(Lt){let yt=Q(ct);e.texStorage2D(n.TEXTURE_2D,Ae,pt,yt.width,yt.height)}ce&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,N,ct)}else e.texImage2D(n.TEXTURE_2D,0,pt,Pt,N,ct);w(R)&&R.mipmapsAutoUpdate===!0&&M(k),Ct.__version=Ht.version,R.onUpdate&&R.onUpdate(R)}H.__version=R.version}function _t(H,R,O){if(R.image.length!==6)return;let k=de(H,R),ft=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+O);let Ht=s.get(ft);if(ft.version!==Ht.__version||k===!0){e.activeTexture(n.TEXTURE0+O);let Ct=$e.getPrimaries($e.workingColorSpace),et=R.colorSpace===Ho?null:$e.getPrimaries(R.colorSpace),ct=R.colorSpace===Ho||Ct===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Pt=R.isCompressedTexture||R.image[0].isCompressedTexture,N=R.image[0]&&R.image[0].isDataTexture,pt=[];for(let jt=0;jt<6;jt++)!Pt&&!N?pt[jt]=y(R.image[jt],!0,o.maxCubemapSize):pt[jt]=N?R.image[jt].image:R.image[jt],pt[jt]=lt(R,pt[jt]);let at=pt[0],Nt=i.convert(R.format,R.colorSpace),It=i.convert(R.type),Lt=v(R.internalFormat,Nt,It,R.normalized,R.colorSpace),ce=R.isVideoTexture!==!0,Ae=Ht.__version===void 0||k===!0,yt=ft.dataReady,se=S(R,at);Qt(n.TEXTURE_CUBE_MAP,R);let Ne;if(R.isDepthTexture){if(Lt=E(R.format===Ao,R.type),Ae)if(ce)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Lt,at.width,at.height);else for(let jt=0;jt<6;jt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Lt,at.width,at.height,0,Nt,It,null)}else if(Pt){ce&&Ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,se,Lt,at.width,at.height);for(let jt=0;jt<6;jt++){Ne=pt[jt].mipmaps;for(let Xe=0;Xe<Ne.length;Xe++){let xn=Ne[Xe];R.format!==Us?Nt!==null?ce?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe,0,0,xn.width,xn.height,Nt,xn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe,Lt,xn.width,xn.height,0,xn.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe,0,0,xn.width,xn.height,Nt,It,xn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe,Lt,xn.width,xn.height,0,Nt,It,xn.data)}}}else{if(Ne=R.mipmaps,ce&&Ae){Ne.length>0&&se++;let jt=Q(pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,se,Lt,jt.width,jt.height)}for(let jt=0;jt<6;jt++)if(N){ce?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,pt[jt].width,pt[jt].height,Nt,It,pt[jt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Lt,pt[jt].width,pt[jt].height,0,Nt,It,pt[jt].data);for(let Xe=0;Xe<Ne.length;Xe++){let cs=Ne[Xe].image[jt].image;ce?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe+1,0,0,cs.width,cs.height,Nt,It,cs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe+1,Lt,cs.width,cs.height,0,Nt,It,cs.data)}}else{ce?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,Nt,It,pt[jt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Lt,Nt,It,pt[jt]);for(let Xe=0;Xe<Ne.length;Xe++){let xn=Ne[Xe];ce?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe+1,0,0,Nt,It,xn.image[jt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe+1,Lt,Nt,It,xn.image[jt])}}}w(R)&&R.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Ht.__version=ft.version,R.onUpdate&&R.onUpdate(R)}H.__version=R.version}function kt(H,R,O,k,ft,Ht){let Ct=i.convert(O.format,O.colorSpace),et=i.convert(O.type),ct=v(O.internalFormat,Ct,et,O.normalized,O.colorSpace),Pt=s.get(R),N=s.get(O);if(N.__renderTarget=R,!Pt.__hasExternalTextures){let pt=Math.max(1,R.width>>Ht),at=Math.max(1,R.height>>Ht);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,Ht,ct,pt,at,R.depth,0,Ct,et,null):e.texImage2D(ft,Ht,ct,pt,at,0,Ct,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),vt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,ft,N.__webglTexture,0,Pe(R)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,ft,N.__webglTexture,Ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(H,R,O){if(n.bindRenderbuffer(n.RENDERBUFFER,H),R.depthBuffer){let k=R.depthTexture,ft=k&&k.isDepthTexture?k.type:null,Ht=E(R.stencilBuffer,ft),Ct=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(R),Ht,R.width,R.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(R),Ht,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ht,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,H)}else{let k=R.textures;for(let ft=0;ft<k.length;ft++){let Ht=k[ft],Ct=i.convert(Ht.format,Ht.colorSpace),et=i.convert(Ht.type),ct=v(Ht.internalFormat,Ct,et,Ht.normalized,Ht.colorSpace);vt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(R),ct,R.width,R.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(R),ct,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ct,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(H,R,O){let k=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=s.get(R.depthTexture);ft.__renderTarget=R;let Ht=k?R.depthTexture.image[0]:R.depthTexture.image;(!ft.__webglTexture||Ht.width!==R.width||Ht.height!==R.height)&&(Ht.width=R.width,Ht.height=R.height,R.depthTexture.needsUpdate=!0),k?ot(R.depthTexture,0):q(R.depthTexture,0);let Ct=ft.__webglTexture,et=Pe(R),ct=k?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,Pt=R.depthTexture.format===Ao?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===yo)vt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,ct,Ct,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,ct,Ct,0);else if(R.depthTexture.format===Ao)vt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,ct,Ct,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,ct,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(H){let R=s.get(H),O=H.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==H.depthTexture){let k=H.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),k){let ft=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,k.removeEventListener("dispose",ft)};k.addEventListener("dispose",ft),R.__depthDisposeCallback=ft}R.__boundDepthTexture=k}if(H.depthTexture&&!R.__autoAllocateDepthBuffer)if(O)for(let k=0;k<6;k++)te(R.__webglFramebuffer[k],H,k);else H.texture.mipmaps.length>0?te(R.__webglFramebuffer[0],H,0):te(R.__webglFramebuffer,H,0);else if(O){R.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[k]),R.__webglDepthbuffer[k]===void 0)R.__webglDepthbuffer[k]=n.createRenderbuffer(),Ee(R.__webglDepthbuffer[k],H,!1);else{let ft=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=R.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,Ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Ht)}}else if(H.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Ee(R.__webglDepthbuffer,H,!1);else{let ft=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(H,R,O){let k=s.get(H);R!==void 0&&kt(k.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&le(H)}function it(H){let R=H.texture,O=s.get(H),k=s.get(R);H.addEventListener("dispose",F),I(H);let ft=H.textures,Ht=H.isWebGLCubeRenderTarget===!0,Ct=ft.length>1;if(Ct||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=R.version,r.memory.textures++),Ht){O.__webglFramebuffer=[];for(let et=0;et<6;et++)if(R.mipmaps.length>0){O.__webglFramebuffer[et]=[];for(let ct=0;ct<R.mipmaps.length;ct++)O.__webglFramebuffer[et][ct]=n.createFramebuffer()}else O.__webglFramebuffer[et]=n.createFramebuffer()}else{if(R.mipmaps.length>0){O.__webglFramebuffer=[];for(let et=0;et<R.mipmaps.length;et++)O.__webglFramebuffer[et]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let et=0,ct=ft.length;et<ct;et++){let Pt=s.get(ft[et]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),r.memory.textures++)}if(H.samples>0&&vt(H)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let et=0;et<ft.length;et++){let ct=ft[et];O.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[et]);let Pt=i.convert(ct.format,ct.colorSpace),N=i.convert(ct.type),pt=v(ct.internalFormat,Pt,N,ct.normalized,ct.colorSpace,H.isXRRenderTarget===!0),at=Pe(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,pt,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,O.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(O.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ht){e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),Qt(n.TEXTURE_CUBE_MAP,R);for(let et=0;et<6;et++)if(R.mipmaps.length>0)for(let ct=0;ct<R.mipmaps.length;ct++)kt(O.__webglFramebuffer[et][ct],H,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,ct);else kt(O.__webglFramebuffer[et],H,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);w(R)?M(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let et=0,ct=ft.length;et<ct;et++){let Pt=ft[et],N=s.get(Pt),pt=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(pt=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,N.__webglTexture),Qt(pt,Pt),kt(O.__webglFramebuffer,H,Pt,n.COLOR_ATTACHMENT0+et,pt,0),w(Pt)&&M(pt)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(et=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,k.__webglTexture),Qt(et,R),R.mipmaps.length>0)for(let ct=0;ct<R.mipmaps.length;ct++)kt(O.__webglFramebuffer[ct],H,R,n.COLOR_ATTACHMENT0,et,ct);else kt(O.__webglFramebuffer,H,R,n.COLOR_ATTACHMENT0,et,0);w(R)?M(et):R.mipmaps.length>0&&n.texParameteri(et,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}H.depthBuffer&&le(H)}function P(H){let R=H.textures;for(let O=0,k=R.length;O<k;O++){let ft=R[O];if(w(ft)&&ft.mipmapsAutoUpdate===!0){let Ht=b(H),Ct=s.get(ft).__webglTexture;e.bindTexture(Ht,Ct),M(Ht),e.unbindTexture()}}}let Xt=[];function qt(H){if(H.samples>0){if(vt(H)===!1){let R=H.textures,O=H.width,k=H.height,ft=n.COLOR_BUFFER_BIT,Ht=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=s.get(H),et=R.length>1;if(et)for(let Pt=0;Pt<R.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Pt=0;Pt<R.length;Pt++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Pt]);let N=s.get(R[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,O,k,0,0,O,k,ft,n.NEAREST),l===!0&&(Xt.length=0,Xt.push(n.COLOR_ATTACHMENT0+Pt),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&Xt.push(Ht),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let Pt=0;Pt<R.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Pt]);let N=s.get(R[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&l){let R=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Pe(H){return Math.min(o.maxSamples,H.samples)}function vt(H){let R=s.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Fe(H){let R=r.render.frame;h.get(H)!==R&&(h.set(H,R),H.update())}function lt(H,R){let O=H.colorSpace,k=H.format,ft=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||O!==ia&&O!==Ho&&($e.getTransfer(O)===nn?(k!==Us||ft!==us)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",O)),R}function Q(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=K,this.getTextureUnits=ht,this.setTextureUnits=xt,this.setTexture2D=q,this.setTexture2DArray=dt,this.setTexture3D=Et,this.setTextureCube=ot,this.rebindTextures=ve,this.setupRenderTarget=it,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=vt,this.dispose=U}function _M(n,t){function e(s,o=Ho){let i,r=$e.getTransfer(o);if(s===us)return n.UNSIGNED_BYTE;if(s===zc)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(s===ff)return n.UNSIGNED_INT_5_9_9_9_REV;if(s===uf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(s===cf)return n.BYTE;if(s===hf)return n.SHORT;if(s===Tr)return n.UNSIGNED_SHORT;if(s===Cc)return n.INT;if(s===Fs)return n.UNSIGNED_INT;if(s===Gs)return n.FLOAT;if(s===Os)return n.HALF_FLOAT;if(s===df)return n.ALPHA;if(s===pf)return n.RGB;if(s===Us)return n.RGBA;if(s===yo)return n.DEPTH_COMPONENT;if(s===Ao)return n.DEPTH_STENCIL;if(s===mf)return n.RED;if(s===Ic)return n.RED_INTEGER;if(s===$o)return n.RG;if(s===Lc)return n.RG_INTEGER;if(s===kc)return n.RGBA_INTEGER;if(s===Na||s===Da||s===Fa||s===Ga)if(r===nn)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(s===Na)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Da)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Fa)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ga)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(s===Na)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Da)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Fa)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ga)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Bc||s===Nc||s===Dc||s===Fc)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(s===Bc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Nc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Dc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Fc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Gc||s===Oc||s===Uc||s===Vc||s===Wc||s===Oa||s===Xc)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(s===Gc||s===Oc)return r===nn?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(s===Uc)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(s===Vc)return i.COMPRESSED_R11_EAC;if(s===Wc)return i.COMPRESSED_SIGNED_R11_EAC;if(s===Oa)return i.COMPRESSED_RG11_EAC;if(s===Xc)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Yc||s===qc||s===jc||s===$c||s===Kc||s===Zc||s===Jc||s===Qc||s===t0||s===e0||s===n0||s===s0||s===o0||s===i0)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(s===Yc)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===qc)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===jc)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===$c)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Kc)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Zc)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Jc)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Qc)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===t0)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===e0)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===n0)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===s0)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===o0)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===i0)return r===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===r0||s===a0||s===l0)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(s===r0)return r===nn?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===a0)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===l0)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===c0||s===h0||s===Ua||s===f0)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(s===c0)return i.COMPRESSED_RED_RGTC1_EXT;if(s===h0)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ua)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===f0)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===bi?n.UNSIGNED_INT_24_8:n[s]!==void 0?n[s]:null}return{convert:e}}function zM(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function s(m,g){g.color.getRGB(m.fogColor.value,Af(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function o(m,g,y,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?i(m,g):g.isMeshLambertMaterial?(i(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(i(m,g),f(m,g)):g.isMeshPhongMaterial?(i(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(i(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,M)):g.isMeshMatcapMaterial?(i(m,g),p(m,g)):g.isMeshDepthMaterial?i(m,g):g.isMeshDistanceMaterial?(i(m,g),x(m,g)):g.isMeshNormalMaterial?i(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function i(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,M=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(CM.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function PM(n,t,e,s){let o={},i={};function r(y,w){let M=w.program;s.uniformBlockBinding(y,M,o[y.id])}function a(y,w){let M=o[y.id];M===void 0&&(p(y),M=l(y),o[y.id]=M,y.addEventListener("dispose",m));let b=w.program;s.updateUBOMapping(y,b);let v=t.render.frame;i[y.id]!==v&&(c(y),i[y.id]=v)}function l(y){let w=n.createBuffer(),M=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,b),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=o[y.id],M=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let v=0,E=M.length;v<E;v++){let S=M[v];if(Array.isArray(S))for(let I=0,z=S.length;I<z;I++)h(S[I],v,I,b);else h(S,v,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,w,M,b){if(d(y,w,M,b)===!0){let v=y.__offset,E=y.value;if(Array.isArray(E)){let S=0;for(let I=0;I<E.length;I++){let z=E[I],B=x(z,!0);f(z,y.__data,S),S+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(E,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function f(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function d(y,w,M,b){let v=y.value,E=w+"_"+M;if(Array.isArray(v)){b[E]===void 0&&(b[E]=[]);let S=b[E],I=!1;for(let z=0;z<v.length;z++)u(v[z],S,z)===!0&&(I=!0);return I}return u(v,b,E)}function u(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let b=w[M];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let w=y.uniforms,M=0,b=16;for(let E=0,S=w.length;E<S;E++){let I=Array.isArray(w[E])?w[E]:[w[E]];for(let z=0,B=I.length;z<B;z++){let F=I[z],G=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(w[E])||Array.isArray(F.value),U=M;for(let X=0,gt=G.length;X<gt;X++){let Y=G[X],K=x(Y,L),ht=M%b,xt=ht%K.boundary,Wt=ht+xt;M+=xt,Wt!==0&&b-Wt<K.storage&&(M+=b-Wt),X===0&&(U=M),M+=K.storage}let J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((M-U)/Float32Array.BYTES_PER_ELEMENT),F.__offset=U}}let v=M%b;return v>0&&(M+=b-v),y.__size=M,y.__cache={},this}function x(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let w=y.target;w.removeEventListener("dispose",m),n.deleteBuffer(o[w.id]),delete o[w.id],delete i[w.id]}function g(){for(let y in o)n.deleteBuffer(o[y]);o={},i={}}return{bind:r,update:a,dispose:g}}function LM(){return oo===null&&(oo=new rc(IM,16,16,$o,Os),oo.name="DFG_LUT",oo.minFilter=ss,oo.magFilter=ss,oo.wrapS=gs,oo.wrapT=gs,oo.generateMipmaps=!1,oo.needsUpdate=!0),oo}var Z2,J2,Q2,tg,eg,ng,sg,og,ig,rg,ag,lg,cg,hg,fg,ug,dg,pg,mg,gg,xg,Mg,Eg,yg,wg,bg,Tg,vg,Sg,Rg,_g,Ag,Hg,Cg,zg,Pg,Ig,Lg,kg,Bg,Ng,Dg,Fg,Gg,Og,Ug,Vg,Wg,Xg,Yg,qg,jg,$g,Kg,Zg,Jg,Qg,tx,ex,nx,sx,ox,ix,rx,ax,lx,cx,hx,fx,ux,dx,px,mx,gx,xx,Mx,Ex,yx,wx,bx,Tx,vx,Sx,Rx,_x,Ax,Hx,Cx,zx,Px,Ix,Lx,kx,Bx,Nx,Dx,Fx,Gx,Ox,Ux,Vx,Wx,Xx,Yx,qx,jx,$x,Kx,Zx,Jx,Qx,t3,e3,n3,s3,o3,i3,r3,a3,l3,c3,h3,f3,u3,d3,p3,m3,g3,x3,M3,E3,y3,w3,b3,T3,v3,S3,R3,_3,A3,H3,Oe,Jt,io,m0,C3,Dp,Ya,pp,B3,N3,Fp,Gp,D3,F3,G3,x0,Z3,Op,Up,Vp,Wp,Xp,Yp,Mp,Ep,yp,wp,bp,Lf,kf,Bf,Pf,vr,G5,O5,Sp,X5,g0,Z5,Q5,eM,sM,iM,lM,Df,Ff,gM,yM,wM,bM,TM,Lp,Wa,If,AM,HM,Gf,Of,CM,qp,IM,oo,M0,ge=uh(()=>{Va();Va();Z2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J2=`#ifdef USE_ALPHAHASH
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
#endif`,Q2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Ug=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,jg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$g=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ex=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,kx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zx=`uniform sampler2D t2D;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n3=`#include <common>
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
}`,s3=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,o3=`#define DISTANCE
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
}`,i3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,r3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l3=`uniform float scale;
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
}`,c3=`uniform vec3 diffuse;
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
}`,h3=`#include <common>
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
}`,f3=`uniform vec3 diffuse;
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
}`,u3=`#define LAMBERT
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
}`,d3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,p3=`#define MATCAP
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
}`,m3=`#define MATCAP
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
}`,g3=`#define NORMAL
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
}`,x3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,M3=`#define PHONG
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
}`,E3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,y3=`#define STANDARD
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
}`,w3=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,b3=`#define TOON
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
}`,T3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,v3=`uniform float size;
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
}`,S3=`uniform vec3 diffuse;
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
}`,R3=`#include <common>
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
}`,_3=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,A3=`uniform float rotation;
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
}`,H3=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Z2,alphahash_pars_fragment:J2,alphamap_fragment:Q2,alphamap_pars_fragment:tg,alphatest_fragment:eg,alphatest_pars_fragment:ng,aomap_fragment:sg,aomap_pars_fragment:og,batching_pars_vertex:ig,batching_vertex:rg,begin_vertex:ag,beginnormal_vertex:lg,bsdfs:cg,iridescence_fragment:hg,bumpmap_pars_fragment:fg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:xg,color_pars_vertex:Mg,color_vertex:Eg,common:yg,defaultnormal_vertex:wg,displacementmap_pars_vertex:bg,displacementmap_vertex:Tg,emissivemap_fragment:vg,emissivemap_pars_fragment:Sg,colorspace_fragment:Rg,colorspace_pars_fragment:_g,envmap_fragment:Ag,envmap_common_pars_fragment:Hg,envmap_pars_fragment:Cg,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Ug,envmap_vertex:Pg,fog_vertex:Ig,fog_pars_vertex:Lg,fog_fragment:kg,fog_pars_fragment:Bg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Dg,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Og,lights_toon_fragment:Vg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:Yg,lights_physical_fragment:qg,lights_physical_pars_fragment:jg,lights_fragment_begin:$g,lights_fragment_maps:Kg,lights_fragment_end:Zg,lightprobes_pars_fragment:Jg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:nx,map_fragment:sx,map_pars_fragment:ox,map_particle_fragment:ix,map_particle_pars_fragment:rx,metalnessmap_fragment:ax,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:hx,morphnormal_vertex:fx,morphtarget_pars_vertex:ux,morphtarget_vertex:dx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:Mx,normalmap_pars_fragment:Ex,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Tx,opaque_fragment:vx,packing:Sx,premultiplied_alpha_fragment:Rx,project_vertex:_x,dithering_fragment:Ax,dithering_pars_fragment:Hx,roughnessmap_fragment:Cx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:Px,shadowmap_pars_vertex:Ix,shadowmap_vertex:Lx,shadowmask_pars_fragment:kx,skinbase_vertex:Bx,skinning_pars_vertex:Nx,skinning_vertex:Dx,skinnormal_vertex:Fx,specularmap_fragment:Gx,specularmap_pars_fragment:Ox,tonemapping_fragment:Ux,tonemapping_pars_fragment:Vx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:Yx,uv_pars_vertex:qx,uv_vertex:jx,worldpos_vertex:$x,background_vert:Kx,background_frag:Zx,backgroundCube_vert:Jx,backgroundCube_frag:Qx,cube_vert:t3,cube_frag:e3,depth_vert:n3,depth_frag:s3,distance_vert:o3,distance_frag:i3,equirect_vert:r3,equirect_frag:a3,linedashed_vert:l3,linedashed_frag:c3,meshbasic_vert:h3,meshbasic_frag:f3,meshlambert_vert:u3,meshlambert_frag:d3,meshmatcap_vert:p3,meshmatcap_frag:m3,meshnormal_vert:g3,meshnormal_frag:x3,meshphong_vert:M3,meshphong_frag:E3,meshphysical_vert:y3,meshphysical_frag:w3,meshtoon_vert:b3,meshtoon_frag:T3,points_vert:v3,points_frag:S3,shadow_vert:R3,shadow_frag:_3,sprite_vert:A3,sprite_frag:H3},Jt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},io={basic:{uniforms:Kn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Kn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Kn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Kn([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Kn([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Kn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Kn([Jt.points,Jt.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Kn([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Kn([Jt.common,Jt.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Kn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Kn([Jt.sprite,Jt.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Kn([Jt.common,Jt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Kn([Jt.lights,Jt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};io.physical={uniforms:Kn([io.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};m0={r:0,b:0,g:0},C3=new He,Dp=new Be;Dp.set(-1,0,0,0,1,0,0,0,1);Ya=class extends xs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new pa(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new W(5,5,5),i=new is({name:"CubemapFromEquirect",uniforms:Ti(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Tn,blending:Ei});i.uniforms.tEquirect.value=e;let r=new _(o,i),a=e.minFilter;return e.minFilter===_o&&(e.minFilter=ss),new Er(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,s=!0,o=!0){let i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,s,o);t.setRenderTarget(i)}},pp=256,B3=3,N3=20,Fp=256,Gp=16,D3=3,F3=new C,G3=new Gt,x0=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Er(1,10,null),this._boxMesh=new _(new W(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,s=.1,o=100,i={}){let{size:r=256,position:a=F3}=i,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(G3));let m=new Er(s,o,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pp,vf(t))}_fromTexture(t,e){t.mapping===wi||t.mapping===br?this._setSize(t.image.length===0?pp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let s=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){let t=this._cubeSize,e=mp(t,!1,!1),s=Math.log2(t)-B3;for(let o=0;o<=s;o++)e.texture.mipmaps.push({width:t>>o,height:t>>o});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==e||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=mp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,s){let o=this._boxMesh,i=this._cubeCamera;o.material=s,i.renderTarget=t,i.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),i.update(this._renderer,o),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===wi||t.mapping===br?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=O3(),this._integrationMaterial=U3());let e=this._cubeSize,s=t.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;let i=this._integrationMaterial.uniforms;i.envMap.value=this._sourceTarget.texture,i.sourceLod.value=Math.log2(e/Gp);for(let r=0;r<=s;r++){let a=n.lodToRoughness(r,s);if(r>s-D3)i.roughness.value=a,this._renderCube(t,r,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Fp*Math.pow(a,4)))+.5:0;o.roughness.value=a,o.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=V3());let s=this._blurMaterial,o=s.uniforms,i=this._sourceTarget;o.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,o.envMap.value=i.texture,this._renderCube(t,0,s),o.envMap.value=t.texture,this._renderCube(i,0,s)}};Z3={[ef]:"LINEAR_TONE_MAPPING",[nf]:"REINHARD_TONE_MAPPING",[sf]:"CINEON_TONE_MAPPING",[ka]:"ACES_FILMIC_TONE_MAPPING",[rf]:"AGX_TONE_MAPPING",[af]:"NEUTRAL_TONE_MAPPING",[of]:"CUSTOM_TONE_MAPPING"};Op=new os,Up=new vo(1,1),Vp=new ma(1),Wp=new ca,Xp=new ic,Yp=new pa,Mp=[],Ep=[],yp=new Float32Array(16),wp=new Float32Array(9),bp=new Float32Array(4);Lf=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.setValue=M5(e.type)}},kf=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D5(e.type)}},Bf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,s){let o=this.seq;for(let i=0,r=o.length;i!==r;++i){let a=o[i];a.setValue(t,e[a.id],s)}}},Pf=/(\w+)(\])?(\[|\.)?/g;vr=class{constructor(t,e){this.seq=[],this.map={};let s=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<s;++r){let a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);F5(a,l,this)}let o=[],i=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?o.push(r):i.push(r);o.length>0&&(this.seq=o.concat(i))}setValue(t,e,s,o){let i=this.map[e];i!==void 0&&i.setValue(t,s,o)}setOptional(t,e,s){let o=e[s];o!==void 0&&this.setValue(t,s,o)}static upload(t,e,s,o){for(let i=0,r=e.length;i!==r;++i){let a=e[i],l=s[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){let s=[];for(let o=0,i=t.length;o!==i;++o){let r=t[o];r.id in e&&s.push(r)}return s}};G5=37297,O5=0;Sp=new Be;X5={[ef]:"Linear",[nf]:"Reinhard",[sf]:"Cineon",[ka]:"ACESFilmic",[rf]:"AgX",[af]:"Neutral",[of]:"Custom"};g0=new C;Z5=/^[ \t]*#include +<([\w\d./]+)>/gm;Q5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;eM={[La]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};sM={[br]:"ENVMAP_MODE_REFRACTION"};iM={[tf]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};lM=0,Df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,s){let o=this._getShaderCacheForMaterial(t);return o.has(e)===!1&&(o.add(e),e.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let s of e)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,s=e.get(t);return s===void 0&&(s=new Set,e.set(t,s)),s}_getShaderStage(t){let e=this.shaderCache,s=e.get(t);return s===void 0&&(s=new Ff(t),e.set(t,s)),s}},Ff=class{constructor(t){this.id=lM++,this.code=t,this.usedTimes=0}};gM=0;yM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],TM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Lp=new He,Wa=new C,If=new C;AM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HM=`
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

}`,Gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let s=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,s=new is({vertexShader:AM,fragmentShader:HM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _(new ue(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Of=class extends eo{constructor(t,e){super();let s=this,o=null,i=1,r=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new Gf,g={},y=e.getContextAttributes(),w=null,M=null,b=[],v=[],E=new wt,S=null,I=null,z=new jn;z.viewport=new un;let B=new jn;B.viewport=new un;let F=[z,B],G=new Rc,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let q=b[st];return q===void 0&&(q=new hr,b[st]=q),q.getTargetRaySpace()},this.getControllerGrip=function(st){let q=b[st];return q===void 0&&(q=new hr,b[st]=q),q.getGripSpace()},this.getHand=function(st){let q=b[st];return q===void 0&&(q=new hr,b[st]=q),q.getHandSpace()};function J(st){let q=v.indexOf(st.inputSource);if(q===-1)return;let dt=b[q];dt!==void 0&&(dt.update(st.inputSource,st.frame,c||r),dt.dispatchEvent({type:st.type,data:st.inputSource}))}function X(){o.removeEventListener("select",J),o.removeEventListener("selectstart",J),o.removeEventListener("selectend",J),o.removeEventListener("squeeze",J),o.removeEventListener("squeezestart",J),o.removeEventListener("squeezeend",J),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",gt);for(let st=0;st<b.length;st++){let q=v[st];q!==null&&(v[st]=null,b[st].disconnect(q))}L=null,U=null,m.reset();for(let st in g)delete g[st];if(t.setRenderTarget(w),u=null,d=null,f=null,o=null,M=null,Wt.stop(),s.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),I!==null){let st=I.camera;st.fov=I.fov,st.zoom=I.zoom,st.updateProjectionMatrix(),I=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){i=st,s.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,s.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(o,e)),f},this.getFrame=function(){return p},this.getSession=function(){return o},this.setSession=async function(st){if(o=st,o!==null){if(w=t.getRenderTarget(),o.addEventListener("select",J),o.addEventListener("selectstart",J),o.addEventListener("selectend",J),o.addEventListener("squeeze",J),o.addEventListener("squeezestart",J),o.addEventListener("squeezeend",J),o.addEventListener("end",X),o.addEventListener("inputsourceschange",gt),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Et=null,ot=null;y.depth&&(ot=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?Ao:yo,Et=y.stencil?bi:Fs);let rt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:i};f=this.getBinding(),d=f.createProjectionLayer(rt),o.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new xs(d.textureWidth,d.textureHeight,{format:Us,type:us,depthTexture:new vo(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};u=new XRWebGLLayer(o,e,dt),o.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new xs(u.framebufferWidth,u.framebufferHeight,{format:Us,type:us,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),Wt.setContext(o),Wt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function gt(st){for(let q=0;q<st.removed.length;q++){let dt=st.removed[q],Et=v.indexOf(dt);Et>=0&&(v[Et]=null,b[Et].disconnect(dt))}for(let q=0;q<st.added.length;q++){let dt=st.added[q],Et=v.indexOf(dt);if(Et===-1){for(let rt=0;rt<b.length;rt++)if(rt>=v.length){v.push(dt),Et=rt;break}else if(v[rt]===null){v[rt]=dt,Et=rt;break}if(Et===-1)break}let ot=b[Et];ot&&ot.connect(dt)}}function Y(st,q){q===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(q.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(o===null)return;let q=st.near,dt=st.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),G.near=B.near=z.near=q,G.far=B.far=z.far=dt,(L!==G.near||U!==G.far)&&(o.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,U=G.far),G.layers.mask=st.layers.mask|6,z.layers.mask=G.layers.mask&-5,B.layers.mask=G.layers.mask&-3;let Et=st.parent,ot=G.cameras;Y(G,Et);for(let rt=0;rt<ot.length;rt++)Y(ot[rt],Et);G.projectionMatrix.copy(z.projectionMatrix),G.projectionMatrixInverse.copy(z.projectionMatrixInverse),I===null&&st.isPerspectiveCamera&&(I={camera:st,fov:st.fov,zoom:st.zoom}),K(st,G,Et)};function K(st,q,dt){dt===null?st.matrix.copy(q.matrixWorld):(st.matrix.copy(dt.matrixWorld),st.matrix.invert(),st.matrix.multiply(q.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(q.projectionMatrix),st.projectionMatrixInverse.copy(q.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=lr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(st){l=st,d!==null&&(d.fixedFoveation=st),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=st)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(st){return g[st]};let ht=null;function xt(st,q){if(h=q.getViewerPose(c||r),p=q,h!==null){let dt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Et=!1;dt.length!==G.cameras.length&&(G.cameras.length=0,Et=!0);for(let Dt=0;Dt<dt.length;Dt++){let Qt=dt[Dt],de=null;if(u!==null)de=u.getViewport(Qt);else{let Rt=f.getViewSubImage(d,Qt);de=Rt.viewport,Dt===0&&(t.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(M))}let Z=F[Dt];Z===void 0&&(Z=new jn,Z.layers.enable(Dt),Z.viewport=new un,F[Dt]=Z),Z.matrix.fromArray(Qt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Qt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(de.x,de.y,de.width,de.height),Dt===0&&(G.matrix.copy(Z.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Et===!0&&G.cameras.push(Z)}let ot=o.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&x){f=s.getBinding();let Dt=f.getDepthInformation(dt[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,o.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),f=s.getBinding();for(let Dt=0;Dt<dt.length;Dt++){let Qt=dt[Dt].camera;if(Qt){let de=g[Qt];de||(de=new ga,g[Qt]=de);let Z=f.getCameraImage(Qt);de.sourceTexture=Z}}}}for(let dt=0;dt<b.length;dt++){let Et=v[dt],ot=b[dt];Et!==null&&ot!==void 0&&ot.update(Et,q,c||r)}ht&&ht(st,q),q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:q}),p=null}let Wt=new Np;Wt.setAnimationLoop(xt),this.setAnimationLoop=function(st){ht=st},this.dispose=function(){}}},CM=new He,qp=new Be;qp.set(-1,0,0,0,1,0,0,0,1);IM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oo=null;M0=class{constructor(t={}){let{canvas:e=ep(),context:s=null,depth:o=!0,stencil:i=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=us}=t;this.isWebGLRenderer=!0;let p;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=s.getContextAttributes().alpha}else p=r;let x=u,m=new Set([kc,Lc,Ic]),g=new Set([us,Fs,Tr,bi,zc,Pc]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},b=null,v=null,E=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=so,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,B=!1,F=null,G=null,L=null,U=null;this._outputColorSpace=re;let J=0,X=0,gt=null,Y=-1,K=null,ht=new un,xt=new un,Wt=null,st=new Gt(0),q=0,dt=e.width,Et=e.height,ot=1,rt=null,$t=null,Dt=new un(0,0,dt,Et),Qt=new un(0,0,dt,Et),de=!1,Z=new Wo,Rt=new ac,At=!1,_t=!1,kt=new He,Ee=new C,te=new un,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function it(){return gt===null?ot:1}let P=s;function Xt(A,D){return e.getContext(A,D)}let qt,Pe,vt,Fe,lt,Q,H,R,O,k,ft,Ht,Ct,et,ct,Pt,N,pt,at,Nt,It,Lt,ce;try{let A={alpha:!0,depth:o,stencil:i,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Ne,!1),e.addEventListener("webglcontextcreationerror",jt,!1),P===null){let D="webgl2";if(P=Xt(D,A),P===null)throw Xt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(A){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ne,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),ke("WebGLRenderer: "+A.message),A}function Ae(){qt=new X3(P),qt.init(),It=new _M(P,qt),Pe=new L3(P,qt,t,It),vt=new SM(P,qt),Pe.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),G=P.createFramebuffer(),L=P.createFramebuffer(),U=P.createFramebuffer(),Fe=new j3(P),lt=new fM,Q=new RM(P,qt,vt,lt,Pe,It,Fe),H=new W3(z),R=new K2(P),Lt=new P3(P,R),O=new Y3(P,R,Fe,Lt),k=new K3(P,O,R,Lt,Fe),pt=new $3(P,Pe,Q),ct=new k3(lt),ft=new hM(z,H,qt,Pe,Lt,ct),Ht=new zM(z,lt),Ct=new dM,et=new EM(qt),N=new z3(z,H,vt,k,p,l),Pt=new vM(z,k,Pe),ce=new PM(P,Fe,Pe,vt),at=new I3(P,qt,Fe),Nt=new q3(P,qt,Fe),Fe.programs=ft.programs,z.capabilities=Pe,z.extensions=qt,z.properties=lt,z.renderLists=Ct,z.shadowMap=Pt,z.state=vt,z.info=Fe}x!==us&&(I=new J3(x,e.width,e.height,a,o,i));let yt=new Of(z,P);this.xr=yt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(A){A!==void 0&&(ot=A,this.setSize(dt,Et,!1))},this.getSize=function(A){return A.set(dt,Et)},this.setSize=function(A,D,nt=!0){if(yt.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=A,Et=D,e.width=Math.floor(A*ot),e.height=Math.floor(D*ot),nt===!0&&(e.style.width=A+"px",e.style.height=D+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,D)},this.getDrawingBufferSize=function(A){return A.set(dt*ot,Et*ot).floor()},this.setDrawingBufferSize=function(A,D,nt){dt=A,Et=D,ot=nt,e.width=Math.floor(A*nt),e.height=Math.floor(D*nt),this.setViewport(0,0,A,D)},this.setEffects=function(A){if(x===us){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let D=0;D<A.length;D++)if(A[D].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ht)},this.getViewport=function(A){return A.copy(Dt)},this.setViewport=function(A,D,nt,j){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,D,nt,j),vt.viewport(ht.copy(Dt).multiplyScalar(it()).round())},this.getScissor=function(A){return A.copy(Qt)},this.setScissor=function(A,D,nt,j){A.isVector4?Qt.set(A.x,A.y,A.z,A.w):Qt.set(A,D,nt,j),vt.scissor(xt.copy(Qt).multiplyScalar(it()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){vt.setScissorTest(de=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){$t=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,D=!0,nt=!0){let j=0;if(A){let tt=!1;if(gt!==null){let Ft=gt.texture.format;tt=m.has(Ft)}if(tt){let Ft=gt.texture.type,oe=g.has(Ft),Yt=N.getClearColor(),ee=N.getClearAlpha(),xe=Yt.r,De=Yt.g,qe=Yt.b;oe?(y[0]=xe,y[1]=De,y[2]=qe,y[3]=ee,P.clearBufferuiv(P.COLOR,0,y)):(w[0]=xe,w[1]=De,w[2]=qe,w[3]=ee,P.clearBufferiv(P.COLOR,0,w))}else j|=P.COLOR_BUFFER_BIT}D&&(j|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ne,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),N.dispose(),Ct.dispose(),et.dispose(),Q.dispose(),lt.dispose(),H.dispose(),k.dispose(),O.dispose(),Lt.dispose(),ce.dispose(),ft.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Hs),yt.removeEventListener("sessionend",fo),ds.stop()};function se(A){A.preventDefault(),la("WebGLRenderer: Context Lost."),B=!0}function Ne(){la("WebGLRenderer: Context Restored."),B=!1;let A=Fe.autoReset,D=Pt.enabled,nt=Pt.autoUpdate,j=Pt.needsUpdate,tt=Pt.type;Ae(),Fe.autoReset=A,Pt.enabled=D,Pt.autoUpdate=nt,Pt.needsUpdate=j,Pt.type=tt}function jt(A){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xe(A){let D=A.target;D.removeEventListener("dispose",Xe),xn(D)}function xn(A){cs(A),lt.remove(A)}function cs(A){let D=lt.get(A).programs;D!==void 0&&(D.forEach(function(nt){ft.releaseProgram(nt)}),A.isShaderMaterial&&ft.releaseShaderCache(A))}this.renderBufferDirect=function(A,D,nt,j,tt,Ft){D===null&&(D=le);let oe=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Yt=Vt(A,D,nt,j,tt);vt.setMaterial(j,oe);let ee=nt.index,xe=1;if(j.wireframe===!0){if(ee=O.getWireframeAttribute(nt),ee===void 0)return;xe=2}let De=nt.drawRange,qe=nt.attributes.position,he=De.start*xe,je=(De.start+De.count)*xe;Ft!==null&&(he=Math.max(he,Ft.start*xe),je=Math.min(je,(Ft.start+Ft.count)*xe)),ee!==null?(he=Math.max(he,0),je=Math.min(je,ee.count)):qe!=null&&(he=Math.max(he,0),je=Math.min(je,qe.count));let Hn=je-he;if(Hn<0||Hn===1/0)return;Lt.setup(tt,j,Yt,nt,ee);let fn,ln=at;if(ee!==null&&(fn=R.get(ee),ln=Nt,ln.setIndex(fn)),tt.isMesh)j.wireframe===!0?(vt.setLineWidth(j.wireframeLinewidth*it()),ln.setMode(P.LINES)):ln.setMode(P.TRIANGLES);else if(tt.isLine){let Wn=j.linewidth;Wn===void 0&&(Wn=1),vt.setLineWidth(Wn*it()),tt.isLineSegments?ln.setMode(P.LINES):tt.isLineLoop?ln.setMode(P.LINE_LOOP):ln.setMode(P.LINE_STRIP)}else tt.isPoints?ln.setMode(P.POINTS):tt.isSprite&&ln.setMode(P.TRIANGLES);if(tt.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))ln.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Wn=tt._multiDrawStarts,fe=tt._multiDrawCounts,es=tt._multiDrawCount,tn=ee?R.get(ee).bytesPerElement:1,hi=lt.get(j).currentProgram.getUniforms();for(let Xn=0;Xn<es;Xn++)hi.setValue(P,"_gl_DrawID",Xn),ln.render(Wn[Xn]/tn,fe[Xn])}else if(tt.isInstancedMesh)ln.renderInstances(he,Hn,tt.count);else if(nt.isInstancedBufferGeometry){let Wn=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,fe=Math.min(nt.instanceCount,Wn);ln.renderInstances(he,Hn,fe)}else ln.render(he,Hn)};function Qs(A,D,nt,j){F!==null&&A.isNodeMaterial&&F.setObject(j,A),At===!0&&ct.setState(A,nt,!1),A.transparent===!0&&A.side===ze&&A.forceSinglePass===!1?(A.side=Tn,A.needsUpdate=!0,V(A,D,j),A.side=Ro,A.needsUpdate=!0,V(A,D,j),A.side=ze):V(A,D,j)}this.compile=function(A,D,nt=null){nt===null&&(nt=A),F!==null&&F.renderStart(A,D,nt),v=et.get(nt),v.init(D),S.push(v),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(D.layers)&&(v.pushLight(tt),tt.castShadow&&v.pushShadow(tt))}),A!==nt&&A.traverseVisible(function(tt){tt.isLight&&tt.layers.test(D.layers)&&(v.pushLight(tt),tt.castShadow&&v.pushShadow(tt))}),v.setupLights(),F!==null&&F.updateLights(v.state.lightsArray),_t=this.localClippingEnabled,At=ct.init(this.clippingPlanes,_t),At===!0&&ct.setGlobalState(this.clippingPlanes,D),F!==null&&Pt.render(v.state.shadowsArray,nt,D);let j=new Set;return A.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Ft=tt.material;if(Ft)if(Array.isArray(Ft))for(let oe=0;oe<Ft.length;oe++){let Yt=Ft[oe];Qs(Yt,nt,D,tt),j.add(Yt)}else Qs(Ft,nt,D,tt),j.add(Ft)}),v=S.pop(),F!==null&&F.renderEnd(),j},this.compileAsync=function(A,D,nt=null){let j=this.compile(A,D,nt);return new Promise(tt=>{function Ft(){if(j.forEach(function(oe){let ee=lt.get(oe).currentProgram;(ee===void 0||ee.isReady())&&j.delete(oe)}),j.size===0){tt(A);return}setTimeout(Ft,10)}qt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let As=null;function ko(A){As&&As(A)}function Hs(){ds.stop()}function fo(){ds.start()}let ds=new Np;ds.setAnimationLoop(ko),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(A){As=A,yt.setAnimationLoop(A),A===null?ds.stop():ds.start()},yt.addEventListener("sessionstart",Hs),yt.addEventListener("sessionend",fo),this.render=function(A,D){if(D!==void 0&&D.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;F!==null&&F.renderStart(A,D);let nt=yt.enabled===!0&&yt.isPresenting===!0,j=I!==null&&(gt===null||nt)&&I.begin(z,gt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(D),D=yt.getCamera()),A.isScene===!0&&A.onBeforeRender(z,A,D,gt),v=et.get(A,S.length),v.init(D),v.state.textureUnits=Q.getTextureUnits(),S.push(v),kt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Rt.setFromArrayCamera(D):Z.setFromProjectionMatrix(kt,bs,D.reversedDepth),_t=this.localClippingEnabled,At=ct.init(this.clippingPlanes,_t),b=Ct.get(A,E.length),b.init(),E.push(b),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let oe=z.xr.getDepthSensingMesh();oe!==null&&$(oe,D,-1/0,z.sortObjects)}$(A,D,0,z.sortObjects),b.finish(),F!==null&&F.updateLights(v.state.lightsArray),z.sortObjects===!0&&b.sort(rt,$t),ve=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,ve&&N.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),At===!0&&ct.beginShadows();let tt=v.state.shadowsArray;if(Pt.render(tt,A,D),At===!0&&ct.endShadows(),(j&&I.hasRenderPass())===!1){let oe=b.opaque,Yt=b.transmissive;if(v.setupLights(),D.isArrayCamera){let ee=D.cameras;if(Yt.length>0)for(let xe=0,De=ee.length;xe<De;xe++){let qe=ee[xe];Mt(oe,Yt,A,qe)}ve&&N.render(A);for(let xe=0,De=ee.length;xe<De;xe++){let qe=ee[xe];ut(b,A,qe,qe.viewport)}}else Yt.length>0&&Mt(oe,Yt,A,D),ve&&N.render(A),ut(b,A,D)}gt!==null&&X===0&&(Q.updateMultisampleRenderTarget(gt),Q.updateRenderTargetMipmap(gt)),j&&I.end(z),A.isScene===!0&&A.onAfterRender(z,A,D),Lt.resetDefaultState(),Y=-1,K=null,S.pop(),S.length>0?(v=S[S.length-1],Q.setTextureUnits(v.state.textureUnits),At===!0&&ct.setGlobalState(z.clippingPlanes,v.state.camera)):v=null,E.pop(),E.length>0?b=E[E.length-1]:b=null,F!==null&&F.renderEnd()};function $(A,D,nt,j){if(A.visible===!1)return;if(A.layers.test(D.layers)){if(A.isGroup)nt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(D);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){let oe=D.isArrayCamera?Rt:Z;if(!A.frustumCulled||A.intersectsFrustum(oe)){j&&te.setFromMatrixPosition(A.matrixWorld).applyMatrix4(kt);let Yt=k.update(A),ee=A.material;ee.visible&&b.push(A,Yt,ee,nt,te.z,null,D)}}else if(A.isMesh||A.isLine||A.isPoints){let oe=D.isArrayCamera?Rt:Z;if(!A.frustumCulled||A.intersectsFrustum(oe)){let Yt=k.update(A),ee=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),te.copy(A.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),te.copy(Yt.boundingSphere.center)),te.applyMatrix4(A.matrixWorld).applyMatrix4(kt)),Array.isArray(ee)){let xe=Yt.groups;for(let De=0,qe=xe.length;De<qe;De++){let he=xe[De],je=ee[he.materialIndex];je&&je.visible&&b.push(A,Yt,je,nt,te.z,he,D)}}else ee.visible&&b.push(A,Yt,ee,nt,te.z,null,D)}}}let Ft=A.children;for(let oe=0,Yt=Ft.length;oe<Yt;oe++)$(Ft[oe],D,nt,j)}function ut(A,D,nt,j){let{opaque:tt,transmissive:Ft,transparent:oe}=A;v.setupLightsView(nt),At===!0&&ct.setGlobalState(z.clippingPlanes,nt),j&&vt.viewport(ht.copy(j)),tt.length>0&&Se(tt,D,nt),Ft.length>0&&Se(Ft,D,nt),oe.length>0&&Se(oe,D,nt),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Mt(A,D,nt,j){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[j.id]===void 0){let he=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[j.id]=new xs(1,1,{generateMipmaps:!0,type:he?Os:us,minFilter:_o,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let Ft=v.state.transmissionRenderTarget[j.id],oe=j.viewport||ht;Ft.setSize(oe.z*z.transmissionResolutionScale,oe.w*z.transmissionResolutionScale);let Yt=z.getRenderTarget(),ee=z.getActiveCubeFace(),xe=z.getActiveMipmapLevel();z.setRenderTarget(Ft),z.getClearColor(st),q=z.getClearAlpha(),q<1&&z.setClearColor(16777215,.5),z.clear(),ve&&N.render(nt);let De=z.toneMapping;z.toneMapping=so;let qe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),v.setupLightsView(j),At===!0&&ct.setGlobalState(z.clippingPlanes,j),Se(A,nt,j),Q.updateMultisampleRenderTarget(Ft),Q.updateRenderTargetMipmap(Ft),qt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let je=0,Hn=D.length;je<Hn;je++){let fn=D[je],{object:ln,geometry:Wn,material:fe,group:es}=fn;if(fe.side===ze&&ln.layers.test(j.layers)){let tn=fe.side;fe.side=Tn,fe.needsUpdate=!0,Kt(ln,nt,j,Wn,fe,es),fe.side=tn,fe.needsUpdate=!0,he=!0}}he===!0&&(Q.updateMultisampleRenderTarget(Ft),Q.updateRenderTargetMipmap(Ft))}z.setRenderTarget(Yt,ee,xe),z.setClearColor(st,q),qe!==void 0&&(j.viewport=qe),z.toneMapping=De}function Se(A,D,nt){let j=D.isScene===!0?D.overrideMaterial:null;for(let tt=0,Ft=A.length;tt<Ft;tt++){let oe=A[tt],{object:Yt,geometry:ee,group:xe}=oe,De=oe.material;De.allowOverride===!0&&j!==null&&(De=j),Yt.layers.test(nt.layers)&&Kt(Yt,D,nt,ee,De,xe)}}function Kt(A,D,nt,j,tt,Ft){F!==null&&tt.isNodeMaterial&&F.setObject(A,tt),A.onBeforeRender(z,D,nt,j,tt,Ft),A.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),tt.onBeforeRender(z,D,nt,j,A,Ft),tt.transparent===!0&&tt.side===ze&&tt.forceSinglePass===!1?(tt.side=Tn,tt.needsUpdate=!0,z.renderBufferDirect(nt,D,j,tt,A,Ft),tt.side=Ro,tt.needsUpdate=!0,z.renderBufferDirect(nt,D,j,tt,A,Ft),tt.side=ze):z.renderBufferDirect(nt,D,j,tt,A,Ft),A.onAfterRender(z,D,nt,j,tt,Ft)}function T(A){let D=0;for(let nt of A)nt.texture!==null&&D++;return D}function V(A,D,nt){D.isScene!==!0&&(D=le);let j=lt.get(A),tt=v.state.lights,Ft=v.state.shadowsArray,oe=tt.state.version,Yt=ft.getParameters(A,tt.state,Ft,D,nt,v.state.lightProbeGridArray),ee=ft.getProgramCacheKey(Yt),xe=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?D.environment:null,j.fog=D.fog;let De=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=H.get(A.envMap||j.environment,De),j.envMapRotation=j.environment!==null&&A.envMap===null?D.environmentRotation:A.envMapRotation,xe===void 0&&(A.addEventListener("dispose",Xe),xe=new Map,j.programs=xe,j.programVariants=new Map);let qe=xe.get(ee);if(qe!==void 0){if(j.currentProgram===qe&&j.lightsStateVersion===oe)return we(A,Yt),qe}else Yt.uniforms=ft.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,nt,Yt),A.onBeforeCompile(Yt,z),qe=ft.acquireProgram(Yt,ee),xe.set(ee,qe),j.uniforms=Yt.uniforms;let he=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(he.clippingPlanes=ct.uniform),we(A,Yt),j.needsLights=en(A),j.lightsStateVersion=oe,j.needsLights&&(he.ambientLightColor.value=tt.state.ambient,he.lightProbe.value=tt.state.probe,he.sunLights.value=tt.state.sun,he.sunLightShadows.value=tt.state.sunShadow,he.directionalLights.value=tt.state.directional,he.directionalLightShadows.value=tt.state.directionalShadow,he.spotLights.value=tt.state.spot,he.spotLightShadows.value=tt.state.spotShadow,he.rectAreaLights.value=tt.state.rectArea,he.ltc_1.value=tt.state.rectAreaLTC1,he.ltc_2.value=tt.state.rectAreaLTC2,he.pointLights.value=tt.state.point,he.pointLightShadows.value=tt.state.pointShadow,he.hemisphereLights.value=tt.state.hemi,he.sunShadowMatrix.value=tt.state.sunShadowMatrix,he.sunShadowCascade.value=tt.state.sunShadowCascade,he.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,he.spotLightMatrix.value=tt.state.spotLightMatrix,he.spotLightMap.value=tt.state.spotLightMap,he.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=T(v.state.lightProbeGridArray),j.currentProgram=qe,j.uniformsList=null,qe}function St(A,D,nt,j,tt){let Ft=lt.get(A),oe=Ft.currentProgram.id+","+j+","+tt,Yt=Ft.programVariants.get(oe);return Yt===void 0?(Yt=V(A,D,nt),Ft.programVariants.set(oe,Yt)):(Ft.currentProgram=Yt,Ft.uniformsList=null,Ft.outputColorSpace=j,Ft.toneMapping=tt),Yt}function Ut(A){if(A.uniformsList===null){let D=A.currentProgram.getUniforms();A.uniformsList=vr.seqWithValue(D.seq,A.uniforms)}return A.uniformsList}function we(A,D){let nt=lt.get(A);nt.outputColorSpace=D.outputColorSpace,nt.batching=D.batching,nt.batchingColor=D.batchingColor,nt.instancing=D.instancing,nt.instancingColor=D.instancingColor,nt.instancingMorph=D.instancingMorph,nt.skinning=D.skinning,nt.morphTargets=D.morphTargets,nt.morphNormals=D.morphNormals,nt.morphColors=D.morphColors,nt.morphTargetsCount=D.morphTargetsCount,nt.numClippingPlanes=D.numClippingPlanes,nt.numIntersection=D.numClipIntersection,nt.vertexAlphas=D.vertexAlphas,nt.vertexTangents=D.vertexTangents,nt.toneMapping=D.toneMapping}function Vt(A,D,nt,j,tt){D.isScene!==!0&&(D=le),Q.resetTextureUnits();let Ft=D.fog,oe=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?D.environment:null,Yt=gt===null?z.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:$e.workingColorSpace,ee=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,xe=H.get(j.envMap||oe,ee),De=j.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,qe=!!nt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),he=!!nt.morphAttributes.position,je=!!nt.morphAttributes.normal,Hn=!!nt.morphAttributes.color,fn=so;j.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(fn=z.toneMapping);let ln=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Wn=ln!==void 0?ln.length:0,fe=lt.get(j),es=v.state.lights;if(At===!0&&(_t===!0||A!==K)){let Mn=A===K&&j.id===Y;ct.setState(j,A,Mn)}let tn=!1,hi=!1;j.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==es.state.version||tt.isBatchedMesh&&fe.batching===!1||!tt.isBatchedMesh&&fe.batching===!0||tt.isBatchedMesh&&fe.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&fe.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&fe.instancing===!1||!tt.isInstancedMesh&&fe.instancing===!0||tt.isSkinnedMesh&&fe.skinning===!1||!tt.isSkinnedMesh&&fe.skinning===!0||tt.isInstancedMesh&&fe.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&fe.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&fe.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&fe.instancingMorph===!1&&tt.morphTexture!==null||fe.envMap!==xe||j.fog===!0&&fe.fog!==Ft||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==ct.numPlanes||fe.numIntersection!==ct.numIntersection)||fe.vertexAlphas!==De||fe.vertexTangents!==qe||fe.morphTargets!==he||fe.morphNormals!==je||fe.morphColors!==Hn||fe.morphTargetsCount!==Wn||fe.numLightProbeGrids!==T(v.state.lightProbeGridArray)?tn=!0:(fe.outputColorSpace!==Yt||fe.toneMapping!==fn)&&(hi=!0):(tn=!0,fe.__version=j.version);let Xn=fe.currentProgram;(tn===!0||hi===!0)&&(Xn=hi===!0?St(j,D,tt,Yt,fn):V(j,D,tt),F&&j.isNodeMaterial&&F.onUpdateProgram(j,Xn,fe));let yl=!1,Bo=!1,fi=!1,Je=Xn.getUniforms(),Un=fe.uniforms;if(vt.useProgram(Xn.program)&&(yl=!0,Bo=!0,fi=!0),j.id!==Y&&(Y=j.id,Bo=!0),yl||K!==A){vt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Je.setValue(P,"projectionMatrix",A.projectionMatrix),Je.setValue(P,"viewMatrix",A.matrixWorldInverse);let Dn=Je.map.cameraPosition;Dn!==void 0&&Dn.setValue(P,Ee.setFromMatrixPosition(A.matrixWorld)),Pe.logarithmicDepthBuffer&&Je.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Je.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,Bo=!0,fi=!0)}if(fe.needsLights&&(es.state.sunShadowMap.length>0&&Je.setValue(P,"sunShadowMap",es.state.sunShadowMap,Q),es.state.directionalShadowMap.length>0&&Je.setValue(P,"directionalShadowMap",es.state.directionalShadowMap,Q),es.state.spotShadowMap.length>0&&Je.setValue(P,"spotShadowMap",es.state.spotShadowMap,Q),es.state.pointShadowMap.length>0&&Je.setValue(P,"pointShadowMap",es.state.pointShadowMap,Q)),tt.isSkinnedMesh){Je.setOptional(P,tt,"bindMatrix"),Je.setOptional(P,tt,"bindMatrixInverse");let Mn=tt.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Je.setValue(P,"boneTexture",Mn.boneTexture,Q))}tt.isBatchedMesh&&(Je.setOptional(P,tt,"batchingTexture"),Je.setValue(P,"batchingTexture",tt._matricesTexture,Q),Je.setOptional(P,tt,"batchingIdTexture"),Je.setValue(P,"batchingIdTexture",tt._indirectTexture,Q),Je.setOptional(P,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Je.setValue(P,"batchingColorTexture",tt._colorsTexture,Q));let Cs=nt.morphAttributes;if((Cs.position!==void 0||Cs.normal!==void 0||Cs.color!==void 0)&&pt.update(tt,nt,Xn),(Bo||fe.receiveShadow!==tt.receiveShadow)&&(fe.receiveShadow=tt.receiveShadow,Je.setValue(P,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&D.environment!==null&&(Un.envMapIntensity.value=D.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=LM()),Bo){if(Je.setValue(P,"toneMappingExposure",z.toneMappingExposure),fe.needsLights&&Le(Un,fi),Ft&&j.fog===!0&&Ht.refreshFogUniforms(Un,Ft),Ht.refreshMaterialUniforms(Un,j,ot,Et,v.state.transmissionRenderTarget[A.id]),fe.needsLights&&fe.numLightProbeGrids>0){let Mn=M,Dn=0;for(let uo of v.state.lightProbeGridArray)uo.texture!==null&&(Mn.textures[Dn]=uo.texture,Mn.min[Dn]=uo.boundingBox.min,Mn.max[Dn]=uo.boundingBox.max,Mn.resolution[Dn]=uo.resolution,Dn++);for(let uo in Mn)Mn[uo].length=Dn;Un.probesSH.value=Mn.textures,Un.probesMin.value=Mn.min,Un.probesMax.value=Mn.max,Un.probesResolution.value=Mn.resolution}vr.upload(P,Ut(fe),Un,Q)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(vr.upload(P,Ut(fe),Un,Q),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Je.setValue(P,"center",tt.center),Je.setValue(P,"modelViewMatrix",tt.modelViewMatrix),Je.setValue(P,"normalMatrix",tt.normalMatrix),Je.setValue(P,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let Mn=j.uniformsGroups;for(let Dn=0,uo=Mn.length;Dn<uo;Dn++){let Fu=Mn[Dn];ce.update(Fu,Xn),ce.bind(Fu,Xn)}}return Xn}function Le(A,D){A.ambientLightColor.needsUpdate=D,A.lightProbe.needsUpdate=D,A.sunLights.needsUpdate=D,A.sunLightShadows.needsUpdate=D,A.directionalLights.needsUpdate=D,A.directionalLightShadows.needsUpdate=D,A.pointLights.needsUpdate=D,A.pointLightShadows.needsUpdate=D,A.spotLights.needsUpdate=D,A.spotLightShadows.needsUpdate=D,A.rectAreaLights.needsUpdate=D,A.hemisphereLights.needsUpdate=D}function en(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(A,D,nt){let j=lt.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),lt.get(A.texture).__webglTexture=D,lt.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:nt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,D){let nt=lt.get(A);nt.__webglFramebuffer=D,nt.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(A,D=0,nt=0){gt=A,J=D,X=nt;let j=null,tt=!1,Ft=!1;if(A){let Yt=lt.get(A);if(Yt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(P.FRAMEBUFFER,Yt.__webglFramebuffer),ht.copy(A.viewport),xt.copy(A.scissor),Wt=A.scissorTest,vt.viewport(ht),vt.scissor(xt),vt.setScissorTest(Wt),Y=-1;return}else if(Yt.__webglFramebuffer===void 0)Q.setupRenderTarget(A);else if(Yt.__hasExternalTextures)Q.rebindTextures(A,lt.get(A.texture).__webglTexture,lt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let De=A.depthTexture;if(Yt.__boundDepthTexture!==De){if(De!==null&&lt.has(De)&&(A.width!==De.image.width||A.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(A)}}let ee=A.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Ft=!0);let xe=lt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(xe[D])?j=xe[D][nt]:j=xe[D],tt=!0):A.samples>0&&Q.useMultisampledRTT(A)===!1?j=lt.get(A).__webglMultisampledFramebuffer:Array.isArray(xe)?j=xe[nt]:j=xe,ht.copy(A.viewport),xt.copy(A.scissor),Wt=A.scissorTest}else ht.copy(Dt).multiplyScalar(ot).floor(),xt.copy(Qt).multiplyScalar(ot).floor(),Wt=de;if(nt!==0&&(j=G),vt.bindFramebuffer(P.FRAMEBUFFER,j)&&vt.drawBuffers(A,j),vt.viewport(ht),vt.scissor(xt),vt.setScissorTest(Wt),tt){let Yt=lt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,Yt.__webglTexture,nt)}else if(Ft){let Yt=D;for(let ee=0;ee<A.textures.length;ee++){let xe=lt.get(A.textures[ee]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ee,xe.__webglTexture,nt,Yt)}}else if(A!==null&&nt!==0){let Yt=lt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yt.__webglTexture,nt)}Y=-1};function kn(A){let D=lt.get(A);return(D.__readFormat!==A.format||D.__readType!==A.type)&&(D.__readFormat=A.format,D.__readType=A.type,D.__formatReadable=Pe.textureFormatReadable(A.format),D.__typeReadable=Pe.textureTypeReadable(A.type)),D}this.readRenderTargetPixels=function(A,D,nt,j,tt,Ft,oe,Yt=0){if(!(A&&A.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&oe!==void 0&&(ee=ee[oe],Array.isArray(ee)&&(ee=ee[0])),ee){vt.bindFramebuffer(P.FRAMEBUFFER,ee);try{let xe=A.textures[Yt],De=xe.format,qe=xe.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Yt);let he=kn(xe);if(he.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=A.width-j&&nt>=0&&nt<=A.height-tt&&P.readPixels(D,nt,j,tt,It.convert(De),It.convert(qe),Ft)}finally{let xe=gt!==null?lt.get(gt).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(A,D,nt,j,tt,Ft,oe,Yt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&oe!==void 0&&(ee=ee[oe],Array.isArray(ee)&&(ee=ee[0])),ee)if(D>=0&&D<=A.width-j&&nt>=0&&nt<=A.height-tt){vt.bindFramebuffer(P.FRAMEBUFFER,ee);let xe=A.textures[Yt],De=xe.format,qe=xe.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Yt);let he=kn(xe);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,je),P.bufferData(P.PIXEL_PACK_BUFFER,Ft.byteLength,P.STREAM_READ),P.readPixels(D,nt,j,tt,It.convert(De),It.convert(qe),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let Hn=gt!==null?lt.get(gt).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,Hn);let fn=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await sp(P,fn,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,je),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ft),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(je),P.deleteSync(fn),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,D=null,nt=0){let j=Math.pow(2,-nt),tt=Math.floor(A.image.width*j),Ft=Math.floor(A.image.height*j),oe=D!==null?D.x:0,Yt=D!==null?D.y:0;Q.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,nt,0,0,oe,Yt,tt,Ft),vt.unbindTexture()},this.copyTextureToTexture=function(A,D,nt=null,j=null,tt=0,Ft=0){let oe,Yt,ee,xe,De,qe,he,je,Hn,fn=A.isCompressedTexture?A.mipmaps[Ft]:A.image;if(nt!==null)oe=nt.max.x-nt.min.x,Yt=nt.max.y-nt.min.y,ee=nt.isBox3?nt.max.z-nt.min.z:1,xe=nt.min.x,De=nt.min.y,qe=nt.isBox3?nt.min.z:0;else{let Je=Math.pow(2,-tt);oe=Math.floor(fn.width*Je),Yt=Math.floor(fn.height*Je),A.isDataArrayTexture?ee=fn.depth:A.isData3DTexture?ee=Math.floor(fn.depth*Je):ee=1,xe=0,De=0,qe=0}j!==null?(he=j.x,je=j.y,Hn=j.z):(he=0,je=0,Hn=0);let ln=It.convert(D.format),Wn=It.convert(D.type),fe;D.isData3DTexture?(Q.setTexture3D(D,0),fe=P.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Q.setTexture2DArray(D,0),fe=P.TEXTURE_2D_ARRAY):(Q.setTexture2D(D,0),fe=P.TEXTURE_2D),vt.activeTexture(P.TEXTURE0),vt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),vt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),vt.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);let es=vt.getParameter(P.UNPACK_ROW_LENGTH),tn=vt.getParameter(P.UNPACK_IMAGE_HEIGHT),hi=vt.getParameter(P.UNPACK_SKIP_PIXELS),Xn=vt.getParameter(P.UNPACK_SKIP_ROWS),yl=vt.getParameter(P.UNPACK_SKIP_IMAGES);vt.pixelStorei(P.UNPACK_ROW_LENGTH,fn.width),vt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,fn.height),vt.pixelStorei(P.UNPACK_SKIP_PIXELS,xe),vt.pixelStorei(P.UNPACK_SKIP_ROWS,De),vt.pixelStorei(P.UNPACK_SKIP_IMAGES,qe);let Bo=A.isDataArrayTexture||A.isData3DTexture,fi=D.isDataArrayTexture||D.isData3DTexture;if(A.isDepthTexture){let Je=lt.get(A),Un=lt.get(D),Cs=lt.get(Je.__renderTarget),Mn=lt.get(Un.__renderTarget);vt.bindFramebuffer(P.READ_FRAMEBUFFER,Cs.__webglFramebuffer),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let Dn=0;Dn<ee;Dn++)Bo&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.get(A).__webglTexture,tt,qe+Dn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.get(D).__webglTexture,Ft,Hn+Dn)),P.blitFramebuffer(xe,De,xe+oe,De+Yt,he,je,he+oe,je+Yt,P.DEPTH_BUFFER_BIT,P.NEAREST);vt.bindFramebuffer(P.READ_FRAMEBUFFER,null),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(tt!==0||A.isRenderTargetTexture||lt.has(A)){let Je=lt.get(A),Un=lt.get(D);vt.bindFramebuffer(P.READ_FRAMEBUFFER,L),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,U);for(let Cs=0;Cs<ee;Cs++)Bo?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Je.__webglTexture,tt,qe+Cs):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Je.__webglTexture,tt),fi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Un.__webglTexture,Ft,Hn+Cs):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Un.__webglTexture,Ft),tt!==0?P.blitFramebuffer(xe,De,xe+oe,De+Yt,he,je,he+oe,je+Yt,P.COLOR_BUFFER_BIT,P.NEAREST):fi?P.copyTexSubImage3D(fe,Ft,he,je,Hn+Cs,xe,De,oe,Yt):P.copyTexSubImage2D(fe,Ft,he,je,xe,De,oe,Yt);vt.bindFramebuffer(P.READ_FRAMEBUFFER,null),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else fi?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(fe,Ft,he,je,Hn,oe,Yt,ee,ln,Wn,fn.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(fe,Ft,he,je,Hn,oe,Yt,ee,ln,fn.data):P.texSubImage3D(fe,Ft,he,je,Hn,oe,Yt,ee,ln,Wn,fn):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ft,he,je,oe,Yt,ln,Wn,fn.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ft,he,je,fn.width,fn.height,ln,fn.data):P.texSubImage2D(P.TEXTURE_2D,Ft,he,je,oe,Yt,ln,Wn,fn);vt.pixelStorei(P.UNPACK_ROW_LENGTH,es),vt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,tn),vt.pixelStorei(P.UNPACK_SKIP_PIXELS,hi),vt.pixelStorei(P.UNPACK_SKIP_ROWS,Xn),vt.pixelStorei(P.UNPACK_SKIP_IMAGES,yl),Ft===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&P.generateMipmap(fe),vt.unbindTexture()},this.initRenderTarget=function(A){lt.get(A).__webglFramebuffer===void 0&&Q.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Q.setTextureCube(A,0):A.isData3DTexture?Q.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Q.setTexture2DArray(A,0):Q.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){J=0,X=0,gt=null,vt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(t),e.unpackColorSpace=$e._getUnpackColorSpace()}}});var $p={};Tm($p,{computeMikkTSpaceTangents:()=>kM,computeMorphedAttributes:()=>OM,deepCloneAttribute:()=>BM,deinterleaveAttribute:()=>w0,deinterleaveGeometry:()=>DM,estimateBytesUsed:()=>FM,interleaveAttributes:()=>NM,mergeAttributes:()=>Uf,mergeGeometries:()=>Zt,mergeGroups:()=>UM,mergeVertices:()=>jp,remapAttribute:()=>Vf,toCreasedNormals:()=>VM,toTrianglesDrawMode:()=>GM});function kM(n,t,e=!0){if(!t||!t.isReady)throw new Error("THREE.BufferGeometryUtils: Initialized MikkTSpace library required.");if(!n.hasAttribute("position")||!n.hasAttribute("normal")||!n.hasAttribute("uv"))throw new Error('THREE.BufferGeometryUtils: Tangents require "position", "normal", and "uv" attributes.');function s(l){if(l.normalized||l.isInterleavedBufferAttribute){let c=new Float32Array(l.count*l.itemSize);for(let h=0,f=0;h<l.count;h++)c[f++]=l.getX(h),c[f++]=l.getY(h),l.itemSize>2&&(c[f++]=l.getZ(h));return c}return l.array instanceof Float32Array?l.array:new Float32Array(l.array)}let o=n.index?n.toNonIndexed():n,i=t.generateTangents(s(o.attributes.position),s(o.attributes.normal),s(o.attributes.uv));if(e)for(let l=3;l<i.length;l+=4)i[l]*=-1;let r=o.attributes.normal,a=r.array;if(r.normalized&&(a instanceof Int8Array||a instanceof Int16Array)){let l=new a.constructor(i.length);for(let c=0;c<i.length;c++)l[c]=Ko.normalize(i[c],l);o.setAttribute("tangent",new Ce(l,4,!0))}else o.setAttribute("tangent",new Ce(i,4));return n!==o&&n.copy(o),n}function Zt(n,t=!1){let e=n[0].index!==null,s=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),i={},r={},a=n[0].morphTargetsRelative,l=new ne;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;i[p]===void 0&&(i[p]=[]),i[p].push(f.attributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.morphAttributes[p]),u++}if(u!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in i){let f=Uf(i[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<r[h].length;++x)u.push(r[h][x][d]);let p=Uf(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Uf(n){let t,e,s,o=-1,i=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=h.normalized),s!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=h.gpuType),o!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=h.count*e}let r=new t(i),a=new Ce(r,e,s),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+f,p,x)}}else r.set(h.array,l);l+=h.count*e}return o!==void 0&&(a.gpuType=o),a}function BM(n){return n.isInstancedInterleavedBufferAttribute||n.isInterleavedBufferAttribute?w0(n):n.isInstancedBufferAttribute?new pr().copy(n):new Ce().copy(n)}function NM(n){let t,e=0,s=0;for(let c=0,h=n.length;c<h;++c){let f=n[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("AttributeBuffers of different types cannot be interleaved"),null;e+=f.array.length,s+=f.itemSize}let o=new ua(new t(e),s),i=0,r=[],a=["getX","getY","getZ","getW"],l=["setX","setY","setZ","setW"];for(let c=0,h=n.length;c<h;c++){let f=n[c],d=f.itemSize,u=f.count,p=new da(o,d,i,f.normalized);r.push(p),i+=d;for(let x=0;x<u;x++)for(let m=0;m<d;m++)p[l[m]](x,f[a[m]](x))}return r}function w0(n){let t=n.data.array.constructor,e=n.count,s=n.itemSize,o=n.normalized,i=new t(e*s),r;n.isInstancedInterleavedBufferAttribute?r=new pr(i,s,o,n.meshPerAttribute):r=new Ce(i,s,o);for(let a=0;a<e;a++)r.setX(a,n.getX(a)),s>=2&&r.setY(a,n.getY(a)),s>=3&&r.setZ(a,n.getZ(a)),s>=4&&r.setW(a,n.getW(a));return r}function DM(n){let t=n.attributes,e=n.morphAttributes,s=new Map;for(let o in t){let i=t[o];i.isInterleavedBufferAttribute&&(s.has(i)||s.set(i,w0(i)),t[o]=s.get(i))}for(let o in e){let i=e[o];for(let r=0,a=i.length;r<a;r++){let l=i[r];l.isInterleavedBufferAttribute&&(s.has(l)||s.set(l,w0(l)),i[r]=s.get(l))}}}function FM(n){let t=0;for(let s in n.attributes){let o=n.getAttribute(s);t+=o.count*o.itemSize*o.array.BYTES_PER_ELEMENT}let e=n.getIndex();return t+=e?e.count*e.itemSize*e.array.BYTES_PER_ELEMENT:0,t}function jp(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},s=n.getIndex(),o=n.getAttribute("position"),i=s?s.count:o.count,r=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],f=["getX","getY","getZ","getW"],d=t*.5,u=Math.log10(1/t),p=Math.pow(10,u),x=d*p;for(let g=0;g<i;g++){let y=s?s.getX(g):g,w="";for(let M=0,b=a.length;M<b;M++){let v=a[M],E=n.getAttribute(v),S=E.itemSize;for(let I=0;I<S;I++)w+=`${Math.trunc(E[f[I]](y)*p+x)},`}w in e?h.push(e[w]):(l.push(y),e[w]=r,h.push(r),r++)}let m=n.clone();for(let g in n.attributes)m.setAttribute(g,Vf(n.attributes[g],l,c));for(let g in n.morphAttributes)m.morphAttributes[g]=n.morphAttributes[g].map(y=>Vf(y,l,c));return m.setIndex(h),m}function GM(n,t){if(t===gf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(t===u0||t===xf){let e=n.getIndex();if(e===null){let i=[],r=n.getAttribute("position");if(r!==void 0){for(let a=0;a<r.count;a++)i.push(a);n.setIndex(i),e=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let s=e.count-2,o=[];if(t===u0)for(let i=1;i<=s;i++)o.push(e.getX(0)),o.push(e.getX(i)),o.push(e.getX(i+1));else for(let i=0;i<s;i++)i%2===0?(o.push(e.getX(i)),o.push(e.getX(i+1)),o.push(e.getX(i+2))):(o.push(e.getX(i+2)),o.push(e.getX(i+1)),o.push(e.getX(i)));return o.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(o),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),n}function OM(n){let t=new C,e=new C,s=new C,o=new C,i=new C,r=new C,a=new C,l=new C,c=new C;function h(Y,K,ht,xt,Wt,st,q,dt){t.fromBufferAttribute(K,Wt),e.fromBufferAttribute(K,st),s.fromBufferAttribute(K,q);let Et=Y.morphTargetInfluences;if(ht&&Et){a.set(0,0,0),l.set(0,0,0),c.set(0,0,0);for(let ot=0,rt=ht.length;ot<rt;ot++){let $t=Et[ot],Dt=ht[ot];$t!==0&&(o.fromBufferAttribute(Dt,Wt),i.fromBufferAttribute(Dt,st),r.fromBufferAttribute(Dt,q),xt?(a.addScaledVector(o,$t),l.addScaledVector(i,$t),c.addScaledVector(r,$t)):(a.addScaledVector(o.sub(t),$t),l.addScaledVector(i.sub(e),$t),c.addScaledVector(r.sub(s),$t)))}t.add(a),e.add(l),s.add(c)}Y.isSkinnedMesh&&(Y.applyBoneTransform(Wt,t),Y.applyBoneTransform(st,e),Y.applyBoneTransform(q,s)),dt[Wt*3+0]=t.x,dt[Wt*3+1]=t.y,dt[Wt*3+2]=t.z,dt[st*3+0]=e.x,dt[st*3+1]=e.y,dt[st*3+2]=e.z,dt[q*3+0]=s.x,dt[q*3+1]=s.y,dt[q*3+2]=s.z}let f=n.geometry,d=n.material,u,p,x,m=f.index,g=f.attributes.position,y=f.morphAttributes.position,w=f.morphTargetsRelative,M=f.attributes.normal,b=f.morphAttributes.normal,v=f.groups,E=f.drawRange,S,I,z,B,F,G,L,U=new Float32Array(g.count*g.itemSize),J=new Float32Array(M.count*M.itemSize);if(m!==null)if(Array.isArray(d))for(S=0,z=v.length;S<z;S++)for(F=v[S],G=Math.max(F.start,E.start),L=Math.min(F.start+F.count,E.start+E.count),I=G,B=L;I<B;I+=3)u=m.getX(I),p=m.getX(I+1),x=m.getX(I+2),h(n,g,y,w,u,p,x,U),h(n,M,b,w,u,p,x,J);else for(G=Math.max(0,E.start),L=Math.min(m.count,E.start+E.count),S=G,z=L;S<z;S+=3)u=m.getX(S),p=m.getX(S+1),x=m.getX(S+2),h(n,g,y,w,u,p,x,U),h(n,M,b,w,u,p,x,J);else if(Array.isArray(d))for(S=0,z=v.length;S<z;S++)for(F=v[S],G=Math.max(F.start,E.start),L=Math.min(F.start+F.count,E.start+E.count),I=G,B=L;I<B;I+=3)u=I,p=I+1,x=I+2,h(n,g,y,w,u,p,x,U),h(n,M,b,w,u,p,x,J);else for(G=Math.max(0,E.start),L=Math.min(g.count,E.start+E.count),S=G,z=L;S<z;S+=3)u=S,p=S+1,x=S+2,h(n,g,y,w,u,p,x,U),h(n,M,b,w,u,p,x,J);let X=new Bt(U,3),gt=new Bt(J,3);return{positionAttribute:g,normalAttribute:M,morphedPositionAttribute:X,morphedNormalAttribute:gt}}function UM(n){if(n.groups.length===0)return console.warn("THREE.BufferGeometryUtils.mergeGroups(): No groups are defined. Nothing to merge."),n;let t=n.groups;if(t=t.sort((r,a)=>r.materialIndex!==a.materialIndex?r.materialIndex-a.materialIndex:r.start-a.start),n.getIndex()===null){let r=n.getAttribute("position"),a=[];for(let l=0;l<r.count;l+=3)a.push(l,l+1,l+2);n.setIndex(a)}let e=n.getIndex(),s=[];for(let r=0;r<t.length;r++){let a=t[r];a.count===1/0&&(a.count=e.count-a.start);let l=a.start,c=l+a.count;for(let h=l;h<c;h++)s.push(e.getX(h))}n.dispose(),n.setIndex(s);let o=0;for(let r=0;r<t.length;r++){let a=t[r];a.start=o,o+=a.count}let i=t[0];n.groups=[i];for(let r=1;r<t.length;r++){let a=t[r];i.materialIndex===a.materialIndex?i.count+=a.count:(i=a,n.groups.push(i))}return n}function VM(n,t=Math.PI/3){let e=n.index?n.toNonIndexed():n,s=e.attributes.position,o=s.count,i;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)i=s.array;else{i=new Float64Array(o*3);for(let M=0;M<o;M++)i[3*M+0]=s.getX(M),i[3*M+1]=s.getY(M),i[3*M+2]=s.getZ(M)}let r=Math.cos(t),a=(1+1e-10)*100,l=o/3,c=new Float64Array(l*3);for(let M=0;M<l;M++){let b=9*M,v=i[b+0],E=i[b+1],S=i[b+2],I=i[b+3],z=i[b+4],B=i[b+5],F=i[b+6],G=i[b+7],L=i[b+8],U=F-I,J=G-z,X=L-B,gt=v-I,Y=E-z,K=S-B,ht=J*K-X*Y,xt=X*gt-U*K,Wt=U*Y-J*gt,st=1/(Math.sqrt(ht*ht+xt*xt+Wt*Wt)||1);c[3*M+0]=ht*st,c[3*M+1]=xt*st,c[3*M+2]=Wt*st}let h=new Int32Array(o),f=new Float64Array(o*3),d=1;for(;d<o*2;)d<<=1;let u=d-1,p=new Int32Array(d),x=0;for(let M=0;M<o;M++){let b=3*M,v=Math.trunc(i[b+0]*a),E=Math.trunc(i[b+1]*a),S=Math.trunc(i[b+2]*a),I=(Math.imul(v,73856093)^Math.imul(E,19349663)^Math.imul(S,83492791))&u;for(;;){let z=p[I];if(z===0){let F=3*x;f[F+0]=v,f[F+1]=E,f[F+2]=S,p[I]=x+1,h[M]=x++;break}let B=3*(z-1);if(f[B+0]===v&&f[B+1]===E&&f[B+2]===S){h[M]=z-1;break}I=I+1&u}}let m=new Int32Array(x+1);for(let M=0;M<o;M++)m[h[M]+1]++;for(let M=0;M<x;M++)m[M+1]+=m[M];let g=new Int32Array(o),y=m.slice(0,x);for(let M=0;M<l;M++){let b=3*M;g[y[h[b+0]]++]=M,g[y[h[b+1]]++]=M,g[y[h[b+2]]++]=M}let w=new Float32Array(o*3);for(let M=0;M<l;M++){let b=3*M,v=c[b+0],E=c[b+1],S=c[b+2];for(let I=0;I<3;I++){let z=b+I,B=h[z],F=0,G=0,L=0;for(let J=m[B],X=m[B+1];J<X;J++){let gt=3*g[J],Y=c[gt+0],K=c[gt+1],ht=c[gt+2];v*Y+E*K+S*ht>r&&(F+=Y,G+=K,L+=ht)}let U=1/(Math.sqrt(F*F+G*G+L*L)||1);w[3*z+0]=F*U,w[3*z+1]=G*U,w[3*z+2]=L*U}}return e.setAttribute("normal",new Ce(w,3,!1)),e}function Vf(n,t,e=new Map){let s=n.isInterleavedBufferAttribute,o=s?n.data:n,i=s?o.stride:n.itemSize,r=s?e.get(o):void 0;if(r===void 0){let l=new o.array.constructor(t.length*i);for(let c=0;c<t.length;c++)for(let h=0;h<i;h++)l[c*i+h]=o.array[t[c]*i+h];r=s?new o.constructor(l,i,o.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),r.setUsage(o.usage),s&&e.set(o,r)}let a=s?new n.constructor(r,n.itemSize,n.offset,n.normalized):r;return a.name=n.name,s||(a.gpuType=n.gpuType),a}var Ge=uh(()=>{ge()});ge();ge();ge();Ge();ge();var Zn={W:null,jobs:new Map,id:0,all:[]};if(typeof Worker<"u"&&typeof OffscreenCanvas<"u"&&!globalThis.__noPaintWorker)try{Zn.W=new Worker(new URL("./paintworker.js",import.meta.url),{type:"module"}),Zn.W.onmessage=n=>{let t=Zn.jobs.get(n.data.id);t&&(Zn.jobs.delete(n.data.id),n.data.error?t.fail(n.data.error):t.put(n.data.bitmaps))},Zn.W.onerror=n=>{n.preventDefault?.(),Zn.W=null;for(let t of[...Zn.jobs.values()])t.fail("worker error");Zn.jobs.clear()}}catch{Zn.W=null}function Si(n,t,e,s,o){if(!Zn.W){o();return}Zn.all.push(new Promise(i=>{let r=++Zn.id,a=()=>{for(let l of s)l.needsUpdate=!0;i()};Zn.jobs.set(r,{put:l=>{l.forEach((c,h)=>{e[h].getContext("2d").drawImage(c,0,0),c.close()}),a()},fail:l=>{console.warn("\uADF8\uB9BC \uC77C\uAFBC \uC2E4\uD328, \uD654\uBA74 \uCABD\uC5D0\uC11C \uADF8\uB9B0\uB2E4:",l),o(),a()}});try{Zn.W.postMessage({id:r,kind:n,job:t,sizes:e.map(l=>[l.width,l.height])})}catch(l){Zn.jobs.get(r).fail(l),Zn.jobs.delete(r)}}))}var Rr={para:0,top:32,typ:160,ground:672};function WM(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}var b0=n=>n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4),XM=n=>n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055,Wf=n=>Math.round(Math.max(0,Math.min(255,XM(n)*255))),Yf=null;function Qp(n){Yf=n}var Kp=new Map;function YM(n){let t=/^\#([A-Fa-f\d]+)$/.exec(n);if(t&&t[1].length===6){let e=parseInt(t[1],16);return[b0((e>>16&255)/255),b0((e>>8&255)/255),b0((e&255)/255)]}if(t&&t[1].length===3)return[0,1,2].map(e=>b0(parseInt(t[1].charAt(e),16)/15));if(Yf)return Yf(n);throw new Error("\uC678\uAD00 \uC0C9\uC744 \uC77D\uC9C0 \uBABB\uD568: "+n)}function Ri(n,t){let e=Kp.get(n);e||(e=YM(n),Kp.set(n,e));let[s,o,i]=e;return t>=0?(s+=(1-s)*t,o+=(1-o)*t,i+=(1-i)*t):(s*=1+t,o*=1+t,i*=1+t),"#"+("000000"+(Wf(s)*65536+Wf(o)*256+Wf(i)).toString(16)).slice(-6)}function Zo(n,t,e,s,o,i,r,a,l){n.fillStyle=o,n.fillRect(i,r,a,l);let c=h=>`rgba(${t()<.5?"0,0,0":"255,255,255"},${t()*h})`;if(s==="brick"){n.fillStyle=e.joint||"rgba(220,210,200,.5)",n.globalAlpha=.55,n.fillRect(i,r,a,l),n.globalAlpha=1;for(let d=r,u=0;d<r+l;d+=5,u++)for(let p=i-(u%2?12/2:0);p<i+a;p+=12){let x=(t()-.5)*.16;n.fillStyle=Ri(o,x),n.fillRect(Math.max(i,p),d,Math.min(11,i+a-p,p+12-1-i),4)}}else if(s==="tile"||s==="panel"||s==="stone"){let h=e.tileW||32,f=e.tileH||24,d=s==="stone"?.1:s==="tile"?.06:.035;for(let u=r,p=0;u<r+l;u+=f,p++){let x=s==="stone"&&p%2?h/2:0;for(let m=i-x;m<i+a;m+=h)n.fillStyle=Ri(o,(t()-.5)*d),n.fillRect(Math.max(i,m),u,Math.min(h,i+a-m),Math.min(f,r+l-u))}n.fillStyle=e.joint||Ri(o,-.12);for(let u=r;u<r+l;u+=f)n.fillRect(i,u,a,1);for(let u=r,p=0;u<r+l;u+=f,p++){let x=s==="stone"&&p%2?h/2:0;for(let m=i-x;m<i+a;m+=h)m>=i&&n.fillRect(m,u,1,Math.min(f,r+l-u))}}else if(s==="concrete"){for(let h=0;h<a*l/60;h++)n.fillStyle=c(.07),n.fillRect(i+t()*a,r+t()*l,2+t()*6,1+t()*3);n.fillStyle="rgba(0,0,0,.06)";for(let h=r;h<r+l;h+=32)n.fillRect(i,h,a,1);for(let h=i;h<i+a;h+=64)n.fillRect(h,r,1,l);n.fillStyle="rgba(0,0,0,.12)";for(let h=r+8;h<r+l;h+=16)for(let f=i+10;f<i+a;f+=21)n.fillRect(f,h,1.5,1.5);if(e.boards)for(let h=i;h<i+a;h+=5)n.fillStyle=`rgba(${t()<.5?"0,0,0":"255,255,255"},${.03+t()*.06})`,n.fillRect(h,r,2+t()*3,l);if(e.grooves){n.fillStyle="rgba(0,0,0,.2)";for(let h=i+e.grooves/2;h<i+a;h+=e.grooves)n.fillRect(h,r,1.5,l)}}else if(s==="stucco")for(let h=0;h<a*l/40;h++)n.fillStyle=c(.05),n.fillRect(i+t()*a,r+t()*l,1+t()*3,1+t()*2);else if(s==="metal")for(let h=i;h<i+a;h+=6)n.fillStyle="rgba(255,255,255,.18)",n.fillRect(h,r,2,l),n.fillStyle="rgba(0,0,0,.12)",n.fillRect(h+3,r,1,l);if(s!=="plain")for(let h=0;h<a/40;h++){let f=i+t()*a,d=n.createLinearGradient(0,r,0,r+l);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,.05)"),n.fillStyle=d,n.fillRect(f,r,3+t()*8,l)}}function Vs(n,t,e,s,o,i,r,a,l,c=1,h=s.frame){let f=n.createLinearGradient(o,i,o+r*.3,i+a);f.addColorStop(0,s.glass[1]),f.addColorStop(.55,s.glass[0]),f.addColorStop(1,Ri(s.glass[0],-.15)),n.fillStyle=f,n.fillRect(o,i,r,a),n.fillStyle="rgba(255,255,255,.07)",n.beginPath(),n.moveTo(o+r*.15,i),n.lineTo(o+r*.45,i),n.lineTo(o+r*.2,i+a),n.lineTo(o,i+a),n.lineTo(o,i+a*.6),n.fill();let d=r/c;for(let u=0;u<c;u++){let p=o+u*d;e()<(s.blinds??.3)&&(n.fillStyle=e()<.5?"rgba(230,226,214,.55)":"rgba(200,205,210,.45)",n.fillRect(p+1,i+1,d-2,a*(.2+e()*.5))),e()<l&&(t.fillStyle=e()<.75?"#ffd9a0":"#d6ebff",t.fillRect(p+1,i+1,d-2,a-2))}n.fillStyle=h;for(let u=1;u<c;u++)n.fillRect(o+u*d-1.5,i,3,a);if(s.panes){let u=s.panes,p=a*(u.top||0),x=(m,g,y,w)=>{for(let M=1;M<y;M++)n.fillRect(o+M*r/y-1,m,2,g);for(let M=1;M<w;M++)n.fillRect(o,m+M*g/w-1,r,2)};p&&(x(i,p,u.topCols||2,u.topRows||2),n.fillRect(o,i+p-3,r,6)),x(i+p,a-p,u.cols||4,u.rows||4)}n.strokeStyle=h,n.lineWidth=3,n.strokeRect(o+1.5,i+1.5,r-3,a-3),n.fillStyle="rgba(0,0,0,.22)",n.fillRect(o+3,i+3,r-6,3),n.fillRect(o+3,i+3,3,a-6)}function Zp(n,t,e,s,o){let i=s/2;n.beginPath(),n.moveTo(t,e+o),n.lineTo(t,e+i),n.arc(t+i,e+i,i,Math.PI,0),n.lineTo(t+s,e+o),n.closePath()}function Xf(n,t,e){n.fillStyle="#d5d6d2",n.fillRect(t,e,18,12),n.fillStyle="#9a9c98",n.beginPath(),n.arc(t+11,e+6,4,0,Math.PI*2),n.fill(),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(t,e+12,18,2)}function ja(n,t,e,s,o,i){let l=i==="top"&&s.top&&s.top!=="same"?s.top:s.win;if(i==="top"&&l==="glass")return Jp(n,t,e,s,o,(s.fins??5)>0);if(l==="none")return;let c=.17,h=128*(s.winH??.5),f=o+(128-h)*.42;if(l==="punched"||l==="pair"||l==="arch"||l==="round"||l==="slit"){let d=l==="pair"?2:l==="slit"?s.split||4:1;for(let u=0;u<4;u++){let p=u*128,x=128/d;s.accentBay===u&&s.accent&&Zo(n,e,s,"panel",s.accent,p,o,128,128);for(let m=0;m<d;m++){let g=l==="slit"?x*.42*(s.winW??1)*2:x*(s.winW??.5)*(l==="pair"?1.6:1),y=p+m*x+(x-Math.min(g,x-4))/2,w=Math.min(g,x-4);if(l==="round"){let M=Math.min(w,h)/2,b=y+w/2,v=f+h/2;if(s.surround){let E=M+11;n.fillStyle=s.surround,n.fillRect(b-E,v-E,E*2,E*2+12)}n.fillStyle="rgba(70,72,74,.7)",n.fillRect(b-M*.7,v+M+8,M*1.4,6),n.fillStyle=s.frame,n.beginPath(),n.arc(b,v,M+3,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(b,v,M,0,Math.PI*2),n.clip(),Vs(n,t,e,s,b-M,v-M,M*2,M*2,c,1,"rgba(0,0,0,0)"),n.restore();continue}if(s.surround&&(n.fillStyle=s.surround,n.fillRect(y-9,f-8,w+18,h+16)),l==="arch"){let M=h*1.1;n.fillStyle=s.frame,Zp(n,y-3,f-3-h*.1,w+6,M+6),n.fill(),n.save(),Zp(n,y,f-h*.1,w,M),n.clip(),Vs(n,t,e,s,y,f-h*.1,w,M,c,s.split||1),n.restore()}else Vs(n,t,e,s,y,f,w,h,c,l==="slit"?1:s.split||1);if(s.apron&&(n.fillStyle=s.apron,n.fillRect(y,f+h,w,h*(s.apronH??.3))),s.sill&&(n.fillStyle=s.sill,n.fillRect(y-4,f+h,w+8,5)),s.lintel&&l!=="arch"&&(n.fillStyle=s.lintel,n.fillRect(y-5,f-11,w+10,8),n.fillStyle="rgba(0,0,0,.2)",n.fillRect(y-5,f-3,w+10,2)),s.vents&&m===0){n.fillStyle=s.vents;for(let M of u===0?[0,512]:[p])for(let b=f+2;b<f+h-4;b+=8)n.fillRect(M-6,b,3,5),n.fillRect(M+3,b,3,5)}if(s.awning){let M=y-8,b=w+16,v=Math.min(30,h*.48),E=f-v*.4;n.fillStyle="rgba(0,0,0,.28)",n.fillRect(y,E+v,w,7),n.fillStyle=s.awning,n.fillRect(M,E,b,v),n.fillStyle="rgba(255,255,255,.22)",n.fillRect(M,E,b,3),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(M,E+v-3,b,3),n.fillStyle="rgba(240,240,240,.8)",n.fillRect(M+b*.32,E+v*.45,b*.36,2)}s.ac&&i!=="ground"&&e()<s.ac&&Xf(n,y+w/2-9+(e()-.5)*20,f+h+7)}}}else if(l==="stagger"){if(s.ribs)for(let u=0;u<512;u+=32)n.fillStyle=s.ribs,n.fillRect(u-1,o,3,128),n.fillStyle="rgba(0,0,0,.16)",n.fillRect(u+2,o,2,128);for(let u=0;u<4;u++){let p=e()<.55?2:e()<.78?3:1,x=Math.floor(e()*(5-p)),m=u*128+x*32+3,g=p*32-6;n.fillStyle=s.frame,n.fillRect(m-3,f-3,g+6,h+6),Vs(n,t,e,s,m,f,g,h,c,p)}}else if(l==="ribbon"){if(s.spandrel&&(n.fillStyle=s.spandrel,n.fillRect(0,o,512,128)),Vs(n,t,e,s,0,f,512,h,c,(s.split||3)*4),s.sill&&(n.fillStyle=s.sill,n.fillRect(0,f+h,512,7),n.fillStyle="rgba(0,0,0,.18)",n.fillRect(0,f+h+7,512,2)),s.lintel&&(n.fillStyle=s.lintel,n.fillRect(0,f-6,512,6)),s.ac&&i!=="ground")for(let d=0;d<4;d++)e()<s.ac&&Xf(n,d*128+20+e()*80,f+h+12)}else if(l==="curtain"||l==="fins")Jp(n,t,e,s,o,l==="fins");else if(l==="pv"){let u=s.pvFrame||"#8f9498";n.fillStyle=u,n.fillRect(0,o,512,128);let p=(g,y)=>{for(let w=0;w<8;w++){let M=w*64,b=n.createLinearGradient(M,g,M+64*.5,g+y);b.addColorStop(0,"#2e3c50"),b.addColorStop(1,"#151d28"),n.fillStyle=b,n.fillRect(M+3,g+3,58,y-6),n.fillStyle="rgba(150,170,195,.2)";for(let v=M+10;v<M+64-4;v+=8)n.fillRect(v,g+3,1,y-6);for(let v=g+10;v<g+y-4;v+=8)n.fillRect(M+3,v,58,1)}},x=Math.round(128*.33),m=Math.round(128*.36);p(o,x),Vs(n,t,e,s,0,o+x,512,m,c,(s.split||4)*4,s.frame),p(o+x+m,128-x-m)}else if(l==="grid"){let d=s.gridPier||16,u=14;n.fillStyle=s.spandrel||Ri(s.wall,-.06);for(let p=0;p<4;p++){let x=p*128+d/2,m=128-d;n.fillRect(x,o+u,m,128-u*2);let g=m*(s.winW??.8),y=(128-u*2)*(s.winH??.6),w=x+(m-g)/2,M=o+u+4;n.fillStyle="rgba(0,0,0,.35)",n.fillRect(w-4,M-4,g+8,y+8),Vs(n,t,e,s,w,M,g,y,c,s.split||2),s.ac&&e()<s.ac&&Xf(n,w+6+e()*(g-30),M+y+6),n.fillStyle="rgba(0,0,0,.28)",n.fillRect(x,o+u,m,6),n.fillRect(x,o+u,5,128-u*2)}}if(s.glassBay!=null){let d=s.glassBay*128;n.fillStyle=s.frame,n.fillRect(d,o,128,128),Vs(n,t,e,{...s,glass:s.bayGlass||s.glass},d+6,o,116,118,.45,2)}s.band&&(n.fillStyle=s.band,n.fillRect(0,o+128-7,512,7)),s.piers&&qf(n,s,o,128)}function qf(n,t,e,s){let o=t.pierW||10;for(let i=0;i<4;i++){let r=i*128+128-o/2;n.fillStyle="rgba(0,0,0,.22)",n.fillRect(r+o,e,4,s),n.fillStyle=t.piers,n.fillRect(r,e,o,s),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(r,e,2,s)}}function Jp(n,t,e,s,o,i){if(Vs(n,t,e,s,0,o,512,116,.45,(s.split||3)*4),n.fillStyle=s.band||s.frame,n.fillRect(0,o+128-12,512,12),n.fillStyle="rgba(0,0,0,.2)",n.fillRect(0,o+128-12-3,512,3),i){let c=(s.fins||6)*4,h=512/c;for(let f=0;f<c;f++){let d=f*h+h*.3,u=s.finW||6;n.fillStyle="rgba(0,0,0,.25)",n.fillRect(d+u-1,o,3,128),n.fillStyle=s.fin||"#eeeeea",n.fillRect(d,o,u,128)}}}function qM(n,t,e,s,o){if(jM(n,t,e,s,o),s.piers&&s.groundPiers&&qf(n,s,o,128),s.groundCap){n.fillStyle=s.groundCap,n.fillRect(0,o,512,21.76),n.fillStyle="rgba(0,0,0,.38)";for(let r=2;r<512;r+=9)n.fillRect(r,o+5,4,21.76-9);n.fillStyle="rgba(0,0,0,.25)",n.fillRect(0,o+21.76,512,3)}}function jM(n,t,e,s,o){let a=s.ground||"same";if(a==="same")return ja(n,t,e,s.groundWinH?{...s,winH:s.groundWinH,ac:0}:s,o,"ground");if(a==="blank")return Zo(n,e,s,s.groundMat||s.mat,s.groundWall||s.wall,0,o,512,128);if(a==="solid"){Zo(n,e,s,s.groundMat||s.mat,s.groundWall||s.wall,0,o,512,128);let c={...s,winW:.5,winH:.42,sill:null,ac:0};ja(n,t,e,{...c,win:"punched"},o,"ground");return}let l=s.groundFrame||s.frame;if(a==="glass"||a==="shop"){let c=o+20.48,h=128*.84-4;if(a==="shop")for(let d=0;d<4;d++){let u=["#c8463c","#2f6db3","#f0b429","#3d9a5b","#e0e0e0","#8a3fa0"];n.fillStyle=u[Math.floor(e()*u.length)],n.fillRect(d*128+4,o+4,120,128*.13),t.fillStyle="rgba(255,240,200,.8)",t.fillRect(d*128+4,o+4,120,128*.13)}else n.fillStyle=l,n.fillRect(0,o+128*.08,512,128*.08);Vs(n,t,e,s,0,c,512,h,a==="shop"?.9:.7,12,l);let f=162;n.fillStyle="rgba(20,25,30,.55)",n.fillRect(f,c+h*.3,60,h*.7),n.fillStyle=l,n.fillRect(f+29,c+h*.3,2,h*.7)}else if(a==="pilotis"||a==="arcade"){let c=n.createLinearGradient(0,o,0,o+128);c.addColorStop(0,"#1f2226"),c.addColorStop(1,"#3a3d40"),n.fillStyle=c,n.fillRect(0,o,512,128),a==="arcade"?Vs(n,t,e,{...s,glass:[Ri(s.glass[0],-.3),Ri(s.glass[1],-.35)]},0,o+128*.22,512,128*.72,.6,12,l):$M(n,t,e,o,128),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(0,o,512,8);for(let h=0;h<=4;h++){let f=h*128-9;Zo(n,e,s,s.mat==="brick"?"brick":"plain",s.wall,Math.max(0,f),o,18,128),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(f+15,o,3,128)}}}function $M(n,t,e,s,o){let r=37.64705882352941,a=o/3;n.fillStyle="#6a6d70",n.fillRect(0,s,512,o*.13),n.fillStyle="#3c3f43",n.fillRect(0,s+o*.13,512,o*.75),n.fillStyle="rgba(255,255,255,.05)";for(let c=0;c<512;c+=32)n.fillRect(c,s+o*.13,1,o*.75);n.fillStyle="#56585b",n.fillRect(0,s+o*.88,512,o*.12);let l=Math.floor(e()*4);for(let c=0;c<4;c++){let h=c*128;if(n.fillStyle="#eef0f0",n.fillRect(h+128*.3,s+o*.045,128*.4,3),t.fillStyle="rgba(235,245,255,.9)",t.fillRect(h+128*.3,s+o*.045,128*.4,3),n.fillStyle="rgba(240,240,230,.55)",n.fillRect(h+4,s+o*.93,3,o*.07),c===l){let y=1.6*r,w=2.2*a,M=h+(128-y)/2,b=s+o*.88-w;n.fillStyle="#6f6a60",n.fillRect(M-4,b-4,y+8,w+4),n.fillStyle="#9fb0b8",n.fillRect(M,b,y,w),t.fillStyle="rgba(255,236,190,.7)",t.fillRect(M,b,y,w),n.fillStyle="rgba(255,255,255,.25)",n.fillRect(M+3,b+3,y*.18,w-6),n.fillStyle="#3d4246",n.fillRect(M+y/2-1,b,2,w),n.fillRect(M,b+w*.45,y,2),n.fillStyle="#b8b2a4",n.fillRect(M+y+8,b+w*.35,.5*r,.6*a),l=-1;continue}if(e()<.25)continue;let f=(1.75+e()*.1)*r,d=(1.45+e()*.25)*a,u=h+(128-f)/2+(e()-.5)*10,p=s+o*.97,x=["#e9eaea","#e9eaea","#1d2023","#8e9398","#5d6266","#2f4a6e","#9b2c26"][Math.floor(e()*7)];n.fillStyle="#141516",n.fillRect(u+f*.06,p-.35*a,f*.2,.35*a),n.fillRect(u+f*.74,p-.35*a,f*.2,.35*a);let m=p-d,g=m+d*.42;n.fillStyle=x,n.beginPath(),n.moveTo(u,p-.25*a),n.lineTo(u,g+4),n.lineTo(u+f*.14,m+3),n.lineTo(u+f*.86,m+3),n.lineTo(u+f,g+4),n.lineTo(u+f,p-.25*a),n.closePath(),n.fill(),n.fillStyle="#1b2228",n.fillRect(u+f*.17,m+d*.1,f*.66,d*.28),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(u+f*.2,m+d*.12,f*.2,d*.08),n.fillStyle="#c21f1f",n.fillRect(u+2,g+6,f*.17,d*.1),n.fillRect(u+f*.83-2,g+6,f*.17,d*.1),n.fillStyle="#f2f2ee",n.fillRect(u+f*.38,g+d*.2,f*.24,d*.09),n.fillStyle="rgba(0,0,0,.45)",n.fillRect(u,p-.3*a,f,.08*a)}}function t1(n,t,e,s,o=1){let i=e;n.setTransform(o,0,0,o,0,0),t.setTransform(o/2,0,0,o/2,0,0);let r=WM(s);t.fillStyle="#000",t.fillRect(0,0,512,800),Zo(n,r,i,i.mat||"plain",i.wall,0,0,512,800),i.parapet&&Zo(n,r,i,i.parapetMat||(i.mat==="brick"?"brick":"plain"),i.parapet,0,Rr.para,512,32),n.fillStyle="rgba(255,255,255,.22)",n.fillRect(0,0,512,4),n.fillStyle="rgba(0,0,0,.18)",n.fillRect(0,29,512,3),i.coping&&(n.fillStyle=i.coping,n.fillRect(0,0,512,6),n.fillStyle="rgba(0,0,0,.2)",n.fillRect(0,6,512,2)),i.piers&&i.piersTop&&qf(n,i,0,32);let a=i.topFloor?{...i,...i.topFloor}:i;if(i.topFloor?.wall&&Zo(n,r,a,a.mat||"plain",a.wall,0,Rr.top,512,128),a.ledge){let l=Rr.top+(128-128*(a.winH??.5))*.42+128*(a.winH??.5);n.fillStyle=a.ledge,n.fillRect(0,l,512,9),n.fillStyle="rgba(0,0,0,.32)",n.fillRect(0,l+9,512,4)}ja(n,t,r,a,Rr.top,"top");for(let l=0;l<4;l++){let c=Rr.typ+l*128;if(l===3&&i.ground2){Zo(n,r,i,i.groundMat||i.mat,i.groundWall||i.wall,0,c,512,128),ja(n,t,r,{...i,win:i.ground2,surround:null,ac:0},c,"typ");continue}ja(n,t,r,i,c,"typ")}qM(n,t,r,i,Rr.ground)}var jf=128/800;Qp(n=>{let t=new Gt(n);return[t.r,t.g,t.b]});var ro={ground:[0,128/800],typ:[128/800,640/800],top:[640/800,768/800],para:[768/800,1]},_r={redbrick:{wall:"#8c4434",mat:"brick",joint:"#b9a99a",win:"ribbon",winW:1,winH:.46,split:3,glass:["#3c4f60","#8597a6"],frame:"#d9d6cf",sill:"#e4dfd4",lintel:"#d6d0c4",spandrel:null,ground:"same",parapet:"#7d3c2f",roof:"#7a7c78",ac:.12,tint:.05},redbrickPunched:{wall:"#7e3d31",mat:"brick",joint:"#a8968a",win:"punched",winW:.62,winH:.46,split:3,glass:["#344757","#7d909f"],frame:"#eceae4",sill:"#ddd6c9",ground:"same",parapet:"#71372c",roof:"#80807a",ac:.12,tint:.04},redbrickSci:{wall:"#9a4f3b",mat:"brick",joint:"#c2ab98",win:"punched",winW:.42,winH:.42,split:2,glass:["#2f4b4a","#7aa39a"],frame:"#f0ede6",sill:"#e6e0d4",ground:"glass",groundFrame:"#d8d2c4",lintel:"#ece7dc",vents:"rgba(48,30,24,.78)",parapet:"#e2dccf",roof:"#6f8a5c",tint:.03},redbrickArch:{wall:"#7c3a2f",mat:"brick",joint:"#a89485",win:"punched",winW:.5,winH:.5,split:2,glass:["#3a4e60","#90a5b6"],frame:"#f0ede6",sill:"#e8e3da",ground:"same",top:"arch",parapet:"#6f342a",roof:"#7c6a55",ac:.35,tint:.03,bay:3},redbrickGlass:{wall:"#96503f",mat:"brick",joint:"#bba898",win:"punched",winW:.66,winH:.56,split:3,glass:["#3f5a58","#86a39c"],frame:"#3d4744",sill:"#8a4a3c",ground:"same",parapet:"#7a4034",roof:"#7d6550",tint:.03},redbrickHQ:{wall:"#ab573d",mat:"brick",joint:"#c9a896",win:"punched",winW:.62,winH:.54,split:2,glass:["#35597a","#a9c3d8"],frame:"#4d5a66",surround:"#93492f",sill:null,ground:"same",groundWinH:.8,groundFrame:"#55585a",top:"glass",topFloors:2,topFloor:{glass:["#7f98ab","#d3e0ea"],frame:"#8a98a3"},fins:0,parapet:"#93abbb",parapetMat:"plain",coping:"#7d8a94",roof:"#8e7a5c",ac:0,tint:.02},redbrickBlock:{wall:"#a24f3a",mat:"brick",joint:"#c9ae98",win:"punched",winW:.2,winH:.36,split:1,glass:["#262e36","#5d6a76"],frame:"#4a2e24",ground:"glass",groundFrame:"#3c4146",parapet:"#a24f3a",roof:"#8a5a48",tint:.01,bay:4.5},darkCurtain:{wall:"#2f3337",mat:"plain",win:"pv",split:4,bay:2.7,top:"pv",blinds:0,glass:["#1f2a33","#5d7182"],frame:"#3a3f44",band:"#8f9498",pvFrame:"#8f9498",ground:"glass",groundFrame:"#25282b",parapet:"#3a3e42",roof:"#55595c",tint:.01},greyPunched:{wall:"#b9bbbb",mat:"panel",joint:"#a3a5a5",tileW:40,tileH:32,win:"punched",winW:.3,winH:.3,split:1,glass:["#22282e","#525d68"],frame:"#2f3337",ground:"glass",groundFrame:"#3e4246",parapet:"#c0c2c2",roof:"#6d8a5c",tint:.01,bay:3},greyStone:{wall:"#9a9996",mat:"stone",joint:"#8a8986",tileW:44,tileH:30,win:"none",ground:"same",glass:["#4f5d60","#aebdb8"],frame:"#2b2e30",parapet:"#9a9996",parapetMat:"stone",roof:"#8d8f90",tint:.01,bay:3.4},oldbrick:{wall:"#6e4234",mat:"brick",joint:"#9a8a7c",win:"punched",winW:.3,winH:.62,split:1,glass:["#2c3640","#6a7a86"],frame:"#e6e1d6",sill:"#cfc6b6",ground:"same",parapet:"#6e4234",roof:"#5a5f64",roofType:"gable",floor:4.6,tint:.04,bay:3},stucco:{wall:"#ece6d8",mat:"stucco",win:"arch",winW:.4,winH:.58,split:1,glass:["#3b4650","#7b8a95"],frame:"#8a7f70",ground:"same",parapet:"#e4ddcd",roof:"#5a5f63",roofType:"gable",floor:5.5,tint:.02},redbrickLib:{wall:"#9b513f",mat:"brick",joint:"#c2a493",win:"punched",winW:.72,winH:.44,split:3,glass:["#34516c","#98b6cf"],frame:"#3b4147",sill:null,piers:"#a45946",pierW:12,ground:"same",parapet:"#954e3d",roof:"#c9c6be",tint:.02},tileBeige:{wall:"#cbbfa8",mat:"tile",joint:"#ada08a",tileW:60,tileH:30,win:"punched",winW:.5,winH:.52,split:2,glass:["#2f6a70","#93c9c8"],frame:"#a3a7a4",sill:null,piers:"#d6cbb5",pierW:14,ground:"same",groundFrame:"#5b4b48",parapet:"#c4b8a1",roof:"#86705c",tint:.03},beigeFins:{wall:"#dccdab",mat:"tile",joint:"#cbbb98",tileW:32,tileH:32,win:"punched",winW:.56,winH:.5,split:2,glass:["#2c4f5c","#7fb0bb"],frame:"#53616b",surround:"#cfbf9c",piers:"#6f8ea6",pierW:12,ground:"glass",groundFrame:"#7d7568",parapet:"#d5c6a4",roof:"#5f6266",tint:.02},whiteFrame:{wall:"#e6e3dc",mat:"concrete",win:"grid",winW:.82,winH:.62,split:2,gridPier:14,glass:["#4f6f8f","#b4cadb"],frame:"#2d62a3",spandrel:"#bdb5a8",ground:"arcade",parapet:"#ebe6de",roof:"#d9d6d0",tint:.02},concreteGrid:{wall:"#b3b1a9",mat:"concrete",win:"grid",winW:.5,winH:.5,split:2,gridPier:22,glass:["#2e3a46","#66788a"],frame:"#6d6f6c",spandrel:"#aaa8a0",ground:"same",parapet:"#b0aea6",roof:"#c9c7c0",ac:.4,tint:.03},concreteBoard:{wall:"#8e8c85",mat:"concrete",boards:!0,win:"slit",winW:.3,winH:.6,split:1,glass:["#26303a","#5d7080"],frame:"#4d4b46",ground:"glass",groundFrame:"#55534e",parapet:"#6f6d67",roof:"#5f7356",tint:.02},metalSilver:{wall:"#c3c9d0",mat:"panel",joint:"#a9b0b9",tileW:64,tileH:42,win:"stagger",winH:.44,ribs:"#dfe3e8",glass:["#4a8189","#a9d3d6"],frame:"#6a7682",ground:"glass",groundFrame:"#55606b",parapet:"#cdd2d8",roof:"#8d939a",tint:.02},panelGrey:{wall:"#e3e1db",mat:"tile",joint:"#d2d0ca",tileW:32,tileH:32,win:"punched",winW:.6,winH:.46,split:2,glass:["#34495c","#8399ac"],frame:"#4d5258",apron:"#a5a7a8",apronH:.5,ground:"solid",groundWall:"#cbb68c",groundMat:"panel",parapet:"#d8d6d0",roof:"#9a9c9c",tint:.02},finsWhite:{wall:"#e9e9e4",mat:"plain",win:"fins",fins:6,finW:10,fin:"#f8f8f4",glass:["#5d9cbc","#c2e3f0"],frame:"#a9b3b8",band:"#e4e6e5",ground:"arcade",groundFrame:"#4e5759",parapet:"#efefea",roof:"#6c7074",tint:.01,bay:3.6},darkStone:{wall:"#6b6e71",mat:"stone",joint:"#5c5f62",tileW:40,tileH:32,win:"punched",winW:.3,winH:.32,split:1,glass:["#22303b","#52687a"],frame:"#3a3d40",ground:"glass",groundFrame:"#3a3d40",top:"glass",fin:"#d8dcdc",fins:5,parapet:"#4a4d50",roof:"#4f5356",tint:.01},sidaeBrick:{wall:"#8a4537",mat:"brick",joint:"#b39d8e",win:"pair",winW:.36,winH:.5,split:2,glass:["#33444d","#a3b5bc"],frame:"#2c2d2f",sill:null,ground:"same",topFloor:{wall:"#d6c7ab",mat:"stucco",win:"punched",winW:.74,winH:.6,split:4,ledge:"#c9bba1"},piers:"#ebe8e1",pierW:12,piersTop:!0,parapet:"#d6c7ab",parapetMat:"stucco",coping:"#3f9a76",roof:"#cfd1ce",tint:.02,bay:6.4},boardRed:{wall:"#a3624b",mat:"panel",joint:"#7d4636",tileW:7,tileH:128,win:"punched",winW:.6,winH:.56,split:2,glass:["#3b4d55","#b7c8ce"],frame:"#aab4b8",ground:"same",parapet:"#93563f",roof:"#9a9c98",tint:.02,bay:4},sidaeMid:{wall:"#8a4537",mat:"brick",joint:"#b39d8e",win:"none",ground:"same",topFloor:{wall:"#d6c7ab",mat:"stucco",win:"none"},parapet:"#d6c7ab",parapetMat:"stucco",coping:"#3f9a76",roof:"#cfd1ce",tint:.02,bay:6.4},sidaeEnd:{wall:"#d8c9ae",mat:"stucco",win:"punched",winW:.3,winH:.46,split:2,glass:["#33444d","#a3b5bc"],frame:"#2c2d2f",ground:"same",parapet:"#d8c9ae",parapetMat:"stucco",roof:"#c9cbc8",tint:.02,bay:4.2},sidaeTower:{wall:"#d4bf8c",mat:"stucco",win:"punched",winW:.86,winH:.66,split:3,glass:["#33444d","#a3b5bc"],frame:"#2c2d2f",ground:"blank",top:"none",parapet:"#d4bf8c",parapetMat:"stucco",coping:"#3f9a76",roof:"#7fa891",tint:.01,bay:2.2},concreteGlass:{wall:"#8e908f",mat:"concrete",win:"curtain",split:3,glass:["#4a5c74","#a6b8cc"],frame:"#6b737a",band:"#7e8285",ground:"solid",groundWall:"#9a9b99",parapet:"#8a8c8b",roof:"#8c8e8d",tint:.02},stoneGrid:{wall:"#dcdad4",mat:"stone",joint:"#c9c6bf",tileW:32,tileH:32,win:"pair",winW:.22,winH:.16,split:1,glass:["#2b4f55","#7aa9ab"],frame:"#8f8c86",ground:"same",parapet:"#e2e0da",roof:"#cfccc4",tint:.01},curtain:{wall:"#e6e8e6",mat:"panel",joint:"#cfd2d0",tileW:64,tileH:64,win:"curtain",split:3,glass:["#4d6b78","#a9c4cc"],frame:"#c9cfd1",band:"#e3e6e4",ground:"glass",groundFrame:"#b5bcbf",parapet:"#e9ebe9",roof:"#6d8a5c",tint:.01},shed:{wall:"#c3c6c4",mat:"metal",win:"punched",winW:.3,winH:.25,split:1,glass:["#3b4650","#7b8a95"],frame:"#8a8f92",ground:"solid",groundWall:"#a9acaa",parapet:"#b9bcba",roof:"#5f7d9c",tint:.03,floor:4.5},dorm:{wall:"#b8694b",mat:"brick",joint:"#d8c2b0",win:"round",winW:.42,winH:.42,split:1,glass:["#3f6a72","#8fc0c4"],frame:"#f2f0ea",surround:"#f2f0ea",ground:"solid",groundWall:"#dcdedb",groundMat:"stone",ground2:"round",parapet:"#e6e6e2",roof:"#8d8a84",tint:.02,bay:2.8},dormRect:{wall:"#b8694b",mat:"brick",joint:"#d8c2b0",win:"punched",winW:.46,winH:.42,split:2,glass:["#3f6a72","#8fc0c4"],frame:"#f2f0ea",apron:"#ecebe6",apronH:.22,ground:"solid",groundWall:"#dcdedb",groundMat:"stone",ground2:"round",parapet:"#e6e6e2",roof:"#8d8a84",tint:.02,bay:3},dormWhite:{wall:"#dfe0dc",mat:"stone",joint:"#c9cbc6",tileW:48,tileH:30,win:"punched",winW:.56,winH:.5,split:2,glass:["#3f6a72","#8fc0c4"],frame:"#5d6563",sill:"#eceeea",ground:"same",parapet:"#e9eae6",roof:"#c9c9c4",tint:.02,bay:3.2},dormSlit:{wall:"#dfe0dc",mat:"stone",joint:"#c9cbc6",tileW:48,tileH:30,win:"slit",winW:.17,winH:.6,split:1,glass:["#3f6a72","#8fc0c4"],frame:"#c3c6c2",apron:"#a3a6a4",apronH:.15,ground:"same",parapet:"#e9eae6",roof:"#c9c9c4",tint:.02,bay:2.7},dormPanel:{wall:"#e6dcc4",mat:"panel",joint:"#d4c9b0",tileW:64,tileH:64,win:"punched",winW:.5,winH:.5,split:2,glass:["#3a4c5c","#8698a8"],frame:"#8e8070",accentBay:2,accent:"#8a4c38",sill:"#cfc4ad",ground:"same",parapet:"#d9cfb6",roof:"#7d8288",roofType:"gable",tint:.02},stone:{wall:"#c9b796",mat:"stone",joint:"#b8a684",tileW:42,tileH:32,win:"punched",winW:.56,winH:.52,split:2,glass:["#334c62","#7d98ad"],frame:"#6a5b48",sill:"#ddd0b6",ground:"same",parapet:"#c0ad8b",roof:"#8a857c",tint:.04},modern:{wall:"#d6d3cc",mat:"panel",joint:"#c2bfb8",tileW:64,tileH:64,win:"punched",winW:.74,winH:.56,split:3,glass:["#3b5e7d","#9dbad1"],frame:"#4a525c",band:"#c4c1ba",ground:"glass",groundFrame:"#4a525c",parapet:"#dcd9d2",roof:"#8f918f",tint:.04},villa:{wall:"#d8cdb8",mat:"stucco",win:"punched",winW:.42,winH:.46,split:2,glass:["#3a4a58","#7d8b96"],frame:"#8a8a88",sill:"#c9bfa9",ground:"pilotis",parapet:"#cfc3ad",roof:"#8c8f8a",floor:3,ac:.25,tint:.08},villaB:{wall:"#a96a52",mat:"brick",joint:"#c8b8a6",win:"punched",winW:.4,winH:.46,split:2,glass:["#34434f","#76858f"],frame:"#d9d4c8",sill:"#d4ccbd",ground:"pilotis",parapet:"#9a5f49",roof:"#868a86",floor:3,ac:.25,tint:.08},villaC:{wall:"#e6e2da",mat:"tile",joint:"#d6d1c8",tileW:32,tileH:16,win:"punched",winW:.46,winH:.46,split:2,glass:["#3a4a58","#7d8b96"],frame:"#6f7377",ground:"same",parapet:"#dcd7cd",roof:"#7f8c86",floor:3,ac:.3,tint:.06},houseA:{wall:"#9c5c47",mat:"brick",joint:"#c2b2a0",win:"punched",winW:.36,winH:.44,split:2,glass:["#34434f","#76858f"],frame:"#d3cec3",sill:"#cfc6b6",ground:"same",parapet:"#8e5341",roof:"#7f837e",floor:3,ac:.2,tint:.09},houseB:{wall:"#cbbda4",mat:"stucco",win:"punched",winW:.38,winH:.44,split:2,glass:["#3a4a58","#7d8b96"],frame:"#76716a",sill:"#bfb29a",ground:"same",parapet:"#c0b298",roof:"#878985",floor:3,ac:.2,tint:.09},apt:{wall:"#ece9e2",mat:"plain",win:"ribbon",winW:1,winH:.5,split:3,glass:["#40566a","#8ea3b4"],frame:"#b5b2aa",sill:"#d7d3ca",ground:"same",parapet:"#e2dfd8",roof:"#8a8d8a",floor:3,tint:.04},comm:{wall:"#b8bcc0",mat:"panel",joint:"#a6aaae",tileW:64,tileH:48,win:"punched",winW:.8,winH:.58,split:2,glass:["#30475c","#88a5bb"],frame:"#5d646b",ground:"shop",parapet:"#aeb2b6",roof:"#7f8285",floor:3.2,tint:.06}};for(let n of["villa","villaB","villaC","houseA","houseB"])_r[n].roofMix=!0;for(let n of["villa","villaB","villaC","houseA","houseB","apt"])_r[n+"Shop"]={..._r[n],ground:"shop"};function $f(n,t,e=1){let s=document.createElement("canvas");s.width=512*e,s.height=800*e;let o=document.createElement("canvas");o.width=512*e/2,o.height=800*e/2;let i=l=>{let c=new be(l);return c.wrapS=Ve,c.wrapT=gs,c.anisotropy=4,c.colorSpace=re,c},r=i(s),a=i(o);return Si("facade",{spec:n,seed:t,scale:e},[s,o],[r,a],()=>t1(s.getContext("2d"),o.getContext("2d"),n,t,e)),{map:r,em:a}}ge();Ge();ge();Ge();var KM=["fillStyle","strokeStyle","lineWidth","lineJoin","lineCap","globalAlpha","globalCompositeOperation"],ZM=new Set(["lineWidth","globalAlpha"]),JM=17,$a=class{constructor(){this.a=new Float64Array(65536),this.n=0,this.s=[],this.si=new Map,this.pats=[]}room(t){if(this.n+t<=this.a.length)return;let e=new Float64Array(Math.max(this.a.length*2,this.n+t));e.set(this.a.subarray(0,this.n)),this.a=e}str(t){let e=this.si.get(t);return e===void 0&&(e=this.s.length,this.s.push(t),this.si.set(t,e)),e}beginPath(){this.room(1),this.a[this.n++]=0}moveTo(t,e){this.room(3);let s=this.a;s[this.n++]=1,s[this.n++]=t,s[this.n++]=e}lineTo(t,e){this.room(3);let s=this.a;s[this.n++]=2,s[this.n++]=t,s[this.n++]=e}closePath(){this.room(1),this.a[this.n++]=3}fill(){this.room(1),this.a[this.n++]=4}stroke(){this.room(1),this.a[this.n++]=5}fillRect(t,e,s,o){this.room(5);let i=this.a;i[this.n++]=6,i[this.n++]=t,i[this.n++]=e,i[this.n++]=s,i[this.n++]=o}arc(t,e,s,o,i){this.room(6);let r=this.a;r[this.n++]=7,r[this.n++]=t,r[this.n++]=e,r[this.n++]=s,r[this.n++]=o,r[this.n++]=i}setLineDash(t){this.room(2+t.length);let e=this.a;e[this.n++]=8,e[this.n++]=t.length;for(let s of t)e[this.n++]=s}setTransform(t,e,s,o,i,r){this.room(7);let a=this.a;a[this.n++]=9,a[this.n++]=t,a[this.n++]=e,a[this.n++]=s,a[this.n++]=o,a[this.n++]=i,a[this.n++]=r}save(){this.room(1),this.a[this.n++]=18}restore(){this.room(1),this.a[this.n++]=19}translate(t,e){this.room(3);let s=this.a;s[this.n++]=20,s[this.n++]=t,s[this.n++]=e}rotate(t){this.room(2);let e=this.a;e[this.n++]=21,e[this.n++]=t}rect(t,e,s,o){this.room(5);let i=this.a;i[this.n++]=22,i[this.n++]=t,i[this.n++]=e,i[this.n++]=s,i[this.n++]=o}clip(){this.room(1),this.a[this.n++]=23}clearRect(t,e,s,o){this.room(5);let i=this.a;i[this.n++]=24,i[this.n++]=t,i[this.n++]=e,i[this.n++]=s,i[this.n++]=o}ellipse(t,e,s,o,i,r,a){this.room(8);let l=this.a;l[this.n++]=25,l[this.n++]=t,l[this.n++]=e,l[this.n++]=s,l[this.n++]=o,l[this.n++]=i,l[this.n++]=r,l[this.n++]=a}quadraticCurveTo(t,e,s,o){this.room(5);let i=this.a;i[this.n++]=26,i[this.n++]=t,i[this.n++]=e,i[this.n++]=s,i[this.n++]=o}createPattern(t,e){return this.pats.push({w:t.w,h:t.h,data:t.data,rep:e}),{pat:this.pats.length-1}}pack(){return{a:this.a.slice(0,this.n),s:this.s,pats:this.pats}}};KM.forEach((n,t)=>Object.defineProperty($a.prototype,n,{set(e){if(this.room(2),n==="fillStyle"&&typeof e=="object"){this.a[this.n++]=JM,this.a[this.n++]=e.pat;return}this.a[this.n++]=10+t,this.a[this.n++]=ZM.has(n)?e:this.str(e)}}));ge();Ge();ge();Ge();var tE=11.2;var eE=.3,nE=1.8,sE=nE*1.99;var oE=eE+sE+.25,E6=tE-oE-.3;ge();ge();var b6=new C,T6=new Be,v6=new Float64Array(24),S6=new Float64Array(18);Ge();var iE=[{name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uC55E \uB9C8\uB2F9",level:33.9-14.5,building:{name:"\uC815\uBCF4\uAE30\uC220\uAD00",floorUp:.15,noGrade:!0},pts:[[111,-14.5],[122.5,-14.5],[122.5,-21],[125.8,-21],[125.8,5],[127.5,5],[127.5,20],[81.6,19],[81.6,13.4],[111,13.4]],stairs:[{a:[114.05,-24.6],b:[113.95,-14.5],w:3.5,name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uBD81\uCABD \uACC4\uB2E8"},{a:[85.7,4.95],b:[85.6,13.4],w:6.9,name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uB0A8\uAD00 \uC11C\uCABD \uACC4\uB2E8"},{a:[103.5,5.6],b:[103.4,13.4],w:9.6,name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uB0A8\uAD00 \uB3D9\uCABD \uACC4\uB2E8"}]},{name:"21\uC138\uAE30\uAD00 \uC11C\uCABD \uAD11\uC7A5",level:17,building:{name:"21\uC138\uAE30\uAD00",h:26.6,floorUp:.1},pts:[[-122.5,-7.35],[-127.5,-7.8],[-125.16,-43.4],[-112.9,-43.4],[-114,-28.5],[-108.8,-28.1],[-109.68,-15.98],[-98.54,-15.98],[-99.1,-7.7],[-110.29,-7.7]],stairs:[{a:[-126.8,-18.45],b:[-128.05,-18.55],w:21.3,name:"21\uC138\uAE30\uAD00 \uC11C\uCABD \uD070 \uACC4\uB2E8"},{a:[-117.7,-44.8],b:[-117.7,-43.4],w:3.3,name:"21\uC138\uAE30\uAD00 \uAD11\uC7A5 \uBD81\uCABD \uACC4\uB2E8"}]},{name:"\uD559\uC0DD\uD68C\uAD00 \uC11C\uCABD \uBCBD\uB3CC\uAE38",level:14.35,color:"#9c7766",open:!0,pts:[[10.2,-59.8],[17.1,-59.8],[17.3,-46],[18,-40],[6.8,-40],[7.4,-46.1],[9.9,-46.2]],walk:[[13.65,-59.75],[13.2,-46],[12.4,-40]],stairs:[{a:[13.65,-59.75],b:[13.6,-63.6],w:6.8,name:"\uD559\uC0DD\uD68C\uAD00 \uC11C\uCABD \uACC4\uB2E8"}],reroute:[[[11,-61],[13.6,-66.2]]]},{name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8 \uCE35\uACC4\uCC38",level:15.7,color:"#9c7766",open:!0,grid:[[10,-105,16.6],[10,-100,15.7],[20,-100,15.7]],pts:[[11.9,-100.7],[17.4,-100.7],[18.6,-99],[11.9,-99]],stairs:[{a:[14.7,-100.7],b:[14.75,-103.7],w:5.5,steps:8,cheekH:.3,midRail:-1,name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8"},{a:[15.15,-97.4],b:[15.15,-99],w:6.6,cheeks:!1,name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8"}]},{name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8 \uC704",level:16.75,open:!0,groundTop:!0,pts:[[12.05,-104.95],[18.1,-104.95],[18.1,-103.7],[12,-103.7]]},{name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8 \uC704 \uC624\uB974\uB9C9",ramp:{a:[15,-114],b:[15,-106],y1:16.75},open:!0,groundTop:!0,pts:[[12.3,-114],[17.9,-114],[18.1,-104.95],[12.05,-104.95]]},{name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uBB38 \uAE38",level:16.45,color:"#9c7766",wall:"#9c7766",open:!0,cutPaths:!0,pts:[[98.6,-90.1],[119.35,-90.1],[119.35,-85.6],[98.6,-85.6]],stairs:[{a:[97.4,-87.75],b:[98.6,-87.75],w:3.8,color:"#9c7766",wall:"#9c7766",name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uBB38 \uAE38 \uACC4\uB2E8"},{a:[101.05,-84.3],b:[101.05,-85.6],w:2,color:"#9c7766",wall:"#9c7766",name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uC6D0 \uB760 \uACC4\uB2E8"}]},{name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uBB38 \uC55E\uB9C8\uB2F9",level:17.05,color:"#9c7766",wall:"#9c7766",open:!0,cutPaths:[[[120.7,-91.2],[129.9,-91.2],[129.3,-81.8],[120.9,-82.8],[120.7,-85.1]],[[125,-91.2],[130.9,-91.2],[131.3,-99.4],[125.2,-99.6]],[[120.4,-91.3],[125,-91.2],[125,-94.9],[120.8,-94.8],[120.3,-94.7],[119.6,-93.8],[119.4,-92.6]],[[120.9,-82.8],[134.4,-81.7],[134.3,-78.5],[120.2,-79.1],[119.6,-79.5],[119,-80.3],[118.9,-81.4],[119.4,-82.3],[119.9,-82.7]]],building:{name:"\uC778\uBB38\uD559\uAD00",floorUp:.2,ground:-.45},pts:[[120.7,-85.1],[120.9,-82.8],[119.9,-82.7],[119.4,-82.3],[118.9,-81.4],[119,-80.3],[119.6,-79.5],[120.2,-79.1],[134.3,-78.5],[134.4,-81.7],[129.3,-81.8],[129.9,-91.2],[130.9,-91.2],[131.3,-99.4],[125.2,-99.6],[125,-94.9],[120.8,-94.8],[120.3,-94.7],[119.6,-93.8],[119.4,-92.6],[120.4,-91.3],[120.7,-91.2]],stairs:[{a:[119.35,-87.75],b:[120.7,-87.75],w:3.9,color:"#9c7766",wall:"#9c7766",name:"\uC778\uBB38\uD559\uAD00 \uC815\uBB38 \uC55E \uACC4\uB2E8"}]},{name:"\uC778\uBB38\uD559\uAD00 \uC815\uBB38 \uAE38 \uBD81\uCABD \uD654\uB2E8",level:16.95,color:"#4a4036",wall:"#9c7766",pts:[[98.6,-92],[119.35,-92],[119.35,-90.1],[98.6,-90.1]]},{name:"\uC778\uBB38\uD559\uAD00 \uC815\uBB38 \uAE38 \uB0A8\uCABD \uD654\uB2E8",level:16.95,color:"#4a4036",wall:"#9c7766",pts:[[103,-85.6],[119.35,-85.6],[119.35,-83.6],[103,-83.6]]},{name:"21\uC138\uAE30\uAD00 \uC548\uB730",level:13.7,sunken:!0,pts:[[-96.82,-23.7],[-38.66,-19.35],[-36.27,-1.69],[-50.85,-2.75],[-50.78,-4.62],[-69.71,-5.95],[-69.78,-4],[-71.99,-4.24],[-71.92,-6.1],[-79.56,-6.67],[-79.59,-4.87],[-99.23,-5.9],[-98.93,-10.3],[-98.58,-15.4],[-98.02,-23.7]],stairs:[{a:[-89.3,-12.55],b:[-98.85,-12.8],w:4.3,name:"21\uC138\uAE30\uAD00 \uC548\uB730 \uACC4\uB2E8"}]},{name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9",level:23.1,color:"#9c7766",open:!0,cutPaths:!0,building:{name:"\uC11C\uC6B8\uC2DC\uB9BD\uB300\uD559\uAD50\uBC15\uBB3C\uAD00",floorUp:.3},pts:[[-250.3,-12.45],[-257.95,-12.6],[-260.35,-9.6],[-260.35,-.4],[-256.35,0],[-250.3,.1]],stairs:[{a:[-254.1,-13.35],b:[-254.1,-12.5],w:7.6,color:"#9c7766",cheeks:!1,name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9 \uBD81\uCABD \uACC4\uB2E8"},{a:[-259.75,-11.6],b:[-259.15,-11.1],w:3.9,color:"#9c7766",cheeks:!1,name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9 \uBD81\uC11C \uACC4\uB2E8"},{a:[-261.2,-6.8],b:[-260.35,-6.8],w:5.6,color:"#9c7766",cheeks:!1,name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9 \uC11C\uCABD \uACC4\uB2E8"}]},{name:"\uC2DC\uB300\uC778\uC7AC\uAD00-\uD14C\uB2C8\uC2A4\uC7A5 \uC624\uB974\uB9C9\uAE38",ramp:{a:[131.8,-190.9],b:[129.73,-222.9],y1:25.37},color:"#9c7766",rail:!0,abut:!0,pts:[[133.4,-191],[131.33,-223],[128.14,-222.79],[130.2,-190.79]]},{name:"\uD14C\uB2C8\uC2A4\uC7A5 \uC11C\uCABD \uBB38 \uC55E",level:25.37,color:"#9c7766",rail:!0,abut:!0,walk:[[129.73,-222.9],[129.53,-226.1]],pts:[[131.33,-223],[131.13,-226.2],[127.93,-225.99],[128.14,-222.79]]},{name:"\uD14C\uB2C8\uC2A4\uC7A5 \uC11C\uCABD \uBB38 \uC55E \uBD81\uCABD \uB0B4\uB9AC\uB9C9",ramp:{a:[129.31,-229.5],b:[129.53,-226.1],y1:25.37},color:"#9c7766",rail:!0,abut:!0,pts:[[131.13,-226.2],[130.91,-229.6],[127.71,-229.39],[127.93,-225.99]]},{name:"\uC790\uC8FC\uD130 \uBD81\uC11C \uACC4\uB2E8 \uC704",level:16.7,open:!0,pts:[[-91.1,-113],[-77,-112.3],[-77,-115.6],[-91.1,-115.6]]},{name:"\uC790\uC8FC\uD130 \uBD81\uC11C \uB9C8\uB2F9",level:15.45,sunken:!0,grid:[[-95,-110,16.45],[-95,-105,16.45],[-90,-110,15.3]],pts:[[-91.1,-113],[-77,-112.3],[-77.1,-110.6],[-74.4,-110.6],[-74.4,-104.6],[-76.6,-104.6],[-82.6,-102.1],[-86.8,-101.8],[-88.2,-103.5],[-91.2,-104.9]],stairs:[{a:[-83.75,-110.38],b:[-83.65,-112.63],w:13,name:"\uC790\uC8FC\uD130 \uBD81\uC11C \uB9C8\uB2F9 \uACC4\uB2E8"}]},{name:"\uC628\uC2E4 \uC11C\uCABD \uB2E8",level:18.3,open:!0,groundTop:!0,building:{inside:!0,floorUp:.3,ground:0},pts:[[125.1,54.2],[137.8,54.2],[137.4,76.5],[136.8,100.5],[120.1,102],[115.4,101.5],[116.5,82.8],[124.3,83]]},{name:"\uC628\uC2E4 \uAC00\uC6B4\uB370 \uB2E8",level:20.4,open:!0,groundTop:!0,building:{inside:!0,floorUp:.3,ground:0},pts:[[137.8,54.2],[150.9,54.2],[150.5,76.9],[150,98.7],[136.8,100.5],[137.4,76.5]]},{name:"\uC628\uC2E4 \uB3D9\uCABD \uB2E8",level:22.9,open:!0,groundTop:!0,building:{inside:!0,floorUp:.3,ground:0},pts:[[150.9,54.2],[166.5,54.9],[170.4,57],[169.4,84.4],[169.5,90.5],[150.2,90.5],[150.5,76.9]]}];var W6=[[[-263.6,-101.9],[-234.3,-115.9],[0],!1],[[-261.7,-121.65],[-255.4,-121.65],[-.5,.5],!0],[[-249.4,-122.55],[-242.6,-122.55],[-.5,.5],!0],...[[-349.3,-39.3],[-342,-42.4],[-319.8,-53.9],[-314.9,-57.5],[-300,-64]].map((n,t,e)=>t?[e[t-1],n,[-.5],!0]:null).filter(Boolean),...[[313.56,-194.58],[315.71,-192.4],[318.3,-190.38],[321.04,-188.8],[324.12,-187.35]].map((n,t,e)=>t?[e[t-1],n,[.9],!0]:null).filter(Boolean)];ge();ge();Ge();Va();Va();function fE(){if(typeof Worker>"u"||globalThis.__noPathWorker)return null;try{let n=new Worker(new URL("./pathworker.js",import.meta.url),{type:"module"});return n.ready=!1,n.onmessage=t=>{t.data.ready&&(n.ready=!0)},n.onerror=t=>{t.preventDefault?.(),n.failed=!0},n}catch{return null}}var uE=[[2],[0],[1,3]],dE=()=>{let n=uE.map(()=>fE());if(n.every(Boolean))return n;for(let t of n)t?.terminate();return null},_T=dE();ge();var pE=-.46199,zT=-pE;var mE=3.8,gE=.8,PT=gE+mE/2;ge();Ge();ge();Ge();ge();Ge();var T0=3.9*Math.PI/180,$T={cx:-248.6,cz:-249,ux:Math.cos(T0),uz:-Math.sin(T0),vx:Math.sin(T0),vz:Math.cos(T0)};ge();Ge();var nv=new C,sv=new C,ov=new C(0,1,0);ge();Ge();ge();Ge();function v0(n,t){if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let[s,o]=n[e-1],[i,r]=n[e];return i-s<1e-9?r:o+(r-o)*(t-s)/(i-s)}return n[n.length-1][1]}function r1(n,t){let e=new Gt(t),s=n.attributes.position.count,o=new Float32Array(s*3);for(let i=0;i<s;i++)o[i*3]=e.r,o[i*3+1]=e.g,o[i*3+2]=e.b;return n.setAttribute("color",new Ce(o,3)),n}function Qf(n,t){let e=new ne;return e.setAttribute("position",new Bt(n,3)),e.computeVertexNormals(),t?r1(e,t):e}function Ka(n,t){return n.index&&(n=n.toNonIndexed()),n.deleteAttribute("uv"),t?r1(n,t):n}var wn=(n,t,e,s,o,i,r)=>Ka(new W(n,t,e).translate(s,o,i),r);function ME(n,t,e){let[s,o,i]=n,r=[o[0]-s[0],o[1]-s[1],o[2]-s[2]],a=[i[0]-s[0],i[1]-s[1],i[2]-s[2]],l=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]];l[0]*t[0]+l[1]*t[1]+l[2]*t[2]<0&&(n=n.slice().reverse());let c=[];for(let h=1;h+1<n.length;h++)c.push(...n[0],...n[h],...n[h+1]);return Qf(c,e)}function s1(n,t){let e=n.map(a=>t(a).map(([l,c])=>[a,c,l])),s=e[0].length,o=[],i=(a,l,c)=>o.push(...a,...l,...c);for(let a=0;a+1<e.length;a++)for(let l=0;l<s;l++){let c=(l+1)%s,h=e[a][l],f=e[a+1][l],d=e[a+1][c],u=e[a][c];i(h,f,d),i(h,d,u)}let r=(a,l)=>{let c=[0,1,2].map(h=>a.reduce((f,d)=>f+d[h],0)/s);for(let h=0;h<s;h++){let f=(h+1)%s;l?i(c,a[f],a[h]):i(c,a[h],a[f])}};return r(e[0],!1),r(e[e.length-1],!0),Qf(o)}function o1(n,t,e,s){let o=$n.triangulateShape(n.map(([r,a])=>new wt(r,a)),[]),i=[];for(let r of[1,-1])for(let a of o){let[l,c,h]=a.map(f=>n[f]);((c[0]-l[0])*(h[1]-l[1])-(c[1]-l[1])*(h[0]-l[0]))*r<0&&([c,h]=[h,c]);for(let[f,d]of[l,c,h])i.push(f,d,r*(t(f,d)+e))}return Qf(i,s)}var Jf={morning:{L:3.595,W:1.595,H:1.485,axles:[1.15,-1.25],R:.29,clr:.16,noseH:.76,xa:.92,cowlH:.93,xw:.12,xc:-1.38,xr:-1.7,beltR:1,tumble:.15,aPil:.1,cPil:.24,B:[-.36],lamp:"pair",tail:"pair",grille:.8},ray:{L:3.595,W:1.595,H:1.7,axles:[1.18,-1.34],R:.29,clr:.16,noseH:.86,xa:1.06,cowlH:.99,xw:.42,xc:-1.64,xr:-1.71,beltR:1.02,tumble:.08,aPil:.12,cPil:.16,B:[-.22,-1.18],lamp:"pair",tail:"vert",grille:.55},avante:{L:4.71,W:1.825,H:1.42,axles:[1.455,-1.265],R:.315,clr:.15,noseH:.72,xa:1.02,cowlH:.91,xw:.08,xc:-.95,xr:-1.62,beltR:.98,deck:.98,tumble:.17,aPil:.11,cPil:.3,B:[-.24],lamp:"pair",tail:"bar",grille:1.05},sonata:{L:4.91,W:1.86,H:1.445,axles:[1.505,-1.335],R:.33,clr:.15,noseH:.72,xa:1.1,cowlH:.9,xw:.1,xc:-.98,xr:-1.86,beltR:.98,deck:.97,tumble:.17,aPil:.11,cPil:.32,B:[-.24],lamp:"pair",tail:"bar",grille:1.1},grandeur:{L:5.035,W:1.88,H:1.46,axles:[1.5375,-1.3575],R:.34,clr:.15,noseH:.8,xa:1.18,cowlH:.95,xw:.22,xc:-.95,xr:-1.72,beltR:1,deck:1.01,tumble:.16,aPil:.12,cPil:.34,B:[-.2],lamp:"bar",tail:"bar",grille:1.25},tucson:{L:4.63,W:1.865,H:1.665,axles:[1.395,-1.36],R:.36,clr:.21,noseH:.92,xa:1.22,cowlH:1.06,xw:.42,xc:-1.95,xr:-2.2,beltR:1.12,tumble:.14,aPil:.12,cPil:.4,B:[-.15,-1.25],lamp:"pair",tail:"pair",grille:1.2,clad:!0,rails:!0,rim:"#7d8287"},sorento:{L:4.815,W:1.9,H:1.7,axles:[1.4575,-1.3575],R:.37,clr:.21,noseH:.98,xa:1.28,cowlH:1.09,xw:.5,xc:-2.08,xr:-2.3,beltR:1.14,tumble:.13,aPil:.12,cPil:.3,B:[-.12,-1.3],lamp:"pair",tail:"vert",grille:1.3,clad:!0,rails:!0},carnival:{L:5.155,W:1.995,H:1.775,axles:[1.6,-1.49],R:.355,clr:.18,noseH:.95,xa:1.55,cowlH:1.08,xw:.6,xc:-2.35,xr:-2.5,beltR:1.1,tumble:.1,aPil:.14,cPil:.28,B:[.15,-1.45],lamp:"pair",tail:"bar",grille:1.35,rails:!0},porter:{L:5.115,W:1.69,H:1.97,axles:[1.62,-1.02],R:.33,Rr:.29,clr:.46,noseH:1.3,xa:2.42,cowlH:1.32,xw:2.2,xc:.95,xr:.88,beltR:1.3,tumble:.06,aPil:.09,cPil:.2,B:[],cab:.86,bedW:1.74,rearPane:[.2,.7,.32],rim:"#c3c7cb"}};Jf.taxi={...Jf.sonata,sign:!0};function EE(n){let{L:t,W:e,H:s,R:o,clr:i}=n,r=t/2,a=e/2,l=o+.075,c=n.cab??-r,h=n.cab!==void 0,f=n.deck!==void 0?[[c,n.deck-.1],[c+.12,n.deck],[n.xr,n.beltR],[n.xa,n.cowlH],[r-.1,n.noseH],[r,n.noseH-.07]]:[[c,n.beltR-(h?.02:.08)],[n.xr,n.beltR],[n.xa,n.cowlH],[r-.1,n.noseH],[r,n.noseH-.07]],d=[[c,i+(h?.03:.16)],[c+.35,i],[r-.35,i],[r,i+.13]],u=h?[[c,a*.98],[c+.08,a],[r-.25,a],[r,a*.93]]:[[c,a*.84],[c+.18,a*.95],[c+.55,a],[r-.65,a],[r-.22,a*.94],[r,a*.78]],p=[[n.xr,n.beltR],[n.xc,s-.05],[n.xc+.3,s-.015],[n.xw-.35,s],[n.xw,s-.04],[n.xa,n.cowlH]],x=q=>v0(f,q),m=q=>v0(d,q),g=q=>v0(u,q),y=q=>v0(p,q),w=q=>{let dt=m(q);for(let Et of n.axles){let ot=Math.abs(q-Et);ot<=l+1e-6&&(dt=Math.max(dt,o+Math.sqrt(Math.max(0,l*l-ot*ot))))}return dt},M=(q,dt,Et)=>[...new Set(q)].filter(ot=>ot>=dt-1e-6&&ot<=Et+1e-6).sort((ot,rt)=>ot-rt).filter((ot,rt,$t)=>rt===0||ot-$t[rt-1]>.01),b=[...f,...d,...u].map(([q])=>q);for(let q of n.axles){for(let dt of[-1,-.87,-.5,0,.5,.87,1])b.push(q+dt*l);b.push(q-l-.012,q+l+.012)}let v=q=>{let dt=m(q),Et=x(q),ot=g(q),rt=Et-Math.min(.09,(Et-dt)*.3),$t=Math.min(w(q),rt-.07),Dt=Math.min($t+.06,rt-.01),Qt=[[ot-.27,dt],[ot-.27,$t],[ot-.03,$t],[ot,Dt],[ot,rt],[ot-.07,Et]];return[...Qt,...Qt.slice().reverse().map(([de,Z])=>[-de,Z])]},E=[s1(M(b,c,r),v)],S=q=>{let dt=x(q)-.02,Et=Math.max(0,y(q)-dt),ot=g(q)-.045;return{yb:dt,hg:Et,d:Math.min(.045,Et*.3),wb:ot,wt:ot-n.tumble*Math.min(1,Et/(s-n.cowlH)),k:Math.min(1,Et/.2)}},I=q=>{let dt=S(q),Et=[[dt.wb,dt.yb],[dt.wt,dt.yb+dt.hg-dt.d],[dt.wt-.05*dt.k,dt.yb+dt.hg]];return[...Et,...Et.slice().reverse().map(([ot,rt])=>[-ot,rt])]};E.push(s1(M([n.xr,n.xc,n.xc+.3,n.xw-.35,n.xw,n.xa,...u.map(([q])=>q),...f.map(([q])=>q)],n.xr,n.xa),I));let z=(q,dt)=>{let Et=S(q),ot=Math.min(1,Math.max(0,(dt-Et.yb)/Math.max(.01,Et.hg-Et.d)));return Et.wb+(Et.wt-Et.wb)*ot},B=S(n.xa-.2);for(let q of[1,-1])E.push(wn(.2,.12,.16,n.xa-.22,n.cowlH+.14,q*(B.wb+.08)));let F=[],G=(q,dt,Et,ot,rt)=>{let $t=S(q),Dt=S(dt),Qt=y(q),de=y(dt),Z=$t.wt-.05*$t.k,Rt=Dt.wt-.05*Dt.k,At=dt-q,_t=de-Qt,kt=Math.hypot(At,_t),Ee=_t/kt,te=-At/kt,le=(ve,it)=>[q+At*ve+Ee*.012,Qt+_t*ve+te*.012,it*(Z+(Rt-Z)*ve-rt)];return ME([le(Et,1),le(ot,1),le(ot,-1),le(Et,-1)],[Ee,te,0])};F.push(G(n.xa,n.xw,.05,.95,.07));let[L,U,J]=n.rearPane||[.06,.94,.08];F.push(G(n.xc,n.xr,L,U,J));let X=q=>Math.min(y(q+n.aPil),y(q-n.cPil))-.08,gt=[],Y=[];for(let q=n.xr;q<=n.xa+1e-6;q+=.08){let dt=x(q)+.03,Et=X(q);Et-dt>.03&&(gt.push([q,dt]),Y.push([q,Et]))}gt.length>1&&F.push(o1([...gt,...Y.reverse()],z,.012));let K=[],ht=[],xt=(q,dt,Et,ot,rt,$t,Dt,Qt)=>{K.push(wn(q,dt,Et,ot,rt,$t,Dt)),ht.push(wn(q+.01,dt+.01,Et+.01,ot+Math.sign(ot)*.006,rt,$t,Qt))},Wt="#fff3d6",st="#ff2418";for(let q of n.B)K.push(o1([[q-.045,x(q)+.02],[q+.045,x(q)+.02],[q+.045,X(q)+.01],[q-.045,X(q)+.01]],z,.02,"#111214"));if(n.axles.forEach((q,dt)=>{let Et=dt===0?o:n.Rr||o,ot=h&&dt>0,rt=(h&&dt>0?n.bedW/2:a)-(ot?.2:.14);for(let $t of[1,-1]){K.push(Ka(new Tt(Et,Et,ot?.3:.21,14).rotateX(Math.PI/2).translate(q,Et,$t*rt),"#1a1b1d"));let Dt=new Pn(Et*.64,14);if($t<0&&Dt.rotateY(Math.PI),K.push(Ka(Dt.translate(q,Et,$t*(rt+(ot?.152:.107))),n.rim||"#a4a9ae")),!(h&&dt>0)){let Qt=new Pn(l,10,0,Math.PI);$t<0&&Qt.rotateY(Math.PI),K.push(Ka(Qt.translate(q,o,$t*(a-.265)),"#0b0b0c"))}}}),h){for(let $t of[1,-1])xt(.05,.15,.3,r+.005,.98,$t*.58,"#e3e8eb",Wt),K.push(wn(.05,.15,.08,r+.005,.98,$t*.78,"#de8b2c"));K.push(wn(.04,.16,.7,r+.005,.98,0,"#202124")),K.push(wn(.14,.22,n.bedW,r+.02,.56,0,"#4b4e52")),K.push(wn(.02,.11,.52,r+.1,.56,0,"#f1f1ec"));let q="#c9ccce",dt=n.bedW/2,Et=n.cab-.08,ot=Et+r,rt=(Et-r)/2;K.push(wn(ot,.1,n.bedW,rt,.83,0,q));for(let $t of[1,-1])K.push(wn(ot,.4,.035,rt,1.08,$t*(dt-.018),q));K.push(wn(.035,.4,n.bedW,-r+.018,1.08,0,q)),K.push(wn(.05,.8,n.bedW-.06,Et-.03,1.28,0,"#3a3c40")),K.push(wn(ot,.18,.9,rt,.69,0,"#1c1d1f"));for(let $t of[1,-1])K.push(wn(.75,.03,.36,n.axles[1],.77,$t*(dt-.2),"#1c1d1f")),xt(.05,.1,.22,-r-.01,.7,$t*.66,"#a3141b",st);K.push(wn(.08,.08,1.4,-r+.04,.62,0,"#2a2b2d")),K.push(wn(.02,.11,.52,-r-.03,.72,0,"#f1f1ec"))}else{let q=n.noseH,dt=x(-r+.02)-.07,Et="#f1f1ec";if(n.lamp==="bar"){xt(.08,.035,a*1.55,r-.06,q-.035,0,"#f3f6f8",Wt);for(let rt of[1,-1])xt(.1,.07,a*.3,r-.02,q-.2,rt*a*.6,"#dfe5e9",Wt)}else for(let rt of[1,-1])xt(.16,.09,a*.42,r-.07,q-.07,rt*a*.58,"#e3e8eb",Wt);let ot=q-i-.34;if(K.push(wn(.06,ot,a*n.grille,r-.02,i+.2+ot/2,0,"#17181a")),K.push(wn(.05,.08,a*1.25,r-.012,i+.18,0,"#202124")),K.push(wn(.02,.11,.52,r+.016,i+.29,0,Et)),n.tail==="bar"){xt(.06,.04,a*1.6,-r+.02,dt,0,"#a3141b",st);for(let rt of[1,-1])xt(.08,.08,a*.34,-r+.03,dt-.03,rt*a*.6,"#8f1218",st)}else if(n.tail==="vert")for(let rt of[1,-1])xt(.09,.3,.13,-r+.04,dt-.12,rt*a*.78,"#9a161c",st);else for(let rt of[1,-1])xt(.1,.1,a*.4,-r+.04,dt-.02,rt*a*.6,"#9a161c",st);if(K.push(wn(.02,.11,.52,-r-.016,(i+.16+dt)/2-.04,0,Et)),K.push(wn(.05,.07,a*1.45,-r+.008,i+.205,0,"#232427")),n.clad){for(let Dt of n.axles)for(let Qt of[1,-1]){let de=new Xo(l-.01,l+.06,12,1,0,Math.PI);Qt<0&&de.rotateY(Math.PI),K.push(Ka(de.translate(Dt,o,Qt*(a+.006)),"#222326"))}let[rt,$t]=n.axles;for(let Dt of[1,-1])K.push(wn(rt-$t-2*l,.14,.02,(rt+$t)/2,i+.08,Dt*(a+.004),"#222326"))}if(n.rails){let rt=S((n.xw+n.xc)/2),$t=n.xc+.3,Dt=n.xw-.35;for(let Qt of[1,-1])K.push(wn(Dt-$t,.05,.045,($t+Dt)/2,s+.018,Qt*(rt.wt-.1),"#2a2b2e"))}n.sign&&K.push(wn(.24,.14,.52,-.3,s+.06,0,"#f2e6b3"))}return{body:Zt(E),glass:Zt(F),detail:Zt(K),lamps:Zt(ht),len:t}}var yE=Object.fromEntries(Object.entries(Jf).map(([n,t])=>[n,EE(t)])),wE=Object.keys(yE);var i1={morning:[["#f0f1ef",30],["#aeb2b6",10],["#5b5f64",10],["#16171a",8],["#c63a2e",6],["#e3c24f",5],["#7fb8ad",5],["#d9cdb4",5],["#3f6aa0",5],["#e07a35",3]],carnival:[["#eef0ef",34],["#16171a",26],["#5b5f64",16],["#2b3c55",8],["#aeb2b6",8],["#6e5a48",4]],porter:[["#f1f2f0",70],["#3966a8",18],["#b3b7bb",8],["#2d3036",4]],taxi:[["#dc9a52",70],["#eef0ef",30]]};i1.ray=i1.morning;ge();Ge();ge();ge();Ge();ge();Ge();var Ov={C:[192.5,-64],rIn:25.3,rOut:43.2,n:6,a0:9*Math.PI/180,a1:91*Math.PI/180,chan:50.6*Math.PI/180,chanW:2.5,cap:.35,blend:10,edge:4},Uv={rIn:6.5,rOut:14.3,ring:16.6,n:6,a0:9*Math.PI/180,a1:96*Math.PI/180,pad:2.7,edge:2.5,cap:.4,lift:.22,rail:1.05};ge();ge();ge();Ge();var c1=14.5,$v={building:"\uB300\uD559\uBCF8\uBD80",level:36.4-c1,foot:34.9-c1,floorUp:.15,top:[-154.1,-150.5],bot:[-153.1,-139],w:6.8,flights:[{v:1.6,n:6},{v:5.12,n:7},{v:10.24,n:3,wide:[-3.9,3.55]}],tread:.42,pots:[{v:.8,r:.45},{v:4.62,r:.42},{v:9.15,r:.62}],beds:{west:3,east:4.4,v0:-.5,v1:10.24},westBed:{x0:-189.2,xm:-186.6,x1:-184.1,z0:-177.5,z1:-152.5},footWalls:[{side:1,pts:[[-157.1,-138.9],[-157,-137.3],[-157.1,-135.7],[-157.45,-134.7],[-158.15,-134.1],[-159.25,-133.9],[-161.95,-133.8]]},{side:-1,pts:[[-149.6,-139.2],[-149.55,-138],[-149.25,-137.1],[-148.6,-135.8],[-147.9,-134.9],[-146.9,-134.35],[-143.6,-134.3]]}],railFoot:[[-156.95,-137.4],[-149.7,-138.2]],westSteps:{x0:-189.2,x1:-185,z0:-156.7,n:7},westStair:{pts:[[-185.95,-178.1],[-187,-191.55],[-187.9,-203.2]],w:2,at35:11.5},box:{x0:-188,x1:-133,z0:-178,z1:-133},stairCols:[-157.9,-149.8],eastSteps:[{pts:[[-133.9,-169.85],[-124.75,-170.6]],w:3.6},{pts:[[-133.6,-163.4],[-124.15,-164]],w:3}]};ge();Ge();ge();Ge();var aS={x:-180.85,z:-134.35,type:"twin",rot:Math.atan2(.94,.34)};var vE=[[-349.3,-39.3],[-342,-42.4],[-319.8,-53.9],[-314.9,-57.5],[-300,-64]],SE=(n,t,e)=>{for(let s=1;s<n.length;s++){let[o,i]=n[s-1],[r,a]=n[s],l=Math.hypot(r-o,a-i);if(t<=l||s===n.length-1){let c=(r-o)/l,h=(a-i)/l;return[o+c*t+h*e,i+h*t-c*e]}t-=l}};var lS=[3,10,17,24,31,38,45,52].map(n=>SE(vE,n,1.4));var S0={x:-88.2,z0:-84.9,groups:[2,1,2,1],pair:.64,gap:2.2,rot:Math.PI/2,stones:[-96,-81.3]},cS=S0.groups.reduce((n,t,e)=>{let s=n.length?n[n.length-1]-(S0.gap+.62):S0.z0;for(let o=0;o<t;o++)o&&(s-=S0.pair),n.push(s);return n},[]);var hS={x:5,z:-133,rot:Math.PI/3};ge();Ge();ge();Ge();var RE="#5c391c";var dS=new me({color:RE,side:Tn});var pS=new Ot({vertexColors:!0,roughness:.8,side:ze});var Ar=[26.55,-59.48],_0=[28.33,-96],h1=Math.hypot(_0[0]-Ar[0],_0[1]-Ar[1]),A0=[(_0[0]-Ar[0])/h1,(_0[1]-Ar[1])/h1],f1=[-A0[1],A0[0]],tu=(n,t)=>[Ar[0]+A0[0]*n+f1[0]*t,Ar[1]+A0[1]*n+f1[1]*t],Po={depth:5.5,tower:30.8,piers:[.65,6.65,12.65,18.65,24.65],pw:1.2,door:22.45,ramp:[19.25,21.05,5.6],tread:.34,statue:[17.4,-2],liftFloors:2,fh:3.5},Hr=[79.27,-93.37],H0=[77.45,-56.97],u1=Math.hypot(H0[0]-Hr[0],H0[1]-Hr[1]),C0=[(H0[0]-Hr[0])/u1,(H0[1]-Hr[1])/u1],d1=[C0[1],-C0[0]],_E=(n,t)=>[Hr[0]+C0[0]*n+d1[0]*t,Hr[1]+C0[1]*n+d1[1]*t],eu={s0:13.8,s1:27,d:6,h:.28},R0=(n,t,e,s,o)=>[n(t,s),n(e,s),n(e,o),n(t,o)];var AE=[R0(tu,-.5,Po.tower,-1,Po.depth),R0(tu,Po.ramp[0]-.4,Po.ramp[1]+.4,-Po.ramp[2]-.5,0),R0(tu,Po.statue[0]-1.4,Po.statue[0]+1.4,Po.statue[1]-1.4,Po.statue[1]+1.4),R0(_E,eu.s0-.3,eu.s1+.3,0,eu.d+.6)];ge();Ge();var HE=[{at:[-29.6,-26],dir:[0,1],tiers:4},{at:[-29.6,3],dir:[0,1],tiers:4},{at:[-7.8,-6],dir:[0,1],tiers:3},{at:[-355.6,-13],dir:[.6,.8],tiers:4,color:"#2f5fa8",keep:!0}],CE=HE.filter(n=>n.keep).map(({at:[n,t],dir:[e,s]})=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([o,i])=>[n+e*3.1*o-s*.6*i,t+s*3.1*o+e*.6*i]));ge();Ge();ge();Ge();var el=n=>n*Math.PI/180;function pn(n,t){let e=Math.cos(el(t)),s=Math.sin(el(t));return{F:(i,r)=>[+(n[0]+e*i-s*r).toFixed(2),+(n[1]+s*i+e*r).toFixed(2)],U:[e,s],V:[-s,e]}}function ie(n,t,e,s,o,i,r){let a=l=>{let c=l[1]==="u"?n.U:n.V,h=l[0]==="-"?-1:1;return[c[0]*h,c[1]*h]};return{o:n.F(t,e),u:a("+"+s),n:a(o),count:i,...r?{w:r}:{}}}var Cr=pn([-132,-103],4.3),vs=pn([-106,38],1.5),On=pn([70.2,-6.2],24.9),Ws=pn([38,-34],1.5),Ci=pn([38,-208],-2.6),Ja=pn([-24,-170],-2.6),z0=pn([-184,-170],-1.7),P0=pn([103.3,-191.2],-3.5),nu=pn([32,50.4],3.5),Qa=pn([-56.5,-219.45],-1),I0=pn([-124.1,-243.5],-5.6),zE=pn([-238.9,-584.65],90),PE=pn([-246,-581.6],90),p1=pn([-242.6,-574.6],0),Sn=pn([-662,-552],-60),Jo=pn([-595.7,-520.3],-55.2),tl=pn([-567.9,-571.5],33.2),su=pn([-1052.9,-690.1],-25.4),L0=pn([-1154,74.9],-43.2),Ss=pn([-995.3,420.1],-56.6),Rs=pn([285,-742],-18.5),k0=pn([-224.75,-787.5],-6.6),IE=pn([-219.5,-777.9],-4.8),Xs=pn([376.25,-523.1],-16.6),N0=pn([369,-446.2],64.4);function B0(n,t,e,s,o,i,r=45,a=2.5){let l=el(r),c=s==="+v"?1:-1,h=o*Math.cos(l),f=c*Math.sin(l);return{o:n.F(t,e),u:n.U,n:[n.U[0]*h+n.V[0]*f,n.U[1]*h+n.V[1]*f],count:i,w:a/Math.sin(l)}}function rs(n,t,e,s,o,i,r="u"){let a=ie(n,t,e,r,s,1);return{o:a.o,u:a.u,n:a.n,w:o,hatch:i}}var FS=[{name:"\uAC74\uC124\uACF5\uD559\uAD00 \uB3D9\uCABD",near:[-114,-82],rows:[ie(Cr,8,6.4,"v","-u",10),ie(Cr,15,6,"v","+u",17),ie(Cr,25,6,"v","-u",17),ie(Cr,31,-12.5,"v","+u",24)],moves:[{from:[-121.3,-98.1],to:Cr.F(11.5,4)},{from:[-125.6,-51.5],to:Cr.F(11.5,50.9)}],lower:[[-130,-100,-125,-95],[-125,-100,-125,-95],[-130,-95,-125,-95],[-130,-90,-125,-90],[-130,-85,-125,-85],[-130,-80,-125,-80],[-130,-75,-125,-75],[-130,-70,-125,-70],[-130,-65,-125,-65]],raise:[-100,-95,-90,-85,-80,-75,-70,-65,-60,-55].map(n=>[-95,n,-100,n,99]),plane:[[-129,-95,17.6],[-94,-95,16.55],[-129,-50,17.6]]},{name:"\uC790\uC5F0\uACFC\uD559\uAD00 \uB3D9\uCABD",near:[-90,50],pts:[vs.F(4,-2),vs.F(35.6,-2),vs.F(35.6,19.8),vs.F(4,19.8)],rows:[ie(vs,9.2,1,"v","-u",5),ie(vs,14.4,-.5,"v","+u",6),ie(vs,24.6,-.5,"v","-u",6),ie(vs,30.3,-.5,"v","+u",7)],aisle:{ends:[[-78,31.7],[-94.1,30.5]],pts:[[-78,31.7],vs.F(27.6,-1),vs.F(27.6,17),vs.F(11.8,17),vs.F(11.8,-1),[-94.1,30.5]]}},{name:"\uB300\uAC15\uB2F9 \uB3D9\uCABD",near:[58,5],pts:[Ws.F(.3,2.3),Ws.F(30.5,2.3),On.F(5.6,-12),On.F(5.6,45),On.F(-5.3,50.5),On.F(-9.8,50),On.F(-9.8,39),On.F(-5.3,39),On.F(-5.3,15.2),On.F(-10.6,15.2),On.F(-10.6,-1.6),On.F(-5.3,-1.6),On.F(-5.3,-6),Ws.F(29,15),Ws.F(22.5,15),Ws.F(22.5,19.8),Ws.F(.3,19.8)],rows:[ie(On,.2,-11.5,"v","+u",14),ie(On,.2,27.3,"v","+u",6),ie(On,-4.6,-.3,"v","-u",6),ie(On,-4.4,39.5,"v","-u",4),ie(Ws,1.8,9.3,"u","-v",9),ie(Ws,2.3,14.6,"u","+v",8)],marks:[rs(Ws,24.3,9.3,"-v",2.3,1.2),rs(On,.2,23.5,"+u",2.5,1.3,"v")],moves:[{from:[70.2,-6.2],to:On.F(-2.4,0)},{from:[40.8,-24.8],to:Ws.F(2,12)},{from:[63.2,-23.7],to:Ws.F(25.5,12)}],insert:[{after:[47.2,43.4],before:[70.2,-6.2],pt:On.F(-2.5,47)}],raise:[[55,-5,60,-5,14.78],[55,0,60,0,14.78],[55,5,60,5,14.78]]},{name:"\uBC30\uBD09\uAD00 \uB3D9\uCABD",near:[45,-175],rows:[ie(Ci,8.7,14.5,"v","-u",12),ie(Ci,11.2,10.7,"v","+u",2),ie(Ci,15.4,26.5,"v","+u",9),ie(Ci,25,25.5,"u","+v",11),ie(Ja,18.6,12,"u","-v",6,2.32),ie(Ja,50.9,11.2,"u","-v",6),ie(Ja,5.5,16.9,"u","+v",9),ie(Ja,47.6,16,"u","+v",12)],marks:[rs(Ja,46.6,11.2,"-v",2.6,1.7)],nudge:[{from:[8.2,-164.8],to:[9.3,-164.9]},{from:[8.5,-160.6],to:[9.6,-160.65]}],moves:[{from:[60.9,-183.1],to:Ci.F(21.75,22.7)},{from:[87.8,-185.5],to:Ci.F(48.73,22.7)}],insert:[{after:[44.3,-198.3],before:[50.6,-184.3],pt:Ci.F(8.6,15)}],lower:[[-20,-155,-15,-155]]},{name:"\uB300\uD559\uBCF8\uBD80 \uB0A8\uC11C\uCABD",near:[-174,-162],rows:[ie(z0,.4,5.2,"u","-v",5),ie(z0,5.4,11,"v","-u",2)],marks:[rs(z0,12.9,5.2,"-v",2.25,.5),rs(z0,15.65,5.2,"-v",2.25,.5)]},{name:"\uAD11\uC7A5 \uB0A8\uCABD \uC21C\uD658\uB85C \uBD81\uCABD \uAC00",near:[-40,31.5],add:!0,pts:[[-63,28.85],[-50,29.7],[-33.8,30.65],[-25,30.65],[-20,33],[-16.8,34.6],[-16.8,37.4],[-29.4,35.6],[-50,33.9],[-63,32.9]],rows:[]},{name:"\uBC84\uC2A4 \uCC28\uACE0\uC9C0",near:[-355,0],rows:[],pts:[[-365.3,-3.5],[-364.9,-8],[-361,-8],[-361.2,-4.3],[-359.4,-1.8],[-358.7,-1.3],[-345.1,-1.2],[-345.2,9.7],[-353.3,9.7],[-353.3,14.2],[-383.9,14.2],[-383.9,-1.8],[-367.2,-1.8]],aisle:{ends:[[-359.3,-24.8],[-358.8,8.4]],pts:[[-359.3,-24.8],[-362.6,-19],[-362.6,-4.5],[-361.2,1]]}},{name:"\uAC74\uC124\uACF5\uD559\uAD00 \uB0A8\uCABD (\uBCC4\uAD00 \uC790\uB9AC)",near:[-150.6,-21.3],drop:!0},{name:"\uC2DC\uB300\uC778\uC7AC\uAD00 \uB0A8\uCABD",near:[110,-194],add:!0,pts:[P0.F(-3.9,-5.3),P0.F(17.9,-5.3),[120.3,-199.45],[127.06,-200.04],[129.7,-199.9],[130.3,-189.6],[121.6,-189.6],[104.2,-190.2],[101.3,-191.5],[99.4,-192.5]],rows:[ie(P0,0,0,"u","-v",7)],marks:[rs(P0,-3.8,0,"-v",2.4,1.4)],lower:[100,105,110,115,120,125].map(n=>[n,-195,n,-190])},{name:"\uC790\uC5F0\uACFC\uD559\uAD00 \uB3D9\uCABD \uD1B5\uB85C",near:[34,58],add:!0,pts:[[31.3,50],nu.F(5,-.4),nu.F(5,15.8),[31.1,66]],rows:[ie(nu,0,0,"v","+u",6,2.6)]},{name:"\uCC3D\uC758\uD601\uC2E0\uAD00 \uC11C\uCABD \uD2C8",near:[-53,-212],add:!0,pts:[[-61.9,-220.7],[-44.6,-221],Qa.F(11.9,14.4),Qa.F(11.9,18),Qa.F(-5.2,18),[-62.1,-212.4],[-62,-216]],rows:[ie(Qa,0,2.5,"v","-u",6),ie(Qa,6.75,-.8,"v","+u",6)],plane:[[-60.1,-210.2,20.5],[-41.5,-208.5,20.5],[-53,-221,20.6]]},{name:"\uD718\uACBD\uCD08 \uCC28\uC591 \uC8FC\uCC28\uC7A5",near:[-110,-240],rows:[ie(I0,-7.3,-.8,"u","-v",20,2.48),ie(I0,-7.1,6.8,"u","+v",19,2.48)],nudge:[{from:[-84,-256],to:[-82,-256.2]}],aisle:{ends:[[-135.1,-237.9],[-82.6,-242.1]],pts:[[-135.1,-237.9],I0.F(-6,2.7),I0.F(41.5,2.7)]}},{name:"\uB3D9\uCABD \uB9C8\uB2F9 \uC8FC\uCC28\uC7A5",near:[371.9,-414.7],pave:"concrete",rows:[{...ie(N0,8.5,5,"u","-v",20),fill:.2},{...ie(N0,9.5,17,"u","+v",9),fill:.75},{...ie(N0,43.5,17,"u","+v",6),fill:.75}],lower:[[365,-445,360,-445],[370,-445,360,-445],[370,-440,365,-440],[370,-435,365,-435],[375,-435,365,-435],[375,-430,370,-430],[375,-425,370,-425],[380,-425,370,-425],[380,-420,375,-420],[380,-415,375,-415],[385,-415,375,-415],[385,-410,380,-410],[385,-405,380,-405],[390,-405,380,-405],[390,-400,385,-400],[390,-395,385,-395],[395,-395,385,-395],[390,-390,385,-390],[395,-390,385,-390]],raise:[[355,-415,360,-415,99],[360,-410,365,-410,99],[360,-405,365,-405,99],[365,-400,370,-400,99],[365,-395,370,-395,99],[370,-390,375,-390,99],[370,-385,375,-385,99]]},{name:"\uBD81\uB3D9\uCABD \uD070 \uC8FC\uCC28\uC7A5",near:[307.7,-716.8],nudge:[{from:[318.4,-754.1],to:Rs.F(37.5,-.9)},{from:[334.8,-723.9],to:Rs.F(45.5,33)},{from:[323.7,-704],to:Rs.F(30,48.5)},{from:[317.3,-688.4],to:Rs.F(20.5,61)}],rows:[ie(Rs,3.3,6.7,"u","+v",14),ie(Rs,3.3,16.7,"u","-v",14),ie(Rs,2.6,22.5,"u","+v",16),ie(Rs,2.6,32.5,"u","-v",16),ie(Rs,2.1,38.6,"u","+v",11),ie(Rs,2.1,48.6,"u","-v",10),ie(Rs,1.6,54.4,"u","+v",7),ie(Rs,1.6,64.4,"u","-v",6)].map((n,t)=>({...n,fill:[.85,.7,.5,.75,.7,.4,.3,.65][t]}))},{name:"\uB9DD\uC6B0\uB85C \uB0A8\uCABD \uC791\uC740 \uB9C8\uB2F9",near:[-244,-580],pave:"concrete",rows:[{...ie(zE,0,0,"u","-v",4),fill:1},{...ie(PE,0,0,"u","+v",3,2.6),fill:1}]},{name:"\uB9DD\uC6B0\uB85C \uB0A8\uCABD \uB124\uBAA8 \uB9C8\uB2F9",near:[-235,-565],pave:"concrete",rows:[{...ie(p1,7.2,6.6,"u","-v",3),fill:1},{...ie(p1,1.65,12.1,"u","+v",5),fill:.8}]},{name:"\uCCAD\uB7C9\uACE0 \uC785\uAD6C \uAE38 \uC606 \uC8FC\uCC28\uC7A5",near:[-654,-575],pts:[Sn.F(45.4,-13.3),Sn.F(4,-20),Sn.F(-10.2,-20),Sn.F(-20.5,0),Sn.F(-23.5,8),Sn.F(-22,24),Sn.F(2,24),Sn.F(2,17.8),Sn.F(19,17.8),Sn.F(19,12.2),Sn.F(45.4,10.7)],marks:[0,1,2].map(n=>rs(Sn,.6+3.3*n,12.6,"+v",3.3,0)),moves:[{from:[-663.9,-561.3],to:Sn.F(-3,4)},{from:[-664.7,-562.7],to:Sn.F(-3,-7)},{from:[-665.1,-564],to:Sn.F(2,-7)},{from:[-665,-565.2],to:Sn.F(10,-7)}],rows:[{...ie(Sn,5.5,-9.5,"u","-v",12),fill:.25},{...ie(Sn,3.5,-4.5,"u","+v",12),fill:.85},{...ie(Sn,.5,5.5,"u","-v",14),fill:.9},{...ie(Sn,40,-6.5,"v","+u",6),fill:1},{...ie(Sn,10.5,12.6,"u","+v",3),fill:1}]},{name:"\uC655\uC0B0\uB85C \uC11C\uCABD \uB0A8\uCABD \uCF58\uD06C\uB9AC\uD2B8 \uC8FC\uCC28\uC7A5",near:[-582,-525],pave:"concrete",nudge:[{from:[-595.7,-520.3],to:Jo.F(-2.8,0)},{from:[-582.2,-511.1],to:Jo.F(-2.8,16.3)},{from:[-582.6,-539.3],to:Jo.F(27.3,0)},{from:[-569.2,-530.1],to:Jo.F(27.3,16.2)}],marks:[rs(Jo,-2.1,5,"-v",2.3,1.2),rs(Jo,1.4,5,"-v",2.3,1.2)],rows:[{...ie(Jo,4.9,5,"u","-v",7),fill:.85},{...ie(Jo,-2.1,10.5,"u","+v",11,2.6),fill:.65}]},{name:"\uC655\uC0B0\uB85C \uC11C\uCABD \uBD81\uCABD \uCF58\uD06C\uB9AC\uD2B8 \uC8FC\uCC28\uC7A5",near:[-563,-557],pave:"concrete",nudge:[{from:[-548.2,-558.6],to:tl.F(26.8,0)},{from:[-558.4,-543.2],to:tl.F(26.8,20.2)},{from:[-578.1,-556],to:tl.F(0,20.2)}],rows:[{...ie(tl,.9,5.6,"u","-v",10,2.55),fill:.8},{...ie(tl,5.6,15,"u","+v",8,2.6),fill:.6}]},{name:"\uC11C\uCABD \uD759 \uBE48\uD130",near:[-955,-280],dirt:!0},{name:"\uBC84\uC2A4 \uCC28\uACE0 \uC606 \uB760 \uC8FC\uCC28\uC7A5",near:[-1032,-697],nudge:[{from:[-1052.9,-690.1],to:su.F(0,-1.2)},{from:[-1013.7,-708.7],to:su.F(43.4,-1.2)}],rows:[{...ie(su,5.2,4.2,"u","-v",15),fill:1}]},{name:"\uCD08\uB85D \uC9C0\uBD95 \uAC74\uBB3C \uC606 \uBE48 \uC8FC\uCC28\uC7A5",near:[-1118,67],nudge:[{from:[-1128.5,100.4],to:L0.F(1.1,40.3)},{from:[-1083.2,60.1],to:L0.F(61.7,40.3)}],marks:[rs(L0,57.3,35.3,"+v",3.2,0)],rows:[{...ie(L0,2.3,35.3,"u","+v",24,2.29),fill:.15}]},{name:"\uCC28\uB7C9\uAE30\uC9C0 \uC606 \uB760 \uC8FC\uCC28\uC7A5",near:[-940,340],nudge:[{from:[-995.3,420.1],to:Ss.F(2.5,-1.5)},{from:[-985.4,426.8],to:Ss.F(2.5,15.3)},{from:[-902.3,304.8],to:Ss.F(147.4,15.3)},{from:[-883.8,273.9],to:Ss.F(183.4,15.3)},{from:[-893.9,266.1],to:Ss.F(184.4,-2.6)}],marks:[rs(Ss,9,-.6,"-u",3.3,.9,"v"),rs(Ss,9,3.6,"-u",3.3,.9,"v"),rs(Ss,9,7.8,"-u",3.3,.9,"v")],rows:[{...B0(Ss,17,4.5,"+v",-1,25),fill:.85},{...B0(Ss,118.5,4.5,"+v",-1,16),fill:.85},{...B0(Ss,14.5,12.4,"-v",1,24),fill:.7},{...B0(Ss,108,12.4,"-v",1,19),fill:.85}]},{name:"\uD68C\uAE30\uC5ED \uB0A8\uCABD \uB9C8\uB2F9",near:[-40,-727],rows:[],pave:"concrete"},{name:"\uB9DD\uC6B0\uB85C \uB0A8\uCABD \uD3C9\uBA74 \uC8FC\uCC28\uC7A5",near:[-210,-785],add:!0,pts:[[-230.5,-799.5],[-190.3,-799.5],[-190.3,-776.3],[-202.3,-772.3],[-222.7,-769.7],[-230.5,-770.6]],marks:[rs(k0,0,5,"-v",3,.5),rs(k0,3.5,5,"-v",3,.5)],rows:[{...ie(k0,0,-5,"u","+v",11),fill:.65},{...ie(k0,7,5,"u","-v",9),fill:.9},{...ie(IE,0,0,"u","+v",11),fill:.75}]},{name:"\uC0BC\uC721\uC11C\uC6B8\uBCD1\uC6D0 \uB0A8\uCABD \uB9C8\uB2F9 \uC8FC\uCC28\uC7A5",near:[400,-505],add:!0,pave:"concrete",pts:[Xs.F(-9.3,-11),Xs.F(52.5,-11),Xs.F(52.5,64),Xs.F(-9.3,64)],rows:[{...ie(Xs,-.75,-1.5,"u","+v",18),fill:.6},{...ie(Xs,14.25,15,"u","+v",8),fill:.5},{...ie(Xs,-4.3,8.5,"v","-u",11),fill:.45},{...ie(Xs,47.5,14,"v","+u",12),fill:.35},{...ie(Xs,-1.75,40,"u","+v",16),fill:0},{...ie(Xs,-1.75,57,"u","+v",16),fill:0}]},{name:"\uC0BC\uC721\uC11C\uC6B8\uBCD1\uC6D0 \uB2E8\uC9C0 \uAC00\uC6B4\uB370 \uC8FC\uCC28\uC7A5",near:[400,-636],add:!0,rows:[],pts:[[387.6,-650.9],[400,-646.2],[410,-643.4],[416.5,-643.2],[416.6,-631],[414.4,-626.5],[410,-621.6],[396.2,-623.2],[396.3,-626.6],[390.4,-627.1],[389.8,-623.6],[378.6,-625.1],[378.4,-630.2],[385.8,-629.6],[387.9,-645],[387.4,-649]]}],LE=[[3,.95],[13,1],[27,1.25],[50.5,1.05],[57.5,.95]].map(([n,t])=>{let[e,s]=N0.F(n,-2.5);return{sp:"cherry",x:e,z:s,s:t}}),kE=[[12,9.6,73.4],[19.5,9.6,73.4],[25.3,9.6,73.4],[8.5,22.2,73.4],[8.5,25.2,73.4],[30,31.5,163.4],[30,42.5,163.4],[-.5,59.5,163.4],[17.5,59.5,163.4],[30,59.5,163.4]],BE=[[393,-646.4,165],[398.6,-645,200],[392.6,-641.2,180],[403.5,-642.5,180],[401.8,-637.3,165],[397.6,-631.2,180],[400.1,-630.2,180],[402.5,-627.5,180],[386,-626.8,90],[414,-638.7,270],[414,-636.2,270],[414,-633.8,270],[414,-631.4,270]],NE=[[-45.2,-751.9,15],[-42.5,-753.8,15],[-39.4,-755.7,15],[-36.4,-754,15],[-27.6,-719.3,90],[-28.6,-711.7,90],...kE.map(([n,t,e])=>[...Xs.F(n,t),e]),...BE].map(([n,t,e])=>{let s=Math.sin(el(e)),o=-Math.cos(el(e));return{x:n,z:t,ax:-o,az:s,nx:s,nz:o,fill:1}});var DE=[[-541.6,10.7],[-545.7,17],[-550.1,22.9],[-612.8,119.8],[-626.5,142],[-632.2,149.3],[-637.2,157.3],[-641.7,164.7],[-646.8,173],[-651.9,181],[-656.5,186.8],[-661.8,195],[-667,203.2],[-671.8,210.7],[-675.8,217.1],[-692.7,243.2],[-707.7,266.5]],FE=[[-537.7,-32.2],[-555.5,-3.8],[-560.8,5.3],[-565.1,11.9],[-570.1,19.6],[-577.4,30.9],[-581.4,36.9],[-586.8,45.1],[-592.1,52.9],[-600.9,66.4],[-618.4,92.8],[-624,100.3],[-628.6,106.4],[-649,141.3],[-652.3,147],[-655.1,150.2],[-665.5,167.4],[-675,181.3],[-681,190.7],[-690.6,205.8],[-698.8,218.5],[-706.4,230.3],[-711,236.5]],GE=[[-445.9,-63.2],[-439.2,-61.6],[-432.9,-60],[-428.3,-58.5],[-421.3,-56.1],[-402.1,-50.1]],OE=[[-34.4,-688.1],[-48.7,-682.9],[-75.6,-673.3],[-86.5,-669.6],[-96.9,-666]],UE=[...DE.map(([n,t],e)=>({sp:"zelkova",x:n,z:t,s:.76+e%3*.04})),...FE.map(([n,t],e)=>({sp:"zelkova",x:n,z:t,s:.52+e%3*.04})),...GE.map(([n,t],e)=>({sp:"zelkova",x:n,z:t,s:.56+e%3*.04})),...OE.map(([n,t],e)=>({sp:"zelkova",x:n,z:t,s:.6+e%3*.04}))];ge();ge();Ge();ge();Ge();ge();Ge();ge();ge();Ge();var VE=3.6,m1=1,g1=VE/Math.tan(Math.PI/6),WE=1.8,aR=m1+g1+WE;var lR=m1+g1+.6;ge();ge();ge();Ge();var x1=3.6,ou=.1,MR=(x1*x1/4+ou*ou)/(2*ou);ge();Ge();var XE=[{kind:"bars",pts:[[-142.48,-222.05],[-131.03,-222.25]]},{kind:"bars",pts:[[-13.98,-229.16],[-12.44,-229.21],[-5.38,-227.52],[2.17,-225.61],[20.68,-220.41],[29.26,-218.14],[39.23,-216.38],[39.97,-216.33]]},{kind:"parapet",pts:[[148.43,3.51],[148.39,5.84],[147.47,27.98]]},{kind:"parapet",pts:[[89.02,38.97],[98.3,39.13],[121.89,40.12],[128.93,40.49],[136.99,40.73]]},{kind:"rail",pts:[[182.71,-140.9],[186.92,-141.36],[193.09,-140.93],[195.47,-140.38]]},{kind:"rail",pts:[[202.04,-141.2],[208.5,-139.47],[227.99,-134.86]]},{kind:"wood",pts:[[172,-132.59],[178.36,-134.58],[182.58,-135.6],[186.67,-135.67],[191.08,-135.35],[194.66,-134.43]]},{kind:"wood",pts:[[198.18,-133.49],[201.97,-132.44]]}];var bR=XE.map(n=>({P:n.pts,x0:Math.min(...n.pts.map(t=>t[0])),x1:Math.max(...n.pts.map(t=>t[0])),z0:Math.min(...n.pts.map(t=>t[1])),z1:Math.max(...n.pts.map(t=>t[1]))}));var TR=new He,vR=new C,SR=new C,RR=new C(0,1,0),_R=new C(1,0,0);ge();Ge();var YE=[{at:[-366.5,-23.4],face:[.468,-.884],kind:"stand"},{at:[128.2,-226.2],face:[0,-1],kind:"wall"}],qE={stand:{w:2.5,h:2.1,d:.3},wall:{w:2.9,h:2,d:.45}},Qo=[-368.7,-24.5],jE=[...YE.map(({at:[n,t],kind:e})=>{let s=qE[e].w/2+.6;return[[n-s,t-s],[n+s,t-s],[n+s,t+s],[n-s,t+s]]}),[[Qo[0]-.6,Qo[1]-.6],[Qo[0]+.6,Qo[1]-.6],[Qo[0]+.6,Qo[1]+.6],[Qo[0]-.6,Qo[1]+.6]]];ge();Ge();ge();Ge();ge();Ge();var j9={uGrass:{value:new C(1,1,1)},uSnow:{value:0}};function Za(n,t,e){let s=!1;for(let o=0,i=e.length-1;o<e.length;i=o++){let r=e[o][0],a=e[o][1],l=e[i][0],c=e[i][1];a>t!=c>t&&n<(l-r)*(t-a)/(c-a)+r&&(s=!s)}return s}function M1(n,t,e){let s=1/0,o=0,i=0,r=0,a=0;for(let l=0,c=e.length-1;l<e.length;c=l++){let h=e[c][0],f=e[c][1],d=e[l][0]-h,u=e[l][1]-f,p=d*d+u*u||1e-9,x=((n-h)*d+(t-f)*u)/p;x=x<0?0:x>1?1:x;let m=h+d*x,g=f+u*x,y=(n-m)**2+(t-g)**2;y<s&&(s=y,o=m,i=g,r=u,a=-d)}return{d:Math.sqrt(s),x:o,z:i,nx:r,nz:a}}function E1(){let n=new pe(1800,32,16),t=new is({side:Tn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Gt("#4f8fd6")},horizon:{value:new Gt("#cfe3f5")},bottom:{value:new Gt("#9fb0bf")},sunDir:{value:new C(0,1,0)},sunColor:{value:new Gt("#fff2cc")},stars:{value:0},time:{value:0},cloud:{value:.45}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunColor; uniform float stars; uniform float time; uniform float cloud; varying vec3 vDir;
      float hash(vec3 p){ p = fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(h2(i), h2(i+vec2(1.0,0.0)), f.x), mix(h2(i+vec2(0.0,1.0)), h2(i+vec2(1.0,1.0)), f.x), f.y); }
      float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a*n2(p); p = p*2.03 + vec2(1.7, 9.2); a *= 0.5; } return v; }
      void main(){ float y = vDir.y; vec3 c = y > 0.0 ? mix(horizon, top, pow(clamp(y,0.0,1.0),0.45)) : mix(horizon, bottom, clamp(-y*4.0,0.0,1.0));
        float s = max(dot(vDir, sunDir), 0.0), cov = 0.0;
        if (y > 0.0 && cloud > 0.0) {
          vec2 uv = vDir.xz / (y + 0.16) * 1.15 + vec2(time*0.006, time*0.002);
          float f = fbm(uv), f2 = fbm(uv + sunDir.xz*0.12);
          cov = smoothstep(0.62 - cloud*0.3, 0.86 - cloud*0.3, f) * smoothstep(0.015, 0.22, y);
          float day = clamp(sunDir.y*3.0 + 0.2, 0.0, 1.0);
          vec3 cc = mix(horizon*0.9, vec3(1.0), 0.7*day) * clamp(0.82 + (f - f2)*3.0, 0.62, 1.12) + sunColor*pow(s, 5.0)*0.35*day;
          c = mix(c, cc, cov*0.92);
        }
        c += sunColor * (pow(s, 600.0)*2.0*(1.0 - cov) + pow(s, 12.0)*0.25);
        if (stars > 0.0 && y > 0.05) { vec3 q = floor(vDir*420.0); float h = hash(q); c += vec3(step(0.9975, h)) * stars * smoothstep(0.05,0.3,y); }
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),e=new _(n,t);return e.renderOrder=-1,e.frustumCulled=!1,e}var $9=[[-223.6,-64.6],[-223.6,-58.2],[-223.6,-52]].map(([n,t])=>({x:n,z:t,ax:0,az:1,nx:0,nz:1})).concat([{x:-38.2,z:31.75,ax:.08,az:-1,nx:.997,nz:.079}]);var $E=[];for(let n=210.9;n<=218.3;n+=1.25)$E.push({sp:"forsythia",x:n,z:-66.3,s:.95},{sp:"forsythia",x:n+.6,z:-65,s:.85});ge();function KE(n){let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d");e.clearRect(0,0,64,64),e.fillStyle=n,e.fillRect(0,0,64,64),e.strokeStyle="rgba(255,255,255,0.95)",e.lineWidth=9,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(14,44),e.lineTo(32,22),e.lineTo(50,44),e.stroke();let s=new be(t);return s.wrapS=s.wrapT=Ve,s.colorSpace=re,s}var iu={main:"rgba(255,196,40,0.42)",sub:"rgba(50,140,255,0.42)"},D0=class{constructor(t,e,s=iu.main,o=.16){this.world=e,this.lift=o,this.tex=KE(s),this.mat=new me({map:this.tex,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,fog:!1}),this.mesh=new _(new ne,this.mat),this.mesh.renderOrder=3,this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh)}set(t){if(!t||t.length<2){this.mesh.visible=!1;return}let e=1.1,s=[];for(let c=1;c<t.length;c++){let[h,f]=t[c-1],[d,u]=t[c],p=Math.hypot(d-h,u-f),x=Math.max(1,Math.ceil(p/1));for(let m=c===1?0:1;m<=x;m++)s.push([h+(d-h)*m/x,f+(u-f)*m/x])}let o=[],i=[],r=[],a=0;for(let c=0;c<s.length;c++){let h=s[Math.max(0,c-1)],f=s[Math.min(s.length-1,c+1)],d=f[0]-h[0],u=f[1]-h[1],p=Math.hypot(d,u)||1,x=-u/p*e/2,m=d/p*e/2;c>0&&(a+=Math.hypot(s[c][0]-s[c-1][0],s[c][1]-s[c-1][1]));let[g,y]=s[c],w=this.world.groundAt(g+x,y+m)+this.lift,M=this.world.groundAt(g-x,y-m)+this.lift;if(o.push(g+x,w,y+m,g-x,M,y-m),i.push(0,a/e,1,a/e),c>0){let b=(c-1)*2;r.push(b,b+2,b+1,b+1,b+2,b+3)}}let l=new ne;l.setAttribute("position",new Bt(o,3)),l.setAttribute("uv",new Bt(i,2)),l.setIndex(r),this.mesh.geometry.dispose(),this.mesh.geometry=l,this.mesh.visible=!0}hide(){this.mesh.visible=!1}tick(t){this.tex.offset.y-=t*1.4}};ge();Ge();var y1={trunk:0,primary:14,secondary:11,secondary_link:7,tertiary:9,residential:6,service:3.6,footway:2,path:1.6,steps:2,cycleway:2.4,busway:3.4,trunk_link:0};function hn(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}function ei(n,t,e){let s=!1;for(let o=0,i=e.length-1;o<e.length;i=o++){let[r,a]=e[o],[l,c]=e[i];a>t!=c>t&&n<(l-r)*(t-a)/(c-a)+r&&(s=!s)}return s}var G0=class{constructor(t){Object.assign(this,t),this.h=Float32Array.from(t.h),this.cuts=[]}raw(t,e){let{x0:s,z0:o,step:i,nx:r,nz:a,h:l}=this,c=Math.max(0,Math.min(r-1.001,(t-s)/i)),h=Math.max(0,Math.min(a-1.001,(e-o)/i)),f=Math.floor(c),d=Math.floor(h),u=c-f,p=h-d,x=l[d*r+f],m=l[d*r+f+1],g=l[(d+1)*r+f],y=l[(d+1)*r+f+1];return x*(1-u)*(1-p)+m*u*(1-p)+g*(1-u)*p+y*u*p}heightAt(t,e){let s=this.raw(t,e);for(let o of this.cuts){let i=Math.hypot(t-o.x,e-o.z);i<o.r&&(s=o.y+(s-o.y)*Math.min(1,Math.max(0,(i-o.r*.6)/(o.r*.4))))}return s}};function ti(n,t,e,s=.04,o=1.5){let i=[];for(let f=0;f<n.length-1;f++){let[d,u]=n[f],[p,x]=n[f+1],m=Math.hypot(p-d,x-u),g=Math.max(1,Math.ceil(m/o));for(let y=f?1:0;y<=g;y++)i.push([d+(p-d)*y/g,u+(x-u)*y/g])}let r=[],a=[],l=[],c=0;for(let f=0;f<i.length;f++){let d=i[f],u=i[Math.max(0,f-1)],p=i[Math.min(i.length-1,f+1)],x=p[0]-u[0],m=p[1]-u[1],g=Math.hypot(x,m)||1;x/=g,m/=g,f&&(c+=Math.hypot(d[0]-i[f-1][0],d[1]-i[f-1][1]));let y=-m*t/2,w=x*t/2;for(let M of[-1,1]){let b=d[0]+y*M,v=d[1]+w*M;r.push(b,e.heightAt(b,v)+s,v),a.push(M<0?0:1,c/t)}if(f){let M=(f-1)*2;l.push(M,M+1,M+2,M+1,M+3,M+2)}}let h=new ne;return h.setAttribute("position",new Bt(r,3)),h.setAttribute("uv",new Bt(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function ZE(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=hn(3);t.fillStyle="#34373c",t.fillRect(0,0,128,256);for(let i=0;i<900;i++)t.fillStyle=`rgba(${e()<.5?"255,255,255":"0,0,0"},${.03+e()*.05})`,t.fillRect(e()*128,e()*256,1+e()*2,1+e()*2);t.fillStyle="rgba(214,222,234,.22)",t.fillRect(0,0,128,256);for(let i of[36,92]){let r=t.createLinearGradient(i-11,0,i+11,0);r.addColorStop(0,"rgba(28,30,34,0)"),r.addColorStop(.3,"rgba(28,30,34,.55)"),r.addColorStop(.7,"rgba(28,30,34,.55)"),r.addColorStop(1,"rgba(28,30,34,0)"),t.fillStyle=r,t.fillRect(i-11,0,22,256)}for(let i=0;i<140;i++)t.fillStyle=`rgba(236,241,248,${.08+e()*.18})`,t.fillRect(8+e()*112,e()*256,1+e()*2,2+e()*5);let s=t.createLinearGradient(0,0,128,0);s.addColorStop(0,"rgba(236,241,248,.98)"),s.addColorStop(.06,"rgba(228,234,244,.6)"),s.addColorStop(.12,"rgba(220,228,240,0)"),s.addColorStop(.88,"rgba(220,228,240,0)"),s.addColorStop(.94,"rgba(228,234,244,.6)"),s.addColorStop(1,"rgba(236,241,248,.98)"),t.fillStyle=s,t.fillRect(0,0,128,256);let o=new be(n);return o.wrapS=o.wrapT=Ve,o.colorSpace=re,o.anisotropy=4,o}function JE(){let n=document.createElement("canvas");n.width=128,n.height=128;let t=n.getContext("2d"),e=hn(5);t.fillStyle="#7c7f84",t.fillRect(0,0,128,128);for(let o=0;o<128;o+=16)for(let i=o/16%2?-12:0;i<128;i+=24){let r=110+e()*30;t.fillStyle=`rgb(${r},${r+2},${r+5})`,t.fillRect(i+1,o+1,22,14)}t.fillStyle="rgba(232,238,246,.35)";for(let o=0;o<50;o++)t.fillRect(e()*128,e()*128,3+e()*9,2+e()*5);let s=new be(n);return s.wrapS=s.wrapT=Ve,s.colorSpace=re,s}function b1(n,t){let e=new bt;e.name="\uAE38";let s=new Ot({map:ZE(),roughness:.55,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new Ot({map:JE(),roughness:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),i={a:[],p:[]};for(let l of n.roads){let c=y1[l.t];if(!c||l.bridge||l.layer&&+l.layer>0)continue;let f=["footway","path","steps","cycleway"].includes(l.t),d=ti(l.pts,c,t,f?.06:.04+(14-c)*.002),u=d.attributes.uv;for(let p=0;p<u.count;p++)u.setY(p,u.getY(p)*.5);(f?i.p:i.a).push(d)}if(i.a.length){let l=new _(Zt(i.a),s);l.receiveShadow=!0,e.add(l)}if(i.p.length){let l=new _(Zt(i.p),o);l.receiveShadow=!0,e.add(l)}let r=[],a=[];for(let l of n.roads){let c=y1[l.t];if(!c||!(l.bridge||l.layer&&+l.layer>0))continue;let h=ti(l.pts,c,{heightAt:(f,d)=>Math.max(t.heightAt(f,d)+7,7)},0);r.push(h);for(let f=0;f<l.pts.length;f+=2){let[d,u]=l.pts[f],p=t.heightAt(d,u);a.push(new W(1.4,8,1.4).translate(d,p+3,u))}}if(r.length){let l=new _(Zt(r),new Ot({map:s.map,roughness:.6,side:ze}));e.add(l),a.length&&e.add(new _(Zt(a),new Ot({color:"#8d9096",roughness:.9})))}return e}var QE=3;function T1(n){let t=0;for(let e=0;e<n.length;e++){let s=n[e],o=n[(e+1)%n.length];t+=s[0]*o[1]-o[0]*s[1]}return t/2}function ty(n,t,e){let s=n.pts.slice();T1(s)>0&&s.reverse();let o=1/0,i=-1/0;for(let[v,E]of s){let S=t.heightAt(v,E);o=Math.min(o,S),i=Math.max(i,S)}let r=n.base??o+Math.min(.6,(i-o)*.35),a=o-1.5,l=n.floors,c=n.fh||QE,h=n.para??.7,f=r+l*c+h,d=jf,u=e.bay||3.4,p=[[a,r,ro.para[0]+.01,ro.para[0]+.05],[r,r+c,0,d]];for(let v=1;v<=l-2;v+=4){let E=Math.min(4,l-1-v);p.push([r+v*c,r+(v+E)*c,ro.typ[0],ro.typ[0]+E*d])}l>=2&&p.push([r+(l-1)*c,r+l*c,ro.top[0],ro.top[1]]),h>0&&p.push([r+l*c,f,ro.para[0],ro.para[1]]);let x=[],m=[],g=[],y=0;for(let v=0;v<s.length;v++){let[E,S]=s[v],[I,z]=s[(v+1)%s.length],B=Math.hypot(I-E,z-S);if(B<.05)continue;let F=y/u/4,G=(y+B)/u/4;y+=B;let L=(z-S)/B,U=-(I-E)/B;for(let[J,X,gt,Y]of p){x.push(E,J,S,I,J,z,I,X,z,E,J,S,I,X,z,E,X,S),m.push(F,gt,G,gt,G,Y,F,gt,G,Y,F,Y);for(let K=0;K<6;K++)g.push(-L,0,-U)}}let w=new ne;w.setAttribute("position",new Bt(x,3)),w.setAttribute("normal",new Bt(g,3)),w.setAttribute("uv",new Bt(m,2));let M=new In(s.map(([v,E])=>new wt(v,-E))),b=new Ds(M).rotateX(-Math.PI/2).translate(0,f-h*.85,0);return{wall:w,roof:b,top:f,base:r}}var w1=["villa","villaB","villaC","houseA","houseB"];function v1(n,t,e={}){let s=new bt;s.name="\uAC74\uBB3C";let o={},i=[],r=[],a=hn(11);for(let h of n){if(h.skip)continue;let f=Math.abs(T1(h.pts));h.floors||=h.lv||(f>400?4:f>120?3:2);let d=h.spec||w1[Math.floor(a()*w1.length)],u={..._r[d],...h.specOver||{}},p=ty(h,t,u);(o[d+(h.specOver?h.id:"")]||={spec:u,list:[]}).list.push(p.wall),i.push(p.roof),r.push({b:h,top:p.top,base:p.base})}let l=21;for(let{spec:h,list:f}of Object.values(o)){let d=$f(h,l++,1),u=new Ot({map:d.map,emissiveMap:d.em,emissive:new Gt("#ffd9a0"),emissiveIntensity:e.night??1.15,roughness:h.rough??.85,metalness:.02}),p=new _(Zt(f),u);p.castShadow=p.receiveShadow=!0,s.add(p)}let c=new _(Zt(i),new Ot({color:"#e8edf4",roughness:.9,side:ze}));return c.receiveShadow=!0,s.add(c),{group:s,info:r}}function S1(n=9e3,t={x:70,y:32,z:70}){let e=new ne,s=hn(99),o=new Float32Array(n*3),i=new Float32Array(n);for(let l=0;l<n;l++)o[l*3]=(s()-.5)*t.x,o[l*3+1]=s()*t.y,o[l*3+2]=(s()-.5)*t.z,i[l]=s();e.setAttribute("position",new Ce(o,3)),e.setAttribute("seed",new Ce(i,1));let r=new is({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uCenter:{value:new C},uBox:{value:new C(t.x,t.y,t.z)},uSize:{value:1}},vertexShader:`attribute float seed; uniform float uT; uniform vec3 uCenter; uniform vec3 uBox; uniform float uSize; varying float vA;
      void main(){ vec3 p = position; float sp = 1.1 + seed * 0.9;
        p.y = mod(p.y - uT * sp, uBox.y);
        p.x += sin(uT * (0.6 + seed) + seed * 40.0) * 0.6 + uT * 0.35; p.z += cos(uT * (0.5 + seed * 0.7) + seed * 17.0) * 0.5;
        // \uCE74\uBA54\uB77C \uB458\uB808 \uC0C1\uC790 \uC548\uC5D0\uC11C \uB418\uD480\uC774
        p.x = uCenter.x + mod(p.x - uCenter.x + uBox.x * 0.5, uBox.x) - uBox.x * 0.5;
        p.z = uCenter.z + mod(p.z - uCenter.z + uBox.z * 0.5, uBox.z) - uBox.z * 0.5;
        p.y += uCenter.y - 8.0;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        float d = -mv.z; float dia = 0.018 + seed * 0.03;
        gl_PointSize = clamp(dia * uSize / d, 1.0, 36.0); vA = (0.45 + seed * 0.5) * smoothstep(0.8, 2.5, d); }`,fragmentShader:"varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.15, length(d)) * vA; gl_FragColor = vec4(0.96, 0.97, 1.0, a); }"}),a=new To(e,r);return a.frustumCulled=!1,a.name="\uB208",a}var F0=null;function ey(){if(F0)return F0;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.55)"),e.addColorStop(.45,"rgba(255,255,255,.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),F0=new be(n),F0}function O0(n,t=1,e=1){let s=new ne,o=new Float32Array(n.length*3),i=new Float32Array(n.length*3),r=new Float32Array(n.length);n.forEach((c,h)=>{o.set(c.p,h*3);let f=new Gt(c.c);i.set([f.r,f.g,f.b],h*3),r[h]=c.ph??Math.random()}),s.setAttribute("position",new Ce(o,3)),s.setAttribute("color",new Ce(i,3)),s.setAttribute("ph",new Ce(r,1));let a=new is({transparent:!0,depthWrite:!1,blending:no,uniforms:{map:{value:ey()},uSize:{value:t},uT:{value:0},uOp:{value:e},uTw:{value:.25}},vertexShader:`attribute vec3 color; attribute float ph; uniform float uSize; uniform float uT; uniform float uTw; varying vec3 vC;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        float tw = 1.0 - uTw + uTw * (0.5 + 0.5 * sin(uT * 3.0 + ph * 37.0));
        vC = color * tw; gl_PointSize = min(uSize * 420.0 / -mv.z, 26.0); }`,fragmentShader:"uniform sampler2D map; uniform float uOp; varying vec3 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.a * uOp, 1.0); }"}),l=new To(s,a);return l.frustumCulled=!1,l.renderOrder=5,l}ge();Ge();ge();Ge();var rn=(n,t={})=>new Ot({color:n,roughness:.8,...t}),nl=rn("#eef2f8",{roughness:.95}),Ie={warm:"#ffc46b",red:"#ff3b3b",green:"#3dff7a",gold:"#ffd84a",blue:"#4aa8ff",white:"#fff4dc"},R1=[Ie.red,Ie.gold,Ie.green,Ie.blue,Ie.warm];function Ys(n,t,{n:e=24,sag:s=.6,colors:o=[Ie.warm],wire:i="#1b1d20",bulb:r=.045}={}){let a=[];for(let d=0;d<=40;d++){let u=d/40;a.push(new C().lerpVectors(n,t,u).add(new C(0,-s*4*u*(1-u),0)))}let l=new bt;l.add(new _(new fs(new Vn(a),40,.012,4),rn(i)));let c=[],h=new pe(r,6,4),f={};for(let d=0;d<e;d++){let u=(d+.5)/e,p=new C().lerpVectors(n,t,u).add(new C(0,-s*4*u*(1-u)-.05,0)),x=o[d%o.length];(f[x]||=[]).push(h.clone().translate(p.x,p.y,p.z)),c.push({p:[p.x,p.y,p.z],c:x,ph:d*.37%1})}for(let[d,u]of Object.entries(f))l.add(new _(Zt(u),new me({color:new Gt(d).multiplyScalar(1.6)})));return{group:l,glows:c}}function ni(n=2.2,{lights:t=!0,snow:e=!0,seed:s=1}={}){let o=new bt,i=hn(s),r=[],a=rn("#1f5a35",{roughness:.9}),l=rn("#5a3b26");o.add(new _(new Tt(n*.05,n*.06,n*.18,8).translate(0,n*.09,0),l));let c=4;for(let p=0;p<c;p++){let x=n*(.14+p*.19),m=n*(.36-p*.04),g=n*(.38-p*.075);o.add(new _(new cn(g,m,14).translate(0,x+m/2,0),a)),e&&o.add(new _(new cn(g*.72,m*.32,14).translate(0,x+m*.84,0),nl))}let h={"#c62828":[],"#e0b13a":[],"#d8dde6":[]},f=Object.keys(h);for(let p=0;p<26;p++){let x=n*(.2+i()*.68),m=n*.38*(1-(x/n-.14)/.95)*.92,g=i()*Math.PI*2;h[f[p%3]].push(new pe(n*.025,8,6).translate(Math.cos(g)*m,x,Math.sin(g)*m))}for(let[p,x]of Object.entries(h))o.add(new _(Zt(x),rn(p,{roughness:.3,metalness:.5})));let d=new In;for(let p=0;p<10;p++){let x=Math.PI/2+p*Math.PI/5,m=p%2?n*.035:n*.085;d[p?"lineTo":"moveTo"](Math.cos(x)*m,Math.sin(x)*m)}let u=new Bs(d,{depth:n*.02,bevelEnabled:!1}).translate(0,0,-n*.01).translate(0,n*.98,0);if(o.add(new _(u,new me({color:"#ffe27a"}))),r.push({p:[0,n*.98,0],c:"#ffe27a",ph:.1,big:!0}),t){let p=Math.round(36*n/2.2);for(let m=0;m<p;m++){let g=m/p,y=n*(.17+g*.76),w=n*.38*(1-g*.92)*.98+.02,M=g*Math.PI*2*5.5,b=R1[m%R1.length];r.push({p:[Math.cos(M)*w,y,Math.sin(M)*w],c:b,ph:i()})}let x={};for(let m of r.slice(1))(x[m.c]||=[]).push(new pe(n*.012,5,4).translate(...m.p));for(let[m,g]of Object.entries(x))o.add(new _(Zt(g),new me({color:new Gt(m).multiplyScalar(1.5)})))}return{group:o,glows:r}}function U0(n=1){let t=new bt,e=rn("#f4f6fa",{roughness:.95});t.add(new _(new pe(.42*n,16,12).translate(0,.36*n,0),e)),t.add(new _(new pe(.3*n,16,12).translate(0,.9*n,0),e)),t.add(new _(new pe(.21*n,16,12).translate(0,1.3*n,0),e));let s=rn("#151515");for(let i of[-.07,.07])t.add(new _(new pe(.025*n,6,4).translate(i*n,1.36*n,.19*n),s));for(let i of[.82,.95,1.06])t.add(new _(new pe(.03*n,6,4).translate(0,i*n,.29*n*Math.cos((i-.9)*2)),s));t.add(new _(new cn(.035*n,.2*n,8).rotateX(Math.PI/2).translate(0,1.29*n,.29*n),rn("#ee7a22"))),t.add(new _(new Ke(.2*n,.05*n,6,16).rotateX(Math.PI/2).translate(0,1.13*n,0),rn("#c62828"))),t.add(new _(new W(.08*n,.32*n,.03*n).translate(.12*n,.98*n,.2*n),rn("#c62828"))),t.add(new _(new cn(.17*n,.34*n,14).rotateZ(-.25).translate(.03*n,1.6*n,0),rn("#c62828"))),t.add(new _(new Ke(.17*n,.04*n,6,16).rotateX(Math.PI/2).translate(0,1.46*n,0),e)),t.add(new _(new pe(.05*n,8,6).translate(.12*n,1.76*n,0),e));let o=rn("#4a3220");return t.add(new _(new Tt(.015*n,.015*n,.5*n).rotateZ(1).translate(-.42*n,1*n,0),o)),t.add(new _(new Tt(.015*n,.015*n,.5*n).rotateZ(-.6).translate(.4*n,1.08*n,0),o)),t}function zi(n=.32){let t=new bt,e=[];t.add(new _(new Ke(n,n*.28,8,24),rn("#1d5230",{roughness:.95})));let s=hn(4),o=[];for(let r=0;r<14;r++){let a=s()*Math.PI*2;o.push(new pe(n*.07,6,4).translate(Math.cos(a)*n,Math.sin(a)*n,n*.22))}t.add(new _(Zt(o),rn("#c62828",{roughness:.4})));let i=rn("#c4202a",{roughness:.5});t.add(new _(new pe(n*.22,8,6).scale(1.3,.8,.5).translate(-n*.24,-n*.95,n*.2),i)),t.add(new _(new pe(n*.22,8,6).scale(1.3,.8,.5).translate(n*.24,-n*.95,n*.2),i)),t.add(new _(new W(n*.12,n*.5,n*.06).translate(-n*.1,-n*1.25,n*.2).rotateZ(.1),i)),t.add(new _(new W(n*.12,n*.5,n*.06).translate(n*.1,-n*1.25,n*.2).rotateZ(-.1),i));for(let r=0;r<12;r++){let a=r/12*Math.PI*2;e.push({p:[Math.cos(a)*n,Math.sin(a)*n,n*.3],c:Ie.warm,ph:r/12})}return{group:t,glows:e}}function V0(n=.4,t=.3,e=.4,s="#b71c1c",o="#f2c75c"){let i=new bt;i.add(new _(new W(n,t,e).translate(0,t/2,0),rn(s,{roughness:.6})));let r=rn(o,{roughness:.4,metalness:.3});return i.add(new _(new W(n+.01,t+.01,e*.14).translate(0,t/2,0),r)),i.add(new _(new W(n*.14,t+.01,e+.01).translate(0,t/2,0),r)),i.add(new _(new Ke(n*.12,n*.035,6,12).translate(-n*.1,t+n*.08,0).rotateY(.3),r)),i.add(new _(new Ke(n*.12,n*.035,6,12).translate(n*.1,t+n*.08,0).rotateY(-.3),r)),i}function _1(n,t,e,s=0,{lamp:o=!0}={}){let i=new bt,r=9.5;i.add(new _(new Tt(.14,.2,r,10).translate(0,r/2,0),rn("#9a9ea4",{roughness:.9}))),i.add(new _(new W(1.6,.1,.1).translate(0,r-.6,0),rn("#5c6066"))),i.add(new _(new W(1.2,.1,.1).translate(0,r-1.4,0),rn("#5c6066"))),i.add(new _(new Tt(.28,.28,.8,10).translate(.42,r-2.6,0),rn("#7f868c",{metalness:.3}))),i.add(new _(new Tt(.2,.2,.06,10).translate(0,r+.02,0),nl));let a=null;return o&&(i.add(new _(new Tt(.035,.035,1.4,6).rotateZ(Math.PI/2).translate(0,6.2,0).translate(.7,0,0),rn("#55595e"))),i.add(new _(new W(.5,.12,.22).translate(1.4,6.12,0),rn("#3d4146"))),i.add(new _(new W(.44,.03,.18).translate(1.4,6.05,0),new me({color:"#fff1d0"}))),a=new C(1.4,6,0)),i.position.set(n,t,e),i.rotation.y=s,i.updateMatrixWorld(!0),{group:i,lamp:a&&a.applyMatrix4(i.matrixWorld),top:new C(0,r-.6,0).applyMatrix4(i.matrixWorld),mid:new C(0,r-1.4,0).applyMatrix4(i.matrixWorld)}}function ru(n,t,e=.5){let s=[];for(let o=0;o<=24;o++){let i=o/24;s.push(new C().lerpVectors(n,t,i).add(new C(0,-e*4*i*(1-i),0)))}return new _(new fs(new Vn(s),24,.018,4),rn("#111215"))}function A1(n,t,e=3){let s=document.createElement("canvas");s.width=256,s.height=128;let o=s.getContext("2d");o.fillStyle="#e9ecef",o.fillRect(0,0,256,128),o.fillStyle="#2e7d4f",o.fillRect(0,96,256,14),o.fillStyle="#c8cdd2";for(let f=0;f<256;f+=64)o.fillRect(f,0,3,128);o.fillStyle="#2e7d4f",o.font="bold 26px sans-serif",o.fillText("\uC548\uC804\uC81C\uC77C",70,60);let i=new be(s);i.wrapS=Ve,i.colorSpace=re;let r=[],a=[],l=[],c=0;for(let f=0;f<n.length;f++){let[d,u]=n[f];f&&(c+=Math.hypot(d-n[f-1][0],u-n[f-1][1]));let p=t.heightAt(d,u)-.2;if(r.push(d,p,u,d,p+e,u),a.push(c/6,0,c/6,1),f){let x=(f-1)*2;l.push(x,x+2,x+1,x+1,x+2,x+3)}}let h=new ne;return h.setAttribute("position",new Bt(r,3)),h.setAttribute("uv",new Bt(a,2)),h.setIndex(l),h.computeVertexNormals(),new _(h,new Ot({map:i,roughness:.8,side:ze}))}function H1(n="#2b3340"){let t=new bt,e=rn(n,{roughness:.45,metalness:.3});t.add(new _(new W(1.8,.62,4.3).translate(0,.58,0),e)),t.add(new _(new W(1.6,.55,2.3).translate(0,1.15,-.15),rn("#1a2028",{roughness:.2,metalness:.4}))),t.add(new _(new W(1.62,.16,2.2).translate(0,1.5,-.15),nl)),t.add(new _(new W(1.7,.08,1).translate(0,.93,1.55),nl)),t.add(new _(new W(1.7,.08,.7).translate(0,.93,-1.75),nl));let s=rn("#141414");for(let[o,i]of[[-.82,1.35],[.82,1.35],[-.82,-1.35],[.82,-1.35]])t.add(new _(new Tt(.33,.33,.24,12).rotateZ(Math.PI/2).translate(o,.33,i),s));return t}function C1(n=3.2){let t=new bt,e=new me({color:new Gt("#ff2a2a").multiplyScalar(1.6)});t.add(new _(new W(.22,n,.22).translate(0,n/2,0),e)),t.add(new _(new W(n*.55,.22,.22).translate(0,n*.7,0),e)),t.add(new _(new Tt(.06,.06,1.2,6).translate(0,-.6,0),rn("#555")));let s=[];for(let o=0;o<=8;o++)s.push({p:[0,n*o/8,0],c:"#ff3030",ph:0});for(let o=-3;o<=3;o++)s.push({p:[o*n*.55/6,n*.7,0],c:"#ff3030",ph:0});return{group:t,glows:s}}function zr(n,t,e={}){let s=[];for(let{obj:i,glows:r}of n){i.updateMatrixWorld(!0);for(let a of r){let l=new C(...a.p).applyMatrix4(i.matrixWorld);s.push({...a,p:[l.x,l.y,l.z]})}}let o=O0(s,t,e.opacity??1);return e.twinkle!==void 0&&(o.material.uniforms.uTw.value=e.twinkle),o}var P1=(n,t={})=>new Ot({color:n,roughness:.8,...t}),ny=[Ie.red,Ie.gold,Ie.green,Ie.blue,Ie.warm];function z1(n){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+Math.hypot(n[s][0]-n[s-1][0],n[s][1]-n[s-1][1]));let e=t[t.length-1];return{L:e,at(s,o=0){s=Math.min(e,Math.max(0,s));let i=1;for(;i<t.length-1&&t[i]<s;)i++;let r=n[i-1],a=n[i],l=t[i]-t[i-1]||1,c=(s-t[i-1])/l,h=[(a[0]-r[0])/l,(a[1]-r[1])/l];return{x:r[0]+(a[0]-r[0])*c+h[1]*o,z:r[1]+(a[1]-r[1])*c-h[0]*o,yaw:Math.atan2(h[0],h[1])}}}}var Pi=null;function sy(n=1){if(!Pi){let s=document.createElement("canvas");s.width=64,s.height=64;let o=s.getContext("2d");o.fillStyle="#f7f3ee",o.fillRect(0,0,64,64),o.fillStyle="#d0202a";for(let i=-2;i<4;i++)o.beginPath(),o.moveTo(i*32,0),o.lineTo(i*32+16,0),o.lineTo(i*32+48,64),o.lineTo(i*32+32,64),o.fill();Pi=new be(s),Pi.colorSpace=re,Pi.wrapS=Pi.wrapT=Ve,Pi.repeat.set(14,1)}let t=[new C(0,0,0),new C(0,n*.75,0)];for(let s=1;s<=8;s++){let o=Math.PI*s/8;t.push(new C(-n*.14+Math.cos(o)*n*.14,n*.75+Math.sin(o)*n*.14,0))}t.push(new C(-n*.28,n*.66,0));let e=new fs(new Vn(t,!1,"catmullrom",.2),48,n*.035,8);return new _(e,new Ot({map:Pi,roughness:.35,emissive:"#3a0a0a",emissiveIntensity:.4}))}var oy=[[[-.55,1],[-.4,1.2],[0,1.25],[.4,1.2],[.55,1.05],[.45,.85],[0,.8],[-.45,.85],[-.55,1]],[[.45,1.15],[.62,1.5],[.9,1.48],[.95,1.4],[.7,1.38]],[[.66,1.55],[.58,1.9]],[[.61,1.75],[.45,1.84]],[[.74,1.55],[.8,1.92]],[[.78,1.76],[.94,1.86]],[[.38,.85],[.42,0]],[[.24,.82],[.2,0]],[[-.36,.85],[-.33,0]],[[-.22,.82],[-.28,0]],[[-.55,1.05],[-.68,1.16]]];function iy(n=1,t="#fff1cf"){let e=new bt,s=[],o=[];for(let r of oy){let a=r.length===2&&r[1][1]===0;for(let l of a?[0]:[-.1,.1])for(let c=1;c<r.length;c++){let[h,f]=r[c-1],[d,u]=r[c],p=Math.max(2,Math.ceil(Math.hypot(d-h,u-f)/.07));o.push(h*n,f*n,l*n,d*n,u*n,l*n);for(let x=0;x<p;x++)s.push({p:[(h+(d-h)*x/p)*n,(f+(u-f)*x/p)*n,l*n],c:t,ph:x*.13%1})}}let i=new ne;return i.setAttribute("position",new Bt(o,3)),e.add(new mr(i,new gi({color:new Gt(t).multiplyScalar(1.3)}))),{group:e,glows:s}}function ry(n,t){let e=[],s=[],o=[];for(let{x:r,z:a,yaw:l}of n){let c=t.heightAt(r,a),h=(f,d,u,p)=>new W(f,d,u).rotateY(l).translate(r,c+p,a);e.push(h(.24,.04,.24,.02),h(.26,.05,.26,.36),new cn(.17,.12,4).rotateY(l+Math.PI/4).translate(r,c+.44,a)),s.push(h(.18,.3,.18,.19)),o.push({p:[r,c+.2,a],c:"#ffc46b",ph:0})}let i=new bt;return i.add(new _(Zt(e),P1("#1f2226",{metalness:.5,roughness:.5}))),i.add(new _(Zt(s),new me({color:new Gt("#ffcf85").multiplyScalar(1.5)}))),{group:i,glows:o}}function ay(n=6,t=1.1){let e=document.createElement("canvas");e.width=1024,e.height=Math.round(1024*t/n);let s=e.getContext("2d");s.fillStyle="#0f3d26",s.fillRect(0,0,e.width,e.height),s.strokeStyle="#f2c75c",s.lineWidth=8,s.strokeRect(14,14,e.width-28,e.height-28),s.fillStyle="#ffe08a",s.font="700 104px Cinzel, serif",s.letterSpacing="6px",s.textAlign="center",s.textBaseline="middle",s.fillText("MERRY CHRISTMAS",e.width/2,e.height/2+6);let o=new be(e);return o.colorSpace=re,new _(new ue(n,t),new me({map:o}))}function I1(n,t,{road:e,alley:s,solids:o,hoard:i,skip:r=[]}){let a=[],l=[],c=hn(77),h=(w,M,b,v,E,S=0)=>{if(w.position.set(b,v,E),w.rotation.y=S,n.add(w),M){w.updateMatrixWorld(!0);for(let I of M){let z=new C(...I.p).applyMatrix4(w.matrixWorld);a.push({...I,p:[z.x,z.y,z.z]})}}},f=(w,M,b=.4)=>o.some(v=>ei(w,M,v.pts))||r.some(([v,E,S])=>Math.hypot(w-v,M-E)<S+b),d=z1(e),u=z1(s),p=[];for(let w=3;w<d.L-2;w+=8)for(let M of[1,-1]){let b=d.at(w+(M<0?4:0),M*3.9);if(f(b.x,b.z))continue;let v=t.heightAt(b.x,b.z);n.add(new _(new Tt(.05,.06,5.8,8).translate(b.x,v+2.9,b.z),P1("#2a2d31",{metalness:.5}))),p.push(new C(b.x,v+5.7,b.z))}for(let w=0;w<p.length-1;w++){let M=Ys(p[w],p[w+1],{n:26,sag:.55,colors:ny});n.add(M.group),a.push(...M.glows)}let x=[];for(let w=1.5;w<d.L-1;w+=2.4)for(let M of[1,-1]){let b=d.at(w,M*3.4);f(b.x,b.z)||x.push(b)}for(let w=1;w<u.L-1.5;w+=2)for(let M of[1,-1]){let b=u.at(w,M*1.55);f(b.x,b.z,.25)||x.push(b)}let m=ry(x,t);n.add(m.group),a.push(...m.glows);let g=0;for(let w=6;w<d.L-3;w+=5,g++){let M=g%2?-1:1,b=d.at(w,M*(5.2+c()*.8));if(f(b.x,b.z,1.2))continue;let v=2+c()*.9,E=ni(v,{seed:40+g});h(E.group,E.glows,b.x,t.heightAt(b.x,b.z),b.z,c()*6);let S=new sn("#ffb070",6,7,2);S.position.set(b.x,t.heightAt(b.x,b.z)+v*.6,b.z),n.add(S);for(let I=0;I<3;I++){let z=[["#b71c1c","#f2c75c"],["#1b5e20","#e8e2d0"],["#1a3d7a","#e0b13a"],["#f2efe8","#c62828"]][(g+I)%4],B=.3+c()*.25,F=V0(B,B*(.6+c()*.5),B,z[0],z[1]),G=d.at(w+(I-1)*.55,M*(4.3+c()*.3));h(F,null,G.x,t.heightAt(G.x,G.z),G.z,c()*3)}}for(let w=2.7;w<d.L-1;w+=4.8)for(let M of[1,-1]){let b=d.at(w,M*3.55);f(b.x,b.z)||h(sy(.95),null,b.x,t.heightAt(b.x,b.z),b.z,b.yaw+(M>0?0:Math.PI))}for(let[w,M,b,v]of[[11,8.5,1.15,.5],[13.5,9.6,.95,-.4],[22,-7.2,1.1,2.6]]){let E=d.at(w,M);if(f(E.x,E.z,1))continue;let S=iy(b);h(S.group,null,E.x,t.heightAt(E.x,E.z),E.z,E.yaw+v),S.group.updateMatrixWorld(!0);for(let I of S.glows){let z=new C(...I.p).applyMatrix4(S.group.matrixWorld);l.push({...I,p:[z.x,z.y,z.z]})}}for(let[w,M]of[[17,6.6],[27,-5.8]]){let b=d.at(w,M);f(b.x,b.z,1)||h(U0(.9+c()*.2),null,b.x,t.heightAt(b.x,b.z),b.z,b.yaw+Math.PI*.8)}{let[w,M]=i,b=Math.hypot(M[0]-w[0],M[1]-w[1]),v=[(M[0]-w[0])/b,(M[1]-w[1])/b],E=[-v[1],v[0]],S=(G,L,U=.12)=>new C(w[0]+v[0]*G+E[0]*U,t.heightAt(w[0]+v[0]*G,w[1]+v[1]*G)+L,w[1]+v[1]*G+E[1]*U),I=Math.atan2(E[0],E[1]);for(let G=0;G<b-3;G+=3){let L=Ys(S(G,3),S(G+3,3),{n:12,sag:.35,colors:[Ie.red,Ie.green,Ie.gold]});n.add(L.group),a.push(...L.glows)}for(let G=2;G<b;G+=4){let L=zi(.42),U=S(G,1.9,.14);h(L.group,L.glows,U.x,U.y,U.z,I)}let z=ay(6.4,1.15),B=S(b*.55,2.2,.16);h(z,null,B.x,B.y,B.z,I);let F=new sn("#ffe1a0",10,9,2);F.position.copy(B).add(new C(E[0]*1.5,.8,E[1]*1.5)),n.add(F)}let y=(w,M,b)=>{for(let v=0;v<=d.L;v+=2){let E=d.at(v);if(Math.hypot(E.x-w,E.z-M)<b)return E}for(let v=0;v<=u.L;v+=1){let E=u.at(v);if(Math.hypot(E.x-w,E.z-M)<b)return E}return null};for(let w of o){let M=w.pts.reduce((b,v)=>[b[0]+v[0]/w.pts.length,b[1]+v[1]/w.pts.length],[0,0]);for(let b=0;b<w.pts.length;b++){let v=w.pts[b],E=w.pts[(b+1)%w.pts.length],S=Math.hypot(E[0]-v[0],E[1]-v[1]);if(S<2)continue;let I=[(v[0]+E[0])/2,(v[1]+E[1])/2],z=[(E[1]-v[1])/S,-(E[0]-v[0])/S];z[0]*(I[0]-M[0])+z[1]*(I[1]-M[1])<0&&(z=[-z[0],-z[1]]);let B=y(I[0],I[1],16);if(!B||z[0]*(B.x-I[0])+z[1]*(B.z-I[1])<=0)continue;let F=w.top-.02,G=c()<.5?"#eaf4ff":"#fff1d6";for(let L=.15;L<S-.1;L+=.22){let U=v[0]+(E[0]-v[0])*L/S+z[0]*.08,J=v[1]+(E[1]-v[1])*L/S+z[1]*.08;l.push({p:[U,F,J],c:G,ph:c()});let X=1+Math.floor(c()*3);for(let gt=1;gt<=X;gt++)l.push({p:[U,F-gt*.14,J],c:G,ph:c()})}}}for(let w of[3,9,15])for(let M of[1,-1]){let b=u.at(w,M*1.5);for(let v=1.5;v<4;v+=.1){let E=u.at(w,M*v);if(o.some(S=>ei(E.x,E.z,S.pts))){let S=u.at(w,M*(v-.06)),I=zi(.3);h(I.group,I.glows,S.x,t.heightAt(S.x,S.z)+2,S.z,b.yaw+(M>0?Math.PI/2:-Math.PI/2));break}}}for(let[w,M]of[[1.2,1],[1.2,-1]]){let b=u.at(w,M*2.2);if(f(b.x,b.z,.8))continue;let v=ni(1.6,{seed:90+M});h(v.group,v.glows,b.x,t.heightAt(b.x,b.z),b.z,.4)}return{glows:a,small:l}}ge();var on=[.94,.341],gn=[.341,-.94],L1=[-12.7+gn[0]*4.2,2+gn[1]*4.2],We=(n,t)=>[L1[0]+on[0]*n+gn[0]*t,L1[1]+on[1]*n+gn[1]*t],_s=(n,t,e,s)=>[We(n,e),We(t,e),We(t,s),We(n,s)],W0=Math.atan2(on[0],on[1]),lu=[{id:"h19-8",name:"19-8",pts:_s(3.6,9.3,.4,9),floors:3,spec:"villaCShop",home:!0},{id:"h19-6",name:"19-6",pts:_s(9.4,17.4,.4,9),floors:3,spec:"villaB"},{id:"h19-4",name:"19-4",pts:_s(18.2,26,.8,8.6),floors:3,spec:"villaB"},{id:"h19-46",name:"19-46",pts:_s(2,9.5,12.5,19.5),floors:2,spec:"houseA"},{id:"h19-44",name:"19-44",pts:_s(10.5,18,13,20.5),floors:2,spec:"villa"},{id:"h19-16",name:"19-16",pts:_s(25,32,12,19),floors:2,spec:"houseB"},{id:"h19-40",name:"19-40",pts:_s(12,20,23.5,30.5),floors:2,spec:"villaB"},{id:"h19-52",name:"19-52",pts:_s(3,10.5,24,31),floors:2,spec:"houseA"},{id:"h16-8",name:"16-8",pts:_s(7,14,34,41),floors:2,spec:"villa"},{id:"h16-10",name:"16-10",pts:_s(15,21.5,34.5,41),floors:2,spec:"houseB"},{id:"h16-12",name:"16-12",pts:_s(22.5,29,33,40),floors:2,spec:"villaC"}],cu=[We(9.2,10.2),We(14,11.2),We(20,11.5),We(26,12),We(33,22)],zt={s0:2,s1:3.55,n0:.45,n1:4,rise:2.2,end:9.6,x:2.68},bn={s:3.6,n:7.6},Pr=We(zt.x-.6,-1.5),Ye={s0:-2.5,s1:2,n0:.45,n1:6.5};function k1(n,t,e){return n<zt.s0-.05||n>zt.s1+.1||t<zt.n0||t>zt.end?null:e+zt.rise*Math.min(1,(t-zt.n0)/(zt.n1-zt.n0))}var mn=(n,t={})=>new Ot({color:n,roughness:.75,...t}),ol=.9,au=null;function il(){if(au)return au;let n=document.createElement("canvas");n.width=128,n.height=4;let t=n.getContext("2d");t.fillStyle="#8f1022",t.fillRect(0,0,128,4),t.fillStyle="#d4ad55",t.fillRect(0,0,9,4),t.fillRect(119,0,9,4),t.fillStyle="#5a0a15",t.fillRect(9,0,2,4),t.fillRect(117,0,2,4);let e=new be(n);return e.colorSpace=re,e.wrapS=e.wrapT=Ve,e.anisotropy=4,au=new Ot({map:e,roughness:.88})}function sl(n,t,e,s=[1,1]){let o=document.createElement("canvas");o.width=n,o.height=t,e(o.getContext("2d"),n,t);let i=new be(o);return i.colorSpace=re,i.wrapS=i.wrapT=Ve,i.repeat.set(...s),i.anisotropy=4,i}var X0=n=>()=>(n=n*16807%2147483647)/2147483647,ly=(n,t,e)=>{let s=X0(7);n.fillStyle="#4d4842",n.fillRect(0,0,t,e);let o=["#a89d8a","#968b78","#b5aa95","#8c8272","#9f927c","#bfb39c","#857c6c"];for(let i=0;i<e;){let r=26+s()*18;for(let a=-s()*40;a<t;){let l=34+s()*46,c=()=>(s()-.5)*7;for(let h of[0,-t,t])n.fillStyle=o[Math.floor(s()*o.length)],n.beginPath(),n.moveTo(a+h+3+c(),i+3+c()),n.lineTo(a+h+l*.5+c(),i+2+c()),n.lineTo(a+h+l-3+c(),i+4+c()),n.lineTo(a+h+l-2+c(),i+r-3+c()),n.lineTo(a+h+l*.4+c(),i+r-2+c()),n.lineTo(a+h+3+c(),i+r-4+c()),n.closePath(),n.fill();a+=l}i+=r}},cy=(n,t,e)=>{let s=X0(11);n.fillStyle="#b9a996",n.fillRect(0,0,t,e);for(let o=0,i=0;i<e;o++,i+=16)for(let r=o%2?-24:0;r<t;r+=48)n.fillStyle=["#8e3b2b","#7d3324","#9a4a35","#843a2a"][Math.floor(s()*4)],n.fillRect(r+1.5,i+1.5,45,13)},hy=(n,t,e)=>{let s=X0(5);n.fillStyle="#e6d6cf",n.fillRect(0,0,t,e);for(let o=0;o<e;o+=32)for(let i=0;i<t;i+=64){let r=.94+s()*.1;n.fillStyle=`rgb(${201*r|0},${154*r|0},${140*r|0})`,n.fillRect(i+2,o+2,60,28)}},fy=(n,t,e)=>{n.clearRect(0,0,t,e),n.strokeStyle="#3f8f6a",n.lineWidth=3;for(let s=-e;s<t+e;s+=21)n.beginPath(),n.moveTo(s,0),n.lineTo(s+e,e),n.stroke(),n.beginPath(),n.moveTo(s+e,0),n.lineTo(s,e),n.stroke()},uy=(n,t,e)=>{n.fillStyle="#4a3c36",n.beginPath(),n.roundRect(0,0,t,e,18),n.fill(),n.strokeStyle="rgba(255,255,255,.55)",n.lineWidth=3,n.beginPath(),n.roundRect(8,8,t-16,e-16,12),n.stroke(),n.fillStyle="#ffffff",n.textBaseline="middle",n.font='700 62px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',n.fillText("\uC11C\uB300\uBB38 \uC774\uC74C\uAE38",34,66);let s=n.measureText("\uC11C\uB300\uBB38 \uC774\uC74C\uAE38").width;n.font='600 40px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',n.fillText("(\uAD81\uB3D9\uC0B0)",34+s+10,70),n.font='500 24px "Pretendard Variable", "Noto Sans", sans-serif',n.globalAlpha=.85,n.fillText("Seodaemun Ieumgil Trail",36,124),n.globalAlpha=1,n.strokeStyle="#ffffff",n.lineWidth=9,n.lineJoin="round",n.lineCap="round",n.beginPath(),n.moveTo(t-118,104),n.lineTo(t-78,58),n.lineTo(t-38,104),n.stroke()};function B1(n,t){let e=new bt,s=(lt,Q,H)=>{let[R,O]=We(lt,Q);return new C(R,H,O)},o=Math.atan2(gn[0],gn[1]),i=n.heightAt(...We(zt.x,zt.n0)),r=i+zt.rise,a=r-.15,l=(lt,Q,H,R,O,k,ft)=>{let Ht=new _(new W(Q-lt,k-O,R-H).rotateY(o),ft);return Ht.position.copy(s((lt+Q)/2,(H+R)/2,(O+k)/2)),e.add(Ht),Ht},c=mn("#eef2f8",{roughness:.95}),h=mn("#857d70",{roughness:.95}),f=mn("#8f8b84",{roughness:.9}),d=mn("#c9ccd0",{roughness:.35,metalness:.8}),u=mn("#2b2e32",{roughness:.6,metalness:.4}),p=[],x=(lt,Q,H,R,O)=>p.push({pts:_s(lt,Q,H,R),top:O}),m=i-.6,g=11,y=(zt.n1-zt.n0)/g,w=X0(3),M=[];for(let lt=0;lt<g;lt++){let Q=zt.n0+lt*y,H=i+zt.rise*(lt+1)/g+(w()-.5)*.03;M.push(H),l(zt.s0,zt.s1,Q,zt.n1+.01,m,H,h),l(zt.s0+.1,zt.s1-.25-w()*.2,Q+.06,Q+y-.04,H,H+.025,c)}let b=il(),v=ol,E=zt.x,S=(lt,Q,H,R,O,k,ft=!1)=>{let Ht=ft?new W(R-H,k-O,Q-lt).rotateY(o+Math.PI/2):new W(Q-lt,k-O,R-H).rotateY(o),Ct=new _(Ht,b);Ct.position.copy(s((lt+Q)/2,(H+R)/2,(O+k)/2)),e.add(Ct)};for(let lt=0;lt<g;lt++){let Q=zt.n0+lt*y,H=lt?M[lt-1]+.03:i+.03;S(E-v/2,E+v/2,Q,Q+y+.002,M[lt]+.028,M[lt]+.042),S(E-v/2,E+v/2,Q-.014,Q,H-.03,M[lt]+.042)}S(E-v/2,E+v/2,zt.n1,bn.n+v/2,r+.026,r+.04),S(E+v/2,bn.s-.04,bn.n-v/2,bn.n+v/2,r+.026,r+.04,!0),l(zt.s0-.3,zt.s1+.05,zt.n1,zt.end,m,r,f),l(zt.s0+.05,zt.s1-.5,zt.n1+.1,zt.end-.1,r,r+.02,c);let I=(lt,Q)=>sl(256,256,ly,[lt/1.6,Q/1.6]),z=a-m,B=l(Ye.s0,Ye.s1,Ye.n0,Ye.n0+.35,m,a,mn("#ffffff",{roughness:.95,map:I(Ye.s1-Ye.s0,z)})),F=l(Ye.s1-.35,Ye.s1,Ye.n0+.35,zt.n1+.2,m,a,mn("#ffffff",{roughness:.95,map:I(zt.n1-Ye.n0,z)}));l(Ye.s0,Ye.s1-.35,Ye.n0+.35,Ye.n1,m,a-.05,mn("#cfd6dc",{roughness:.95})),l(Ye.s1-.35,Ye.s1,zt.n1+.2,Ye.n1,m,a-.05,mn("#cfd6dc",{roughness:.95})),x(Ye.s0,Ye.s1,Ye.n0,Ye.n1,a+1.6);let G=mn("#2f4a30",{roughness:.9}),L=mn("#e8edf2",{roughness:.95}),U=(lt,Q,H,R)=>{let O=s(lt,Q,H),k=new _(new pe(R,10,8).scale(1,.75,1),G);k.position.copy(O).add(new C(0,R*.55,0)),e.add(k);let ft=new _(new pe(R*.82,10,6,0,Math.PI*2,0,Math.PI*.42),L);ft.position.copy(O).add(new C(0,R*.62,0)),e.add(ft)};for(let lt=0;lt<9;lt++)U(Ye.s0+.5+lt*.58+w()*.2,Ye.n0+.8+w()*.5,a-.05,.3+w()*.22);for(let lt=0;lt<5;lt++)U(Ye.s1-.7-w()*.3,Ye.n0+1.6+lt*.95,a-.05,.28+w()*.2);let J=new Ot({map:sl(128,128,fy),alphaTest:.4,side:ze,roughness:.6}),X=mn("#2f6e52",{roughness:.6,metalness:.3}),gt=(lt,Q,H,R)=>{let O=s(lt,Q,a),k=s(H,R,a),ft=O.distanceTo(k),Ht=O.clone().add(k).multiplyScalar(.5),Ct=J.map.clone();Ct.repeat.set(ft/.6,1.6/.6),Ct.needsUpdate=!0;let et=new _(new ue(ft,1.6),J.clone());et.material.map=Ct,et.position.copy(Ht).add(new C(0,.8,0)),et.rotation.y=Math.atan2(k.x-O.x,k.z-O.z)-Math.PI/2,e.add(et);for(let Pt=0;Pt<=Math.ceil(ft/2.2);Pt++){let N=O.clone().lerp(k,Pt/Math.ceil(ft/2.2)),pt=new _(new Tt(.03,.03,1.65,6),X);pt.position.copy(N).add(new C(0,.82,0)),e.add(pt)}let ct=new _(new Tt(.025,.025,ft,6).rotateZ(Math.PI/2),X);ct.position.copy(Ht).add(new C(0,1.62,0)),ct.rotation.y=et.rotation.y,e.add(ct)};gt(Ye.s0+.1,Ye.n0+1.5,Ye.s1-.25,Ye.n0+1.5),gt(Ye.s1-.2,Ye.n0+1.5,Ye.s1-.2,Ye.n1-.05);let Y=zt.s0+.15,K=s(Y,zt.n0-.05,i),ht=s(Y,zt.n1+.25,r),xt=[];for(let lt of[.95,.62]){let Q=K.clone().add(new C(0,lt,0)),H=ht.clone().add(new C(0,lt,0)),R=new _(new Tt(.024,.024,Q.distanceTo(H),10).rotateX(Math.PI/2),d);R.position.copy(Q.clone().add(H).multiplyScalar(.5)),R.lookAt(H),e.add(R),lt>.9&&xt.push(Q,H)}for(let lt of[0,.5,1]){let Q=K.clone().lerp(ht,lt),H=new _(new Tt(.028,.028,.95,8),d);H.position.copy(Q).add(new C(0,.475,0)),e.add(H)}x(Y-.05,Y+.05,zt.n0-.1,zt.n1+.3,r+1);let Wt=mn("#e9e7e2",{roughness:.5}),st=new Ot({color:"#3a3d40",roughness:.7});for(let[lt,Q]of[[3.35,r-.32],[3.35,r+.34]]){let H=l(zt.s1-.32,zt.s1+.03,lt,lt+.82,Q,Q+.6,Wt),R=new _(new Pn(.2,20),st);R.position.copy(s(zt.s1-.33,lt+.5,Q+.3)),R.rotation.y=Math.atan2(-on[0],-on[1]),e.add(R)}l(zt.s1-.3,zt.s1,3.4,4.12,r+.94,r+.97,c),x(zt.s1-.33,zt.s1+.1,3.35,4.17,r+1);let q=l(zt.s0-.3,zt.s0,Ye.n1,zt.end,m,r+2,mn("#ffffff",{roughness:.9,map:sl(256,128,cy,[(zt.end-Ye.n1)/1.6,(r+2-m)/.8])}));x(zt.s0-.3,zt.s0,Ye.n1,zt.end,r+2),l(zt.s0-.35,zt.s0,Ye.n1,zt.end,r+2,r+2.06,c),l(zt.s0-.3,bn.s+.4,zt.end,zt.end+.2,m,r+1.2,mn("#cfc8bb",{roughness:.9})),l(zt.s0-.3,bn.s+.4,zt.end-.02,zt.end+.22,r+1.2,r+1.25,c),x(zt.s0-.3,bn.s+.4,zt.end,zt.end+.2,r+1.2);let dt=mn("#9a958c",{roughness:.85});for(let[lt,Q]of[[4.3,bn.n-.75],[bn.n+.75,zt.end]]){l(bn.s-.45,bn.s,lt,Q,r,r+.38,dt);for(let H=lt+.3;H<Q-.2;H+=.55)U(bn.s-.22,H,r+.36,.24+w()*.12);x(bn.s-.45,bn.s,lt,Q,r+.45)}let Et=new _(new ue(zt.end-4.1,3),mn("#ffffff",{roughness:.7,map:sl(256,128,hy,[(zt.end-4.1)/1.6,3/.8])}));Et.position.copy(s(bn.s-.015,(4.1+zt.end)/2,r+1.5)),Et.rotation.y=Math.atan2(-on[0],-on[1]),e.add(Et);let ot=s(bn.s-.03,bn.n,r),rt=new bt;rt.position.copy(ot),rt.rotation.y=Math.atan2(-on[0],-on[1]),e.add(rt);let $t=mn("#e4e0d8",{roughness:.8}),Dt=mn("#8e2a25",{roughness:.5,metalness:.4}),Qt=mn("#16181b",{roughness:.45,metalness:.6});for(let lt of[-.78,.78])rt.add(new _(new W(.24,2.35,.3).translate(lt,1.175,.05),$t));rt.add(new _(new W(1.8,.14,.34).translate(0,2.42,.05),$t)),rt.add(new _(new W(1.84,.04,.4).translate(0,2.51,.05),c));let de=.63,Z=()=>{let lt=new bt;lt.add(new _(new W(de,1.35,.04).translate(de/2,1,0),Qt));for(let[Q,H]of[[.06,.04],[.32,.04],[1.68,.04],[2.02,.05]])lt.add(new _(new W(de,H,.05).translate(de/2,Q,0),Dt));for(let Q of[.02,de-.02])lt.add(new _(new W(.04,2,.05).translate(Q,1.04,0),Dt));for(let Q=.08;Q<de-.04;Q+=.075)for(let[H,R]of[[.08,.3],[1.7,2]])lt.add(new _(new Tt(.011,.011,R-H,5).translate(Q,(H+R)/2,0),Qt));return lt},Rt=Z();Rt.position.set(-.66,0,.03),rt.add(Rt);let At=Z();At.position.set(.66,0,.03),At.rotation.y=Math.PI,rt.add(At),Rt.add(new _(new W(.05,.12,.05).translate(de-.06,1.05,.04),mn("#c9a64a",{metalness:.8,roughness:.3})));let _t=(lt,Q,H)=>ot.clone().add(new C(-gn[0]*lt-on[0]*H,Q,-gn[1]*lt-on[1]*H));xt.push(_t(-.9,2.58,.22),_t(.9,2.58,.22));let kt=new _(new ue(1.3,2.05),new me({color:new Gt("#ffd9a0").multiplyScalar(1.4)}));kt.position.set(0,1.03,-.06),rt.add(kt);let Ee=s(zt.s0-1.5,-.3,n.heightAt(...We(zt.s0-1.5,-.3))),te=new _(new Tt(.12,.17,9,12).translate(0,4.5,0),mn("#a7a49e",{roughness:.9}));te.position.copy(Ee),e.add(te);for(let lt of[6.9,7.6,8.3]){let Q=new _(new W(1.1,.08,.08),u);Q.position.copy(Ee).add(new C(0,lt,0)),Q.rotation.y=Math.atan2(on[0],on[1])-Math.PI/2,e.add(Q)}let le=s(zt.s0-.1,-1.4,Ee.y+6.55),ve=Ee.clone().add(new C(0,6.2,0)),it=ve.distanceTo(le),P=new _(new Tt(.04,.05,it,8).rotateX(Math.PI/2),u);P.position.copy(ve.clone().add(le).multiplyScalar(.5)),P.lookAt(le),e.add(P);let Xt=new bt;Xt.position.copy(le),Xt.lookAt(le.x+(le.x-ve.x),le.y,le.z+(le.z-ve.z)),e.add(Xt),Xt.add(new _(new W(.34,.13,.62),u)),Xt.add(new _(new W(.36,.03,.64).translate(0,.08,0),c));let qt=new _(new ue(.26,.5).rotateX(Math.PI/2),new me({color:new Gt("#ffe2b0").multiplyScalar(2.2),side:ze}));qt.position.y=-.07,Xt.add(qt),x(zt.s0-1.7,zt.s0-1.3,-.5,-.1,9);let Pe=s(zt.s0-.95,-.12,n.heightAt(...We(zt.s0-.95,-.12))),vt=new _(new Tt(.035,.035,2.95,8).translate(0,1.475,0),mn("#8a8f94",{roughness:.4,metalness:.7}));vt.position.copy(Pe),e.add(vt);let Fe=new bt;return Fe.position.copy(s(zt.s0-.15,-.15,Pe.y+2.45)),Fe.rotation.y=Math.atan2(-gn[0],-gn[1]),e.add(Fe),Fe.add(new _(new W(1.52,.33,.03).translate(0,0,-.02),mn("#3a2f2a",{roughness:.6}))),Fe.add(new _(new ue(1.5,.31),new me({map:sl(768,160,uy),color:new Gt(.8,.8,.8)}))),x(zt.s0-1,zt.s0-.9,-.17,-.07,3),{group:e,door:rt,leaf:Rt,leafW:de,rail:xt,H2:r,yb:i,lotY:a,doorPos:ot,yaw:o,cols:p,lamp:le.clone().add(new C(0,-.25,0))}}ge();ge();Ge();ge();Ge();var Me={skin:0,top:1,bottom:2,hair:3,shoe:4,bag:5,inner:6,fore:7,thigh:8,shin:9,eye:10,sole:11},dy=12,hu={hipX:.095,hipY:.9,thigh:.43,armX:.262,armY:1.36};function Rn(n,t){return n.setAttribute("aSlot",new Ce(new Float32Array(n.attributes.position.count).fill(t),1)),n}var Qn=(n,t,e,[s,o,i],[r,a,l]=[1,1,1])=>Rn(new pe(n,t.w,t.h).scale(r,a,l).translate(s,o,i),e),rl=(n,t,e,s,o,i)=>Rn(new Tt(n,t,e,s.c,1).translate(0,i-e/2,0),o),Io=(n,t,e,s,[o,i,r])=>Rn(new W(n,t,e).translate(o,i,r),s),al=1.655;function py(n,t,e,s,o,i,r,a=Me.hair){return Rn(new pe(t,n.w,n.h,0,Math.PI*2,0,e).scale(o,i,r).rotateX(s).translate(0,al+.008,-.01),a)}function Ir(n,t,e,s,o,i,r=1,a=1){return Rn(new pe(t,n.w,n.h,Math.PI/2+o,Math.PI*2-o*2,e,s-e).scale(r,1,a).rotateX(i).translate(0,al+.008,-.01),Me.hair)}function F1(n=0){let t=n?{w:18,h:12,c:12,l:20}:{w:11,h:8,c:8,l:12},e=Math.PI,s=[[.152,.86],[.158,.98],[.171,1.08],[.187,1.18],[.197,1.27],[.195,1.33],[.172,1.39],[.125,1.435],[.06,1.462],[.001,1.47]].map(([m,g])=>new wt(m,g)),o=Rn(new Ns(s,t.l).scale(1.2,1,.78),Me.top),i=Zt([o,Qn(.17,t,Me.bottom,[0,.9,0],[1.12,.62,.84]),Qn(.085,t,Me.top,[-.215,1.352,0],[1,.9,1]),Qn(.085,t,Me.top,[.215,1.352,0],[1,.9,1]),rl(.058,.064,.14,t,Me.skin,1.54),Qn(.185,t,Me.skin,[0,al,0],[.94,1.06,.98]),Qn(.042,t,Me.skin,[-.172,1.645,-.005],[.45,1,.75]),Qn(.042,t,Me.skin,[.172,1.645,-.005],[.45,1,.75]),Qn(.028,t,Me.skin,[0,1.627,.178],[.85,1.1,1]),Qn(.023,t,Me.eye,[-.066,1.668,.163],[1,1.25,.6]),Qn(.023,t,Me.eye,[.066,1.668,.163],[1,1.25,.6]),Io(.052,.011,.02,Me.hair,[-.068,1.71,.162]),Io(.052,.011,.02,Me.hair,[.068,1.71,.162])]),r=(m=.2,g=.47*e,y=-.3,w=1,M=1,b=1.05)=>py(t,m,g,y,w,M,b),a=[Zt([r(),Ir(t,.197,.4*e,.6*e,.95,-.3)]),Zt([r(),Ir(t,.198,.4*e,.8*e,1,-.3,1.02),Rn(new hs(.16,.22,4,t.w).scale(1.12,1,.5).translate(0,1.47,-.105),Me.hair)]),Zt([r(),Ir(t,.197,.4*e,.6*e,.95,-.3),Qn(.066,t,Me.hair,[0,1.71,-.2]),Rn(new hs(.046,.16,3,t.c).rotateX(-.2).translate(0,1.585,-.235),Me.hair)]),Zt([r(.21,.47*e,-.15,1.05,1,1.06),Ir(t,.212,.4*e,.74*e,.85,-.15,1.08,1.05)]),Zt([Rn(new pe(.205,t.w,t.h,0,e*2,0,.5*e).scale(1.02,.86,1.06).translate(0,al+.03,-.008),Me.inner),Rn(new Tt(.13,.13,.016,t.c*2,1,!1,-e/2,e).scale(1.35,1,1.15).rotateX(.12).translate(0,al+.045,.1),Me.inner),Ir(t,.197,.45*e,.6*e,1.1,-.3)]),Zt([r(.196,.5*e,-.35,.98,1,1),Ir(t,.19,.45*e,.58*e,1.1,-.35)])],l=Zt([Rn(new Ke(.13,.05,6,t.c+4,e*1.25).rotateX(e/2).rotateY(e*1.125).translate(0,1.43,-.01),Me.top),Qn(.13,t,Me.top,[0,1.46,-.15],[1.25,.72,.8]),Rn(new Tt(.008,.008,.13,4).translate(-.045,1.32,.152),Me.inner),Rn(new Tt(.008,.008,.13,4).translate(.045,1.32,.152),Me.inner)]),c=Zt([Io(.1,.44,.02,Me.inner,[0,1.17,.148]),Rn(new Ke(.088,.03,6,t.c+4).rotateX(e/2).scale(1.05,1,.92).translate(0,1.44,0),Me.top)]),h=Rn(new Ns([[.27,.6],[.25,.7],[.205,.84],[.175,.95]].map(([m,g])=>new wt(m,g)),t.l).scale(1,1,.86),Me.bottom),f=Zt([Rn(new hs(.12,.18,4,t.w).scale(1.25,1,.62).translate(0,1.15,-.215),Me.bag),Io(.17,.12,.04,Me.bag,[0,1.05,-.285]),Io(.035,.3,.02,Me.bag,[-.1,1.24,.142]),Io(.035,.3,.02,Me.bag,[.1,1.24,.142]),Io(.035,.02,.3,Me.bag,[-.11,1.4,-0]),Io(.035,.02,.3,Me.bag,[.11,1.4,-0])]),d=Zt([Rn(new W(.035,.62,.02).rotateZ(.62).translate(.02,1.13,.155),Me.bag),Rn(new W(.035,.62,.02).rotateZ(.62).translate(.02,1.13,-.155),Me.bag),Rn(new hs(.075,.12,3,t.c).rotateZ(e/2).scale(1,1,.55).translate(.2,.9,.05),Me.bag)]),u=m=>{let g=Rn(new Tt(.05,.042,.25,t.c).translate(0,-.125,0).rotateX(-.3).translate(0,-.31,0),Me.fore),y=-.31-.27*Math.cos(.3),w=.27*Math.sin(.3);return Zt([Qn(.068,t,Me.top,[0,0,0]),rl(.068,.062,.2,t,Me.top,0),rl(.058,.052,.12,t,Me.fore,-.2),Qn(.052,t,Me.fore,[0,-.31,0]),g,Qn(.048,t,Me.skin,[0,y,w],[.75,1.15,.95])]).rotateZ(m*.07)},p=Zt([Qn(.086,t,Me.thigh,[0,0,0]),rl(.088,.072,.43,t,Me.thigh,0)]),x=Zt([Qn(.07,t,Me.shin,[0,0,0]),rl(.068,.05,.4,t,Me.shin,0),Rn(new hs(.058,.13,3,t.c).rotateX(e/2).scale(1.05,.72,1).translate(0,-.425,.05),Me.shoe),Io(.12,.025,.25,Me.sole,[0,-.4575,.05])]);return{core:i,hair:a,hood:l,jacket:c,skirt:h,pack:f,sling:d,armL:u(-1),armR:u(1),thigh:p,shin:x}}var my={skin:["#f3cfae","#efc4a0","#e8b98f","#e8b98f","#dcaa80","#c68c5f","#a8704a"],hair:["#141210","#1d1a19","#1d1a19","#2e2420","#2e2420","#3a2a20","#4a3426","#6b4a33","#8a5a3c","#b08860","#5a3a4a"],top:["#1f2a44","#2b2f36","#ececec","#ececec","#8a8f98","#c9b48f","#5b6b3a","#8fb8de","#7a2e3a","#d9d2c3","#3f7fd6","#e85d5d","#f2c14e","#47b37a","#d65c9a","#5ec4c9","#9a7b5f","#6f5bd6"],bottom:["#2d3a5c","#2d3a5c","#4a6a9a","#1f1f22","#1f1f22","#5a5f66","#c9b99a","#3b3530","#e8e4da"],skirt:["#1f1f22","#3b4a6b","#c9b99a","#7a2e3a","#d9d2c3","#6b7a5a"],shoe:["#f2f2f0","#f2f2f0","#f2f2f0","#1b1b1b","#1b1b1b","#8a6a4a","#c0c6cc","#2c4a6e"],bag:["#20262e","#20262e","#2c4a6e","#6b3b2b","#e3dccf","#3b5a3b","#7d8794","#a33a3a"],inner:["#f2f2f0","#d9d9d9","#2b2f36","#c9b48f","#8fb8de","#1f2a44"],tights:["#1b1b1b","#3a3236"]};var N1=new Set(["summer"]),gy=new Set(["spring","autumn"]),xy=new Set(["winter","late","early"]);function fu(n,t="spring"){let e=h=>new Gt(h),s=n.skin||my.skin[1],o=n.shirt||"#3f7fd6",i=n.pants||"#2d3440",r=!n.outer&&n.tee&&(N1.has(t)||gy.has(t)&&n.shorts),a=!n.skirt&&n.shorts&&N1.has(t),l=n.skirt?xy.has(t)?n.tights||"#1b1b1b":s:null,c=new Array(dy);return c[Me.skin]=e(s),c[Me.top]=e(o),c[Me.bottom]=e(i),c[Me.hair]=e(n.hair||"#1d1a19"),c[Me.shoe]=e(n.shoe||"#f2f2f0"),c[Me.bag]=e(n.bag||"#20262e"),c[Me.inner]=e(n.inner||"#f2f2f0"),c[Me.fore]=e(r?s:o),c[Me.thigh]=e(l||i),c[Me.shin]=e(l||(a?s:i)),c[Me.eye]=e("#1a1716"),c[Me.sole]=e("#f4f2ee"),c}function uu(n,t){let e=n.attributes.aSlot.array,s=e.length,o=new Float32Array(s*3);for(let i=0;i<s;i++){let r=t[e[i]];o[i*3]=r.r,o[i*3+1]=r.g,o[i*3+2]=r.b}return n.setAttribute("color",new Ce(o,3)),n.deleteAttribute("aSlot"),n}var D1=null,My=new Ot({vertexColors:!0,roughness:.55,metalness:.15});function Ey(){let n=[],t=(x,m)=>{let g=new Gt(m),y=x.attributes.position.count,w=new Float32Array(y*3);for(let M=0;M<y;M++)w[M*3]=g.r,w[M*3+1]=g.g,w[M*3+2]=g.b;return x.setAttribute("color",new Ce(w,3)),n.push(x),x},e=new C(0,1,0),s=new yn,o=(x,m,g,y,w=10)=>{let M=new C(...x),b=new C(...m),v=b.clone().sub(M),E=v.length();s.setFromUnitVectors(e,v.normalize());let S=new Tt(g,g,E,w,1).applyQuaternion(s).translate((M.x+b.x)/2,(M.y+b.y)/2,(M.z+b.z)/2);t(S,y),t(new pe(g*1.02,w,6).translate(b.x,b.y,b.z),y)},i="#22a35a",r="#eef1f2",a="#1b1b1b",l="#9aa3a8",c=[0,.33,-.38],h=[0,.33,.68],f=[0,.29,.12];for(let[x,m,g]of[c,h]){t(new Ke(.3,.034,8,30).rotateY(Math.PI/2).translate(x,m,g),a),t(new Ke(.262,.014,5,26).rotateY(Math.PI/2).translate(x,m,g),l),t(new Tt(.032,.032,.11,10).rotateZ(Math.PI/2).translate(x,m,g),l);for(let y=0;y<6;y++)t(new W(.005,.52,.005).rotateX(y*Math.PI/6).translate(x,m,g),"#c9ced2")}t(new Ke(.345,.03,4,16,Math.PI*.72).rotateZ(-Math.PI*.12).scale(1,1,1.6).rotateY(Math.PI/2).translate(...c),r),t(new Ke(.345,.03,4,16,Math.PI*.62).rotateZ(Math.PI*.38).scale(1,1,1.6).rotateY(Math.PI/2).translate(...h),r),o([0,.64,.56],[0,.47,.44],.036,i),o([0,.47,.44],[0,.34,.27],.036,i),o([0,.34,.27],f,.036,i),o(f,[0,.8,-.03],.03,i),o([0,.6,.565],[0,.88,.52],.034,i);for(let x of[-.055,.055])o([x*.4,.29,.1],[x,.33,-.38],.016,r,8),o([x*.5,.76,-.03],[x,.33,-.38],.016,r,8),o([x*.6,.62,.565],[x,.33,.68],.019,r,8);o([0,.8,-.03],[0,.93,-.045],.018,l,8),t(new hs(.07,.12,4,10).rotateX(Math.PI/2).scale(1.2,.48,1).translate(0,.955,-.02),a),o([0,.88,.52],[0,1.05,.49],.02,l,8),o([-.29,1.08,.4],[-.12,1.06,.49],.014,l,8),o([-.12,1.06,.49],[.12,1.06,.49],.014,l,8),o([.12,1.06,.49],[.29,1.08,.4],.014,l,8);for(let x of[-1,1])t(new Tt(.021,.021,.1,8).rotateZ(Math.PI/2).rotateY(x*.5).translate(x*.27,1.08,.41),a);let d=new C(0,.31-.33,-.38-.12);t(new hs(.06,.42,3,10).scale(.5,1,1).rotateX(Math.atan2(d.z,d.y)).translate(.075,.31,-.13),r);for(let x of[-1,1])t(new W(.02,.17,.03).translate(0,-.07*x,.03*x).translate(x*.095,.29,.12),"#3a3f44"),t(new W(.09,.022,.055).translate(x*.14,.29-.15*x,.12+.06*x),a);let u=.8,p=.92;t(new W(.36,.015,.28).translate(0,p-.12,u),r);for(let x of[-1,1])t(new W(.015,.24,.28).translate(x*.175,p,u),r);t(new W(.36,.24,.015).translate(0,p,u-.135),r),t(new W(.36,.24,.015).translate(0,p,u+.135),r),t(new W(.3,.07,.01).translate(0,p+.03,u+.145),i);for(let x of[-1,1])o([x*.05,.42,.67],[x*.12,p-.12,u+.05],.009,l,6);return t(new Tt(.035,.03,.06,10).rotateX(Math.PI/2).translate(0,p-.07,u+.17),"#fff6c8"),o([.06,.28,-.04],[.13,.015,-.12],.011,l,6),t(new W(.06,.03,.015).translate(0,.5,-.71),"#d23a3a"),Zt(n)}function G1(){D1||=Ey();let n=new _(D1,My);return n.castShadow=!0,n}ge();var Y0="#f1eee6",yy={\uD589\uC815\uD559\uACFC:"Public Administration",\uAD6D\uC81C\uAD00\uACC4\uD559\uACFC:"International Relations",\uACBD\uC81C\uD559\uBD80:"Economics",\uC0AC\uD68C\uBCF5\uC9C0\uD559\uACFC:"Social Welfare",\uC138\uBB34\uD559\uACFC:"Taxation",\uACBD\uC601\uD559\uBD80:"Business Administration",\uC804\uC790\uC804\uAE30\uCEF4\uD4E8\uD130\uACF5\uD559\uBD80:"Electrical & Computer Eng.",\uD654\uD559\uACF5\uD559\uACFC:"Chemical Engineering",\uAE30\uACC4\uC815\uBCF4\uACF5\uD559\uACFC:"Mechanical Engineering",\uC2E0\uC18C\uC7AC\uACF5\uD559\uACFC:"Materials Science",\uD1A0\uBAA9\uACF5\uD559\uACFC:"Civil Engineering",\uC601\uC5B4\uC601\uBB38\uD559\uACFC:"English Literature",\uAD6D\uC5B4\uAD6D\uBB38\uD559\uACFC:"Korean Literature",\uAD6D\uC0AC\uD559\uACFC:"Korean History",\uCCA0\uD559\uACFC:"Philosophy",\uC911\uAD6D\uC5B4\uBB38\uD654\uD559\uACFC:"Chinese Culture",\uC218\uD559\uACFC:"Mathematics",\uD1B5\uACC4\uD559\uACFC:"Statistics",\uBB3C\uB9AC\uD559\uACFC:"Physics",\uC0DD\uBA85\uACFC\uD559\uACFC:"Life Science",\uD658\uACBD\uC6D0\uC608\uD559\uACFC:"Environmental Horticulture",\uC735\uD569\uC751\uC6A9\uD654\uD559\uACFC:"Applied Chemistry","\uAC74\uCD95\uD559\uBD80(\uAC74\uCD95\uACF5\uD559)":"Architectural Engineering","\uAC74\uCD95\uD559\uBD80(\uAC74\uCD95\uD559)":"Architecture",\uB3C4\uC2DC\uACF5\uD559\uACFC:"Urban Planning",\uAD50\uD1B5\uACF5\uD559\uACFC:"Transportation Engineering",\uC870\uACBD\uD559\uACFC:"Landscape Architecture",\uB3C4\uC2DC\uD589\uC815\uD559\uACFC:"Urban Administration",\uB3C4\uC2DC\uC0AC\uD68C\uD559\uACFC:"Urban Sociology",\uACF5\uAC04\uC815\uBCF4\uACF5\uD559\uACFC:"Geoinformatics",\uD658\uACBD\uACF5\uD559\uBD80:"Environmental Engineering",\uC74C\uC545\uD559\uACFC:"Music",\uB514\uC790\uC778\uD559\uACFC:"Design",\uC870\uAC01\uD559\uACFC:"Sculpture",\uC2A4\uD3EC\uCE20\uACFC\uD559\uACFC:"Sport Science",\uC790\uC720\uC804\uACF5\uD559\uBD80:"Liberal Studies",\uCEF4\uD4E8\uD130\uACFC\uD559\uBD80:"Computer Science",\uC778\uACF5\uC9C0\uB2A5\uD559\uACFC:"Artificial Intelligence",\uCCA8\uB2E8\uC735\uD569\uD559\uBD80:"Convergence Studies"},cl='Georgia, "Times New Roman", "Noto Serif", serif';function U1(n,t,e){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let o=new be(s);return o.colorSpace=re,o.anisotropy=4,o}var du=new Map,V1=(n,t)=>(du.has(n)||du.set(n,t()),du.get(n)),pu=(n,t,e=512,s=512)=>V1(`m:${n}`,()=>{let o=new Ot({map:U1(e,s,t),transparent:!0,alphaTest:.35,roughness:.85,side:ze});return o.userData.shared=!0,o});function Lr(n,t,e,s,o,{line:i=7,edge:r="#0d1730"}={}){n.font=`900 ${e}px ${cl}`,n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=i,n.strokeStyle=r,n.strokeText(t,s,o),n.fillStyle="#f7f5ef",n.fillText(t,s,o)}function wy(n,t){return pu(`back:${n}:${t}`,(e,s)=>{let o="UNIVERSITY",r=s/2,a=410,l=1.2;for(let f=0;f<o.length;f++){let d=-l/2+l*f/(o.length-1);e.save(),e.translate(r+Math.sin(d)*340,a-Math.cos(d)*340),e.rotate(d),Lr(e,o[f],76,0,0,{line:8}),e.restore()}Lr(e,"OF",54,r,186),Lr(e,"SEOUL",130,r,292,{line:10});let c=yy[t]||"Since 1918",h=64;for(e.font=`italic 700 ${h}px ${cl}`;e.measureText(c).width>490&&h>30;)h-=2,e.font=`italic 700 ${h}px ${cl}`;e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=6,e.strokeStyle="#0d1730",e.strokeText(c,r,412),e.fillStyle="#f7f5ef",e.fillText(c,r,412)})}var W1={khu:["KYUNG HEE","UNIVERSITY"],hufs:["HANKUK UNIV.","HUFS"]};function by(n,t){let[e,s]=W1[t];return pu(`back:${n}:${t}`,(o,i)=>{let a=i/2,l=410,c=1.2,h=e.length,f=Math.min(76,Math.round(c*340/(h-1)*1.6));for(let u=0;u<h;u++){if(e[u]===" ")continue;let p=-c/2+c*u/(h-1);o.save(),o.translate(a+Math.sin(p)*340,l-Math.cos(p)*340),o.rotate(p),Lr(o,e[u],f,0,0,{line:8}),o.restore()}let d=150;for(o.font=`900 ${d}px ${cl}`;o.measureText(s).width>450&&d>40;)d-=4,o.font=`900 ${d}px ${cl}`;Lr(o,s,d,a,250,{line:10})})}function Ty(){return pu("front",(n,t,e)=>{n.fillStyle="#f2f0ea";for(let s=0;s<5;s++)n.beginPath(),n.arc(106,40+s*98,13,0,Math.PI*2),n.fill();Lr(n,"S",205,360,190,{line:12})})}function vy(n){return V1(`rib:${n}`,()=>{let t=new Ot({map:U1(8,64,(e,s,o)=>{[n,Y0,n,Y0,n].forEach((i,r)=>{e.fillStyle=i,e.fillRect(0,r*o/5,s,o/5+1)})}),roughness:.9});return t.userData.shared=!0,t})}var ll=[[.152,.86],[.158,.98],[.171,1.08],[.187,1.18],[.197,1.27],[.195,1.33],[.172,1.39],[.125,1.435]],Sy=n=>{for(let t=1;t<ll.length;t++)if(n<=ll[t][1]){let[e,s]=ll[t-1],[o,i]=ll[t];return e+(o-e)*(n-s)/(i-s)}return ll.at(-1)[0]};function O1(n,t,e,s,o=1.03,i=.78){let r=[];for(let a=0;a<=12;a++){let l=n+(t-n)*a/12;r.push(new wt(Sy(l)*o,l))}return new Ns(r,16,e,s).scale(1.2,1,i)}var Lo={};function Ry(){if(Lo.back)return Lo;Lo.back=O1(.98,1.34,Math.PI-.8,1.6,1.035),Lo.front=O1(.88,1.38,-.25,1.2,1.03),Lo.hem=new Tt(.166,.162,.075,20,1,!0).scale(1.2,1,.93).translate(0,.895,0),Lo.collar=new Ke(.09,.034,8,24).rotateX(Math.PI/2).scale(1.05,1,.92).translate(0,1.44,0);let n=t=>new Tt(.049,.047,.06,12,1,!0).translate(0,-.215,0).rotateX(-.3).translate(0,-.31,0).rotateZ(t*.07);return Lo.cuffL=n(-1),Lo.cuffR=n(1),Lo}var Ii=(n,t,e)=>{let s=new _(t,e);return s.userData.keep=!0,s.castShadow=!1,n.add(s),s};function X1(n,t,e={}){let s=Ry();if(e.uos!==!1?(Ii(n.body,s.back,wy(t,e.dept)),Ii(n.body,s.front,Ty())):W1[e.school]&&Ii(n.body,s.back,by(t,e.school)),e.lite)return;let i=vy(t);Ii(n.body,s.hem,i),Ii(n.body,s.collar,i),Ii(n.armL,s.cuffL,i),Ii(n.armR,s.cuffR,i)}var gu=new Ot({vertexColors:!0,roughness:.78});gu.userData.shared=!0;var _y=null;function hl(n={}){let t=_y||=F1(1),e={...n,bag:n.bag===void 0?"#20262e":n.bag},s=e.gwajam&&(e.gwajam===!0?{}:e.gwajam);s&&(e.outer=2,e.inner=e.shirt);let o=fu(e,n.season),i=s?fu({...e,shirt:s.sleeve||Y0},n.season):o,r=new bt,a=[t.core,t.hair[e.hairStyle??0]||t.hair[0]];e.outer===1?a.push(t.hood):e.outer===2&&a.push(t.jacket),e.skirt&&a.push(t.skirt),e.bag&&a.push(e.sling?t.sling:t.pack);let l=new _(uu(Zt(a.map(y=>y.clone())),o),gu);r.add(l);let c=(y,w,M,b,v=o)=>{let E=new bt;return E.position.set(w,M,0),E.add(new _(uu(y.clone(),v),gu)),b.add(E),E},h=hu,f=c(t.thigh,-h.hipX,h.hipY,r),d=c(t.thigh,h.hipX,h.hipY,r),u=c(t.shin,0,-h.thigh,f),p=c(t.shin,0,-h.thigh,d),x=c(t.armL,-h.armX,h.armY,r,i),m=c(t.armR,h.armX,h.armY,r,i);r.traverse(y=>{y.isMesh&&(y.castShadow=!!n.shadows)});let g={root:r,legL:f,legR:d,kneeL:u,kneeR:p,armL:x,armR:m,body:l,phase:0};return s&&X1(g,e.shirt,s),g}var Ay=new me({color:"#9ad1ff",depthFunc:ir,depthWrite:!1,fog:!1});function Y1(n){n.root.traverse(t=>{t.isMesh&&(t.renderOrder=11)});for(let t of[n.body,n.armL.children[0],n.armR.children[0]]){let e=new _(t.geometry,Ay);e.name="\uBCBD \uB108\uBA38 \uBE44\uCE68",e.renderOrder=10,e.castShadow=!1,e.userData.noGroundCheck=!0,t.add(e)}}var q1=.2,q0={walk:4.6*1.3,run:8*1.3,bike:11*1.3,bikeRun:16*1.3},mu={v:8.2,clear:1.5,drop:2.2};function fl(n,t,e,s=!1){if(s){n.phase+=e*Math.min(t,11)*1.1;let h=Math.sin(n.phase);n.legL.rotation.x=-1.05+.3*h,n.legR.rotation.x=-1.05-.3*h,n.kneeL.rotation.x=1.25-.3*h,n.kneeR.rotation.x=1.25+.3*h,n.armL.rotation.x=n.armR.rotation.x=-.6,n.body.position.y=0;return}let o=Math.min(t/4.6,1.6),i=t>6;t>.05&&(n.phase+=e*(4+t*1.3));let r=(i?.8:.5)*Math.min(o,1.2),a=(i?1.3:.7)*Math.min(o,1),l=Math.sin(n.phase),c=Math.cos(n.phase);n.legL.rotation.x=r*l,n.legR.rotation.x=-r*l,n.kneeL.rotation.x=.04+a*Math.max(0,-c),n.kneeR.rotation.x=.04+a*Math.max(0,c),n.armL.rotation.x=-r*l*.85,n.armR.rotation.x=r*l*.85,n.body.position.y=Math.abs(c)*.04*Math.min(o,1)}var j0=class{constructor(t){this.keys=new Set,this.joy={x:0,y:0,active:!1},this.look={dx:0,dy:0},this.zoom=0,this.runToggle=!1,this.pressed=new Set,this.enabled=!0,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;let e=new Map;addEventListener("keydown",f=>{if(f.target.tagName==="INPUT"||f.target.tagName==="SELECT"||f.target.tagName==="TEXTAREA")return;let d=/^Key[A-Z]$/.test(f.code),u=d?f.code.slice(3).toLowerCase():f.key.toLowerCase();e.set(f.code,u),this.keys.has(u)||this.pressed.add(u),this.keys.add(u),[" ","arrowup","arrowdown","arrowleft","arrowright","alt","tab"].includes(u)&&f.preventDefault(),f.altKey&&d&&f.preventDefault(),(u==="enter"||u===" ")&&f.target.tagName==="BUTTON"&&!f.target.closest("#title")&&f.preventDefault()}),addEventListener("keyup",f=>{this.keys.delete(e.get(f.code)??f.key.toLowerCase()),e.delete(f.code),f.key==="Alt"&&f.preventDefault()}),addEventListener("blur",()=>this.keys.clear()),this.locked=!1,this.aim=!1,this.lockOK=()=>!1,document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t}),t.addEventListener("contextmenu",f=>f.preventDefault());let s=null;t.addEventListener("pointerdown",f=>{if(f.pointerType!=="touch"){if(f.button===2){this.aim=!0;return}if(!this.locked){if(this.lockOK()){t.requestPointerLock()?.catch?.(()=>{});return}s={x:f.clientX,y:f.clientY},t.setPointerCapture(f.pointerId)}}}),t.addEventListener("pointermove",f=>{if(f.pointerType!=="touch"){if(this.locked){this.look.dx+=f.movementX*.6,this.look.dy+=f.movementY*.6;return}s&&(this.look.dx+=f.clientX-s.x,this.look.dy+=f.clientY-s.y,s={x:f.clientX,y:f.clientY})}}),t.addEventListener("pointerup",f=>{s=null,f.button===2&&(this.aim=!1)}),addEventListener("blur",()=>{this.aim=!1});let o=null;t.addEventListener("pointerdown",f=>{o=f.button===0&&(f.pointerType==="touch"?f.clientX>innerWidth/2:this.locked)?{x:f.clientX,y:f.clientY,t:performance.now()}:null}),t.addEventListener("pointerup",f=>{o&&Math.hypot(f.clientX-o.x,f.clientY-o.y)<7&&performance.now()-o.t<350&&this.pressed.add("tap"),o=null}),t.addEventListener("wheel",f=>{this.zoom+=Math.sign(f.deltaY),f.preventDefault()},{passive:!1});let i=document.getElementById("stick"),r=i.querySelector("i"),a=new Map,l=null;t.addEventListener("touchstart",f=>{for(let u of f.changedTouches)u.clientX<innerWidth*.45&&![...a.values()].some(p=>p.kind==="joy")?(a.set(u.identifier,{kind:"joy",ox:u.clientX,oy:u.clientY}),i.style.left=`${u.clientX-60}px`,i.style.top=`${u.clientY-60}px`,i.style.bottom="auto",this.joy.active=!0):a.set(u.identifier,{kind:"look",x:u.clientX,y:u.clientY});let d=[...f.touches].filter(u=>a.get(u.identifier)?.kind==="look");d.length===2&&(l=Math.hypot(d[0].clientX-d[1].clientX,d[0].clientY-d[1].clientY)),f.preventDefault()},{passive:!1}),t.addEventListener("touchmove",f=>{let d=[...f.touches].filter(u=>a.get(u.identifier)?.kind==="look");if(d.length===2&&l){let u=Math.hypot(d[0].clientX-d[1].clientX,d[0].clientY-d[1].clientY);this.zoom+=(l-u)*.03,l=u}for(let u of f.changedTouches){let p=a.get(u.identifier);if(p)if(p.kind==="joy"){let x=u.clientX-p.ox,m=u.clientY-p.oy,g=Math.hypot(x,m),y=50;g>y&&(x*=y/g,m*=y/g),this.joy.x=x/y,this.joy.y=m/y,r.style.transform=`translate(${x}px, ${m}px)`}else d.length<2&&(this.look.dx+=(u.clientX-p.x)*1.2,this.look.dy+=(u.clientY-p.y)*1.2,p.x=u.clientX,p.y=u.clientY)}f.preventDefault()},{passive:!1});let c=f=>{for(let d of f.changedTouches)a.get(d.identifier)?.kind==="joy"&&(this.joy={x:0,y:0,active:!1},r.style.transform="",i.style.left="28px",i.style.top="auto",i.style.bottom="36px"),a.delete(d.identifier);l=null};t.addEventListener("touchend",c),t.addEventListener("touchcancel",c);let h=(f,d)=>{let u=document.getElementById(f);u.addEventListener("touchstart",p=>{this.pressed.add(d),this.keys.add(d),p.preventDefault()},{passive:!1}),u.addEventListener("touchend",()=>this.keys.delete(d)),u.addEventListener("click",()=>this.pressed.add(d))};h("t-act","f"),h("t-jump"," "),document.getElementById("t-run").addEventListener("click",f=>{this.runToggle=!this.runToggle,f.currentTarget.classList.toggle("on",this.runToggle)})}move(){let t=0,e=0;(this.keys.has("w")||this.keys.has("arrowup")||this.keys.has("\u3148"))&&(e-=1),(this.keys.has("s")||this.keys.has("arrowdown")||this.keys.has("\u3134"))&&(e+=1),(this.keys.has("a")||this.keys.has("arrowleft")||this.keys.has("\u3141"))&&(t-=1),(this.keys.has("d")||this.keys.has("arrowright")||this.keys.has("\u3147"))&&(t+=1),this.joy.active&&(t+=this.joy.x,e+=this.joy.y);let s=Math.hypot(t,e);return s>1&&(t/=s,e/=s),{x:t,y:e,run:this.keys.has("shift")||this.runToggle}}consume(t){let e=this.pressed.has(t);return this.pressed.delete(t),e}endFrame(){this.pressed.clear(),this.look.dx=this.look.dy=0,this.zoom=0}},$0=class{constructor(t,e,s){this.world=t,this.ch=hl({...e,shadows:s.shadows}),Y1(this.ch),this.obj=this.ch.root,this.bike=G1(),this.bike.traverse(o=>{o.isMesh&&(o.renderOrder=11)}),this.bike.visible=!1,this.bike.position.y=-q1,this.obj.add(this.bike),this.pos=new C,this.vy=0,this.heading=0,this.speed=0,this.onGround=!0,this.riding=!1,this.radius=.38,this.moved=0}place(t,e,s=0){this.pos.set(t,this.world.groundAt?this.world.groundAt(t,e):this.world.terrain.heightAt(t,e),e),this.heading=s,this.resolve(),this.sync()}setLook(t){let e=this.obj.parent,s=this.obj.position.clone(),o=this.obj.rotation.y;e?.remove(this.obj),this.obj.remove(this.bike),this.obj.traverse(i=>i.geometry?.dispose?.()),this.ch=hl({...t,shadows:!0}),Y1(this.ch),this.obj=this.ch.root,this.obj.add(this.bike),this.obj.position.copy(s),this.obj.rotation.y=o,e?.add(this.obj)}setRiding(t){this.riding=t,this.bike.visible=t}sitDown(t){let s=t.y+.48;this.seat=t,this.speed=0,this.vy=0,this.riding&&this.setRiding(!1),this.pos.set(t.x+Math.sin(t.rot)*.08,s+.05-hu.hipY,t.z+Math.cos(t.rot)*.08),this.heading=t.rot+Math.PI,this.lift=0;let o=this.ch;o.legL.rotation.x=o.legR.rotation.x=-Math.PI/2,o.kneeL.rotation.x=o.kneeR.rotation.x=Math.PI/2,o.armL.rotation.x=o.armR.rotation.x=-.35,o.armL.rotation.z=o.armR.rotation.z=0,o.body.position.y=0,this.sync()}standUp(){let t=this.seat;if(!t)return;this.seat=null;let e=t.kind==="chair"?-.6:.75;this.pos.x=t.x-Math.sin(t.rot)*e,this.pos.z=t.z-Math.cos(t.rot)*e,this.pos.y=this.world.groundAt?this.world.groundAt(this.pos.x,this.pos.z,t.y+.5):t.y}update(t,e,s){if(this.seat){let b=e.enabled?e.move():{x:0,y:0};if(e.enabled&&(Math.hypot(b.x,b.y)>.3||e.consume(" ")))this.standUp();else{this.moved=0,this.running=!1,this.sync();return}}let o=e.enabled?e.move():{x:0,y:0,run:!1},i=s,r=-Math.sin(i),a=-Math.cos(i),l=Math.cos(i),c=-Math.sin(i),h=l*o.x-r*o.y,f=c*o.x-a*o.y,d=o.run;Math.hypot(h,f)<.05&&this.auto&&(h=this.auto[0],f=this.auto[1],d=!0);let u=Math.hypot(h,f),p=0;if(u>.05){h/=u,f/=u,p=(this.riding?d?q0.bikeRun:q0.bike:d?q0.run:q0.walk)*Math.min(u,1);let v=Math.atan2(h,f)-this.heading;v=Math.atan2(Math.sin(v),Math.cos(v)),this.heading+=v*Math.min(1,t*(this.riding?6:12))}this.speed+=(p-this.speed)*Math.min(1,t*(p>this.speed?8:10));let x=this.pos.x,m=this.pos.z;if(this.speed>.01){let b=Math.sin(this.heading),v=Math.cos(this.heading);this.pos.x+=b*this.speed*t,this.pos.z+=v*this.speed*t}let g=this.onGround&&this.world.belt?.(this.pos.x,this.pos.z,this.pos.y);g&&(this.pos.x+=g[0]*t,this.pos.z+=g[1]*t),this.resolve();let y=this.world.terrain,w=8;this.pos.x=Math.min(Math.max(this.pos.x,y.x0+w),y.x0+y.w-w),this.pos.z=Math.min(Math.max(this.pos.z,y.z0+w),y.z0+y.d-w),this.moved=Math.hypot(this.pos.x-x,this.pos.z-m),this.running=d&&this.speed>5&&!this.riding;let M=this.world.groundAt?this.world.groundAt(this.pos.x,this.pos.z,this.pos.y):y.heightAt(this.pos.x,this.pos.z);M=Math.max(M,this.standTop()),e.enabled&&e.consume(" ")&&this.onGround&&!this.riding&&(this.vy=mu.v,this.onGround=!1),this.vy-=20*t,this.pos.y+=this.vy*t,this.pos.y<=M?(this.pos.y=M,this.vy=0,this.onGround=!0):this.onGround&&this.pos.y-M<.6?(this.pos.y=M,this.vy=0):this.onGround=!1;{let b=this.world.paveLift||(()=>0),v=this.world.groundAt||((z,B)=>y.heightAt(z,B)),E=b(this.pos.x,this.pos.z),S=0;if(this.riding){let z=Math.sin(this.heading),B=Math.cos(this.heading),F=[this.pos.x+z*.68,this.pos.z+B*.68],G=[this.pos.x-z*.38,this.pos.z-B*.38],L=v(...F,this.pos.y)+b(...F),U=v(...G,this.pos.y)+b(...G);S=Math.atan2(L-U,1.06),E=Math.min(Math.max(U+(L-U)*(.38/1.06)-this.pos.y,-.05),.3)}let I=Math.min(1,t*12);this.lift=(this.lift??E)+(E-(this.lift??E))*I,this.pitch=(this.pitch??0)+(S-(this.pitch??0))*I}if(fl(this.ch,this.onGround?this.speed:0,t,this.riding),this.reachT>0){this.reachT-=t;let b=Math.sin(Math.max(0,1-this.reachT/.4)*Math.PI);this.ch.armR.rotation.x=this.ch.armR.rotation.x*(1-b)-1.55*b}if(!this.onGround){let b=this.ch;b.legL.rotation.x=.5,b.legR.rotation.x=-.4,b.kneeL.rotation.x=.3,b.kneeR.rotation.x=.7}this.sync()}reachTo(t){this.seat||(this.heading=t,this.reachT=.4)}sync(){this.obj.position.copy(this.pos),this.obj.position.y+=(this.lift||0)+(this.riding?q1:0),this.bike.rotation.x=this.riding?-(this.pitch||0):0,this.obj.rotation.y=this.heading}jumpTop(t){if(t.jumpTop!==void 0)return t.jumpTop;let e=1/0,s=-1/0,o=t.pts,i=this.world,r=(h,f)=>i.groundAt?i.groundAt(h,f):i.terrain.heightAt(h,f),a=(t.minx+t.maxx)/2,l=(t.minz+t.maxz)/2,c=i.groundAt?i.groundAt(a,l,1/0):i.terrain.heightAt(a,l);if(!t.water&&t.bottom===void 0&&!t.noJump&&o?.length>2&&t.top-c>=.1)for(let h=0;h<o.length;h++){let[f,d]=o[h],[u,p]=o[(h+1)%o.length],x=Math.hypot(u-f,p-d);if(x<1e-6)continue;let m=(p-d)/x,g=-(u-f)/x;Za((f+u)/2+m*.05,(d+p)/2+g*.05,o)&&(m=-m,g=-g);let y=Math.max(1,Math.round(x/2));for(let w=0;w<=y;w++){let M=w/y,b=f+(u-f)*M,v=d+(p-d)*M,E=r(b+m*.6,v+g*.6);s=Math.max(s,E),e=Math.min(e,E,r(b+m*1.5,v+g*1.5),r(b+m*3,v+g*3))}}return t.jumpTop=e<1/0&&t.top-s<=mu.clear&&t.top-e<=mu.drop?t.top:1/0}standTop(){let{x:t,y:e,z:s}=this.pos,o=-1/0;for(let i of this.world.grid.query(t,s,.5)){if(t<i.minx||t>i.maxx||s<i.minz||s>i.maxz)continue;let r=this.jumpTop(i);r>o&&e>=r-.05&&Za(t,s,i.pts)&&(o=r)}return o}resolve(){let t=this.radius;for(let e=0;e<3;e++){let s=!1;for(let o of this.world.grid.query(this.pos.x,this.pos.z,t+1)){let{x:i,z:r}=this.pos;if(i<o.minx-t||i>o.maxx+t||r<o.minz-t||r>o.maxz+t||o.bottom!==void 0&&this.pos.y+1.6<o.bottom||this.pos.y>=this.jumpTop(o)-.02||o.water&&this.world.groundAt&&this.world.groundAt(i,r)>o.level+.3)continue;let a=Za(i,r,o.pts),l=M1(i,r,o.pts);if(a||l.d<t){let c=i-l.x,h=r-l.z,f=Math.hypot(c,h);a&&(c=-c,h=-h),f<1e-6&&(c=l.nx,h=l.nz,f=Math.hypot(c,h)||1),this.pos.x=l.x+c/f*(t+.01),this.pos.z=l.z+h/f*(t+.01),s=!0}}if(!s)break}}},kr=class{constructor(t,e){this.camera=t,this.world=e,this.yaw=-Math.PI/2,this.pitch=.32,this.minPitch=-.15,this.dist=5.5,this.cur=5.5,this.target=new C,this.fp=!1,this.fpEye=new C}setFP(t){t!==this.fp&&(this.fp=t,t?(this.tpPitch=this.pitch,this.pitch=.06,this.free=null):(this.pitch=this.tpPitch??.32,this.cur=.6,this.free=null))}get moveYaw(){return this.free?this.free.yaw:this.yaw}update(t,e,s,o){let i=!!e.keys?.has("alt");i&&(this.free||={yaw:this.yaw,pitch:this.pitch}),this.yaw-=e.look.dx*.005;let r=this.fp?-1.35:this.minPitch,a=Math.min(1.25,this.pitch+e.look.dy*.004);if(this.pitch=a>=r?a:this.pitch<r?Math.max(a,this.pitch+(r-this.pitch)*Math.min(1,t*3)):r,!i&&this.free){let u=Math.atan2(Math.sin(this.free.yaw-this.yaw),Math.cos(this.free.yaw-this.yaw)),p=Math.min(1,t*12);this.yaw+=u*p,this.pitch+=(this.free.pitch-this.pitch)*p,Math.abs(u)<.01&&Math.abs(this.free.pitch-this.pitch)<.01&&(this.yaw=this.free.yaw,this.pitch=this.free.pitch,this.free=null)}if(this.dist=Math.min(40,Math.max(3,this.dist+e.zoom*1.2)),this.fp){let u=this.fpEye.set(s.x,o??s.y+1.64,s.z),p=Math.cos(this.pitch);this.target.copy(u),this.camera.position.copy(u),this.camera.lookAt(u.x-Math.sin(this.yaw)*p,u.y-Math.sin(this.pitch),u.z-Math.cos(this.yaw)*p);return}let l=.55;this.target.lerp(new C(s.x+Math.cos(this.yaw)*l,s.y+1.6,s.z-Math.sin(this.yaw)*l),Math.min(1,t*12));let c=new C(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch)),h=e.aim?Math.min(this.dist,2.4):this.dist,f=Math.min(80,Math.ceil(h/.5)),d=h;for(let u=1;u<=f;u++){let p=d*u/f,x=this.target.x+c.x*p,m=this.target.y+c.y*p,g=this.target.z+c.z*p,y=this.world.isBlocked(x,g,.3);if(y&&!y.water&&m<y.top+.5||m<this.world.terrain.heightAt(x,g)+.4){h=Math.max(1.2,p-.6);break}}this.cur+=(h-this.cur)*Math.min(1,t*(h<this.cur?18:e.aim===!1&&this.cur<2.6?10:4)),this.camera.position.copy(this.target).addScaledVector(c,this.cur),this.camera.lookAt(this.target)}};var qs=(n,t={})=>new Ot({color:n,roughness:.85,...t}),K0=qs("#f4f1ea",{roughness:1}),j1=qs("#b31f2a",{roughness:.7}),Hy=qs("#141414",{roughness:.5}),xu=qs("#d9b24a",{roughness:.35,metalness:.7}),Cy=1.655;function zy(n=.35){let t=new bt;t.add(new _(new Ke(.19,.045,8,20).rotateX(Math.PI/2),K0));let e=new _(new cn(.185,.42,16,1,!0),j1);e.position.set(0,.2,0),t.add(e);let s=new bt;s.position.set(0,.4,0),s.rotation.z=-n*2.2,t.add(s);let o=new _(new cn(.07,.22,10),j1);o.position.set(0,.08,0),s.add(o);let i=new _(new pe(.055,10,8),K0);return i.position.set(0,.2,0),s.add(i),t.position.set(0,Cy+.11,-.015),t.rotation.x=-.18,t}function Z0(n={}){let t=hl({skin:n.skin,shirt:"#b31f2a",pants:"#b31f2a",inner:"#f4f1ea",outer:2,hair:n.hair||"#191614",hairStyle:n.hairStyle??0,shoe:"#151515",bag:null,season:"winter"});t.body.add(zy(n.tilt??.35)),t.body.add(new _(new Ke(.168,.035,6,24).scale(1.2,1,.82).rotateX(Math.PI/2).translate(0,.98,0),Hy)),t.body.add(new _(new W(.11,.08,.03).translate(0,.98,.15),xu)),t.body.add(new _(new Ke(.17,.045,6,24).scale(1.22,1,.86).rotateX(Math.PI/2).translate(0,.84,0),K0));for(let e of[t.armL,t.armR]){let s=new _(new Ke(.052,.026,6,14).rotateX(Math.PI/2).translate(0,-.5,0),K0);e.add(s)}return t}function Mu(){let n=hl({shirt:"#b8915f",pants:"#2d3a5c",inner:"#2b2f36",outer:2,hair:"#1b1816",hairStyle:5,shoe:"#e9e6df",bag:null,season:"winter"});n.body.add(new _(new Ke(.1,.05,8,18).scale(1.1,1,1).rotateX(Math.PI/2).translate(0,1.47,0),qs("#c8302e"))),n.body.add(new _(new W(.08,.3,.04).translate(.06,1.3,.14),qs("#c8302e")));let t=new bt;t.add(new _(new Tt(.038,.038,.2,12).translate(0,-.1,0),qs("#1d4d2b",{roughness:.15,metalness:.2}))),t.add(new _(new Tt(.014,.034,.1,10).translate(0,.05,0),qs("#1d4d2b",{roughness:.15}))),t.add(new _(new Tt(.016,.016,.05,8).translate(0,.11,0),xu)),t.add(new _(new Tt(.039,.039,.07,12).translate(0,-.1,0),qs("#efe6cf"))),t.position.set(0,-.62,.04),t.rotation.x=.25,n.armR.add(t);let e=new bt;return e.add(new _(new W(.26,.28,.12).translate(0,-.2,0),qs("#a8202b",{roughness:.6}))),e.add(new _(new W(.27,.035,.125).translate(0,-.12,0),xu)),e.add(new _(new Ke(.06,.01,6,12,Math.PI).translate(0,-.06,0),qs("#d9b24a"))),e.position.set(0,-.6,.02),n.armL.add(e),n}function J0(n,t,e){n.phase=t,fl(n,e,0)}function ul(n,t,e=0){n.legL.rotation.x=n.legR.rotation.x=0,n.kneeL.rotation.x=n.kneeR.rotation.x=.04,n.armL.rotation.x=n.armR.rotation.x=0,n.armL.rotation.z=n.armR.rotation.z=0,n.body.position.y=Math.sin(t*2.2+e)*.006}function si(n,t,e,s=0){ul(n,t,s);let o=Math.sin(t*9+s)*.18*e;n.armL.rotation.x=-2.6*e,n.armR.rotation.x=-2.6*e,n.armL.rotation.z=-.35*e+o,n.armR.rotation.z=.35*e-o,n.body.position.y=Math.abs(Math.sin(t*7+s))*.05*e}ge();Ge();ge();var Ze=(n,t={})=>new Ot({color:n,roughness:.8,...t});function Br(n,t,e,s=[1,1]){let o=document.createElement("canvas");o.width=n,o.height=t,e(o.getContext("2d"),n,t);let i=new be(o);return i.colorSpace=re,i.wrapS=i.wrapT=Ve,i.repeat.set(...s),i.anisotropy=4,i}function Li(n=1,{cross:t=!1,villa:e=!0}={}){return Br(512,256,(s,o,i)=>{let r=hn(n),a=s.createLinearGradient(0,0,0,i);a.addColorStop(0,"#08101f"),a.addColorStop(.7,"#1a2742"),a.addColorStop(1,"#2a3550"),s.fillStyle=a,s.fillRect(0,0,o,i);for(let l=0;l<14;l++){let c=r()*o,h=26+r()*40,f=50+r()*110;s.fillStyle="#0f1729",s.fillRect(c,i-f,h,f);for(let d=i-f+6;d<i-4;d+=9)for(let u=c+4;u<c+h-4;u+=7)r()<.32&&(s.fillStyle=r()<.8?"#f5c46a":"#cfe3ff",s.fillRect(u,d,3,4))}if(t){let l=o*.68,c=i*.36;s.shadowColor="#ff2a2a",s.shadowBlur=14,s.fillStyle="#ff3b3b",s.fillRect(l-2,c-16,4,34),s.fillRect(l-9,c-8,18,4),s.shadowBlur=0}if(e){s.fillStyle="#c9c6c0",s.fillRect(0,i*.28,o*.34,i),s.fillStyle="#9d9a94",s.fillRect(o*.34,i*.32,8,i);for(let[l,c]of[[30,110],[110,110],[30,190],[110,190]])s.fillStyle="#3a3f4a",s.fillRect(l,c,34,26),s.fillStyle=r()<.5?"#f2c66d":"#3a3f4a",s.fillRect(l+3,c+3,28,20)}for(let l=0;l<60;l++)s.fillStyle="rgba(255,255,255,.7)",s.fillRect(r()*o,r()*i*.6,1.5,1.5)})}var ae={F2:2.8,RUN0:-1.3,RUN1:-5.1,N:16};function Q0(n,t){return t>=0?0:t<ae.RUN1?ae.F2:n<-.05?ae.F2*Math.min(1,Math.max(0,(ae.RUN0-t+.12)/(ae.RUN0-ae.RUN1))):ae.F2}var $1=(n,t)=>t>=3?9:t>=0?2.55:5.3;function K1(){let n=new wo;n.background=new Gt("#0a1120");let t=new bt;n.add(t);let e=[],s=(it,P,Xt,qt,Pe,vt,Fe)=>{let lt=new _(new W(P-it,qt-Xt,vt-Pe).translate((it+P)/2,(Xt+qt)/2,(Pe+vt)/2),Fe);return t.add(lt),lt},o=(it,P,Xt,qt)=>{let Pe=new C(...it),vt=new C(...P),Fe=Pe.distanceTo(vt),lt=new _(new Tt(Xt,Xt,Fe,8),qt);return lt.position.copy(Pe).add(vt).multiplyScalar(.5),lt.quaternion.setFromUnitVectors(new C(0,1,0),vt.clone().sub(Pe).normalize()),t.add(lt),lt},i=Ze("#ebe8e3",{roughness:.95}),r=Ze("#d3c29c",{roughness:1}),a=Ze("#7f7d78",{roughness:1}),l=Ze("#2b2b2b",{roughness:.6}),c=Ze("#c9ccd0",{metalness:.85,roughness:.28}),h=Ze("#8f969d",{metalness:.6,roughness:.5}),f=it=>Br(128,128,P=>{P.fillStyle="#c9c6bf",P.fillRect(0,0,128,128);let Xt=hn(5);for(let qt=0;qt<500;qt++)P.fillStyle=`rgba(${Xt()<.5?90:240},${Xt()<.5?90:236},${Xt()<.5?85:230},.25)`,P.fillRect(Xt()*128,Xt()*128,2,2);P.strokeStyle="rgba(110,105,98,.55)",P.lineWidth=2,P.strokeRect(0,0,64,64),P.strokeRect(64,64,64,64),P.strokeRect(64,0,64,64),P.strokeRect(0,64,64,64)},it),d=Br(128,128,it=>{it.fillStyle="#86837d",it.fillRect(0,0,128,128);let P=hn(9);for(let Xt=0;Xt<700;Xt++){let qt=100+P()*70;it.fillStyle=`rgba(${qt},${qt-3},${qt-8},.35)`,it.fillRect(P()*128,P()*128,2+P()*3,2)}},[3,3]);t.add(new _(new ue(4.2,4.6).rotateX(-Math.PI/2).translate(.1,0,2.3),Ze("#ffffff",{map:d,roughness:1}))),s(-2,2.2,2.55,2.75,-.05,3,a),s(-2,2.2,2.75,9,0,3,Ze("#e4e0d8",{roughness:1})),s(-2.1,-2,0,2.55,-.05,3,i),s(-2.1,-2,0,2.6,3,4.7,r),s(-1.99,-1.97,0,2,3.4,4.2,Ze("#c2ad80",{roughness:.7}));for(let it=0;it<3;it++)s(-2,-1.84,1.4,1.68,1.9+it*.26,2.1+it*.26,Ze("#bfc3c6",{roughness:.5}));o([-1.95,1.2,1.85],[-1.95,1.2,2.75],.02,Ze("#e0b32a",{roughness:.5})),s(2.2,2.3,0,2.6,-.05,4.7,i),s(-2.1,-.45,0,2.3,4.6,4.7,Ze("#b9b2a8",{roughness:1})),s(.45,2.3,0,2.3,4.6,4.7,Ze("#b9b2a8",{roughness:1}));let u=new bt;u.position.set(0,0,4.63),t.add(u),u.add(new _(new W(.9,2.05,.04).translate(0,1.025,0),Ze("#141414",{roughness:.5,metalness:.3})));for(let[it,P,Xt,qt]of[[.96,.05,0,2.06],[.96,.05,0,.02],[.05,2.06,-.47,1.03],[.05,2.06,.47,1.03]])u.add(new _(new W(it,P,.06).translate(Xt,qt,0),Ze("#8e1b24",{roughness:.5})));u.add(new _(new W(.03,.14,.05).translate(.36,1.05,-.04),Ze("#bfa15a",{metalness:.8,roughness:.3})));let p=new _(new ue(16,8),new me({map:Li(3,{villa:!1})}));p.position.set(0,3.2,9),p.rotation.y=Math.PI,t.add(p);let x=new _(new ue(12,8),new me({map:Li(4,{villa:!1})}));x.position.set(7,3.2,3),x.rotation.y=-Math.PI/2,t.add(x);let m=12;for(let it=0;it<m;it++){let P=3.9-(it+.5)*(3.5/m),Xt=(it+1)*(2.75/m);s(1.3,2.15,Xt-.03,Xt,P-.14,P+.14,h)}for(let it of[1.3,2.15])o([it,0,3.95],[it,2.75,.4],.035,h);for(let it=0;it<=4;it++){let P=it/4,Xt=3.9-P*3.5,qt=P*2.75;o([1.28,qt,Xt],[1.28,qt+.95,Xt],.015,h)}o([1.28,.95,3.9],[1.28,3.7,.4],.022,h),s(-2,-1.25,0,2.55,-.1,0,i),s(-.35,2.2,0,2.55,-.1,0,i),s(-1.25,-.35,2.12,2.55,-.1,0,i),s(-1.3,1.3,2.55,5.3,-.1,0,i),o([-2,2.3,.04],[2.2,2.3,.04],.025,Ze("#d9d6d0",{roughness:.6})),s(-1.3,-1.25,0,2.12,-.12,.02,l),s(-.35,-.3,0,2.12,-.12,.02,l),s(-1.3,-.3,2.07,2.12,-.12,.02,l);let g=Br(128,256,it=>{it.fillStyle="#f1efea",it.fillRect(0,0,128,256),it.fillStyle="#9b978f";for(let P=14;P<250;P+=9)for(let Xt=12;Xt<120;Xt+=9)it.beginPath(),it.arc(Xt,P,2.2,0,7),it.fill();it.strokeStyle="#2b2b2b",it.lineWidth=6,it.strokeRect(3,3,122,250)}),y=new bt;y.position.set(-1.25,0,-.05),t.add(y),y.add(new _(new W(.9,2.05,.05).translate(.45,1.025,0),Ze("#ffffff",{map:g,roughness:.6})));let w=new me({color:"#4aa8ff"}),M=(it,P,Xt,qt)=>{it.add(new _(new W(.08,.26,.03).translate(P,Xt,qt),Ze("#1b1d22",{roughness:.35,metalness:.4})));let Pe=[];for(let vt=0;vt<4;vt++)for(let Fe=0;Fe<3;Fe++)Pe.push(new ue(.014,.014).translate(P-.02+Fe*.02,Xt+.06-vt*.028,qt+.016));it.add(new _(Py(Pe),w))};M(y,.78,1.1,.03),y.add(new _(new W(.03,.18,.04).translate(.8,.95,.05),c));let b=new bt;b.position.set(.62,0,.26),t.add(b);let v=Ze("#151515",{roughness:.7}),E=Ze("#f2f2f0",{roughness:.35,metalness:.2});for(let it of[-.34,.34]){let P=new _(new Ke(.31,.022,8,28),v);P.position.set(it,.33,0),b.add(P),b.add(new _(new Ke(.27,.006,4,24).translate(it,.33,0),c))}let S=(it,P,Xt=.018)=>{let qt=o(it,P,Xt,E);t.remove(qt),b.add(qt)};S([-.34,.33,0],[-.02,.36,0]),S([-.02,.36,0],[-.1,.86,0]),S([-.1,.86,0],[.26,.84,0]),S([.26,.84,0],[-.02,.36,0]),S([.26,.84,0],[.34,.33,0]),S([-.1,.86,0],[-.34,.33,0],.012);{let it=o([.24,.98,-.18],[.24,.98,.18],.016,v);t.remove(it),b.add(it);let P=new _(new W(.2,.04,.07).translate(-.12,.92,0),v);b.add(P)}b.rotation.z=.04;let I=new _(new Tt(.16,.16,.04,20).translate(.2,2.53,1.5),new me({color:"#fff1d6"}));t.add(I),s(-1.3,-.1,-.02,0,-1.3,0,(it=>Ze("#ffffff",{map:f(it),roughness:.45}))([1,1]));let B=(ae.RUN0-ae.RUN1)/ae.N,F=ae.F2/ae.N,G=Ze("#d8d4cc",{roughness:.5}),L=Ze("#5d5a55",{roughness:.6});for(let it=0;it<ae.N;it++){let P=ae.RUN0-it*B,Xt=P-B,qt=(it+1)*F;s(-1.3,-.1,0,qt,Xt,P,G),s(-1.28,-.12,qt-.006,qt+.004,P-.05,P,L)}s(-1.3,1.3,0,ae.F2,-6.3,ae.RUN1,Ze("#ffffff",{map:f([2,1]),roughness:.45})),s(0,1.3,0,ae.F2,ae.RUN1,-.1,Ze("#ffffff",{map:f([1,4]),roughness:.45})),s(-1.4,-1.3,0,5.3,-6.4,0,i),s(-1.4,1.4,0,5.3,-6.4,-6.3,i),s(1.3,1.4,0,5.3,-6.4,-.1,i),s(-.1,0,0,ae.F2,ae.RUN1,-.1,i),t.add(new _(new ue(2.6,6.3).rotateX(Math.PI/2).translate(0,5.3,-3.15),Ze("#f4f2ee",{roughness:1})));for(let[it,P,Xt,qt,Pe]of[[-1.29,-1.27,-6.3,-.1,0],[-1.29,1.29,-6.29,-6.27,ae.F2],[1.27,1.29,-6.3,-.1,ae.F2],[0,.02,ae.RUN1,-.1,ae.F2]])s(it,P,Pe,Pe+.1,Xt,qt,l);o([-1.24,.9,ae.RUN0+.3],[-1.24,ae.F2+.9,ae.RUN1],.022,c),o([-.05,ae.F2+.95,ae.RUN1-.05],[-.05,ae.F2+.95,-.15],.025,c),o([-.05,ae.F2+.12,ae.RUN1-.05],[-.05,ae.F2+.12,-.15],.012,c);for(let it=-.25;it>ae.RUN1;it-=.14)o([-.05,ae.F2+.12,it],[-.05,ae.F2+.95,it],.008,c);let U=Ze("#a5592a",{roughness:.55});s(.12,1.18,3.42,3.5,-.14,-.08,U),s(.12,1.18,5,5.08,-.14,-.08,U),s(.12,.2,3.42,5.08,-.14,-.08,U),s(1.1,1.18,3.42,5.08,-.14,-.08,U),s(.62,.68,3.42,5.08,-.14,-.08,U);let J=new _(new ue(.98,1.5),new me({map:Li(7,{cross:!0})}));J.position.set(.65,4.25,-.115),J.rotation.y=Math.PI,t.add(J);let X=Ze("#222326",{metalness:.5,roughness:.4}),gt=hn(6);for(let it of[.05,.42,.79]){s(.74,1.24,ae.F2+it,ae.F2+it+.02,-.62,-.16,X);for(let P=0;P<3;P++)s(.78+P*.15,.9+P*.15,ae.F2+it+.02,ae.F2+it+.1,-.55,-.27,Ze(["#2a2a2a","#e6e3dc","#7a4a2a","#c8302e","#3d5a8a"][Math.floor(gt()*5)]))}for(let[it,P]of[[.74,-.62],[1.24,-.62],[.74,-.16],[1.24,-.16]])s(it-.01,it+.01,ae.F2,ae.F2+1,P-.01,P+.01,X);let Y=Br(128,256,it=>{it.fillStyle="#efece6",it.fillRect(0,0,128,256),it.fillStyle="#9a6a48";for(let P=20;P<236;P+=12)for(let Xt=84;Xt<118;Xt+=12)((Xt+P)%24===8||P%36===20)&&it.fillRect(Xt,P,7,7)});s(1.25,1.3,ae.F2,ae.F2+2.12,-2.46,-2.4,Ze("#55575c",{metalness:.5,roughness:.4})),s(1.25,1.3,ae.F2,ae.F2+2.12,-1.5,-1.44,Ze("#55575c",{metalness:.5,roughness:.4})),s(1.25,1.3,ae.F2+2.06,ae.F2+2.12,-2.46,-1.44,Ze("#55575c",{metalness:.5,roughness:.4}));let K=new bt;K.position.set(1.27,ae.F2,-2.4),K.rotation.y=-Math.PI/2,t.add(K),K.add(new _(new W(.9,2.05,.05).translate(.45,1.025,0),Ze("#ffffff",{map:Y,roughness:.5}))),M(K,.8,1.18,.03),K.add(new _(new W(.03,.2,.05).translate(.82,.98,.05),Ze("#1b1d22",{metalness:.5,roughness:.3})));let ht=new _(new ue(.2,.08),new me({map:Br(64,26,it=>{it.fillStyle="#2b2b2b",it.fillRect(0,0,64,26),it.fillStyle="#e8e2d0",it.font="bold 18px sans-serif",it.textAlign="center",it.fillText("201",32,20)})}));ht.position.set(1.295,ae.F2+2.3,-1.95),ht.rotation.y=-Math.PI/2,t.add(ht);let xt=zi(.22);xt.group.position.set(1.18,ae.F2+1.55,-1.95),xt.group.rotation.y=-Math.PI/2,t.add(xt.group),e.push({obj:xt.group,glows:xt.glows});let Wt=Ys(new C(-.05,ae.F2+.97,ae.RUN1),new C(-.05,ae.F2+.97,-.2),{n:26,sag:.08,colors:[Ie.red,Ie.gold,Ie.green,Ie.warm],bulb:.02});t.add(Wt.group),e.push({obj:n,glows:Wt.glows});let st=il(),q=ol*.95,dt={heightAt:(it,P)=>Q0(it,P)};t.add(new _(ti([[0,4.55],[-.35,2.2],[-.72,.6],[-.72,-1.2]],q,dt,.012,.5),st));for(let it=0;it<ae.N;it++){let P=ae.RUN0-it*B,Xt=(it+1)*F;s(-.72-q/2,-.72+q/2,Xt+.004,Xt+.016,P-B-.002,P,st),s(-.72-q/2,-.72+q/2,Xt-F+.004,Xt+.016,P,P+.012,st)}t.add(new _(ti([[-.72,ae.RUN1+.02],[-.72,-5.7],[.65,-5.7],[.65,-1.95],[1.25,-1.95]],q,dt,.012,.4),st)),e.push({obj:n,glows:[]});let Et=zr(e,.12,{twinkle:.35});n.add(Et),n.add(new So("#dfe6f5","#3b3631",.6));let ot=new sn("#ffd9a8",7,8,2);ot.position.set(.2,2.35,1.5),n.add(ot);let rt=new sn("#f4f1ea",4,5,2);rt.position.set(-.7,2.4,-.7),n.add(rt);let $t=new sn("#f4f1ea",9,9,2);$t.position.set(.6,5.1,-2.6),n.add($t);let Dt=new sn("#f4f1ea",5,6,2);Dt.position.set(0,5.1,-5.6),n.add(Dt);for(let[it,P]of[[.6,-2.6],[0,-5.6]])t.add(new _(new W(.5,.03,.5).translate(it,5.28,P),new me({color:"#fbfaf6"})));let Qt=new sn("#ffcf94",0,5,2);Qt.position.set(1,ae.F2+1.4,-1.95),n.add(Qt);let de=220,Z=hn(11),Rt=new Float32Array(de*3),At=[];for(let it=0;it<de;it++)At.push([-2+Z()*4.2,3+Z()*6,Z()*7,.3+Z()*.4]);let _t=new ne;_t.setAttribute("position",new Ce(Rt,3));let kt=new To(_t,new xi({color:"#eef3ff",size:.035,transparent:!0,opacity:.85,depthWrite:!1}));kt.frustumCulled=!1,n.add(kt);let Ee=it=>{Et.material.uniforms.uT.value=it;for(let P=0;P<de;P++){let[Xt,qt,Pe,vt]=At[P];Rt[P*3]=Xt+Math.sin(it*.7+P)*.15,Rt[P*3+1]=7-(Pe+it*vt)%7,Rt[P*3+2]=qt}_t.attributes.position.needsUpdate=!0};Ee(0);let te=[[-2.1,-2,0,4.7],[2.2,2.3,-.1,4.7],[-2.1,-.45,4.6,4.7],[.45,2.3,4.6,4.7],[-.45,.45,4.58,4.7],[-2.1,-1.25,-.1,0],[-.35,2.3,-.1,0],[1.25,2.2,.3,4],[.2,1.05,0,.42],[-2,-1.82,1.8,2.7],[-1.4,-1.3,-6.4,0],[-1.4,1.4,-6.4,-6.3],[1.3,1.4,-6.4,0],[-.1,0,ae.RUN1,0],[.72,1.3,-.66,-.1]],le=[[-1.95,2.15,.05,4.55],[-1.25,-.15,-6.25,-.05],[-1.25,1.25,-6.25,ae.RUN1-.05],[.05,1.25,ae.RUN1-.05,-.15]];return{scene:n,group:t,update:Ee,cols:te,rects:le,where:(it,P,Xt)=>P>=0?"19-6 \xB7 1\uCE35 \uD544\uB85C\uD2F0":Xt<ae.F2-.3?"19-6 \xB7 \uACC4\uB2E8":"19-6 \xB7 2\uCE35 \uBCF5\uB3C4",bldLeaf:y,aptLeaf:K,doorLight:Qt,bldCol:[-1.25,-.35,-.1,0],bldOpenCol:[-1.3,-1.18,-.95,0],entry:[0,3.95,Math.PI],gatePt:[0,4.2],bldPt:[-.8,.55],aptPt:[.82,-1.95],aptBack:[.7,-1.95,-Math.PI/2],pathBld:[[0,3.95],[-.35,2.2],[-.8,.6]],pathUp:[[-.8,.6],[-.72,-.4],[-.72,ae.RUN0],[-.72,ae.RUN1],[-.6,-5.7],[.55,-5.7],[.65,-5],[.65,-2.2],[.82,-1.95]]}}function Py(n){let t=[],e=[],s=0;for(let i of n){let r=i.attributes.position.array;t.push(...r);let a=i.index.array;for(let l of a)e.push(l+s);s+=r.length/3}let o=new ne;return o.setAttribute("position",new Bt(t,3)),o.setIndex(e),o}var mt=(n,t={})=>new Ot({color:n,roughness:.8,...t}),Iy={H:2.45};function Ln(n,t,e,s=[1,1]){let o=document.createElement("canvas");o.width=n,o.height=t,e(o.getContext("2d"),n,t);let i=new be(o);return i.colorSpace=re,i.wrapS=i.wrapT=Ve,i.repeat.set(...s),i.anisotropy=4,i}var Ly=()=>Ln(256,256,(n,t,e)=>{let s=hn(8);for(let o=0;o<e;o+=32)for(let i=o/32%2?-64:0;i<t;i+=128){let r=128+s()*26;n.fillStyle=`rgb(${r},${r*.5},${r*.3})`,n.fillRect(i,o,127,31),n.strokeStyle="rgba(60,25,12,.22)";for(let a=0;a<5;a++)n.beginPath(),n.moveTo(i,o+4+s()*24),n.lineTo(i+127,o+4+s()*24),n.stroke()}},[3,4]),ky=()=>Ln(128,128,(n,t,e)=>{n.fillStyle="#efe9df",n.fillRect(0,0,t,e);let s=hn(2);for(let o=0;o<400;o++)n.fillStyle=`rgba(${s()<.5?255:180},${s()<.5?250:170},${s()<.5?240:160},.12)`,n.fillRect(s()*t,s()*e,2,2)},[4,2]);function By(n){return Ln(1024,128,(t,e,s)=>{t.clearRect(0,0,e,s);let o=[...n],i=e/o.length;o.forEach((r,a)=>{if(r===" ")return;let l=a*i+i/2;t.fillStyle=a%2?"#1f6b3a":"#b71c1c",t.beginPath(),t.moveTo(l-i*.42,10),t.lineTo(l+i*.42,10),t.lineTo(l,s-6),t.closePath(),t.fill(),t.fillStyle="#fff6dc",t.font=`700 ${Math.round(i*.5)}px Cinzel, serif`,t.textAlign="center",t.fillText(r,l,62)})})}function Ny(){let n=document.createElement("canvas");n.width=256,n.height=144;let t=new be(n);t.colorSpace=re;let e=n.getContext("2d"),s=o=>{e.fillStyle="#1a0d08",e.fillRect(0,0,256,144),e.fillStyle="#4a2a1a",e.fillRect(40,112,176,14),e.fillRect(60,104,136,10);for(let i=0;i<26;i++){let r=60+i*53%140,a=.5+.5*Math.sin(o*9+i*1.7),l=30+a*50+i%3*8,c=e.createRadialGradient(r,110,2,r,110-l*.5,l*.7);c.addColorStop(0,"rgba(255,240,170,.9)"),c.addColorStop(.4,"rgba(255,140,40,.6)"),c.addColorStop(1,"rgba(120,20,0,0)"),e.fillStyle=c,e.beginPath(),e.ellipse(r,110-l*.4,10+a*6,l*.6,0,0,7),e.fill()}t.needsUpdate=!0};return s(0),{tex:t,draw:s}}var as=Iy.H,ki=2.05,Nr=.1,Dy={hall:[-2.5,1.9,-2.8,0],room2:[-4.7,-.85,-6,-2.8],room1:[.2,4.7,-6.2,-2.8],kitchen:[1.9,3.95,-2.8,0],bath:[-4.2,-2.5,-1.55,-.2],front:[-1.4,-.4],door2:[-2.1,-1.3],door1:[.75,1.65],bathDoor:[-1.35,-.55]};function Z1(){let n=new wo;n.background=new Gt("#120e0c");let t=new bt;n.add(t);let e=[],s=[],o=Dy,i=new _(new ue(9.4,6.2).rotateX(-Math.PI/2).translate(0,0,-3.1),mt("#ffffff",{map:Ly(),roughness:.55}));i.material.map.repeat.set(6,5),t.add(i);let r=Ln(64,64,T=>{T.fillStyle="#9a958e",T.fillRect(0,0,64,64),T.fillStyle="#b9b4ac",T.fillRect(1,1,30,30),T.fillRect(33,33,30,30),T.fillStyle="#aaa59d",T.fillRect(33,1,30,30),T.fillRect(1,33,30,30)},[4,3]);t.add(new _(new ue(1.4,1).rotateX(-Math.PI/2).translate(-.9,.005,-.5),mt("#ffffff",{map:r,roughness:.6}))),t.add(new _(new W(1.4,.04,.04).translate(-.9,.02,-1),mt("#6b4f38")));let a=Ln(64,64,T=>{T.fillStyle="#e8e4dc",T.fillRect(0,0,64,64),T.strokeStyle="#c9c3b8",T.lineWidth=2,T.strokeRect(0,0,32,32),T.strokeRect(32,32,32,32),T.strokeRect(32,0,32,32),T.strokeRect(0,32,32,32)},[4,6]);t.add(new _(new ue(2.05,2.8).rotateX(-Math.PI/2).translate(2.925,.004,-1.4),mt("#ffffff",{map:a,roughness:.5}))),t.add(new _(new ue(9.4,6.2).rotateX(Math.PI/2).translate(0,as,-3.1),mt("#f4f0ea",{roughness:1})));let l=mt("#ffffff",{map:ky(),roughness:.95}),c=(T,V,St,Ut,we=[])=>{let Vt=Math.abs(Ut-V)<1e-6,Le=Vt?Math.min(T,St):Math.min(V,Ut),en=Vt?Math.max(T,St):Math.max(V,Ut),kn=Vt?V:T,A=(nt,j,tt,Ft)=>{if(j-nt<.01)return;let oe=Vt?new W(j-nt,Ft-tt,Nr).translate((nt+j)/2,(tt+Ft)/2,kn):new W(Nr,Ft-tt,j-nt).translate(kn,(tt+Ft)/2,(nt+j)/2);t.add(new _(oe,l))},D=Le;for(let[nt,j]of we.slice().sort((tt,Ft)=>tt[0]-Ft[0]))A(D,nt,0,as),A(nt,j,ki,as),D=j;A(D,en,0,as)};c(-4.2,0,4.7,0,[o.front]),c(-2.5,-2.8,-2.5,0,[o.bathDoor]),c(-4.2,-1.55,-4.2,0),c(-4.2,-1.55,-2.5,-1.55),c(-4.7,-2.8,4.7,-2.8,[o.door2,o.door1]),c(-4.7,-6,-4.7,-2.8),c(-4.7,-6,-.85,-6),c(-.85,-6,-.85,-2.8),c(.2,-6.2,.2,-2.8),c(.2,-6.2,4.7,-6.2),c(4.7,-6.2,4.7,-2.8),c(3.95,-2.8,3.95,0);let h=mt("#7a5a40");for(let[T,V,St,Ut]of[[-2.44,-2.74,1.9,-2.74],[.26,-6.14,4.64,-6.14],[.26,-6.14,.26,-2.86],[4.64,-6.14,4.64,-2.86],[-2.44,-2.74,-2.44,-1.38],[-2.44,-.52,-2.44,-.06]]){let we=Math.hypot(St-T,Ut-V),Vt=new W(Math.abs(St-T)>.01?we:.02,.08,Math.abs(Ut-V)>.01?we:.02).translate((T+St)/2,.04,(V+Ut)/2);t.add(new _(Vt,h))}let f=mt("#b8652f",{roughness:.55}),d=mt("#99511f",{roughness:.6}),u=(T,V=f)=>{let St=new bt;return St.add(new _(new W(T,2,.04).translate(T/2,1,0),V)),St.add(new _(new pe(.03,8,6).translate(T-.08,1,.04),mt("#c9a54a",{metalness:.8,roughness:.3}))),St},p=u(1,mt("#d4d1cb",{roughness:.45,metalness:.2}));for(let T of[-.035,.035])p.add(new _(new W(.08,.26,.025).translate(.86,1.1,T),mt("#1b1d22",{roughness:.35,metalness:.4})));let x=u(.8);x.position.set(-1.3,0,-2.8),x.rotation.y=Math.PI/2-.3,t.add(x);let m=u(.9);m.position.set(1.65,0,-2.8),m.rotation.y=Math.PI/2-.35,t.add(m);let g=u(.8);g.position.set(-2.44,0,-.55),g.rotation.y=Math.PI/2+1.3,t.add(g);let y=new _(new ue(.2,.12),new me({map:Ln(64,40,T=>{T.fillStyle="#2b4f7a",T.fillRect(0,0,64,40),T.fillStyle="#fff",T.font="bold 24px sans-serif",T.textAlign="center",T.fillText("WC",32,29)})}));y.position.set(-2.44,2.22,-.95),y.rotation.y=Math.PI/2,t.add(y);for(let[T,V]of[o.bathDoor]){t.add(new _(new W(Nr+.04,.06,V-T+.12).translate(-2.5,ki+.03,(T+V)/2),d));for(let St of[T,V])t.add(new _(new W(Nr+.04,ki,.06).translate(-2.5,ki/2,St),d))}for(let[T,V,St]of[[o.door2[0],o.door2[1],-2.8],[o.door1[0],o.door1[1],-2.8],[o.front[0],o.front[1],0]]){t.add(new _(new W(V-T+.12,.06,Nr+.04).translate((T+V)/2,ki+.03,St),d));for(let Ut of[T,V])t.add(new _(new W(.06,ki,Nr+.04).translate(Ut,ki/2,St),d))}t.add(new _(new W(.9,1,.38).translate(-1.95,.5,-.24),mt("#d8cfc2",{roughness:.6})));let w=ni(.7,{snow:!1,seed:5});w.group.position.set(-1.95,1,-.24),t.add(w.group),s.push({obj:w.group,glows:w.glows});let M=hn(3);for(let T=0;T<5;T++){let V=["#222","#e9e6df","#7a4a2a","#222","#c8302e"][T];for(let St of[-.06,.06])t.add(new _(new W(.1,.08,.26).rotateY(M()*.6-.3).translate(-1.3+T*.22+St,.04,-.35-M()*.3),mt(V)))}let b=Ln(128,96,T=>{T.fillStyle="#c49a64",T.fillRect(0,0,128,96),T.fillStyle="#a77e4a",T.fillRect(0,40,128,14),T.fillStyle="#2a2a2a",T.font="bold 26px sans-serif",T.textAlign="center",T.fillText("\uC774\uC0BF\uC9D0",64,34)}),v=mt("#ffffff",{map:b,roughness:1});for(let[T,V,St,Ut,we,Vt]of[[-.3,0,-2.45,.6,.45,.5],[-.3,.45,-2.45,.5,.38,.42],[.3,0,-2.5,.45,.4,.42]])t.add;for(let T=0;T<3;T++){let V=new bt;V.position.set(.05+T*.32,1.35,-.06),V.rotation.y=Math.PI,t.add(V);let St=T%2?"#1f6b3a":"#b71c1c";V.add(new _(new W(.12,.24,.04).translate(0,-.12,0),mt(St))),V.add(new _(new W(.17,.09,.04).translate(.03,-.27,0),mt(St))),V.add(new _(new W(.14,.06,.05),mt("#f4f1ea")))}let E=(T,V,St,Ut,we=.14,Vt=.025)=>{let Le=Ys(T,V,{n:St,sag:we,colors:Ut,bulb:Vt});t.add(Le.group),s.push({obj:n,glows:Le.glows})},S=(T,V,St)=>new C(T,V,St);E(S(-2.4,as-.1,-2.7),S(1.85,as-.1,-2.7),34,[Ie.red,Ie.gold,Ie.green,Ie.warm],.25),E(S(-2.4,as-.1,-.1),S(1.85,as-.1,-.1),30,[Ie.warm,Ie.gold],.2),E(S(-2.4,as-.1,-.1),S(-2.4,as-.1,-2.7),18,[Ie.warm,Ie.gold],.15);let I=new bt;t.add(I),I.add(new _(new W(.62,.86,1.9).translate(3.62,.43,-1.8),mt("#f1efea",{roughness:.5}))),I.add(new _(new W(.66,.04,1.94).translate(3.6,.88,-1.8),mt("#3c3f44",{roughness:.3}))),I.add(new _(new W(.4,.02,.5).translate(3.62,.9,-2.2),mt("#b8bcc2",{metalness:.8,roughness:.3}))),I.add(new _(new W(.5,.6,1.6).translate(3.7,1.95,-1.9),mt("#f1efea",{roughness:.5}))),I.add(new _(new W(.7,1.8,.68).translate(3.58,.9,-.42),mt("#d7dadf",{metalness:.4,roughness:.35})));let z=new _(new W(.42,.05,.42).translate(3.55,.93,-1.45),mt("#ffffff",{map:Ln(64,64,T=>{T.fillStyle="#f2efe8",T.fillRect(0,0,64,64),T.fillStyle="#c62828",T.font="bold 15px sans-serif",T.textAlign="center",T.fillText("PIZZA",32,37)})}));I.add(z),["#1d4d2b","#3b1520","#8ad19a"].forEach((T,V)=>{I.add(new _(new Tt(.04,.04,.26,12).translate(3.5,1.03,-1-V*.12),mt(T,{roughness:.12}))),I.add(new _(new Tt(.015,.035,.1,10).translate(3.5,1.21,-1-V*.12),mt(T,{roughness:.12})))}),E(S(3.4,1.62,-2.7),S(3.4,1.62,-1.1),16,[Ie.red,Ie.green,Ie.gold],.08,.02);let B=Ln(64,64,T=>{T.fillStyle="#eef0f0",T.fillRect(0,0,64,64),T.strokeStyle="#c3c9cc",T.lineWidth=2;for(let[V,St]of[[0,0],[32,0],[0,32],[32,32]])T.strokeRect(V+1,St+1,30,30)},[5,6]),F=mt("#ffffff",{map:B,roughness:.3}),G=mt("#fbfbf9",{roughness:.15});t.add(new _(new ue(1.7,1.55).rotateX(-Math.PI/2).translate(-3.35,.006,-.775),mt("#ffffff",{map:r,roughness:.5})));for(let[T,V,St,Ut]of[[1.55,-4.145,-.775,Math.PI/2],[1.7,-3.35,-1.495,0],[1.7,-3.35,-.055,Math.PI]]){let we=new _(new ue(T,2.2),F);we.position.set(V,1.1,St),we.rotation.y=Ut,t.add(we)}t.add(new _(new Tt(.17,.13,.4,18).scale(1.25,1,1).translate(-3.84,.2,-.95),G)),t.add(new _(new Tt(.2,.2,.04,18).scale(1.25,1,1).translate(-3.84,.42,-.95),G)),t.add(new _(new W(.2,.36,.42).translate(-4.04,.62,-.95),G)),t.add(new _(new W(.5,.14,.36).translate(-2.88,.82,-1.32),G)),t.add(new _(new W(.14,.75,.14).translate(-2.88,.37,-1.4),G)),t.add(new _(new ue(.44,.56).translate(-2.88,1.45,-1.49),new me({color:"#b6c1c9"}))),t.add(new _(new W(.7,.03,.14).translate(-3.55,1.32,-1.47),mt("#d7dadd",{metalness:.5,roughness:.3}))),["#2f7fd0","#f0e9d8","#e05a8c","#3cae8a","#ffffff"].forEach((T,V)=>t.add(new _(new Tt(.03,.03,.16+V%2*.05,10).translate(-3.82+V*.13,1.42+V%2*.025,-1.46),mt(T,{roughness:.3}))));let L=new bt;L.position.set(-2.33,0,-2),L.rotation.z=.1,t.add(L),L.add(new _(new W(.04,1.5,.48).translate(0,.75,0),mt("#c9a56a",{roughness:.5}))),L.add(new _(new ue(.4,1.4).rotateY(Math.PI/2).translate(.022,.75,0),new me({color:"#aab6bf"})));let U=Ln(128,176,T=>{T.fillStyle="#f7f5f0",T.fillRect(0,0,128,176),T.fillStyle="#333",T.font="bold 20px serif",T.textAlign="center",T.fillText("2025",64,30);let V=["#8a5a36","#e8d9b8","#f3efe6","#c58b4a","#6b3f24","#efe3c8"];for(let St=0;St<3;St++)for(let Ut=0;Ut<4;Ut++)T.fillStyle=V[(St*4+Ut)%6],T.beginPath(),T.arc(20+Ut*29,52+St*30,11,0,7),T.fill(),T.strokeStyle="#ccc",T.stroke();T.fillStyle="#999";for(let St=0;St<6;St++)for(let Ut=0;Ut<14;Ut++)T.fillRect(10+Ut*8,140+St*5,5,2)}),J=new _(new ue(.3,.42),new Ot({map:U,roughness:.9}));J.position.set(3.225,1.3,-.42),J.rotation.y=-Math.PI/2,t.add(J),[["#3b6fb5",1.58,-.6],["#d8473a",1.05,-.22],["#f2c75c",1.6,-.25],["#5c9e5a",.98,-.62],["#e889b5",1.2,-.66]].forEach(([T,V,St])=>t.add(new _(new W(.012,.06,.045).translate(3.222,V,St),mt(T,{roughness:.4}))));let X=new bt;X.position.set(3.22,.95,-.2),t.add(X);let gt=mt("#141414",{roughness:.9});X.add(new _(new pe(.07,10,8).scale(.6,1,1),gt)),X.add(new _(new pe(.06,10,8).scale(.6,.9,1).translate(0,.1,0),gt));for(let T of[-.035,.035])X.add(new _(new cn(.02,.05,6).translate(0,.17,T),gt));let Y=new bt;Y.position.set(2.27,0,-2.45),t.add(Y),Y.add(new _(new W(.6,.85,.6).translate(0,.425,0),mt("#f3f3f1",{roughness:.35}))),Y.add(new _(new Ke(.17,.03,8,24).translate(0,.45,.305),mt("#c9ccd0",{metalness:.6,roughness:.3}))),Y.add(new _(new Pn(.15,24).translate(0,.45,.302),mt("#2a3038",{roughness:.1}))),Y.add(new _(new W(.5,.3,.38).translate(0,1,-.08),mt("#f1f0ec",{roughness:.4}))),Y.add(new _(new ue(.3,.2).translate(-.05,1,.112),mt("#1c2026",{roughness:.1}))),Y.add(new _(new W(.62,.03,.28).translate(0,1.45,-.16),mt("#f4f3ef",{roughness:.5})));for(let[T,V]of[[-.18,.3],[-.06,.26]])Y.add(new _(new Tt(.045,.045,V,12).translate(T,1.465+V/2,-.16),mt("#a8611d",{roughness:.1,metalness:.1}))),Y.add(new _(new Tt(.047,.047,.08,12).translate(T,1.465+V*.45,-.16),mt("#f3efe2",{roughness:.6}))),Y.add(new _(new Tt(.016,.03,.08,10).translate(T,1.465+V+.04,-.16),mt("#1b1b1b")));Y.add(new _(new W(.2,.26,.02).translate(.16,1.6,-.24),mt("#d7d4cc",{metalness:.6,roughness:.15})));let K=Ln(512,176,T=>{T.clearRect(0,0,512,176);let V=hn(31),St=["#f6d6e2","#cfe3f6","#ffffff","#1d1d1d","#e9f3d2","#ffe6b8","#d9d2f4"];for(let Ut=0;Ut<7;Ut++){let we=8+Ut*62+V()*6,Vt=8+V()*10;T.save(),T.translate(we+25,Vt+78),T.rotate((V()-.5)*.12),T.translate(-25,-78),T.fillStyle=St[Ut],T.fillRect(0,0,50,156);for(let Le=0;Le<4;Le++)T.fillStyle=["#9fb7d6","#f2b6c8","#c7d9a8","#f5d48c"][(Ut+Le)%4],T.fillRect(4,4+Le*36,42,32),T.fillStyle="#e8c4a2",T.beginPath(),T.arc(17,22+Le*36,6,0,7),T.arc(33,21+Le*36,6,0,7),T.fill(),T.fillStyle="#2b2b2b",T.fillRect(11,14+Le*36,12,4),T.fillRect(27,13+Le*36,12,4);T.fillStyle="rgba(90,220,90,.85)",T.fillRect(14,-4,22,9),T.restore()}T.fillStyle="#fbf6e4",T.fillRect(448,20,58,76),T.fillStyle="#c9a23a",T.beginPath(),T.arc(477,80,8,0,7),T.fill(),T.fillStyle="#888";for(let Ut=0;Ut<6;Ut++)T.fillRect(456,34+Ut*7,42,2)}),ht=new _(new ue(1.55,.53),new Ot({map:K,transparent:!0,roughness:.8}));ht.position.set(-.3,1.55,-2.745),t.add(ht);let xt=new bt;xt.position.set(3.35,0,-5.82),t.add(xt);let Wt=mt("#f1f0ec",{roughness:.4}),st=mt("#18191b",{roughness:.5});xt.add(new _(new W(1.45,.04,.66).translate(0,.73,0),Wt));for(let[T,V]of[[-.68,-.28],[.68,-.28],[-.68,.28],[.68,.28]])xt.add(new _(new W(.04,.71,.04).translate(T,.355,V),Wt));xt.add(new _(new W(.34,.06,.24).translate(-.02,.78,-.12),mt("#8c9096",{metalness:.7,roughness:.3})));let q=Ln(128,80,T=>{T.fillStyle="#101624",T.fillRect(0,0,128,80);let V=hn(4);for(let St=0;St<9;St++)T.fillStyle=["#5ec8ff","#ff6fa8","#9cff7a","#ffd25e"][St%4],T.fillRect(8+V()*60,8+St*7,20+V()*40,4);T.fillStyle="#2b3550",T.fillRect(96,6,26,68)});xt.add(new _(new W(.34,.23,.01).rotateX(-.25).translate(-.02,.95,-.25),mt("#8c9096",{metalness:.7,roughness:.3})));let dt=new _(new ue(.31,.2).rotateX(-.25).translate(-.02,.95,-.243),new me({map:q,toneMapped:!1}));xt.add(dt),xt.add(new _(new W(.38,.02,.13).translate(-.02,.76,.12),mt("#f4f4f2",{roughness:.4}))),xt.add(new _(new ue(.34,.1).rotateX(-Math.PI/2).translate(-.02,.771,.12),new me({color:"#7fb2ff",transparent:!0,opacity:.55,toneMapped:!1}))),xt.add(new _(new W(.3,.03,.17).translate(-.52,.765,.06),mt("#f4f4f2",{roughness:.4}))),["#ff3b6b","#ff8a3b","#ffe14a","#5cff7a","#3be0ff","#3b7bff","#a35bff","#ff5bd8"].forEach((T,V)=>xt.add(new _(new ue(.026,.026).rotateX(-Math.PI/2).translate(-.64+V*.034,.782,.02),new me({color:T,toneMapped:!1}))));for(let T of[-.6,.6])xt.add(new _(new W(.17,.27,.19).translate(T,.885,-.18),st));xt.add(new _(new W(.19,.05,.12).translate(.3,.775,-.1),mt("#c8262c",{roughness:.4,metalness:.2}))),xt.add(new _(new Pn(.11,20).rotateX(-Math.PI/2).translate(.42,.752,.18),mt("#7d8a96",{roughness:.9}))),xt.add(new _(new pe(.03,10,8).scale(.8,.5,1.2).translate(.44,.765,.2),mt("#f6f6f4",{roughness:.3})));let Et=Ln(128,128,T=>{T.fillStyle="#9a9790",T.fillRect(0,0,128,128),T.fillStyle="#f7f4ee",T.fillRect(3,3,122,122),T.fillStyle="#8e1b2a",T.fillRect(0,0,18,128),T.fillStyle="#f3d7c8";for(let V=0;V<8;V++)T.fillRect(5,10+V*14,8,2);T.strokeStyle="#e06aa0",T.lineWidth=2.5,T.beginPath(),T.moveTo(26,30),T.bezierCurveTo(36,14,46,40,56,24),T.bezierCurveTo(64,14,70,34,80,22),T.stroke(),T.fillStyle="#1d1d1d",T.beginPath(),T.ellipse(92,34,8,10,0,0,7),T.fill(),T.beginPath(),T.moveTo(84,44),T.lineTo(100,44),T.lineTo(104,84),T.lineTo(96,124),T.lineTo(88,124),T.lineTo(86,84),T.closePath(),T.fill()});xt.add(new _(new W(.02,.3,.02).translate(.12,.9,-.3),mt("#c9ccd0",{metalness:.7,roughness:.3})));let ot=new _(new ue(.31,.31),mt("#ffffff",{map:Et,roughness:.7}));ot.position.set(.12,1.22,-.29),ot.rotation.x=-.08,xt.add(ot),xt.add(new _(new W(.33,.33,.01).rotateX(-.08).translate(.12,1.22,-.297),mt("#2a2522",{roughness:.6}))),xt.add(new _(new Tt(.05,.06,.02,14).translate(-.34,.76,-.24),Wt)),xt.add(new _(new Tt(.008,.008,.36,6).translate(-.34,.94,-.24),Wt)),xt.add(new _(new Tt(.035,.07,.1,14,1,!0).translate(-.34,1.15,-.24),new me({color:"#ffeccc",side:ze,toneMapped:!1})));let rt=mt("#1c1c1e",{roughness:.4,metalness:.4});xt.add(new _(new Tt(.012,.012,.62,8).translate(-.66,1.06,-.22),rt));let $t=new _(new Tt(.01,.01,.42,8),rt);$t.position.set(-.56,1.42,-.1),$t.rotation.set(.7,0,-.9),xt.add($t),xt.add(new _(new Tt(.025,.025,.11,10).translate(-.4,1.48,.02),rt));let Dt=new bt;Dt.position.set(-.66,1.17,-.17),xt.add(Dt),Dt.add(new _(new Ke(.075,.011,6,16,Math.PI),rt));for(let T of[-.075,.075])Dt.add(new _(new Tt(.04,.04,.03,12).rotateZ(Math.PI/2).translate(T,-.03,0),rt));xt.add(new _(new Tt(.02,.03,.09,8).translate(.56,1.065,-.2),mt("#ece6da",{roughness:.5}))),xt.add(new _(new pe(.018,8,6).translate(.56,1.125,-.2),mt("#ece6da",{roughness:.5}))),xt.add(new _(new cn(.022,.08,8).translate(.62,1.06,-.14),mt("#6fb59a",{roughness:.6}))),xt.add(new _(new pe(.014,8,6).translate(.62,1.11,-.14),mt("#6fb59a",{roughness:.6}))),xt.add(new _(new W(.05,.03,.025).translate(.63,1.035,-.23),mt("#c98f5a",{roughness:.7})));let Qt=new bt;Qt.position.set(-.1,0,.57),xt.add(Qt),Qt.add(new _(new Tt(.16,.16,.04,18).translate(0,.45,0),Wt));for(let T=0;T<4;T++){let V=T*Math.PI/2+.4,St=new _(new Tt(.012,.012,.45,6),mt("#d9c3a0",{roughness:.6}));St.position.set(Math.cos(V)*.1,.22,Math.sin(V)*.1),St.rotation.set(Math.sin(V)*.15,0,-Math.cos(V)*.15),Qt.add(St)}let de=Ln(128,176,T=>{let V=T.createLinearGradient(0,0,0,176);V.addColorStop(0,"#2c6fc9"),V.addColorStop(.62,"#7fc3f0"),V.addColorStop(.63,"#f6cf3a"),V.addColorStop(1,"#f0a42a"),T.fillStyle=V,T.fillRect(0,0,128,176),T.fillStyle="#fff";for(let[St,Ut]of[[18,20],[104,32],[30,60],[96,70],[62,14]])T.beginPath(),T.arc(St,Ut,2.2,0,7),T.fill();T.save(),T.translate(64,98),T.fillStyle="#e3262b",T.beginPath(),T.arc(0,0,34,Math.PI,0),T.fill(),T.fillStyle="#fafafa",T.beginPath(),T.arc(0,0,34,0,Math.PI),T.fill(),T.fillStyle="#1b1b1b",T.fillRect(-34,-4,68,8),T.beginPath(),T.arc(0,0,11,0,7),T.fill(),T.fillStyle="#fafafa",T.beginPath(),T.arc(0,0,6.5,0,7),T.fill(),T.restore(),T.fillStyle="#1d3f8a",T.fillRect(14,146,100,10),T.fillRect(30,160,68,6)}),Z=Ln(128,176,T=>{T.fillStyle="#2f7a52",T.fillRect(0,0,128,176),T.fillStyle="#cfe8c8",T.fillRect(12,14,104,112),T.fillStyle="#5a8f6a",T.fillRect(18,20,92,100),T.fillStyle="#e8f4d8",T.beginPath(),T.arc(64,56,16,0,7),T.fill(),T.fillRect(44,74,40,46),T.fillStyle="#e9f5e0",T.fillRect(16,136,96,8);for(let V=0;V<3;V++)T.fillRect(24,150+V*7,80-V*14,3)});for(let[T,V,St,Ut,we]of[[de,1.35,1.58,.52,.72],[Z,2.12,1.52,.46,.64]])t.add(new _(new W(Ut+.04,we+.04,.015).translate(V,St,-6.142),mt("#3a2618",{roughness:.6}))),t.add(new _(new ue(Ut,we).translate(V,St,-6.132),mt("#ffffff",{map:T,roughness:.8})));let Rt=new bt;Rt.position.set(.42,0,-5.3),t.add(Rt);for(let T of[-.6,.6])Rt.add(new _(new Tt(.015,.015,1.7,8).translate(0,.85,T),mt("#2b2b2b",{metalness:.5})));Rt.add(new _(new Tt(.015,.015,1.24,8).rotateX(Math.PI/2).translate(0,1.66,0),mt("#2b2b2b",{metalness:.5})));let At=Ln(64,64,T=>{T.fillStyle="#c8202a",T.fillRect(0,0,64,64),T.fillStyle="#fff";let V=hn(2);for(let St=0;St<10;St++){let Ut=V()*64,we=V()*64;for(let Vt=0;Vt<5;Vt++)T.beginPath(),T.ellipse(Ut+Math.cos(Vt*1.26)*4,we+Math.sin(Vt*1.26)*4,3,1.6,Vt*1.26,0,7),T.fill()}},[1,2]);["#1e1e1e","#3b3f47","#1f2b44","haw","#5a5f66","#151515","#7a6a58"].forEach((T,V)=>Rt.add(new _(new W(.42,.78,.05).translate(0,1.22,-.5+V*.16),T==="haw"?mt("#ffffff",{map:At,roughness:1}):mt(T,{roughness:1}))));let _t=new bt;_t.position.set(4.38,0,-5.9),t.add(_t);let kt=mt("#c9ccd0",{metalness:.8,roughness:.3});for(let[T,V]of[[-.17,-.24],[.17,-.24],[-.17,.24],[.17,.24]])_t.add(new _(new Tt(.01,.01,1.62,6).translate(T,.81,V),kt));for(let T of[.32,.78,1.2,1.58])_t.add(new _(new W(.36,.012,.5).translate(0,T,0),mt("#dfe6ea",{roughness:.15,metalness:.5})));_t.add(new _(new pe(.1,12,10).translate(-.04,1.31,.14),mt("#3aa0d8",{roughness:1}))),_t.add(new _(new cn(.025,.06,8).rotateX(Math.PI/2).translate(-.04,1.32,.25),mt("#f2b632",{roughness:.8}))),_t.add(new _(new pe(.085,12,10).scale(1,1.15,1).translate(.02,1.3,-.1),mt("#f2f0ea",{roughness:1}))),_t.add(new _(new Tt(.03,.03,.02,10).translate(.02,1.4,-.1),new me({color:"#ff6fd0",toneMapped:!1}))),_t.add(new _(new pe(.055,12,10).translate(.1,1.26,.04),mt("#1a1a1a",{roughness:.6})));let Ee=Ln(64,80,T=>{T.fillStyle="#fafafa",T.fillRect(0,0,64,80),T.fillStyle="#d4202c",T.beginPath(),T.moveTo(0,0),T.lineTo(64,0),T.lineTo(64,34),T.lineTo(32,50),T.lineTo(0,34),T.fill(),T.fillStyle="#1b1b1b",T.font="bold 13px serif",T.textAlign="center",T.fillText("Bubble",32,68)});for(let T of[-.2,-.13]){let V=new _(new W(.02,.12,.07).translate(-.13,1.27,T),[mt("#fafafa"),mt("#fafafa"),mt("#fafafa"),mt("#fafafa"),mt("#ffffff",{map:Ee}),mt("#ffffff",{map:Ee})]);V.rotation.y=.1,_t.add(V)}let te=new _(new ue(.31,.31),mt("#ffffff",{map:Et,roughness:.7}));te.position.set(0,1.74,-.05),te.rotation.y=-.35,_t.add(te);let le=new _(new W(.33,.33,.01),mt("#2a2522",{roughness:.6}));le.position.set(Math.sin(-.35)*-.007,1.74,-.05-Math.cos(-.35)*.007),le.rotation.y=-.35,_t.add(le);let ve=Ln(128,64,T=>{T.fillStyle="#162238",T.fillRect(0,0,60,64),T.strokeStyle="#d6b45a",T.lineWidth=2,T.strokeRect(4,4,52,56),T.fillStyle="#8c5a3a",T.beginPath(),T.arc(30,40,14,0,7),T.fill(),T.fillStyle="#4fae7c",T.fillRect(66,0,62,64),T.fillStyle="#d63b3b",T.fillRect(84,28,26,22),T.fillStyle="#f0d64a",T.beginPath(),T.moveTo(80,30),T.lineTo(97,16),T.lineTo(114,30),T.fill(),T.fillStyle="#ff9ad0",T.beginPath(),T.arc(74,52,5,0,7),T.arc(120,50,4,0,7),T.fill()}),it=new _(new ue(.34,.17),mt("#ffffff",{map:ve,roughness:.6}));it.position.set(0,.88,.2),it.rotation.x=-.12,_t.add(it),_t.add(new _(new W(.075,.15,.012).translate(-.05,.865,.235),mt("#f2f2f0",{roughness:.3}))),_t.add(new _(new ue(.06,.08).translate(-.05,.85,.242),mt("#3c4a5e",{roughness:.5}))),_t.add(new _(new W(.26,.2,.22).translate(0,.43,.08),mt("#b3462f",{roughness:.7}))),_t.add(new _(new W(.27,.205,.03).translate(0,.43,.08),mt("#e21d2c",{roughness:.5}))),_t.add(new _(new W(.03,.205,.225).translate(0,.43,.08),mt("#e21d2c",{roughness:.5}))),_t.add(new _(new Ke(.03,.008,6,12).translate(0,.545,.08),mt("#e21d2c",{roughness:.5})));for(let T=0;T<4;T++)_t.add(new _(new W(.3,.3,.012).translate(0,.49,-.21+T*.03),mt(["#7a1c24","#e8e2d0","#1b1b1b","#3d5a8a"][T],{roughness:.7})));let P=new bt;P.position.set(4.64,1.5,-4.95),P.rotation.y=-Math.PI/2,t.add(P),P.add(new _(new ue(.9,.9),new me({map:Li(23,{cross:!0})})));for(let[T,V,St,Ut]of[[1,.05,0,.47],[1,.05,0,-.47],[.05,.99,-.48,0],[.05,.99,.48,0],[.04,.94,0,0]])P.add(new _(new W(T,V,.06).translate(St,Ut,.02),mt("#f2f2f2")));let Xt=mt("#2b2d33",{roughness:1});for(let T=0;T<4;T++)t.add(new _(new W(.03,2.05,.07).translate(4.6-T%2*.03,1.12,-4.38+T*.065),Xt));t.add(new _(new Tt(.012,.012,1.5,6).rotateX(Math.PI/2).translate(4.6,2.17,-4.9),mt("#bfbfbf",{metalness:.6})));let qt=new bt;qt.position.set(.47,0,-3.1),t.add(qt);let Pe=mt("#2a2b2e",{metalness:.5,roughness:.5});for(let[T,V]of[[-.17,-.14],[.17,-.14],[-.17,.14],[.17,.14]])qt.add(new _(new Tt(.008,.008,.78,6).translate(T,.43,V),Pe));for(let T of[.12,.42,.78])qt.add(new _(new W(.36,.06,.3).translate(0,T,0),mt("#3a3c40",{roughness:.6,metalness:.4,transparent:!0,opacity:.85})));[["#f2f2ee",-.08,.5,.1],["#d8473a",.08,.48,.07],["#3b6fb5",0,.84,.08],["#f2c75c",-.1,.18,.08],["#e8e2d0",.09,.2,.12]].forEach(([T,V,St,Ut])=>qt.add(new _(new W(.11,Ut,.12).translate(V,St+Ut/2-.02,0),mt(T,{roughness:.6}))));let vt=new bt;vt.position.set(2.7,0,-2.92),vt.rotation.x=.22,t.add(vt),vt.add(new _(new W(.42,.62,.1).translate(0,.31,0),mt("#d6dca0",{roughness:1})));let Fe=mt("#121212",{roughness:.95});vt.add(new _(new hs(.06,.4,4,10).rotateZ(.5).translate(.02,.3,-.09),Fe)),vt.add(new _(new pe(.085,12,10).translate(-.12,.56,-.1),Fe));for(let T of[-.17,-.07])vt.add(new _(new cn(.025,.06,6).translate(T,.65,-.1),Fe)),vt.add(new _(new pe(.022,8,6).translate(T+.005,.57,-.17),mt("#ffffff",{roughness:.4}))),vt.add(new _(new pe(.011,8,6).translate(T+.005,.57,-.188),Fe));let lt=o.room2,Q=lt[2],H=new bt;H.position.set(-2.75,1.35,Q+.06),t.add(H),H.add(new _(new ue(1.5,1.1),new me({map:Li(21)})));for(let[T,V,St,Ut]of[[1.6,.06,0,.58],[1.6,.06,0,-.58],[.05,1.15,0,0]])H.add(new _(new W(T,V,.06).translate(St,Ut,.02),mt("#f2f2f2")));for(let T of[-1,1])H.add(new _(new W(.4,1.5,.05).translate(T*.95,-.05,.08),mt("#7a1c24",{roughness:1})));let R=[];for(let T=0;T<18;T++){let V=hn(40+T);R.push(new Pn(.012+V()*.02,6).translate(-.7+V()*1.4,-.5+V()*1,.01))}H.add(new _(Zt(R),new me({color:"#dfe8ff"})));for(let T=0;T<9;T++){let V=-3.5+T*.19;E(S(V,2,Q+.1),S(V,.85+T%3*.1,Q+.1),7,[Ie.white],0,.018)}let O=new _(new ue(3.2,.4),new Ot({map:By("MERRY XMAS"),transparent:!0,roughness:.9,side:ze}));O.position.set(-2.8,2.15,Q+.08),t.add(O);let k=lt[0]+.55,ft=Q+.6,Ht=ni(1.75,{snow:!1,seed:9});Ht.group.position.set(k,0,ft),t.add(Ht.group),s.push({obj:Ht.group,glows:Ht.glows});for(let[T,V,St,Ut,we,Vt,Le]of[[.3,.22,.3,"#b71c1c","#f2c75c",.45,.25],[.36,.28,.3,"#1f6b3a","#e8e2d0",.6,-.15],[.24,.18,.24,"#2d4f9e","#f2c75c",.1,.55],[.28,.2,.28,"#f2c75c","#b71c1c",.55,.6]]){let en=V0(T,V,St,Ut,we);en.position.set(k+Vt,0,ft+Le),en.rotation.y=Vt*3,t.add(en)}let Ct=Ln(128,128,T=>{T.fillStyle="#f4f6fb",T.fillRect(0,0,128,128),T.fillStyle="rgba(52,92,170,.55)";for(let V=0;V<128;V+=32)T.fillRect(V,0,14,128),T.fillRect(0,V,128,14)},[2,2]),et=new bt;et.position.set(lt[1]-.58,0,Q+.55),t.add(et),et.add(new _(new W(1,.24,1).translate(0,.12,0),mt("#ebe6dc",{roughness:1}))),et.add(new _(new W(1.03,.1,1.03).translate(0,.29,0),mt("#ffffff",{map:Ct,roughness:1})));let ct=new bt;ct.position.set(-.15,.36,.1),et.add(ct),ct.add(new _(new pe(.12,12,10).scale(1,1.1,.9),mt("#8a5a36"))),ct.add(new _(new pe(.08,12,10).translate(0,.17,.02),mt("#8a5a36"))),ct.add(new _(new pe(.025,8,6).translate(0,.16,.1),new me({color:"#ff2a2a"})));for(let[T,V,St,Ut,we,Vt,Le]of[[-.15,0,1.05,.6,.45,.5,.1],[-.12,.45,1.05,.5,.38,.42,-.15],[.32,0,1.25,.42,.36,.4,.3]]){let en=new _(new W(Ut,we,Vt).translate(0,we/2,0),v);en.position.set(T,V,St),en.rotation.y=Le,et.add(en)}let Pt=Ln(64,256,T=>{T.fillStyle="#b48a52",T.fillRect(0,0,64,256);for(let V=0;V<256;V+=6)T.fillStyle=V%12?"#9c7442":"#c9a066",T.fillRect(0,V,64,3);T.fillStyle="rgba(60,40,20,.5)",T.fillRect(10,0,3,256),T.fillRect(50,0,3,256)}),N=new _(new W(.03,1.75,.45).translate(0,.875,0),mt("#ffffff",{map:Pt,roughness:.9}));N.position.set(-1.08,0,-3.95),N.rotation.z=-.1,t.add(N);let pt=new _(new ue(.36,.62),mt("#a768d2",{roughness:1,side:ze}));pt.position.set(-.905,1.5,-4.75),pt.rotation.y=-Math.PI/2,t.add(pt),t.add(new _(new W(.04,.04,.22).translate(-.9,1.83,-4.75),mt("#d8d4cc")));let at=new bt;at.position.set(-1.98,0,-5.8),at.rotation.y=.7,t.add(at);let Nt=mt("#f2f1ee",{roughness:.4});at.add(new _(new Tt(.15,.17,.04,20).translate(0,.02,0),Nt)),at.add(new _(new Tt(.015,.015,.95,8).translate(0,.5,0),Nt)),at.add(new _(new Ke(.2,.012,6,28).translate(0,1.05,.05),Nt)),at.add(new _(new pe(.06,10,8).scale(1,1,1.4).translate(0,1.05,-.03),Nt));for(let T=0;T<5;T++)at.add(new _(new W(.06,.17,.006).translate(0,.09,0).rotateZ(T*Math.PI*2/5).translate(0,1.05,.05),mt("#dfe7ec",{roughness:.3})));let It=new bt;It.position.set(lt[0]+.06,1.65,-4.5),It.rotation.y=Math.PI/2,t.add(It),It.add(new _(new ue(.86,.86),new me({map:Li(22)})));for(let[T,V,St,Ut]of[[.96,.05,0,.45],[.96,.05,0,-.45],[.05,.95,-.46,0],[.05,.95,.46,0],[.04,.9,0,0]])It.add(new _(new W(T,V,.06).translate(St,Ut,.02),mt("#f2f2f2")));t.add(new _(new W(.62,.02,.62).translate(-2.8,as-.012,-4.4),new me({color:"#fff8ea"})));let Lt=new bt;Lt.position.set(lt[0]+.25,0,-3.65),Lt.rotation.y=Math.PI/2,t.add(Lt),Lt.add(new _(new W(1.2,.45,.4).translate(0,.225,0),mt("#3b2a20"))),Lt.add(new _(new W(1,.6,.05).translate(0,.8,0),mt("#111")));let ce=Ny(),Ae=new _(new ue(.94,.53),new me({map:ce.tex,toneMapped:!1}));Ae.position.set(0,.8,.03),Lt.add(Ae);for(let T=0;T<3;T++){let V=new bt;V.position.set(-.4+T*.4,.36,.22),Lt.add(V);let St=T%2?"#1f6b3a":"#b71c1c";V.add(new _(new W(.11,.2,.04).translate(0,-.1,0),mt(St))),V.add(new _(new W(.16,.08,.04).translate(.03,-.22,0),mt(St))),V.add(new _(new W(.13,.05,.05),mt("#f4f1ea")))}let yt=new bt;yt.position.set(-3,0,-4.55),t.add(yt),yt.add(new _(new W(1.3,.04,.8).translate(0,.34,0),mt("#c59a6a",{roughness:.5})));for(let[T,V]of[[-.58,-.34],[.58,-.34],[-.58,.34],[.58,.34]])yt.add(new _(new W(.05,.32,.05).translate(T,.16,V),mt("#a57a4e")));let se=hn(12),Ne=["#e53935","#fdd835","#1e88e5","#43a047","#fb8c00","#8e24aa"];for(let T=0;T<7;T++){let V=new _(new pe(.11,10,8).scale(1,.45,.75),mt(Ne[T%6],{roughness:.35,metalness:.2}));V.position.set(-.45+T%4*.3+se()*.05,.4,-.2+Math.floor(T/4)*.32+se()*.05),V.rotation.y=se()*3,yt.add(V)}yt.add(new _(new Tt(.14,.09,.07,16).translate(.05,.39,.05),mt("#f2f2f2",{roughness:.3})));let jt=[];for(let T=0;T<18;T++)jt.push(new pe(.025,6,4).scale(1,.4,1).translate(.05+(se()-.5)*.18,.43+se()*.02,.05+(se()-.5)*.18));yt.add(new _(Zt(jt),mt("#e3b45a"))),["#1d4d2b","#3b1520","#8ad19a","#5a3b1a"].forEach((T,V)=>{let St=new bt;St.position.set(-.5+V*.32,.36,.3-V%2*.08),yt.add(St),St.add(new _(new Tt(.04,.04,.22,12).translate(0,.11,0),mt(T,{roughness:.12,metalness:.15,transparent:!0,opacity:.92}))),St.add(new _(new Tt(.015,.035,.1,10).translate(0,.27,0),mt(T,{roughness:.12})))});for(let T=0;T<4;T++)yt.add(new _(new Tt(.035,.028,.08,10).translate(-.3+T*.22,.4,-.32),mt("#f7f4ef")));yt.add(new _(new Tt(.115,.1,.13,20).translate(.53,.425,-.08),mt("#b3261e",{roughness:.3}))),yt.add(new _(new Pn(.1,20).rotateX(-Math.PI/2).translate(.53,.48,-.08),mt("#4a0d14",{roughness:.15})));for(let T=0;T<3;T++)yt.add(new _(new Tt(.03,.03,.006,12).translate(.5+(T-1)*.045,.485,-.1+T%2*.05),mt("#f08a24",{roughness:.5})));yt.add(new _(new Tt(.008,.008,.26,6).rotateZ(.9).translate(.6,.55,-.08),mt("#d9d4c8",{metalness:.7,roughness:.3})));for(let[T,V]of[[-1,0],[0,-.72],[0,.72]])t.add(new _(new W(.48,.07,.48).translate(yt.position.x+T,.035,yt.position.z+V),mt("#c7433f",{roughness:1})));let Xe=new bt;Xe.position.set(lt[0]+.75,.01,-3.25),Xe.rotation.y=.3,t.add(Xe),Xe.add(new _(new W(.7,.01,.7),mt("#e9d7a8",{roughness:1})));for(let T=0;T<4;T++){let V=new _(new Tt(.02,.02,.2,8).rotateZ(Math.PI/2),mt("#c89a62"));V.position.set(-.15+T*.1,.03,.2-T*.06),V.rotation.y=T,Xe.add(V)}let xn=[[lt[0]+.06,Q+.06],[lt[1]-.06,Q+.06],[lt[1]-.06,lt[3]-.06],[lt[0]+.06,lt[3]-.06]];for(let T=0;T<4;T++){let[V,St]=xn[T],[Ut,we]=xn[(T+1)%4];E(S(V,as-.08,St),S(Ut,as-.08,we),Math.round(Math.hypot(Ut-V,we-St)*6),[Ie.warm,Ie.warm,Ie.gold],.18)}s.push({obj:n,glows:e});let cs=zr(s,.16,{twinkle:.35});n.add(cs),n.add(new So("#ffe2bf","#4a3428",.75));let Qs=new sn("#ffd7a8",7,7,2);Qs.position.set(-.5,as-.25,-1.3),n.add(Qs);let As=new sn("#ffd9a6",10.5,8,2);As.position.set(-2.6,as-.3,-4),n.add(As);let ko=new sn("#ffb36b",5,5,2);ko.position.set(k+.3,1.2,ft+.3),n.add(ko);let Hs=new sn("#ff8a3c",2.5,4,2);Hs.position.set(lt[0]+.7,.8,-3.65),n.add(Hs);let fo=new sn("#fff0d8",3,4,2);fo.position.set(3.3,1.5,-1.6),n.add(fo);let ds=new sn("#b9a6ff",1.2,4,2);ds.position.set(2.4,2,-4.4),n.add(ds);let $=new sn("#ffcf8a",2.4,4,2);$.position.set(3,1.25,-5.95),n.add($);let ut=new sn("#8fb8ff",1.3,3,2);ut.position.set(3.33,1.05,-5.55),n.add(ut);let Mt=new sn("#f2f6ff",2.4,3.5,2);return Mt.position.set(-3.3,2.2,-.8),n.add(Mt),{scene:n,group:t,spots:{\uC548\uC900\uD638:[-1.2,-2],\uC815\uC1A1\uC724:[-3.6,-5.45],\uCC44\uBA85\uC11D:[-3,-5.5]},update:T=>{ce.draw(T),cs.material.uniforms.uT.value=T,Hs.intensity=2.2+Math.sin(T*11)*.5+Math.sin(T*17)*.3},door:[-.9,0],table:[yt.position.x,yt.position.z]}}ge();Ge();var eh=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),ts=(n,t,e)=>{let s=eh((e-n)/(t-n));return s*s*(3-2*s)},Fy='<i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>',tm=n=>({pts:n,minx:Math.min(...n.map(t=>t[0])),maxx:Math.max(...n.map(t=>t[0])),minz:Math.min(...n.map(t=>t[1])),maxz:Math.max(...n.map(t=>t[1]))}),Bi=(n,t,e,s)=>tm([[n,e],[t,e],[t,s],[n,s]]),Gy=[[-4.2,0,4.7,0],[-2.5,-2.8,-2.5,0,[[-1.35,-.55]]],[-4.2,-1.55,-4.2,0],[-4.2,-1.55,-2.5,-1.55],[-4.7,-2.8,4.7,-2.8,[[-2.1,-1.3],[.75,1.65]]],[-4.7,-6,-4.7,-2.8],[-4.7,-6,-.85,-6],[-.85,-6,-.85,-2.8],[.2,-6.2,.2,-2.8],[.2,-6.2,4.7,-6.2],[4.7,-6.2,4.7,-2.8],[3.95,-2.8,3.95,0]],Oy=[[-2.4,-1.5,-.43,-.05],[-.6,0,-2.75,-2.2],[.075,.525,-2.75,-2.29],[3.3,3.95,-2.75,-.85],[3.23,3.95,-.76,-.05],[-4.7,-3.55,-6,-4.8],[-1.96,-.9,-6,-4.2],[-3.65,-2.35,-4.95,-4.15],[-4.7,-4.2,-4.2,-3.1],[-4.2,-3.6,-1.25,-.65],[-3.15,-2.6,-1.55,-1.22],[-2.45,-2.25,-2.25,-1.75],[1.95,2.6,-2.75,-2.13],[-1.15,-.85,-4.2,-3.7],[-2.12,-1.84,-5.95,-5.66],[2.6,4.1,-6.2,-5.45],[.2,.65,-5.95,-4.65],[4.18,4.7,-6.2,-5.62],[3.07,3.43,-5.43,-5.07],[.25,.69,-3.3,-2.8],[2.45,2.95,-3.05,-2.8],[1.6,2.02,-3.72,-2.8]],em=Oy.map(n=>Bi(...n));for(let[n,t,e,s,o=[]]of Gy){let i=Math.abs(s-t)<1e-6,r=i?Math.min(n,e):Math.min(t,s),a=i?Math.max(n,e):Math.max(t,s),l=i?t:n,c=r;for(let[h,f]of[...o,[a,a]])h-c>.01&&em.push(i?Bi(c,h,l-.05,l+.05):Bi(l-.05,l+.05,c,h)),c=f}var Uy=[[-2.45,3.9,-2.75,-.05],[-4.65,-.9,-5.95,-2.85],[.25,4.65,-6.15,-2.85],[-2.1,-1.3,-2.87,-2.73],[.75,1.65,-2.87,-2.73],[-4.15,-2.55,-1.5,-.05],[-2.6,-2.4,-1.35,-.55]],Vy=(n,t)=>Uy.some(e=>n>=e[0]&&n<=e[1]&&t>=e[2]&&t<=e[3]),th=(n,t)=>t<-2.95&&n<-.85&&n>-4.7,Eu=[[-1.2,-2],[-1.65,-2.75],[-2.15,-3.55],[-2.15,-4.95],[-2.4,-5.45]],J1=[[-1.7,-2.2],[-1.7,-3.6]],Wy=new Set(["MeshStandardMaterial","MeshBasicMaterial","MeshLambertMaterial","MeshPhongMaterial"]),Xy=new Ot().onBeforeCompile,Q1=n=>n?n.getHexString():"",Yy=n=>n.onBeforeCompile!==Xy||n.customProgramCacheKey!==Ts.prototype.customProgramCacheKey?n.uuid:[n.type,Q1(n.color),Q1(n.emissive),n.emissiveIntensity,n.roughness,n.metalness,n.map?.uuid,n.emissiveMap?.uuid,n.normalMap?.uuid,n.roughnessMap?.uuid,n.metalnessMap?.uuid,n.alphaMap?.uuid,n.aoMap?.uuid,n.lightMap?.uuid,n.envMap?.uuid,n.side,n.flatShading,n.vertexColors,n.fog,n.toneMapped,n.opacity,n.alphaTest,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.depthWrite,n.depthTest,n.wireframe,n.blending,n.colorWrite,JSON.stringify(n.defines||{})].join(",");function yu(n,t){n.updateMatrixWorld(!0);let e=new Map,s=new Map;n.traverse(a=>{a.isMesh&&s.set(a.geometry,(s.get(a.geometry)||0)+1)});let o=a=>{for(let l=a;l;l=l.parent)if(t.has(l)||!l.visible)return!0;return!1};n.traverse(a=>{if(!a.isMesh||a.children.length||a.isInstancedMesh||a.isSkinnedMesh||Array.isArray(a.material)||!Wy.has(a.material.type)||a.material.transparent||a.geometry.morphAttributes.position||o(a)||a.matrixWorld.determinant()<=0)return;let l=a.geometry,c=[Yy(a.material),Object.keys(l.attributes).sort().join(","),l.index?"i":"n",a.renderOrder,a.castShadow,a.receiveShadow].join("|");e.has(c)||e.set(c,[]),e.get(c).push(a)});let i=0,r=0;for(let a of e.values()){if(i+=a.length,a.length<2){r++;continue}let l=Zt(a.map(h=>{let f=h.geometry.clone().applyMatrix4(h.matrixWorld);return f.clearGroups(),f}));if(!l){r+=a.length;continue}let c=new _(l,a[0].material);c.renderOrder=a[0].renderOrder,c.matrixAutoUpdate=!1,n.add(c),r++;for(let h of a)h.parent.remove(h),s.get(h.geometry)===1?h.geometry.dispose():s.set(h.geometry,s.get(h.geometry)-1)}return[i,r]}function nm(n){let{renderer:t,camera:e,scene:s,room:o,me:i,guestIn:r,santas:a,santaK:l,T:c,solids:h,HOARD:f,stairY:d,home:u,questLine:p,ring:x,beacon:m,walk:g,cum:y,S_RING:w,S_DOOR:M,RING:b,pointAt:v,snowPts:E,glow:S,glowSmall:I,fill:z,drawMini:B,project:F,lbl:G,sayEl:L,hud:U,intro:J,endcard:X,questEl:gt,qDist:Y,whereEl:K,promptEl:ht,fade:xt,miniWrap:Wt,clockT:st,toastEl:q,setStage:dt,bgm:Et}=n,ot=$=>document.getElementById($);document.body.classList.add("game"),window.__gameOn=!0;let rt=n.lobby||(n.lobby=K1());window.__lob=rt,!n.merged&&!window.__noMerge&&(n.merged=[yu(s,new Set([i.root,u.leaf,x,m,p.mesh,E])),yu(o.scene,new Set([r.root,...Object.values(a).map($=>$.root)])),yu(rt.scene,new Set([rt.bldLeaf,rt.aptLeaf]))],window.__merged=n.merged);let $t=new WeakMap,Dt=($,ut,Mt)=>{$t.get($)!==ut&&($t.set($,ut),Mt?$.innerHTML=ut:$.textContent=ut)},Qt=()=>(innerWidth<innerHeight?60:50)+(k.zone!=="out"?12:0),de=()=>{let $=Math.min(1,innerWidth/470,innerHeight/720);dt(innerWidth/$,innerHeight/$,$,Math.min(2,(devicePixelRatio||1)*$))};de(),addEventListener("resize",de);let Z=new j0(t.domElement),Rt=.8,At=Z.move.bind(Z);Z.move=()=>{let $=At();return{...$,x:$.x*Rt,y:$.y*Rt}};let _t=Z.isTouch;ot("touch").classList.toggle("hidden",!_t),document.body.classList.toggle("touch-ui",_t),ht.addEventListener("click",()=>Z.pressed.add("f"));let kt=ot("help"),Ee=ot("aim"),te=ot("qlist");kt.innerHTML="\uC67C\uCABD\uC744 \uB04C\uC5B4 \uAC77\uAE30 \xB7 \uC624\uB978\uCABD\uC744 \uB04C\uC5B4 \uBC29\uD5A5 \xB7 \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uD655\uB300<br><b>F</b> \uC0C1\uD638\uC791\uC6A9 \xB7 <b>\u2912</b> \uC810\uD504 \xB7 <b>\uB2EC\uB9AC\uAE30</b> \uCF1C\uACE0 \uB044\uAE30";let le=h.map($=>({pts:$.pts,minx:$.box[0],minz:$.box[1],maxx:$.box[2],maxz:$.box[3],top:$.top}));{let[$,ut]=f,Mt=Math.hypot(ut[0]-$[0],ut[1]-$[1]),Se=-(ut[1]-$[1])/Mt*.15,Kt=(ut[0]-$[0])/Mt*.15;le.push(tm([[$[0]+Se,$[1]+Kt],[ut[0]+Se,ut[1]+Kt],[ut[0]-Se,ut[1]-Kt],[$[0]-Se,$[1]-Kt]]))}let ve=($,ut,Mt)=>Se=>$>Se.minx-Mt&&$<Se.maxx+Mt&&ut>Se.minz-Mt&&ut<Se.maxz+Mt,it={terrain:{heightAt:($,ut)=>c.heightAt($,ut),x0:c.x0,z0:c.z0,w:(c.nx-1)*c.step,d:(c.nz-1)*c.step},groundAt:($,ut,Mt)=>{let Se=c.heightAt($,ut),Kt=d($,ut);return Kt-Se<.02?Se:Mt===void 0||Kt<=Mt+.45?Kt:Se},grid:{query:($,ut,Mt)=>le.filter(ve($,ut,Mt))},isBlocked:($,ut)=>le.find(Mt=>Mt.top&&ve($,ut,0)(Mt)&&ei($,ut,Mt.pts))||null},P=()=>Object.entries(a).filter(([$])=>!($==="\uC548\uC900\uD638"&&Xe())).map(([,$])=>{let{x:ut,z:Mt}=$.root.position;return Bi(ut-.22,ut+.22,Mt-.22,Mt+.22)}),Xt={terrain:{heightAt:()=>0,x0:-100,z0:-100,w:200,d:200},groundAt:()=>0,grid:{query:($,ut,Mt)=>em.concat(P()).filter(ve($,ut,Mt))},isBlocked:($,ut)=>Vy($,ut)?null:{top:99}},qt=rt.cols.map($=>Bi(...$)),Pe=Bi(...rt.bldCol),vt=Bi(...rt.bldOpenCol),Fe=($,ut)=>rt.rects.some(Mt=>$>=Mt[0]&&$<=Mt[1]&&ut>=Mt[2]&&ut<=Mt[3]),lt={terrain:{heightAt:($,ut)=>Q0($,ut),x0:-100,z0:-100,w:200,d:200},groundAt:($,ut)=>Q0($,ut),grid:{query:($,ut,Mt)=>qt.concat([k.bldOpen?vt:Pe]).filter(ve($,ut,Mt))},isBlocked:($,ut)=>Fe($,ut)?null:{top:99}},Q=new $0(it,{},{shadows:!1}),H=new kr(e,it),R=new kr(e,Xt),O=new kr(e,lt);Z.lockOK=()=>!k.busy&&k.card<=0&&!k.qlist;let k={t:0,zone:"out",inside:!1,stage:0,busy:null,talkT:-1,partyT:-1,card:0,toasts:[],bubble:null,auto:!1,qlist:!1,fp:!1,bldOpen:!1,bldT:-9};window.__game=k,window.__player=Q,window.__renderer=t,window.__camPos=()=>e.position,window.__T={at:We,probe:($,ut)=>{let[Mt,Se]=We($,ut);return[+c.heightAt(Mt,Se).toFixed(2),+d(Mt,Se).toFixed(2)]},ring:b,up:Math.atan2(gn[0],gn[1]),toDoor:Math.atan2(on[0],on[1]),aim:$=>{Q.heading=$,ct().yaw=$+Math.PI}};for(let $ of q.children)$.style.display="none";let ft="\uC11C\uC6B8 \uC11C\uB300\uBB38\uAD6C \uC131\uC0B0\uB85C7\uAE38 19-6 (2\uCE35)";X.querySelector(".ec-btns")||X.querySelector(".ec-body").insertAdjacentHTML("beforeend",'<div class="ec-btns"><button id="ec-copy" type="button">\uC8FC\uC18C \uBCF5\uC0AC</button><a id="ec-map" href="https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EC%84%9C%EB%8C%80%EB%AC%B8%EA%B5%AC%20%EC%84%B1%EC%82%B0%EB%A1%9C7%EA%B8%B8%2019-6" target="_blank" rel="noopener noreferrer">\uB124\uC774\uBC84 \uC9C0\uB3C4</a><button id="ec-stay" class="gold">\uACC4\uC18D \uB458\uB7EC\uBCF4\uAE30</button><button id="ec-again">\uCC98\uC74C\uBD80\uD130</button></div>'),ot("ec-copy").onclick=async()=>{let $=ot("ec-copy");try{await navigator.clipboard.writeText(ft),$.textContent="\uBCF5\uC0AC \uC644\uB8CC"}catch{let Mt=document.createRange();Mt.selectNodeContents(X.querySelector(".ec-a dd small")),getSelection().removeAllRanges(),getSelection().addRange(Mt),$.textContent="\uC8FC\uC18C\uB97C \uAE38\uAC8C \uB20C\uB7EC \uBCF5\uC0AC"}},ot("ec-stay").onclick=()=>{k.card=-1},ot("ec-again").onclick=()=>Nt();let Ct=[["\uC900\uD638\uB124 \uC0AC\uC800 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uD30C\uD2F0","\uB099\uC6D0\uAD50\uD68C \uC55E\uC5D0\uC11C \uC624\uB974\uB9C9\uC744 \uC62C\uB77C \uC548\uC900\uD638 \uC0AC\uC800\uB85C"],["\uC900\uD638\uB124 \uCCA0\uBB38 \uC5F4\uAE30","\uD3B8\uC9D1\uC0F5 \uC606 \uB3CC\uACC4\uB2E8\uC744 \uC62C\uB77C \uAC80\uC740 \uCCA0\uBB38 \uC55E\uC5D0\uC11C F"],["\uAC74\uBB3C \uD604\uAD00 \uC5F4\uAE30","\uC790\uC804\uAC70 \uC606 \uD770 \uD604\uAD00\uBB38 \uBC88\uD638\uD0A4 \uC55E\uC5D0\uC11C F"],["2\uCE35 \uC900\uD638\uB124 \uC9D1\uC73C\uB85C","\uACC4\uB2E8\uC73C\uB85C 2\uCE35\uC5D0 \uC62C\uB77C 201\uD638 \uBB38 \uC55E\uC5D0\uC11C F"],["\uC548\uC900\uD638\uC5D0\uAC8C \uC778\uC0AC\uD558\uAE30","\uBCF5\uB3C4\uC5D0\uC11C \uAE30\uB2E4\uB9AC\uB294 \uC548\uC900\uD638\uC5D0\uAC8C \uAC00\uC11C F"],["\uBC292 \uD30C\uD2F0\uC5D0 \uD569\uB958\uD558\uAE30","\uC548\uC900\uD638\uB97C \uB530\uB77C \uC67C\uCABD \uC704 \uBC292\uB85C"],["\uD30C\uD2F0 \uC785\uC7A5 \uC644\uB8CC","\uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4!"]],et={HOME:0,GATE:1,BLD:2,UP:3,HELLO:4,PARTY:5,DONE:6},ct=()=>k.zone==="in"?R:k.zone==="lobby"?O:H;function Pt($){k.auto&&$!==k.stage&&Ae(!1,"",!0),k.stage=$,gt.style.opacity=1,ot("q-title").textContent=Ct[$][0],ot("q-desc").textContent=Ct[$][1],gt.classList.toggle("done",$===et.DONE),te.querySelector("ol").innerHTML=Ct.slice(0,et.DONE).map(([ut,Mt],Se)=>`<li class="${Se<$?"ok":Se===$?"now":""}"><b>${ut}</b><span>${Mt}</span></li>`).join("")}function N($,ut,Mt="",Se=2.4){let Kt=document.createElement("div");Kt.className="toast deco "+Mt,Kt.innerHTML=`${Fy}${$?`<div class="t-k">${$}</div>`:""}<div class="t-m">${ut}</div>`,q.appendChild(Kt),k.toasts.push({el:Kt,t0:k.t,d:Se})}function pt($,ut,Mt){k.zone="lobby",k.inside=!1,Q.world=lt,Q.ch=i,Q.obj=i.root,Q.radius=.25,rt.scene.add(i.root),Q.vy=0,Q.speed=0,Q.onGround=!0,Q.place($,ut,Mt),O.yaw=Mt+Math.PI,O.cur=2,O.target.set($,Q.pos.y+1.6,ut)}function at($,ut,Mt){k.zone="out",k.inside=!1,Q.world=it,Q.ch=i,Q.obj=i.root,Q.radius=.38,s.add(i.root),Q.vy=0,Q.speed=0,Q.onGround=!0,Q.place($,ut,Mt),H.yaw=Mt+Math.PI,H.cur=H.dist,H.target.set($,Q.pos.y+1.6,ut)}function Nt(){for(let Kt of k.toasts)Kt.el.remove();Object.assign(k,{t:0,busy:null,talkT:-1,partyT:-1,card:0,toasts:[],bubble:null,started:!1,qlist:!1}),Ae(!1,"",!0);let[$,ut]=g[0],[Mt,Se]=g[1];at($,ut,Math.atan2(Mt-$,Se-ut)),u.leaf.rotation.y=0,u.doorLight.intensity=0,k.bldOpen=!1,k.bldT=-9,rt.bldLeaf.rotation.y=0,rt.aptLeaf.rotation.y=-Math.PI/2,rt.doorLight.intensity=0;for(let[Kt,T]of Object.entries(a)){let[V,St]=o.spots[Kt];T.root.position.set(V,0,St)}k.fp&&Qs(!1),Pt(0),Z.enabled=!0}function It($,ut,Mt){let Se={s:0,d:1e9};for(let Kt=1;Kt<g.length&&y[Kt-1]<Mt;Kt++){let T=g[Kt-1],V=g[Kt],St=V[0]-T[0],Ut=V[1]-T[1],we=St*St+Ut*Ut,Vt=eh((($-T[0])*St+(ut-T[1])*Ut)/(we||1)),Le=Math.hypot($-T[0]-St*Vt,ut-T[1]-Ut*Vt);Le<Se.d&&(Se={s:Math.min(Mt,y[Kt-1]+Math.sqrt(we)*Vt),d:Le})}return Se}let Lt=()=>{let{x:$,z:ut}=Q.pos;if(k.zone==="out"){let Mt=k.stage===0?w:M,Se=It($,ut,Mt),Kt=[[$,ut]];for(let T=Se.s+.5;T<Mt;T+=.5)Kt.push(v(T));return Kt.push(v(Mt)),k.stage>=et.GATE&&Kt.push([u.doorPos.x-on[0]*.5,u.doorPos.z-on[1]*.5]),Kt}return k.zone==="lobby"?k.stage===et.BLD?ce($,ut,rt.pathBld):k.stage===et.UP?ce($,ut,rt.pathBld.concat(rt.pathUp.slice(1))):null:k.stage===et.HELLO?[[$,ut],[a.\uC548\uC900\uD638.root.position.x,a.\uC548\uC900\uD638.root.position.z]]:k.stage===et.PARTY?[[$,ut],...ut<-2.85?J1.slice(1):J1]:null};function ce($,ut,Mt){let Se=0,Kt=1e9;for(let T=1;T<Mt.length;T++){let V=Mt[T-1],St=Mt[T],Ut=St[0]-V[0],we=St[1]-V[1],Vt=eh((($-V[0])*Ut+(ut-V[1])*we)/(Ut*Ut+we*we||1)),Le=Math.hypot($-V[0]-Ut*Vt,ut-V[1]-we*Vt);Le<Kt&&(Kt=Le,Se=T)}return[[$,ut],...Mt.slice(Se)]}function Ae($=!k.auto,ut="",Mt=!1){$&&!Lt()&&(N("","\u{1F9ED} \uB530\uB77C\uAC08 \uAE38\uC774 \uC5C6\uC5B4\uC694","mini",2.2),$=!1),$!==k.auto&&(k.auto=$,Q.auto=null,Mt||N("",$?"\u{1F9ED} \uB178\uB780 \uAE38 \uC790\uB3D9 \uB530\uB77C\uAC00\uAE30 \uCF2C \xB7 \uB6F0\uC5B4\uC11C \uAC00\uC694 \xB7 G \uB85C \uB044\uAE30":`\u{1F9ED} \uC790\uB3D9 \uB530\uB77C\uAC00\uAE30 \uB054${ut?` (${ut})`:""}`,"mini",2.2))}function yt(){let $=Z.move(),ut=Lt();if(Z.enabled&&Math.hypot($.x,$.y)>.3)return Ae(!1,"\uC9C1\uC811 \uC6C0\uC9C1\uC784");if(!ut)return Ae(!1,"\uAE38 \uC548\uB0B4\uAC00 \uB05D\uB0A8");let{x:Mt,z:Se}=Q.pos,Kt=ut[ut.length-1];if(Math.hypot(Kt[0]-Mt,Kt[1]-Se)<(k.inside?k.stage===et.HELLO?1.3:.9:.6))return Q.auto=null,k.zone==="lobby"&&(k.turn=k.stage===et.UP?Math.PI/2:Math.PI),Ae(!1,"\uB3C4\uCC29");let T=k.zone!=="out"?1:1.6,V=Mt,St=Se;for(let we=1;we<ut.length&&T>0;we++){let Vt=Math.hypot(ut[we][0]-V,ut[we][1]-St);Vt>=T?(V+=(ut[we][0]-V)*T/Vt,St+=(ut[we][1]-St)*T/Vt,T=0):(T-=Vt,V=ut[we][0],St=ut[we][1])}let Ut=(Math.hypot(V-Mt,St-Se)||1)/Rt;Q.auto=[(V-Mt)/Ut,(St-Se)/Ut]}function se($){k.busy={kind:$,t0:k.t,swapped:!1},Q.speed=0,Z.enabled=!1,Z.locked&&document.exitPointerLock(),Ae(!1,"",!0)}function Ne(){let $=k.busy;if(!$){xt.style.opacity=0;return}let ut=k.t-$.t0;if($.kind==="gate"&&!$.swapped&&(u.leaf.rotation.y=1.45*ts(0,.5,ut),u.doorLight.intensity=30*ts(0,.4,ut)),$.kind==="apt"&&!$.swapped&&(rt.aptLeaf.rotation.y=-Math.PI/2+1.2*ts(0,.5,ut),rt.doorLight.intensity=22*ts(0,.4,ut)),xt.style.opacity=ts(.3,.8,ut)*(1-ts(.85,1.35,ut)),ut>=.8&&!$.swapped)if($.swapped=!0,$.kind==="gate")pt(...rt.entry),k.stage<et.BLD&&(Pt(et.BLD),N("NEW QUEST",Ct[et.BLD][0],"quest")),k.fpOut=k.fp,k.fp||Qs(!0),u.leaf.rotation.y=0,u.doorLight.intensity=0;else if($.kind==="apt"){k.zone="in",k.inside=!0,Q.world=Xt,Q.ch=r,Q.obj=r.root,Q.radius=.25,Q.vy=0,Q.speed=0,Q.onGround=!0;let Mt=Math.atan2(-.35,-1.45);Q.place(-.85,-.55,Mt),R.yaw=Mt+Math.PI,R.cur=2,R.target.set(-.85,1.6,-.55),k.stage<et.HELLO&&(Pt(et.HELLO),N("NEW QUEST",Ct[et.HELLO][0],"quest")),rt.aptLeaf.rotation.y=-Math.PI/2,rt.doorLight.intensity=0}else if($.kind==="outApt")pt(...rt.aptBack);else{let[Mt,Se]=We(zt.x,bn.n);at(Mt,Se,Math.atan2(-on[0],-on[1])),k.fp!==!!k.fpOut&&Qs(!!k.fpOut)}ut>1.35&&(k.busy=null,Z.enabled=!0)}function jt(){k.bldOpen=!0,k.bldT=k.t,N("","\u{1F513} \uC090\uBE45 \xB7 \uD604\uAD00\uBB38\uC774 \uC5F4\uB838\uC5B4\uC694","mini",2),k.stage<et.UP&&(Pt(et.UP),N("NEW QUEST",Ct[et.UP][0],"quest"))}let Xe=()=>k.talkT>=0&&k.t>k.talkT+2.2&&k.t<k.talkT+5;function xn($,ut,Mt,Se){let Kt=[0];for(let en=1;en<$.length;en++)Kt.push(Kt[en-1]+Math.hypot($[en][0]-$[en-1][0],$[en][1]-$[en-1][1]));let T=Kt[Kt.length-1],V=eh((Se-ut)/(Mt-ut)),St=V*V*(3-2*V)*T,Ut=1;for(;Ut<Kt.length-1&&Kt[Ut]<St;)Ut++;let we=$[Ut-1],Vt=$[Ut],Le=(St-Kt[Ut-1])/(Kt[Ut]-Kt[Ut-1]||1);return{x:we[0]+(Vt[0]-we[0])*Le,z:we[1]+(Vt[1]-we[1])*Le,yaw:Math.atan2(Vt[0]-we[0],Vt[1]-we[1]),speed:6*V*(1-V)*T/(Mt-ut),moving:Se>ut&&Se<Mt}}let cs=new Map;function Qs($){k.fp=$;for(let ut of[H,R,O])$?(cs.set(ut,ut.pitch),ut.pitch=.05,ut.minPitch=-1.1):(ut.minPitch=-.15,ut.pitch=cs.get(ut)??.32);$||(i.root.visible=r.root.visible=!0),N("",$?"\u{1F441} 1\uC778\uCE6D \uC2DC\uC810 \xB7 V \uB85C \uB3CC\uC544\uAC00\uAE30":"\u{1F441} 3\uC778\uCE6D \uC2DC\uC810","mini",1.8)}let As=new C;function ko($,ut){if(k.auto&&Q.auto){let Mt=Math.atan2(Math.sin(Q.heading+Math.PI-$.yaw),Math.cos(Q.heading+Math.PI-$.yaw));$.yaw+=Mt*Math.min(1,ut*4)}As.set(Math.sin($.yaw)*Math.cos($.pitch),Math.sin($.pitch),Math.cos($.yaw)*Math.cos($.pitch)),e.position.set(Q.pos.x,Q.pos.y+1.55,Q.pos.z),e.lookAt(e.position.x-As.x,e.position.y-As.y,e.position.z-As.z),Q.obj.visible=!1}let Hs=($,ut,Mt,Se=1)=>{let T=Math.atan2(ut-$.root.position.x,Mt-$.root.position.z)-$.root.rotation.y;T=Math.atan2(Math.sin(T),Math.cos(T)),$.root.rotation.y+=T*Se},fo=performance.now();function ds($){let ut=Math.min(.05,($-fo)/1e3);fo=$,k.t+=ut;let Mt=k.t;Z.enabled&&k.card<=0&&((Z.consume("g")||Z.consume("\u314E"))&&Ae(),(Z.consume("q")||Z.consume("\u3142"))&&(k.qlist=!k.qlist),(Z.consume("m")||Z.consume("\u3161"))&&Wt.classList.toggle("big"),(Z.consume("v")||Z.consume("\u314D"))&&Qs(!k.fp)),Z.consume("escape")&&(k.qlist=!1,Wt.classList.remove("big")),k.qlist&&Z.locked&&document.exitPointerLock(),te.classList.toggle("hidden",!k.qlist),k.auto&&yt();let Se=ct();Q.update(ut,Z,Se.moveYaw),Ne();let{x:Kt,z:T}=Q.pos,V=null;if(k.zone==="out"){let Vt=k.stage===0?w:M,Le=It(Kt,T,Vt);if(p.mesh.visible=Mt>2.4,p.mesh.visible){let nt=Array.from({length:Math.ceil((Vt-Le.s)/1.5)+1},(tt,Ft)=>v(Math.min(Vt,Le.s+1.2+Ft*1.5)));Le.d>2&&nt.unshift([Kt,T]);let j=`${Le.s.toFixed(1)}|${Le.d>2?`${Kt.toFixed(1)},${T.toFixed(1)}`:""}|${Vt}`;j!==k.lineKey&&(k.lineKey=j,p.set(nt)),p.tex.offset.y=-Mt*1.4}let en=Math.sin(Mt*1e3/300);x.visible=k.stage===0,x.material.opacity=.62+en*.18,x.scale.setScalar(1+en*.04);let kn=Math.hypot(b[0]-Kt,b[1]-T);m.visible=k.stage===0&&kn>2.5,m.material.opacity=(.22+en*.08)*Math.min(1,Math.max(.4,(kn-2.5)/30)),k.stage===et.HOME&&kn<2&&(Pt(et.GATE),N("QUEST COMPLETE","\uC900\uD638\uB124 \uC0AC\uC800 \uB3C4\uCC29","done")),k.stage===0?(Y.style.display="",Dt(Y,`\uB0A8\uC740 \uAC70\uB9AC <b class="gold-text">${Math.round(Math.max(0,w-Le.s)+Math.max(0,Le.d-1.5))}m</b> \xB7 \uC624\uB974\uB9C9`,!0)):Y.style.display="none";let A=Q.pos.y>u.H2-.4;!k.busy&&A&&Math.hypot(u.doorPos.x-Kt,u.doorPos.z-T)<1.3&&(V="\uCCA0\uBB38 \uC5F4\uACE0 \uB4E4\uC5B4\uAC00\uAE30",Z.consume("f")&&se("gate")),H.update(ut,Z,Q.pos),k.fp&&ko(H,ut),e.fov!==Qt()&&(e.fov=Qt(),e.updateProjectionMatrix());let D=`${Kt.toFixed(1)}|${T.toFixed(1)}|${Q.heading.toFixed(2)}|${k.stage}`;D!==k.miniKey&&(k.miniKey=D,B(Kt,T,Q.heading,k.stage===0?Le.s:w)),Dt(K,kn<14||A?"\uC548\uC900\uD638 \uC0AC\uC800":"\uC5F0\uD76C\uB3D9 \uC131\uC0B0\uB85C7\uAE38"),E.material.uniforms.uT.value=Mt,E.material.uniforms.uCenter.value.copy(e.position),E.material.uniforms.uSize.value=t.domElement.height/(2*Math.tan(Ko.degToRad(e.fov/2))),S.material.uniforms.uT.value=Mt,I.material.uniforms.uT.value=Mt,z.position.copy(e.position).add(new C(0,1,0))}else if(k.zone==="lobby"){let Vt=Q.pos.y;if(rt.bldLeaf.rotation.y=k.bldOpen?1.45*ts(k.bldT,k.bldT+.6,Mt):0,k.turn!==void 0){let kn=Math.atan2(Math.sin(k.turn-Q.heading),Math.cos(k.turn-Q.heading));Math.abs(kn)<.02||Math.hypot(Z.move().x,Z.move().y)>.3?k.turn=void 0:(Q.heading+=kn*Math.min(1,ut*6),O.yaw=Q.heading+Math.PI)}if(!k.busy){let kn=Math.hypot(rt.bldPt[0]-Kt,rt.bldPt[1]-T),A=Math.hypot(rt.aptPt[0]-Kt,rt.aptPt[1]-T),D=Math.hypot(rt.gatePt[0]-Kt,rt.gatePt[1]-T);!k.bldOpen&&T>0&&kn<1.1?(V="\uD604\uAD00 \uBC88\uD638\uD0A4 \uB204\uB974\uAE30",Z.consume("f")&&jt()):Vt>2.4&&A<1?(V="\uC900\uD638\uB124 \uC9D1 \uB4E4\uC5B4\uAC00\uAE30",Z.consume("f")&&se("apt")):D<.9&&(V="\uBC16\uC73C\uB85C \uB098\uAC00\uAE30",Z.consume("f")&&se("outLob"))}O.update(ut,Z,Q.pos);let Le=$1(e.position.x,e.position.z)-.15;if(e.position.y>Le){let kn=(Le-O.target.y)/(e.position.y-O.target.y);e.position.lerpVectors(O.target,e.position,Math.max(.15,kn)),e.lookAt(O.target)}k.fp&&ko(O,ut),e.fov!==Qt()&&(e.fov=Qt(),e.updateProjectionMatrix());let en=`lob|${Q.heading.toFixed(2)}`;en!==k.miniKey&&(k.miniKey=en,B(u.doorPos.x,u.doorPos.z,Q.heading,w)),Y.style.display="none",Dt(K,rt.where(Kt,T,Vt)),rt.update(Mt)}else{let Vt=a.\uC548\uC900\uD638;if(k.talkT<0)Vt.root.position.set(Eu[0][0],0,Eu[0][1]),Hs(Vt,Kt,T,Math.min(1,ut*6)),si(Vt,Mt,Math.hypot(Vt.root.position.x-Kt,Vt.root.position.z-T)<4?.55:0,0);else{let D=xn(Eu,k.talkT+2.2,k.talkT+5,Mt);Vt.root.position.set(D.x,0,D.z),D.moving?(Vt.root.rotation.y=D.yaw,Vt.phase=Mt*7,fl(Vt,D.speed,0)):(Hs(Vt,Kt,T,Math.min(1,ut*5)),si(Vt,Mt,k.partyT>=0?ts(k.partyT,k.partyT+.4,Mt)*.9:0,0))}for(let D of["\uC815\uC1A1\uC724","\uCC44\uBA85\uC11D"]){let nt=a[D];k.partyT>=0?(Hs(nt,Kt,T,Math.min(1,ut*5)),si(nt,Mt,ts(k.partyT,k.partyT+.4,Mt)*.9,l[D])):(ul(nt,Mt,l[D]),th(Kt,T)&&Hs(nt,Kt,T,Math.min(1,ut*3)))}let Le=Math.hypot(Vt.root.position.x-Kt,Vt.root.position.z-T);if(!k.busy&&k.stage===et.HELLO&&Le<1.6&&(V="\uC548\uC900\uD638\uC5D0\uAC8C \uC778\uC0AC\uD558\uAE30",Z.consume("f")&&(k.talkT=Mt,k.bubble={who:"\uC548\uC900\uD638",text:"\uC654\uB0D0!! \uC220 \uD55C \uBCD1\uC774\uB791 \uC560\uC7A5\uD488\uC740?",t0:Mt,d:2.4},Pt(et.PARTY))),!k.busy&&!V&&T>-.85&&Kt>-1.5&&Kt<-.3&&(V="\uBCF5\uB3C4\uB85C \uB098\uAC00\uAE30",Z.consume("f")&&se("outApt")),k.stage===et.PARTY&&th(Kt,T)&&k.partyT<0&&(k.partyT=Mt,Pt(et.DONE),N("QUEST COMPLETE","\uD30C\uD2F0 \uC785\uC7A5","done",2.4),k.bubble={who:"\uC815\uC1A1\uC724",text:"\uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \u{1F384}",t0:Mt+.6,d:2.2}),k.partyT>=0&&k.card===0&&Mt>k.partyT+3.2&&(k.card=1,Z.locked&&document.exitPointerLock(),Z.enabled=!1),R.update(ut,Z,Q.pos),e.position.y>2.3){let D=(2.3-R.target.y)/(e.position.y-R.target.y);e.position.lerpVectors(R.target,e.position,Math.max(.15,D)),e.lookAt(R.target)}k.fp&&ko(R,ut),e.fov!==Qt()&&(e.fov=Qt(),e.updateProjectionMatrix());let[en,kn]=[u.doorPos.x,u.doorPos.z],A=`in|${Q.heading.toFixed(2)}`;A!==k.miniKey&&(k.miniKey=A,B(en,kn,Q.heading,w)),Y.style.display="none",Dt(K,th(Kt,T)?"\uBC292 \xB7 \uD30C\uD2F0 \uBC29":Kt>.2&&T<-2.85?"\uBC291":Kt>1.9?"\uBD80\uC5CC":Kt<-2.5?"\uD654\uC7A5\uC2E4":"\uC548\uC900\uD638 \uC0AC\uC800 \xB7 \uBCF5\uB3C4"),o.update(Mt)}e.updateMatrixWorld();for(let[Vt,Le]of Object.entries(a)){let en=Math.hypot(Le.root.position.x-Kt,Le.root.position.z-T);F(Le.root.position,2.25,G[Vt],k.inside&&k.card<=0&&(Vt==="\uC548\uC900\uD638"||th(Kt,T)||en<3.5))}let St=k.bubble&&Mt>=k.bubble.t0&&Mt<k.bubble.t0+k.bubble.d?k.bubble:null;St&&k.inside?(L.textContent=St.text,L.classList.add("on"),F(a[St.who].root.position,2.62,L,!0)):(L.classList.remove("on"),L.style.opacity=0),U.style.opacity=ts(1.8,2.4,Mt)*(k.card>0?0:1),J.classList.add("hidden"),Mt>2.6&&!k.started&&(k.started=!0,N("LOCATION","\uC5F0\uD76C\uB3D9 \xB7 \uB099\uC6D0\uAD50\uD68C \uC55E"),N("NEW QUEST",Ct[0][0],"quest",2.8)),kt.style.opacity=_t?ts(2.4,2.9,Mt)*(1-ts(12,13,Mt)):0,Ee.classList.toggle("off",k.card>0||k.qlist||!!k.busy);let Ut=1138+Math.floor(Mt/20);Dt(st,`${String(Math.floor(Ut/60)%24).padStart(2,"0")}:${String(Ut%60).padStart(2,"0")}`),ht.classList.toggle("hidden",!V),V&&Dt(ot("prompt-t"),V),ht.classList.toggle("press",Z.keys.has("f"));for(let Vt of k.toasts){let Le=ts(Vt.t0,Vt.t0+.25,Mt)*(1-ts(Vt.t0+Vt.d-.35,Vt.t0+Vt.d,Mt));Vt.el.style.opacity=Le,Vt.el.style.transform=`translateY(${(1-ts(Vt.t0,Vt.t0+.3,Mt))*14}px)`,Mt>Vt.t0+Vt.d&&Vt.el.remove()}k.toasts=k.toasts.filter(Vt=>Mt<=Vt.t0+Vt.d),k.card>0&&(k.card=Math.min(1.8,k.card+ut)),k.card<0&&!Z.enabled&&!k.busy&&(Z.enabled=!0);let we=k.card>0?ts(1,1.8,k.card):0;X.classList.toggle("hidden",we<=.001),X.style.opacity=we,X.querySelector(".ec-card").style.transform=`translateY(${(1-we)*40}px)`,Z.endFrame(),t.render(k.zone==="in"?o.scene:k.zone==="lobby"?rt.scene:s,e),requestAnimationFrame(ds)}Nt(),Et.loop=!0,Et.volume=.55,Et.currentTime=0,Et.play().catch(()=>{}),requestAnimationFrame($=>{fo=$,ds($)})}var an=n=>document.getElementById(n),gl=new URLSearchParams(location.search),Tu=30.4,El=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Qe=(n,t,e)=>{let s=El((e-n)/(t-n));return s*s*(3-2*s)},dl=(n,t,e)=>n+(t-n)*e,qy=an("scene"),ho=new M0({canvas:qy,antialias:!0,preserveDrawingBuffer:gl.has("noauto")}),xl=540,lh=960,zu=()=>Math.min(innerWidth/540,innerHeight/960);function jy(n,t,e,s){xl=n,lh=t;let o=an("stage");o.style.width=`${n}px`,o.style.height=`${t}px`,document.documentElement.style.setProperty("--k",e),ho.setPixelRatio(s),ho.setSize(n,t,!1),_n.aspect=n/t,_n.updateProjectionMatrix()}ho.setPixelRatio(+(gl.get("dpr")||Math.min(2.5,(devicePixelRatio||1)*zu())));ho.setSize(xl,lh,!1);ho.outputColorSpace=re;ho.toneMapping=ka;ho.toneMappingExposure=1.15;var _e=new wo,_n=new jn(58,xl/lh,.1,2500);_e.fog=new fa("#232533",.014);var rm=E1(),Xr=rm.material.uniforms;Xr.top.value.set("#0a1022");Xr.horizon.value.set("#3a3548");Xr.bottom.value.set("#1b2032");Xr.sunDir.value.set(.3,-.4,.2).normalize();Xr.cloud.value=.92;Xr.stars.value=0;_e.add(rm);_e.add(new So("#7a84a6","#4a4048",.55));var am=new Ia("#a9b9ff",.45);am.position.set(-40,80,-30);_e.add(am);await Promise.all(["700 40px Cinzel","800 40px Hahmlet","600 20px Hahmlet"].map(n=>document.fonts.load(n))).catch(()=>{});var Yr=await fetch("./xmas/scene.json").then(n=>n.json()),An=new G0(Yr.terrain),$y=Yr.meta.church_front;{let{x0:n,z0:t,step:e,nx:s,nz:o}=An,i=2,r=Math.floor((s-1)*e/i)+1,a=Math.floor((o-1)*e/i)+1,l=new Float32Array(r*a*3),c=new Float32Array(r*a*3),h=[],f=hn(7),d=new Gt("#dde4ee"),u=new Gt("#7d7f7c");for(let x=0;x<a;x++)for(let m=0;m<r;m++){let g=n+m*i,y=t+x*i,w=x*r+m;l[w*3]=g,l[w*3+1]=An.heightAt(g,y)-.02,l[w*3+2]=y;let M=d.clone().lerp(u,.04+f()*.1);c.set([M.r,M.g,M.b],w*3)}for(let x=0;x<a-1;x++)for(let m=0;m<r-1;m++){let g=x*r+m;h.push(g,g+r,g+1,g+1,g+r,g+r+1)}let p=new ne;p.setAttribute("position",new Ce(l,3)),p.setAttribute("color",new Ce(c,3)),p.setIndex(h),p.computeVertexNormals(),_e.add(new _(p,new Ot({vertexColors:!0,roughness:.95})))}var lm=b1({roads:Yr.roads},An);_e.add(lm);{let n=lm.children.find(t=>t.material?.roughness===.8);_e.add(new _(ti(cu,2.8,An,.09),n.material))}var Gr=Yr.buildings.find(n=>n.church);Gr&&Object.assign(Gr,{floors:2,fh:3.6,spec:"stucco"});for(let n of lu)n.home&&(n.spec="villaCShop");var Pu=Yr.buildings.concat(lu),ch=v1(Pu,An,{night:1.25});_e.add(ch.group);var vu=ch.info.find(n=>n.b.home),vn=B1(An,vu);_e.add(vn.group);var js=[],ri=[0,0,0],ah=[0,0],ai=[1,0];if(Gr){let n=ch.info.find(u=>u.b===Gr),t=Gr.pts[1],e=Gr.pts[2],s=[(t[0]+e[0])/2,(t[1]+e[1])/2],o=Math.hypot(e[0]-t[0],e[1]-t[1]),i=[(e[1]-t[1])/o,-(e[0]-t[0])/o];ah=s,ai=i;let r=Math.atan2(i[0],i[1]),a=C1(3.6);a.group.position.set(s[0]-i[0]*1,n.top+.1,s[1]-i[1]*1),a.group.rotation.y=r,_e.add(a.group),js.push({obj:a.group,glows:a.glows});let l=new sn("#ff3a3a",30,30,2);l.position.set(s[0]+i[0]*1.5,n.top+2,s[1]+i[1]*1.5),_e.add(l),ri=[s[0]-i[0]*1,n.top+2,s[1]-i[1]*1];let c=document.createElement("canvas");c.width=640,c.height=160;let h=c.getContext("2d");h.fillStyle="#16264d",h.fillRect(0,0,640,160),h.strokeStyle="#f3efe6",h.lineWidth=6,h.strokeRect(10,10,620,140),h.fillStyle="#ffffff",h.font='800 92px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',h.textAlign="center",h.textBaseline="middle",h.fillText("\u271D \uB099\uC6D0\uAD50\uD68C",320,84);let f=new be(c);f.colorSpace=re;let d=new _(new ue(4.4,1.1),new me({map:f}));d.position.set(s[0]+i[0]*.08,n.base+4.9,s[1]+i[1]*.08),d.rotation.y=r,_e.add(d)}{let n=document.createElement("canvas");n.width=512,n.height=96;let t=n.getContext("2d");t.fillStyle="#f3efe6",t.fillRect(0,0,512,96),t.fillStyle="#1c1c1c",t.font='600 50px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("REFLECTION STORE",256,50);let e=new be(n);e.colorSpace=re;let s=new _(new W(3,.56,.12),[0,0,0,0,new me({map:e}),new Ot({color:"#333"})].map((a,l)=>a||new Ot({color:"#2c2c2c"}))),[o,i]=We(6.45,.25);s.position.set(o,vu.base+2.55,i),s.rotation.y=Math.atan2(-gn[0],-gn[1]),_e.add(s);let r=new sn("#fff0d8",6,6,2);r.position.set(o-gn[0]*.8,vu.base+2.2,i-gn[1]*.8),_e.add(r)}var lo=[];for(let n of[-6,9,28]){let[t,e]=We(n,.6),s=_1(t,An.heightAt(t,e),e,W0+Math.PI/2);_e.add(s.group),lo.push(s)}for(let n=0;n<lo.length-1;n++)_e.add(ru(lo[n].top,lo[n+1].top,.6)),_e.add(ru(lo[n].mid,lo[n+1].mid,.8));for(let n of lo){let t=new sn("#ffc77f",120,30,2);t.position.copy(n.lamp).add(new C(0,-.3,0)),_e.add(t),js.push({obj:_e,glows:[{p:[n.lamp.x,n.lamp.y-.05,n.lamp.z],c:"#ffe3b0",ph:0}]})}{let[n,t]=We(5.5,11.2),e=An.heightAt(n,t)+3.3,s=new sn("#ffd29a",40,14,2);s.position.set(n,e,t),_e.add(s),js.push({obj:_e,glows:[{p:[n,e,t],c:"#ffe3b0",ph:0}]})}var Fi=(()=>{let n=[-58.4,37.9],t=[-12.7,2],e=Math.hypot(t[0]-n[0],t[1]-n[1]),s=[(t[0]-n[0])/e,(t[1]-n[1])/e],o=[s[1],-s[0]],i=([c,h])=>(c-n[0])*s[0]+(h-n[1])*s[1],r=c=>[n[0]+s[0]*c+o[0]*1.2,n[1]+s[1]*c+o[1]*1.2],a=i($y),l=i([-18.6,3.6]);return[r(a),r(a+(l-a)/3),r(a+(l-a)*2/3),r(l)]})();_e.add(new _(ti([...Fi,Pr,We(zt.x,zt.n0)],ol,An,.1,.6),il()));var Iu=[];{let n=[-50.5,22],t=[-17,-3.5],e=[t[0]-n[0],t[1]-n[1]],s=Math.hypot(...e),o=[-e[1]/s,e[0]/s],i=[];for(let r=0;r<=10;r++)i.push([n[0]+e[0]*r/10-o[0]*6.5,n[1]+e[1]*r/10-o[1]*6.5]);_e.add(A1(i,An,3.2)),Iu.push(i[0],i[10])}for(let[n,t,e]of[[-18,-1.4,"#2b3340"],[22,-1.4,"#7c8792"]]){let[s,o]=We(n,t),i=H1(e);i.position.set(s,An.heightAt(s,o),o),i.rotation.y=W0,_e.add(i)}{let n=hn(31),t=[],e=[],s=[],o=(l,c)=>Pu.some(h=>ei(l,c,h.pts)),i=We(0,0),r=0;for(let l=0;l<2400&&r<260;l++){let c=-10+n()*140,h=-110+n()*110;if((c-i[0])*gn[0]+(h-i[1])*gn[1]<14||o(c,h)||c<30&&h>-20)continue;let d=An.heightAt(c,h),u=5+n()*6,p=1.4+n()*1.2;t.push(new Tt(.15,.22,u*.4,6).translate(c,d+u*.2,h)),e.push(new cn(p,u*.75,8).translate(c,d+u*.62,h)),s.push(new cn(p*.7,u*.28,8).translate(c,d+u*.86,h)),r++}let{mergeGeometries:a}=await Promise.resolve().then(()=>(Ge(),$p));_e.add(new _(a(t),new Ot({color:"#4b3a2c",roughness:.9}))),_e.add(new _(a(e),new Ot({color:"#23402f",roughness:.9}))),_e.add(new _(a(s),new Ot({color:"#e6ecf3",roughness:.95})))}{let n=[Fi[Fi.length-1],Pr];for(let p=0;p<n.length-1;p++){let[x,m]=n[p],[g,y]=n[p+1],w=[g-x,y-m],M=Math.hypot(...w),b=[-w[1]/M,w[0]/M],v=1.9,E=new C(x+b[0]*v,An.heightAt(x,m)+3.4,m+b[1]*v),S=new C(g-b[0]*v,An.heightAt(g,y)+3.4,y-b[1]*v),I=Ys(E,S,{n:18,sag:.35,colors:[Ie.warm,Ie.warm,Ie.gold]});_e.add(I.group),js.push({obj:_e,glows:I.glows})}for(let p=0;p<lo.length-1;p++){let x=lo[p].mid.clone().add(new C(0,-.9,0)),m=lo[p+1].mid.clone().add(new C(0,-.9,0)),g=Ys(x,m,{n:30,sag:1,colors:[Ie.red,Ie.gold,Ie.green,Ie.blue]});_e.add(g.group),js.push({obj:_e,glows:g.glows})}let[t,e,s,o]=vn.rail;for(let[p,x,m]of[[t,e,26],[s,o,8]]){let g=Ys(p.clone().add(new C(0,.05,0)),x.clone().add(new C(0,.05,0)),{n:m,sag:.08,colors:[Ie.red,Ie.green,Ie.gold,Ie.warm]});_e.add(g.group),js.push({obj:_e,glows:g.glows})}let i=zi(.22);i.group.position.set(vn.leafW/2,1.2,.06),vn.leaf.add(i.group),js.push({obj:i.group,glows:i.glows});let[r,a]=We(zt.s0-1.7,3.4),l=ni(2.4,{seed:3});l.group.position.set(r,vn.lotY-.05,a),_e.add(l.group),js.push({obj:l.group,glows:l.glows});let c=new sn("#ffd29a",26,16,2);c.position.copy(vn.lamp),_e.add(c),js.push({obj:_e,glows:[{p:[vn.lamp.x,vn.lamp.y+.16,vn.lamp.z],c:"#ffe2b0",ph:0,big:!0}]});let[h,f]=We(-4,.4),d=U0(1);d.position.set(h,An.heightAt(h,f),f),d.rotation.y=W0+.6,_e.add(d);let u=new sn("#ffcf94",0,7,2);u.position.copy(vn.doorPos).add(new C(-on[0]*.8,1.6,-on[1]*.8)),_e.add(u),vn.doorLight=u}var hh=ch.info.map(n=>({pts:n.b.pts,top:n.top,box:n.b.pts.reduce((t,e)=>[Math.min(t[0],e[0]),Math.min(t[1],e[1]),Math.max(t[2],e[0]),Math.max(t[3],e[1])],[1e9,1e9,-1e9,-1e9])}));{let n=I1(_e,An,{road:Fi,alley:[Fi[Fi.length-1],Pr],solids:hh,hoard:Iu,skip:[[...We(-4,.4),1.2],[...Pr,2.3]]});js.push({obj:_e,glows:n.glows}),ml=O0(n.small,.2,1),ml.material.uniforms.uTw.value=.35,_e.add(ml)}var ml;for(let n of vn.cols)hh.push({pts:n.pts,top:n.top,box:n.pts.reduce((t,e)=>[Math.min(t[0],e[0]),Math.min(t[1],e[1]),Math.max(t[2],e[0]),Math.max(t[3],e[1])],[1e9,1e9,-1e9,-1e9])});var Lu=zr(js,.55,{twinkle:.3});_e.add(Lu);var Vr=S1(16e3,{x:60,y:30,z:60});Vr.material.uniforms.uSize.value=1;_e.add(Vr);var fh=(n,t)=>{let e=We(0,0),s=(n-e[0])*on[0]+(t-e[1])*on[1],o=(n-e[0])*gn[0]+(t-e[1])*gn[1];return k1(s,o,vn.yb)??An.heightAt(n,t)},pl=new D0(_e,{groundAt:(n,t)=>fh(n,t)},iu.main),[li,ci]=Pr,Ml=new _(new Tt(1.1,1.1,90,16,1,!0).translate(0,45,0),new me({color:"#f0c96a",transparent:!0,opacity:.32,depthWrite:!1,side:ze,blending:no,fog:!1}));Ml.position.set(li,An.heightAt(li,ci),ci);_e.add(Ml);var Gi=new _(new Xo(1.55,2.05,48).rotateX(-Math.PI/2),new me({color:"#ecc56e",transparent:!0,opacity:.7,depthWrite:!1,fog:!1,toneMapped:!1}));Gi.renderOrder=2;Gi.position.set(li,An.heightAt(li,ci)+.1,ci);_e.add(Gi);var Ks=[...Fi,[li,ci],We(zt.x,zt.n0),We(zt.x,zt.n1),We(zt.x,bn.n),We(bn.s+.3,bn.n)],ls=[0];for(let n=1;n<Ks.length;n++)ls.push(ls[n-1]+Math.hypot(Ks[n][0]-Ks[n-1][0],Ks[n][1]-Ks[n-1][1]));var ku=ls[ls.length-1],Zs=ls[Ks.length-5],sm=ls[Ks.length-3];function Ui(n){n=El(n,0,ku);let t=1;for(;t<ls.length-1&&ls[t]<n;)t++;let e=(n-ls[t-1])/(ls[t]-ls[t-1]||1),s=Ks[t-1],o=Ks[t];return[s[0]+(o[0]-s[0])*e,s[1]+(o[1]-s[1])*e]}function Su(n,t=1.6){let e=Ui(n-t*.5),s=Ui(n+t);return Math.atan2(s[0]-e[0],s[1]-e[1])}var ih=ls[Ks.length-2],ao=[[0,0],[3.2,0],[3.2+12.8*ls[4]/Zs,ls[4]],[16,Zs],[16.4,Zs],[16.4+2.8*(sm-Zs)/(ih-Zs),sm],[19.2,ih],[19.45,ih],[20,ku]],$s=ao[3][0],rh=ao[5][0],Js=ao[6][0],Dr=Js+.05,co=Js+.8,Or=25.6;function Ru(n){for(let t=1;t<ao.length;t++)if(n<=ao[t][0]){let[e,s]=ao[t-1],[o,i]=ao[t],r=(n-e)/(o-e||1),a=t===2?r<.12?r*r/.24/.94:(r-.06)/.94:r;return s+(i-s)*El(a)}return ao[ao.length-1][1]}var Ky=n=>(Ru(n+.05)-Ru(n-.05))/.1,Di=Mu();window.__guestPos=()=>Di.root.position;_e.add(Di.root);var Bu=new sn("#ffe6c8",7,14,2);_e.add(Bu);var Vi=Z1(),ii={\uC548\uC900\uD638:Z0({hairStyle:5,tilt:.45}),\uC815\uC1A1\uC724:Z0({hairStyle:0,tilt:.25}),\uCC44\uBA85\uC11D:Z0({hairStyle:0,tilt:.35})},cm={\uC548\uC900\uD638:0,\uC815\uC1A1\uC724:1.3,\uCC44\uBA85\uC11D:2.6};for(let[n,t]of Object.entries(ii)){let[e,s]=Vi.spots[n];t.root.position.set(e,0,s),t.root.rotation.y=Math.atan2(-2-e,-3-s),Vi.scene.add(t.root)}var Ur=Mu();Vi.scene.add(Ur.root);var oi=[[20,[-.75,1.95,1],[-1.35,1.1,-2.2]],[21.5,[-.45,1.9,.45],[-1.3,1.25,-2.2]],[22.6,[-.9,1.95,-.9],[-2.2,1.1,-4]],[23.6,[-1.7,1.85,-2.4],[-2.9,1,-5]],[24.3,[-1.88,1.9,-2.98],[-2.95,.95,-5.2]],[25.6,[-2,2.15,-3.2],[-3,.9,-5.35]]],Zy=new Vn(oi.map(n=>new C(...n[1]))),Jy=new Vn(oi.map(n=>new C(...n[2])));function Qy(n){for(let t=1;t<oi.length;t++)if(n<=oi[t][0])return(t-1+(n-oi[t-1][0])/(oi[t][0]-oi[t-1][0]))/(oi.length-1);return 1}function wu(n,t,e,s){let o=[0];for(let u=1;u<n.length;u++)o.push(o[u-1]+Math.hypot(n[u][0]-n[u-1][0],n[u][1]-n[u-1][1]));let i=o[o.length-1],r=El((s-t)/(e-t)),a=r*r*(3-2*r),l=a*i,c=1;for(;c<o.length-1&&o[c]<l;)c++;let h=n[c-1],f=n[c],d=(l-o[c-1])/(o[c]-o[c-1]||1);return{x:h[0]+(f[0]-h[0])*d,z:h[1]+(f[1]-h[1])*d,yaw:Math.atan2(f[0]-h[0],f[1]-h[1]),speed:6*r*(1-r)*i/(e-t),moving:s>t&&s<e}}var om=[[-.95,-.15],[-.8,-.6],[-.6,-.95]],im=[[-.6,-.95],[-1.5,-2.35],[-1.7,-3.2],[-1.9,-3.9]],nh=[[-1.2,-2],[-1.65,-2.75],[-2.15,-3.55],[-2.15,-4.95],[-2.4,-5.45]],sh=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),tw=an("labels"),Nu={};for(let n of Object.keys(ii)){let t=document.createElement("div");t.className="lbl npc",t.textContent=n,tw.appendChild(t),Nu[n]=t}var Fr=an("say"),Du=an("toasts"),hm=[{t:2.2,d:2.4,html:'<div class="t-k">LOCATION</div><div class="t-m">\uC5F0\uD76C\uB3D9 \xB7 \uB099\uC6D0\uAD50\uD68C \uC55E</div>'},{t:4,d:2.4,html:'<div class="t-k">NEW QUEST</div><div class="t-m">\uC900\uD638\uB124 \uC0AC\uC800 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uD30C\uD2F0</div>',cls:"quest"},{t:$s+.4,d:2.2,html:'<div class="t-k">QUEST COMPLETE</div><div class="t-m">\uC900\uD638\uB124 \uC0AC\uC800 \uB3C4\uCC29</div>',cls:"done"}];for(let n of hm)n.el=document.createElement("div"),n.el.className="toast deco "+(n.cls||""),n.el.innerHTML='<i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>'+n.html,Du.appendChild(n.el);var fm=[{t:co+.7,d:2.1,who:"\uC548\uC900\uD638",text:"\uC654\uB0D0!! \uC220 \uD55C \uBCD1\uC774\uB791 \uC560\uC7A5\uD488\uC740?"},{t:co+3.3,d:2,who:"\uC815\uC1A1\uC724",text:"\uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \u{1F384}"}],um=an("minimap"),Te=um.getContext("2d");function dm(n,t,e,s){let o=um.width,i=o/2,r=o/120;Te.save(),Te.clearRect(0,0,o,o),Te.beginPath(),Te.arc(i,i,i,0,7),Te.clip(),Te.fillStyle="#121a16",Te.fillRect(0,0,o,o);let a=h=>i+(h-n)*r,l=h=>i+(h-t)*r;Te.lineCap="round",Te.lineJoin="round";for(let h of Yr.roads){let f={primary:14,secondary:11,tertiary:9,residential:6,service:3.6,footway:2,steps:2}[h.t];f&&(Te.strokeStyle="rgba(238,230,210,.30)",Te.lineWidth=f*r,Te.beginPath(),h.pts.forEach(([d,u],p)=>p?Te.lineTo(a(d),l(u)):Te.moveTo(a(d),l(u))),Te.stroke())}Te.strokeStyle="rgba(238,230,210,.30)";for(let[h,f]of[[cu,2.8],[[We(zt.x,zt.n0),We(zt.x,zt.end)],1.5]])Te.lineWidth=f*r,Te.beginPath(),h.forEach(([d,u],p)=>p?Te.lineTo(a(d),l(u)):Te.moveTo(a(d),l(u))),Te.stroke();Te.fillStyle="#2b3a33";for(let h of Pu)Te.beginPath(),h.pts.forEach(([f,d],u)=>u?Te.lineTo(a(f),l(d)):Te.moveTo(a(f),l(d))),Te.closePath(),Te.fill();Te.strokeStyle="rgba(232,196,110,.95)",Te.lineWidth=2.4*r,Te.beginPath();let c=!0;for(let h=s;h<=Zs;h+=1){let[f,d]=Ui(h);c?(Te.moveTo(a(f),l(d)),c=!1):Te.lineTo(a(f),l(d))}Te.stroke(),Te.fillStyle="#7d1526",Te.strokeStyle="#ecc56e",Te.lineWidth=4,Te.beginPath(),Te.arc(a(li),l(ci),3.6*r,0,7),Te.fill(),Te.stroke(),Te.translate(i,i),Te.rotate(-e+Math.PI),Te.fillStyle="#f5ebd3",Te.strokeStyle="#b88c43",Te.lineWidth=3,Te.beginPath(),Te.moveTo(0,-16),Te.lineTo(11,12),Te.lineTo(0,6),Te.lineTo(-11,12),Te.closePath(),Te.fill(),Te.stroke(),Te.restore()}var pm=an("minimap-wrap"),mm=an("c-time"),gm=an("q-dist"),xm=an("where"),_u=an("prompt"),Au=an("fx-fade"),Wr=an("intro"),Oi=an("endcard"),Mm=an("hud"),Hu=an("quest");Wr.innerHTML='<div class="in-box"><p class="in-kicker">CHRISTMAS PARTY</p><div class="in-title">\uBABB\uCE5C\uC18C\uC544\uB2C8\uACE0<br>\uC678\uBAA8\uC2B9\uC778\uC81C\uC5B4\uCA4C\uACE0 \uD30C\uD2F0</div><p class="in-date">12\uC6D4 24\uC77C ~ 25\uC77C</p></div>';Oi.innerHTML=`
  <div class="ec-card">
    <header class="ec-head"><p class="ec-kicker">CHRISTMAS PARTY</p><h1>\uBABB\uCE5C\uC18C\uC544\uB2C8\uACE0<br>\uC678\uBAA8\uC2B9\uC778\uC81C\uC5B4\uCA4C\uACE0 \uD30C\uD2F0</h1><p class="ec-date">12\uC6D4 24\uC77C ~ 25\uC77C</p></header>
    <div class="ec-body">
      <div class="ec-a"><dl>
        <dt>\uC8FC\uCD5C</dt><dd>\uC548\uC900\uD638 \xB7 \uC815\uC1A1\uC724 \xB7 \uCC44\uBA85\uC11D</dd>
        <dt>\uC7A5\uC18C</dt><dd>\uC5F0\uD76C\uB3D9 \uC548\uC900\uD638 \uC0AC\uC800 (\uACE7 \uC774\uC0AC)<small>\uC11C\uB300\uBB38\uAD6C \uC131\uC0B0\uB85C7\uAE38 19-6 (2\uCE35)</small></dd>
        <dt>\uC2DC\uC791</dt><dd>24\uC77C (\uBAA9) 19:00\uBD80\uD130</dd>
      </dl>
      <p class="ec-quiet">\uBC24 11\uC2DC\uBD80\uD130 \uC880 \uB2E5\uCCD0\uC57C \uB428<br><small>(\uC717\uC9D1 \uBD80\uBD80\uB9C8\uC800 \uCD08\uB300\uD574\uBC84\uB824)</small></p></div>
      <div class="ec-b"><dl>
        <dt>\uC900\uBE44\uBB3C</dt><dd>\uC544\uBB34 \uC220 \uD55C \uBCD1 + \uC560\uC7A5\uD488 \uD558\uB098<small>(\uC57D\uAC04 \uB9C8\uB2C8\uB610 st)</small></dd>
        <dt>\uB4DC\uB808\uC2A4 \uCF54\uB4DC</dt><dd>\uC57D\uAC04 \uC704\uB300\uD55C \uAC1C\uCE20\uBE44 st<small>(\uBCA0\uC2A4\uD2B8 \uB4DC\uB808\uC11C\uC0C1 \uC788\uC74C)</small></dd>
        <dt>\uCEE8\uD150\uCE20</dt>
      </dl>
      <ul class="ec-list"><li>\uC5F0\uD2B8\uB7F4\uD30C\uD06C \uB208\uC2F8\uC6C0 (\uB208 \uC624\uBA74)</li><li>\uC218\uAC74 \uB3CC\uB9AC\uAE30</li><li>\uC548\uC900\uD638 \uC774\uC0BF\uC9D0 \uC2F8\uAE30 \uB3C4\uC640\uC8FC\uAE30</li><li>\uAD74\uB69D\uBD88\uBA4D</li><li>\uBC45\uC1FC \uB098\uB220 \uB9C8\uC2DC\uAE30</li><li>\uACFC\uC790\uD30C\uD2F0 (\uC601\uC5B4\uD559\uC6D0\uB9F9\uD0A4)</li><li>\uC737\uB180\uC774 \xB7 \uC815\uCE58 \uD1A0\uB860</li><li>\uADF8 \uC678 \uC7AC\uBBF8\uB09C \uAC70</li></ul></div>
    </div>
  </div>`;{let n=[Wr,Oi,Du,an("hud"),an("player")].map(t=>t.textContent).join("")+fm.map(t=>t.text).join("")+Object.keys(ii).join("")+"0123456789:";for(let t of['400 16px "Gowun Batang"','700 16px "Gowun Batang"','400 16px "Limelight"'])document.fonts.load(t,n).catch(()=>{})}var oh=new C;function Cu(n,t,e,s){if(!s){e.style.opacity=0;return}oh.set(n.x,t,n.z).project(_n);let o=e.offsetWidth/2+10,i=Math.min(xl-o,Math.max(o,(oh.x*.5+.5)*xl)),r=Math.max(e.offsetHeight+8,(-oh.y*.5+.5)*lh);e.style.transform=`translate(${i}px, ${r}px) translate(-50%, -100%)`,e.style.opacity=oh.z<1?1:0}function ew(n,t,e,s,o,i){let r=Qe(1.7,2.4,n)*(1-Qe(Or-.2,Or+.3,n));Mm.style.opacity=r,Wr.classList.toggle("hidden",n>2.4),Wr.style.opacity=Qe(.1,.5,n)*(1-Qe(1.6,2.2,n)),Wr.style.transform=`translateY(${-Qe(1.4,2.2,n)*30}px)`;let a=Math.min(1140,Math.floor(dl(1138,1140,El(n/Dr))));mm.textContent=`${String(Math.floor(a/60)).padStart(2,"0")}:${String(a%60).padStart(2,"0")}`;let l=1-Qe(co+.3,co+.9,n);Hu.style.opacity=Qe(3.8,4.2,n)*l,pm.style.opacity=l;let c=Math.max(0,Zs-t);gm.innerHTML=n<$s?`\uB0A8\uC740 \uAC70\uB9AC <b class="gold-text">${Math.round(c)}m</b> \xB7 \uC624\uB974\uB9C9`:'<span class="done">\u2726 ARRIVED</span>',Hu.classList.toggle("done",n>=$s),xm.textContent=i?"":n>$s-1?"\uC548\uC900\uD638 \uC0AC\uC800":n>2.2?"\uC5F0\uD76C\uB3D9 \uC131\uC0B0\uB85C7\uAE38":"";let h=n>Js-.75&&n<Js+.15;_u.classList.toggle("hidden",!h),_u.classList.toggle("press",n>Js-.25);for(let d of hm){let u=Qe(d.t,d.t+.25,n)*(1-Qe(d.t+d.d-.35,d.t+d.d,n));d.el.style.display=u>.001?"":"none",d.el.style.opacity=u,d.el.style.transform=`translateY(${(1-Qe(d.t,d.t+.3,n))*14}px) scale(${.96+.04*Qe(d.t,d.t+.3,n)})`}dm(e,s,o,t);let f=Qe(Or,Or+.8,n);Oi.classList.toggle("hidden",f<=.001),Oi.style.opacity=f,Oi.querySelector(".ec-card").style.transform=`translateY(${(1-f)*40}px)`}var Ni=new C,Em=new C;function nw(n,t){let[e,s]=Ui(t),o=fh(e,s),i=Su(t+1,4),r=6.2;Ni.set(e-Math.sin(i)*r,o+3.4,s-Math.cos(i)*r),Ni.y=Math.max(Ni.y,An.heightAt(Ni.x,Ni.z)+1.4),Em.set(e+Math.sin(i)*4,o+1.2,s+Math.cos(i)*4)}var ym=(n,t)=>new C(ah[0]+ai[0]*n,t,ah[1]+ai[1]*n),sw=ym(19,9.5).add(new C(-ai[1]*4,0,ai[0]*4)),ow=ym(13,4.2).add(new C(-ai[1]*2.5,0,ai[0]*2.5)),iw=new C(ri[0],ri[1]-.5,ri[2]),rw=new C(ri[0],ri[1]-3.2,ri[2]);function wm(n){return hh.some(t=>n.x>t.box[0]-.4&&n.x<t.box[2]+.4&&n.z>t.box[1]-.4&&n.z<t.box[3]+.4&&n.y<t.top+.3&&ei(n.x,n.z,t.pts))}function aw(n,t){let e=n.clone().sub(t),s=new C;for(let o=0;o<=40;o++)if(s.copy(t).addScaledVector(e,o/40),wm(s))return n.copy(t).addScaledVector(e,Math.max(.15,(o-2)/40)),n;return n}var lw=(()=>{let[n,t]=We(zt.x-.2,-5.8);return new C(n,vn.yb+2.1,t)})(),cw=(()=>{let[n,t]=We(zt.x,4.6);return new C(n,vn.H2+.7,t)})(),hw=(()=>{let[n,t]=We(zt.s0+.3,2.5);return new C(n,vn.H2+1.75,t)})(),fw=vn.doorPos.clone().add(new C(0,1.1,0)),bu=_e;window.__film=n=>{let t=Ru(n),[e,s]=Ui(t),o=Su(t),i=Ky(n),r=n>=co,a=fh(e,s);Di.root.position.set(e,a,s),Di.root.rotation.y=n>Js-.3?dl(Su(t),Math.atan2(on[0],on[1]),Qe(Js-.6,Js,n)):o,J0(Di,t*2.3,i),vn.leaf.rotation.y=1.45*Qe(Dr,Dr+.5,n),vn.doorLight.intensity=30*Qe(Dr,Dr+.4,n);let l=n<$s;pl.mesh.visible=l&&n>3.8,pl.mesh.visible&&(pl.set(Array.from({length:Math.ceil((Zs-t)/1.5)+1},(u,p)=>Ui(Math.min(Zs,t+1.2+p*1.5)))),pl.tex.offset.y=-n*1.4);let c=Math.sin(n*1e3/300);Gi.visible=n<$s+.8,Gi.material.opacity=(.62+c*.18)*(1-Qe($s+.3,$s+.8,n)),Gi.scale.setScalar(1+c*.04);let h=Math.hypot(li-e,ci-s);if(Ml.visible=h>2.5&&n>3.8,Ml.material.opacity=(.22+c*.08)*Math.min(1,Math.max(.4,(h-2.5)/30)),r){let u=Qy(n);_n.position.copy(Zy.getPoint(u)),_n.lookAt(Jy.getPoint(u)),_n.fov!==72&&(_n.fov=72,_n.updateProjectionMatrix()),bu=Vi.scene;let p=wu(om,20,20.9,n),x=wu(im,21.8,23.6,n),m=n<21.8?p:x;Ur.root.position.set(m.x,0,m.z),Ur.root.rotation.y=m.moving?m.yaw:n<21.8?dl(p.yaw,sh(om[2],nh[0]),Qe(20.7,21.1,n)):dl(x.yaw,sh(im[3],[-3,-4.55]),Qe(23.4,23.9,n)),m.moving?J0(Ur,n*7,m.speed):ul(Ur,n,4);let g=ii.\uC548\uC900\uD638,y=wu(nh,21.6,23.2,n);g.root.position.set(y.x,0,y.z),g.root.rotation.y=y.moving?y.yaw:n<21.6?sh(nh[0],[m.x,m.z]):dl(y.yaw,sh(nh[4],[-2,-3]),Qe(23.1,23.5,n)),y.moving?J0(g,n*7,y.speed):n<21.6?si(g,n,.55*Qe(20.3,20.6,n)*(1-Qe(21.3,21.6,n)),0):si(g,n,Qe(23.3,23.7,n)*(1-.4*Qe(24.6,25.4,n)),0);for(let w of["\uC815\uC1A1\uC724","\uCC44\uBA85\uC11D"])si(ii[w],n,Qe(22.8,23.2,n)*(1-.4*Qe(24.6,25.4,n)),cm[w]);Vi.update(n)}else{nw(n,t);let u=1-Qe(2.3,4.4,n),p=Qe(0,2.8,n),x=sw.clone().lerp(ow,p),m=iw.clone().lerp(rw,p),g=n>=$s?1:0,y=n>=rh?1:0,w=lw.clone().add(new C(0,Qe($s,rh,n)*.6,0)),M=new C(e,a+1.2,s).lerp(cw,.35),b=new C(e,a+1.3,s).lerp(fw,Qe(rh,Js-.2,n));aw(Ni,new C(e,a+1.6,s)),_n.position.copy(Ni).lerp(x,u).lerp(w,g).lerp(hw,y);let v=Em.clone().lerp(m,u).lerp(M,g).lerp(b,y),E=Qe(Js-.2,co,n);E>0&&(_n.position.lerp(vn.doorPos.clone().add(new C(-on[0]*1.3-gn[0]*.5,1.75,-on[1]*1.3-gn[1]*.5)),E*.85),v.lerp(vn.doorPos.clone().add(new C(0,1.1,0)),E)),_n.lookAt(v),_n.fov!==58&&(_n.fov=58,_n.updateProjectionMatrix()),bu=_e}_n.updateMatrixWorld();for(let[u,p]of Object.entries(ii))Cu(p.root.position,2.25,Nu[u],r&&n<Or+.2&&(u==="\uC548\uC900\uD638"||n>22.7));let f=fm.find(u=>n>=u.t&&n<u.t+u.d);f&&r?(Fr.textContent=f.text,Fr.classList.add("on"),Cu(ii[f.who].root.position,2.62,Fr,!0)):(Fr.classList.remove("on"),Fr.style.opacity=0);let d=Qe(Dr+.15,co,n)*(1-Qe(co,co+.45,n));return Au.style.opacity=d,Vr.material.uniforms.uT.value=n,Vr.material.uniforms.uCenter.value.copy(_n.position),Vr.material.uniforms.uSize.value=ho.domElement.height/(2*Math.tan(Ko.degToRad(_n.fov/2))),Lu.material.uniforms.uT.value=n,ml.material.uniforms.uT.value=n,Bu.position.copy(_n.position).add(new C(0,1,0)),ew(n,t,e,s,Di.root.rotation.y,r),ho.render(bu,_n),{t:n,s:t,inside:r,blocked:!r&&wm(_n.position)}};window.__info=()=>({DUR:Tu,T_RING:$s,T_TOP:rh,T_DOOR:Js,T_IN:co,T_END:Or,LEN:ku,S_RING:Zs,KEYS:ao,CH_F:ah,CH_N:ai,churchTop:ri});window.__scenes={out:_e,in:Vi.scene};window.__ready=!0;document.documentElement.style.setProperty("--k",gl.has("noauto")?1:zu());if(!gl.has("noauto")){let w=function(v=!0){u.hidden=!0,p.hidden=!0,d.hidden=!1,h.hidden=!1,f.hidden=!0,e.hidden=!1;let E=d.firstElementChild;E.classList.remove("arrive"),v&&(E.offsetWidth,E.classList.add("arrive"))};addEventListener("resize",()=>{window.__gameOn||document.documentElement.style.setProperty("--k",zu())});let n=new Audio("./xmas/bgm.mp3");n.preload="auto";let t=an("player"),e=an("play"),s=0,o=!1,i=()=>{if(!o)return;let v=n.paused?(performance.now()-s)/1e3:n.currentTime;if(window.__film(Math.min(v,Tu-.05)),v>=Tu-.05){o=!1,e.querySelector("b").textContent="\uB2E4\uC2DC \uBCF4\uAE30",w(!1),t.classList.remove("hidden");return}requestAnimationFrame(i)};e.addEventListener("click",()=>{t.classList.add("hidden"),n.loop=!1,n.currentTime=0,n.play().catch(()=>{}),s=performance.now(),o=!0,requestAnimationFrame(i)});let r=()=>{o=!1,t.classList.add("hidden"),Oi.classList.add("hidden"),Au.style.opacity=0,nm({renderer:ho,camera:_n,scene:_e,room:Vi,me:Di,guestIn:Ur,santas:ii,santaK:cm,T:An,solids:hh,HOARD:Iu,stairY:fh,home:vn,questLine:pl,ring:Gi,beacon:Ml,walk:Ks,cum:ls,S_RING:Zs,S_DOOR:ih,RING:[li,ci],pointAt:Ui,snowPts:Vr,glow:Lu,glowSmall:ml,fill:Bu,drawMini:dm,project:Cu,lbl:Nu,sayEl:Fr,hud:Mm,intro:Wr,endcard:Oi,questEl:Hu,qDist:gm,whereEl:xm,promptEl:_u,fade:Au,miniWrap:pm,clockT:mm,toastEl:Du,setStage:jy,bgm:n})},a=an("gate"),l=an("prologue"),c=an("story"),h=an("next"),f=an("skip"),d=an("title-reveal"),u=l.querySelector(".story-frame"),p=an("flight"),x=an("fly-sleigh"),m=[`12\uC6D4 24\uC77C,
\uD06C\uB9AC\uC2A4\uB9C8\uC2A4\uB97C \uD558\uB8E8 \uC55E\uB454 \uC5B4\uB290 \uB0A0 \uBC24.`,`\uC5F0\uD76C\uB3D9\uC758 \uC5B4\uB290 \uC9D1\uC5D0\uC11C
\uBD81\uC801\uBD81\uC801\u2026 \uC18C\uB9AC\uAC00 \uB09C\uB2E4.`,`\uB8E8\uB3CC\uD504\uB4E4\uC774 \uC791\uB2F9 \uBAA8\uC758\uB77C\uB3C4
\uD558\uACE0 \uC788\uB294 \uAC74\uAC00?`,`\uADF8\uACF3\uC5D0\uC11C\uB294 \uB300\uCCB4
\uBB34\uC2A8 \uC77C\uC774 \uBC8C\uC5B4\uC9C0\uACE0 \uC788\uB294 \uAC78\uAE4C?`],g=0,y=v=>{c.classList.remove("visible"),c.textContent=m[v],c.offsetWidth,c.classList.add("visible")};a.addEventListener("click",()=>{l.hidden=!1,a.classList.add("open"),g=0,y(0),h.focus({preventScroll:!0})});let M=0,b=()=>{d.hidden=!0,h.hidden=!0,e.hidden=!0,p.hidden=!1,x.classList.remove("flying"),x.offsetWidth,x.classList.add("flying"),clearTimeout(M),M=setTimeout(r,3300)};h.addEventListener("click",()=>{d.hidden?g<m.length-1?y(++g):w():b()}),f.addEventListener("click",r),e.hidden=!0,window.__film(+(gl.get("t")||1.2)),t.classList.remove("hidden")}export{Tu as DUR};
