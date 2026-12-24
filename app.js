var Lm=Object.defineProperty;var Eh=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(s){throw e=[s],s}};var km=(n,t)=>{for(var e in t)Lm(n,e,{get:t[e],enumerable:!0})};function Bm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Nm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hp(){let n=fa("canvas");return n.style.display="block",n}function ua(...n){let t="THREE."+n.shift();hr?hr("log",t,...n):console.log(t,...n)}function fp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function be(...n){n=fp(n);let t="THREE."+n.shift();if(hr)hr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Pe(...n){n=fp(n);let t="THREE."+n.shift();if(hr)hr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function sa(...n){let t=n.join(" ");t in $u||($u[t]=!0,be(...n))}function up(n,t,e){return new Promise(function(s,o){function i(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:s()}}setTimeout(i,e)})}function Ao(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[e&63|128]+Xn[e>>8&255]+"-"+Xn[e>>16&255]+Xn[e>>24&255]+Xn[s&255]+Xn[s>>8&255]+Xn[s>>16&255]+Xn[s>>24&255]).toLowerCase()}function Ue(n,t,e){return Math.max(t,Math.min(e,n))}function Cf(n,t){return(n%t+t)%t}function Dm(n,t,e,s,o){return s+(n-t)*(o-s)/(e-t)}function Fm(n,t,e){return n!==t?(e-n)/(t-n):0}function ia(n,t,e){return(1-e)*n+e*t}function Gm(n,t,e,s){return ia(n,t,1-Math.exp(-e*s))}function Om(n,t=1){return t-Math.abs(Cf(n,t*2)-t)}function Um(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Vm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Wm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Xm(n,t){return n+Math.random()*(t-n)}function Ym(n){return n*(.5-Math.random())}function qm(n){n!==void 0&&(Ku=n);let t=Ku+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jm(n){return n*oa}function $m(n){return n*fr}function Km(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Zm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jm(n,t,e,s,o){let i=Math.cos,r=Math.sin,a=i(e/2),l=r(e/2),c=i((t+s)/2),h=r((t+s)/2),f=i((t-s)/2),d=r((t-s)/2),u=i((s-t)/2),p=r((s-t)/2);switch(o){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*u,a*h,a*c);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function w0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(n,t){if(t.constructor===Float32Array)return n;let e=w0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function If(n,t){if(t.constructor===Float32Array)return n;let e=w0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Qm(){let n={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(o,i,r){return this.enabled===!1||i===r||!i||!r||(this.spaces[i].transfer===tn&&(o.r=xo(o.r),o.g=xo(o.g),o.b=xo(o.b)),this.spaces[i].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[i].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===tn&&(o.r=rr(o.r),o.g=rr(o.g),o.b=rr(o.b))),o},workingToColorSpace:function(o,i){return this.convert(o,this.workingColorSpace,i)},colorSpaceToWorking:function(o,i){return this.convert(o,i,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===_o?ha:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,i=this.workingColorSpace){return o.fromArray(this.spaces[i].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,i,r){return o.copy(this.spaces[r].fromXYZ).multiply(this.spaces[i].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],s=[.3127,.329];return n.define({[ca]:{primaries:t,whitePoint:s,transfer:ha,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oe},outputColorSpaceConfig:{drawingBufferColorSpace:oe}},[oe]:{primaries:t,whitePoint:s,transfer:tn,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oe}}}),n}function xo(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function bh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}function Sh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function Ih(n,t,e,s,o){for(let i=0,r=n.length-3;i<=r;i+=3){pi.fromArray(n,i);let a=o.x*Math.abs(pi.x)+o.y*Math.abs(pi.y)+o.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=s.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function ld(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ao()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function m2(n,t,e,s,o,i,r,a){let l;if(t.side===wn?l=s.intersectTriangle(r,i,o,!0,a):l=s.intersectTriangle(o,i,r,t.side===vo,a),l===null)return null;Ul.copy(a),Ul.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ul);return c<e.near||c>e.far?null:{distance:c,point:Ul.clone(),object:n}}function Vl(n,t,e,s,o,i,r,a,l,c){n.getVertexPosition(a,Dl),n.getVertexPosition(l,Fl),n.getVertexPosition(c,Gl);let h=m2(n,t,e,s,Dl,Fl,Gl,fd);if(h){let f=new H;Oo.getBarycoord(fd,Dl,Fl,Gl,f),o&&(h.uv=Oo.getInterpolatedAttribute(o,a,l,c,f,new vt)),i&&(h.uv1=Oo.getInterpolatedAttribute(i,a,l,c,f,new vt)),r&&(h.normal=Oo.getInterpolatedAttribute(r,a,l,c,f,new H),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};Oo.getNormal(Dl,Fl,Gl,d.normal),h.face=d,h.barycoord=f}return h}function Yl(n,t,e,s,o,i,r){let a=n.geometry.attributes.position;if(mc.fromBufferAttribute(a,o),gc.fromBufferAttribute(a,i),e.distanceSqToSegment(mc,gc,Fh,pd)>s)return;Fh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Fh);if(!(c<t.near||c>t.far))return{distance:c,point:pd.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}function Md(n,t,e,s,o,i,r){let a=jh.distanceSqToPoint(n);if(a<e){let l=new H;jh.closestPointToPoint(n,l),l.applyMatrix4(s);let c=o.ray.origin.distanceTo(l);if(c<o.near||c>o.far)return;i.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}function Lf(){let n=0,t=0,e=0,s=0;function o(i,r,a,l){n=i,t=a,e=-3*i+3*r-2*a-l,s=2*i-2*r+a+l}return{initCatmullRom:function(i,r,a,l,c){o(r,a,c*(a-i),c*(l-r))},initNonuniformCatmullRom:function(i,r,a,l,c,h,f){let d=(r-i)/c-(a-i)/(c+h)+(a-r)/h,u=(a-r)/h-(l-r)/(h+f)+(l-a)/f;d*=h,u*=h,o(r,a,d,u)},calc:function(i){let r=i*i,a=r*i;return n+t*i+e*r+s*a}}}function wd(n,t,e,s,o){let i=(s-t)*.5,r=(o-e)*.5,a=n*n,l=n*a;return(2*e-2*s+i+r)*l+(-3*e+3*s-2*i-r)*a+i*n+e}function x2(n,t){let e=1-n;return e*e*t}function M2(n,t){return 2*(1-n)*n*t}function E2(n,t){return n*n*t}function ra(n,t,e,s){return x2(n,t)+M2(n,e)+E2(n,s)}function y2(n,t){let e=1-n;return e*e*e*t}function w2(n,t){let e=1-n;return 3*e*e*n*t}function b2(n,t){return 3*(1-n)*n*n*t}function T2(n,t){return n*n*n*t}function aa(n,t,e,s,o){return y2(n,t)+w2(n,e)+b2(n,s)+T2(n,o)}function v2(n,t,e=2){let s=t&&t.length,o=s?t[0]*e:n.length,i=mp(n,0,o,e,!0),r=[];if(!i||i.next===i.prev)return r;let a,l,c;if(s&&(i=H2(n,t,i,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let d=e;d<o;d+=e){let u=n[d],p=n[d+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Ha(i,r,e,a,l,c,0),r}function mp(n,t,e,s,o){let i;if(o===G2(n,t,e,s)>0)for(let r=t;r<e;r+=s)i=bd(r/s|0,n[r],n[r+1],i);else for(let r=e-s;r>=t;r-=s)i=bd(r/s|0,n[r],n[r+1],i);return i&&yr(i,i.next)&&(za(i),i=i.next),i}function Ei(n,t){if(!n)return n;t||(t=n);let e=n,s;do if(s=!1,!e.steiner&&(yr(e,e.next)||xn(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;s=!0}else e=e.next;while(s||e!==t);return t}function Ha(n,t,e,s,o,i,r){if(!n)return;!r&&i&&L2(n,s,o,i);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(i?R2(n,s,o,i):S2(n)){t.push(l.i,n.i,c.i),za(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=_2(Ei(n),t),Ha(n,t,e,s,o,i,2)):r===2&&A2(n,t,e,s,o,i):Ha(Ei(n),t,e,s,o,i,1);break}}}function S2(n){let t=n.prev,e=n,s=n.next;if(xn(t,e,s)>=0)return!1;let o=t.x,i=e.x,r=s.x,a=t.y,l=e.y,c=s.y,h=Math.min(o,i,r),f=Math.min(a,l,c),d=Math.max(o,i,r),u=Math.max(a,l,c),p=s.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&na(o,a,i,l,r,c,p.x,p.y)&&xn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function R2(n,t,e,s){let o=n.prev,i=n,r=n.next;if(xn(o,i,r)>=0)return!1;let a=o.x,l=i.x,c=r.x,h=o.y,f=i.y,d=r.y,u=Math.min(a,l,c),p=Math.min(h,f,d),x=Math.max(a,l,c),m=Math.max(h,f,d),g=$h(u,p,t,e,s),w=$h(x,m,t,e,s),b=n.prevZ,M=n.nextZ;for(;b&&b.z>=g&&M&&M.z<=w;){if(b.x>=u&&b.x<=x&&b.y>=p&&b.y<=m&&b!==o&&b!==r&&na(a,h,l,f,c,d,b.x,b.y)&&xn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=u&&M.x<=x&&M.y>=p&&M.y<=m&&M!==o&&M!==r&&na(a,h,l,f,c,d,M.x,M.y)&&xn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=u&&b.x<=x&&b.y>=p&&b.y<=m&&b!==o&&b!==r&&na(a,h,l,f,c,d,b.x,b.y)&&xn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=w;){if(M.x>=u&&M.x<=x&&M.y>=p&&M.y<=m&&M!==o&&M!==r&&na(a,h,l,f,c,d,M.x,M.y)&&xn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function _2(n,t){let e=n;do{let s=e.prev,o=e.next.next;!yr(s,o)&&xp(s,e,e.next,o)&&Ca(s,o)&&Ca(o,s)&&(t.push(s.i,e.i,o.i),za(e),za(e.next),e=n=o),e=e.next}while(e!==n);return Ei(e)}function A2(n,t,e,s,o,i){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&N2(r,a)){let l=Mp(r,a);r=Ei(r,r.next),l=Ei(l,l.next),Ha(r,t,e,s,o,i,0),Ha(l,t,e,s,o,i,0);return}a=a.next}r=r.next}while(r!==n)}function H2(n,t,e,s){let o=[];for(let i=0,r=t.length;i<r;i++){let a=t[i]*s,l=i<r-1?t[i+1]*s:n.length,c=mp(n,a,l,s,!1);c===c.next&&(c.steiner=!0),o.push(B2(c))}o.sort(C2);for(let i=0;i<o.length;i++)e=z2(o[i],e);return e}function C2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let s=(n.next.y-n.y)/(n.next.x-n.x),o=(t.next.y-t.y)/(t.next.x-t.x);e=s-o}return e}function z2(n,t){let e=P2(n,t);if(!e)return t;let s=Mp(e,n);return Ei(s,s.next),Ei(e,e.next)}function P2(n,t){let e=t,s=n.x,o=n.y,i=-1/0,r;if(yr(n,e))return e;do{if(yr(n,e.next))return e.next;if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>i&&(i=f,r=e.x<e.next.x?e:e.next,f===s))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0;e=r;do{if(s>=e.x&&e.x>=l&&s!==e.x&&gp(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)){let f=Math.abs(o-e.y)/(s-e.x);Ca(e,n)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&I2(r,e)))&&(r=e,h=f)}e=e.next}while(e!==a);return r}function I2(n,t){return xn(n.prev,n,t.prev)<0&&xn(t.next,n,n.next)<0}function L2(n,t,e,s){let o=n;do o.z===0&&(o.z=$h(o.x,o.y,t,e,s)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,k2(o)}function k2(n){let t,e=1;do{let s=n,o;n=null;let i=null;for(t=0;s;){t++;let r=s,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||s.z<=r.z)?(o=s,s=s.nextZ,a--):(o=r,r=r.nextZ,l--),i?i.nextZ=o:n=o,o.prevZ=i,i=o;s=r}i.nextZ=null,e*=2}while(t>1);return n}function $h(n,t,e,s,o){return n=(n-e)*o|0,t=(t-s)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function B2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function gp(n,t,e,s,o,i,r,a){return(o-r)*(t-a)>=(n-r)*(i-a)&&(n-r)*(s-a)>=(e-r)*(t-a)&&(e-r)*(i-a)>=(o-r)*(s-a)}function na(n,t,e,s,o,i,r,a){return!(n===r&&t===a)&&gp(n,t,e,s,o,i,r,a)}function N2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!D2(n,t)&&(Ca(n,t)&&Ca(t,n)&&F2(n,t)&&(xn(n.prev,n,t.prev)||xn(n,t.prev,t))||yr(n,t)&&xn(n.prev,n,n.next)>0&&xn(t.prev,t,t.next)>0)}function xn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function yr(n,t){return n.x===t.x&&n.y===t.y}function xp(n,t,e,s){let o=Kl(xn(n,t,e)),i=Kl(xn(n,t,s)),r=Kl(xn(e,s,n)),a=Kl(xn(e,s,t));return!!(o!==i&&r!==a||o===0&&$l(n,e,t)||i===0&&$l(n,s,t)||r===0&&$l(e,n,s)||a===0&&$l(e,t,s))}function $l(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Kl(n){return n>0?1:n<0?-1:0}function D2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&xp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ca(n,t){return xn(n.prev,n,n.next)<0?xn(n,t,n.next)>=0&&xn(n,n.prev,t)>=0:xn(n,t,n.prev)<0||xn(n,n.next,t)<0}function F2(n,t){let e=n,s=!1,o=(n.x+t.x)/2,i=(n.y+t.y)/2;do e.y>i!=e.next.y>i&&e.next.y!==e.y&&o<(e.next.x-e.x)*(i-e.y)/(e.next.y-e.y)+e.x&&(s=!s),e=e.next;while(e!==n);return s}function Mp(n,t){let e=Kh(n.i,n.x,n.y),s=Kh(t.i,t.x,t.y),o=n.next,i=t.prev;return n.next=t,t.prev=n,e.next=o,o.prev=e,s.next=e,e.prev=s,i.next=s,s.prev=i,s}function bd(n,t,e,s){let o=Kh(n,t,e);return s?(o.next=s.next,o.prev=s,s.next.prev=o,s.next=o):(o.prev=o,o.next=o),o}function za(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G2(n,t,e,s){let o=0;for(let i=t,r=e-s;i<e;i+=s)o+=(n[r]-n[i])*(n[i+1]+n[r+1]),r=i;return o}function Td(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function vd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function U2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let s=0,o=n.length;s<o;s++){let i=n[s];e.shapes.push(i.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function V2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,s=n.length;e<s;e++){let o=n[e];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t}function vi(n){let t={};for(let e in n){t[e]={};for(let s in n[e]){let o=n[e][s];if(Sd(o))o.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][s]=null):t[e][s]=o.clone();else if(Array.isArray(o))if(Sd(o[0])){let i=[];for(let r=0,a=o.length;r<a;r++)i[r]=o[r].clone();t[e][s]=i}else t[e][s]=o.slice();else t[e][s]=o}}return t}function $n(n){let t={};for(let e=0;e<n.length;e++){let s=vi(n[e]);for(let o in s)t[o]=s[o]}return t}function Sd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function W2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function kf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:je.workingColorSpace}function sr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Zl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function yp(n,t,e,s,o){let i=1-n;return i*i*i*t+3*i*i*n*e+3*i*n*n*s+n*n*n*o}function q2(n,t,e,s,o){let i=1-n;return 3*i*i*(e-t)+6*i*n*(s-e)+3*n*n*(o-s)}function j2(n,t,e,s,o){let i=(n-t)/(o-t);for(let r=0;r<8;r++){let a=yp(i,t,e,s,o)-n;if(Math.abs(a)<1e-10)break;let l=q2(i,t,e,s,o);if(Math.abs(l)<1e-10)break;i=Math.max(0,Math.min(1,i-a/l))}return i}function Rd(n,t){for(let e=0,s=n.length;e!==s;e+=2)n[e]+=t}function _d(n,t){for(let e=0,s=n.length;e!==s;e+=2)n[e]*=t}function Df(n,t,e,s){let o=sg(s);switch(e){case yf:return n*t;case bf:return n*t/o.components*o.byteLength;case Gc:return n*t/o.components*o.byteLength;case jo:return n*t*2/o.components*o.byteLength;case Oc:return n*t*2/o.components*o.byteLength;case wf:return n*t*3/o.components*o.byteLength;case Gs:return n*t*4/o.components*o.byteLength;case Uc:return n*t*4/o.components*o.byteLength;case Oa:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Va:case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:case Yc:return Math.max(n,16)*Math.max(t,8)/4;case Vc:case Xc:return Math.max(n,8)*Math.max(t,8)/2;case qc:case jc:case Kc:case Zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $c:case Xa:case Jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case t0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case e0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case n0:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case s0:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case o0:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case i0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case r0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case a0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case l0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case c0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case h0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case f0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case u0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case d0:case p0:case m0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case g0:case x0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ya:case M0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sg(n){switch(n){case hs:case gf:return{byteLength:1,components:1};case Rr:case xf:case Fs:return{byteLength:2,components:1};case Dc:case Fc:return{byteLength:2,components:4};case Ns:case Nc:case Ds:return{byteLength:4,components:1};case Mf:case Ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Pd,nf,Id,Da,Ld,Tr,vo,wn,He,yi,vr,to,sf,of,kd,wi,Bd,Nd,Dd,Fd,Gd,Od,Ud,Vd,rf,af,Wd,Xd,Yd,qd,jd,$d,Kd,Zd,Jd,nc,sc,oc,ar,ic,rc,lr,ac,lf,Qd,tp,eo,cf,hf,ff,Fa,uf,df,pf,mf,bi,Sr,Lc,kc,Ve,ps,lc,Dn,ep,Ga,es,Bc,So,hs,gf,xf,Rr,Nc,Ns,Ds,Fs,Dc,Fc,Ti,Mf,Ef,yf,wf,Gs,Mo,Ro,bf,Gc,jo,Oc,Uc,Oa,Ua,Va,Wa,Vc,Wc,Xc,Yc,qc,jc,$c,Kc,Zc,Xa,Jc,Qc,t0,e0,n0,s0,o0,i0,r0,a0,l0,c0,h0,f0,u0,d0,p0,m0,g0,x0,Ya,M0,la,cc,tc,Wh,Xh,Yh,qh,Tf,vf,E0,np,y0,sp,_o,oe,ca,ha,tn,ec,op,ip,rp,ap,Sf,lp,cp,Rf,_f,Af,Hf,ys,cr,$u,hr,dp,Qs,Xn,Ku,oa,fr,$o,vt,Mn,H,yh,Zu,Ie,wh,Ju,Qu,je,qi,hc,t2,ur,e2,Th,ns,hn,fc,ms,da,uc,Re,ji,Hs,n2,s2,Bo,Al,us,td,ed,Is,pa,o2,nd,$i,fo,Hl,Zr,i2,r2,sd,od,id,rd,a2,Ki,vh,Hn,St,l2,dr,pp,No,Cl,Ft,Yn,ma,Eo,Cs,uo,Rh,po,Zi,Ji,ad,_h,Ah,Hh,Ch,zh,Ph,Oo,Uo,mo,zs,zl,Qi,tr,er,Do,Fo,di,Jr,Pl,Il,pi,An,Ll,c2,_e,pr,mr,Nt,h2,Qr,Lh,yo,f2,Es,kh,nr,ds,ta,Nn,Zt,ga,ts,xa,Bh,u2,d2,Ps,p2,ws,go,Nh,kl,Bl,gr,pe,cd,mi,Nl,hd,Dl,Fl,Gl,Dh,Ol,fd,Ul,A,dc,xr,gi,g2,Wl,Vo,ud,pc,xi,mc,gc,dd,ea,Xl,Fh,pd,xc,md,gd,Mr,Mi,xd,jh,ql,jl,wo,Ma,ye,bo,Ea,ya,X,ls,Cn,Rt,an,gs,Er,Mc,Ed,yd,Gh,Oh,Uh,On,wa,Ec,ba,Ta,va,Sa,Ra,yc,_a,Aa,zn,Zh,jn,Ls,O2,ks,ue,Wo,Bs,de,$e,cs,Ep,X2,Y2,ss,wc,Gt,Pa,bc,Xo,Tc,vc,Sc,Rc,xs,Yo,_c,Ac,Hc,Ia,qo,Cc,zc,wp,Pc,wr,To,Vh,Ad,Hd,La,Jl,Ql,Js,ka,Go,Cd,zd,qn,Jh,en,Ba,Qh,Na,or,ir,br,Ic,Bf,$2,Nf,K2,Z2,J2,Q2,tg,eg,ng,tf,fn,_w,ef,qa=Eh(()=>{Pd=0,nf=1,Id=2,Da=1,Ld=2,Tr=3,vo=0,wn=1,He=2,yi=0,vr=1,to=2,sf=3,of=4,kd=5,wi=100,Bd=101,Nd=102,Dd=103,Fd=104,Gd=200,Od=201,Ud=202,Vd=203,rf=204,af=205,Wd=206,Xd=207,Yd=208,qd=209,jd=210,$d=211,Kd=212,Zd=213,Jd=214,nc=0,sc=1,oc=2,ar=3,ic=4,rc=5,lr=6,ac=7,lf=0,Qd=1,tp=2,eo=0,cf=1,hf=2,ff=3,Fa=4,uf=5,df=6,pf=7,mf=300,bi=301,Sr=302,Lc=303,kc=304,Ve=1e3,ps=1001,lc=1002,Dn=1003,ep=1004,Ga=1005,es=1006,Bc=1007,So=1008,hs=1009,gf=1010,xf=1011,Rr=1012,Nc=1013,Ns=1014,Ds=1015,Fs=1016,Dc=1017,Fc=1018,Ti=1020,Mf=35902,Ef=35899,yf=1021,wf=1022,Gs=1023,Mo=1026,Ro=1027,bf=1028,Gc=1029,jo=1030,Oc=1031,Uc=1033,Oa=33776,Ua=33777,Va=33778,Wa=33779,Vc=35840,Wc=35841,Xc=35842,Yc=35843,qc=36196,jc=37492,$c=37496,Kc=37488,Zc=37489,Xa=37490,Jc=37491,Qc=37808,t0=37809,e0=37810,n0=37811,s0=37812,o0=37813,i0=37814,r0=37815,a0=37816,l0=37817,c0=37818,h0=37819,f0=37820,u0=37821,d0=36492,p0=36494,m0=36495,g0=36283,x0=36284,Ya=36285,M0=36286,la=2300,cc=2301,tc=2302,Wh=2303,Xh=2400,Yh=2401,qh=2402,Tf=0,vf=1,E0=2,np=3200,y0=0,sp=1,_o="",oe="srgb",ca="srgb-linear",ha="linear",tn="srgb",ec=7680,op=519,ip=512,rp=513,ap=514,Sf=515,lp=516,cp=517,Rf=518,_f=519,Af=35044,Hf="300 es",ys=2e3,cr=2001;$u={},hr=null;dp={[nc]:nc,[oc]:lr,[ic]:ic,[ar]:rc,[sc]:sc,[lr]:oc,[ac]:ac,[rc]:ar},Qs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){let s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){let s=this._listeners;if(s===void 0)return;let o=s[t];if(o!==void 0){let i=o.indexOf(e);i!==-1&&o.splice(i,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let s=e[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let i=0,r=o.length;i<r;i++)o[i].call(this,t);t.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ku=1234567,oa=Math.PI/180,fr=180/Math.PI;$o={DEG2RAD:oa,RAD2DEG:fr,generateUUID:Ao,clamp:Ue,euclideanModulo:Cf,mapLinear:Dm,inverseLerp:Fm,lerp:ia,damp:Gm,pingpong:Om,smoothstep:Um,smootherstep:Vm,randInt:Wm,randFloat:Xm,randFloatSpread:Ym,seededRandom:qm,degToRad:jm,radToDeg:$m,isPowerOfTwo:Km,ceilPowerOfTwo:Zm,floorPowerOfTwo:zf,setQuaternionFromProperEuler:Jm,normalize:If,denormalize:Pf},vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,s=this.y,o=t.elements;return this.x=o[0]*e+o[3]*s+o[6],this.y=o[1]*e+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Ue(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(Ue(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let s=Math.cos(e),o=Math.sin(e),i=this.x-t.x,r=this.y-t.y;return this.x=i*s-r*o+t.x,this.y=i*o+r*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(t=0,e=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=o}static slerpFlat(t,e,s,o,i,r,a){let l=s[o+0],c=s[o+1],h=s[o+2],f=s[o+3],d=i[r+0],u=i[r+1],p=i[r+2],x=i[r+3];if(f!==x||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*x;m<0&&(d=-d,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let w=Math.acos(m),b=Math.sin(w);g=Math.sin(g*w)/b,a=Math.sin(a*w)/b,l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a}else{l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,s,o,i,r){let a=s[o],l=s[o+1],c=s[o+2],h=s[o+3],f=i[r],d=i[r+1],u=i[r+2],p=i[r+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,o){return this._x=t,this._y=e,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let s=t._x,o=t._y,i=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(s/2),h=a(o/2),f=a(i/2),d=l(s/2),u=l(o/2),p=l(i/2);switch(r){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let s=e/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,s=e[0],o=e[4],i=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=s+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(i-c)*u,this._z=(r-o)*u}else if(s>a&&s>f){let u=2*Math.sqrt(1+s-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(o+r)/u,this._z=(i+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-s-f);this._w=(i-c)/u,this._x=(o+r)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-s-a);this._w=(r-o)/u,this._x=(i+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,e/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let s=t._x,o=t._y,i=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=s*h+r*a+o*c-i*l,this._y=o*h+r*l+i*a-s*c,this._z=i*h+r*c+s*l-o*a,this._w=r*h-s*a-o*l-i*c,this._onChangeCallback(),this}slerp(t,e){let s=t._x,o=t._y,i=t._z,r=t._w,a=this.dot(t);a<0&&(s=-s,o=-o,i=-i,r=-r,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+s*e,this._y=this._y*l+o*e,this._z=this._z*l+i*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+s*e,this._y=this._y*l+o*e,this._z=this._z*l+i*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),i=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,s=0){this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,s=this.y,o=this.z,i=t.elements;return this.x=i[0]*e+i[3]*s+i[6]*o,this.y=i[1]*e+i[4]*s+i[7]*o,this.z=i[2]*e+i[5]*s+i[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,s=this.y,o=this.z,i=t.elements,r=1/(i[3]*e+i[7]*s+i[11]*o+i[15]);return this.x=(i[0]*e+i[4]*s+i[8]*o+i[12])*r,this.y=(i[1]*e+i[5]*s+i[9]*o+i[13])*r,this.z=(i[2]*e+i[6]*s+i[10]*o+i[14])*r,this}applyQuaternion(t){let e=this.x,s=this.y,o=this.z,i=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*o-a*s),h=2*(a*e-i*o),f=2*(i*s-r*e);return this.x=e+l*c+r*f-a*h,this.y=s+l*h+a*c-i*f,this.z=o+l*f+i*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,s=this.y,o=this.z,i=t.elements;return this.x=i[0]*e+i[4]*s+i[8]*o,this.y=i[1]*e+i[5]*s+i[9]*o,this.z=i[2]*e+i[6]*s+i[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Ue(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let s=t.x,o=t.y,i=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-i*a,this.y=i*r-s*l,this.z=s*a-o*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(Ue(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return e*e+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){let o=Math.sin(e)*t;return this.x=o*Math.sin(s),this.y=Math.cos(e)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new H,Zu=new Mn,Ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,s,o,i,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,o,i,r,a,l,c)}set(t,e,s,o,i,r,a,l,c){let h=this.elements;return h[0]=t,h[1]=o,h[2]=a,h[3]=e,h[4]=i,h[5]=l,h[6]=s,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,o=e.elements,i=this.elements,r=s[0],a=s[3],l=s[6],c=s[1],h=s[4],f=s[7],d=s[2],u=s[5],p=s[8],x=o[0],m=o[3],g=o[6],w=o[1],b=o[4],M=o[7],T=o[2],S=o[5],E=o[8];return i[0]=r*x+a*w+l*T,i[3]=r*m+a*b+l*S,i[6]=r*g+a*M+l*E,i[1]=c*x+h*w+f*T,i[4]=c*m+h*b+f*S,i[7]=c*g+h*M+f*E,i[2]=d*x+u*w+p*T,i[5]=d*m+u*b+p*S,i[8]=d*g+u*M+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[1],o=t[2],i=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-s*i*h+s*a*l+o*i*c-o*r*l}invert(){let t=this.elements,e=t[0],s=t[1],o=t[2],i=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*r-a*c,d=a*l-h*i,u=c*i-r*l,p=e*f+s*d+o*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(o*c-h*s)*x,t[2]=(a*s-o*r)*x,t[3]=d*x,t[4]=(h*e-o*l)*x,t[5]=(o*i-a*e)*x,t[6]=u*x,t[7]=(s*l-c*e)*x,t[8]=(r*e-s*i)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,o,i,r,a){let l=Math.cos(i),c=Math.sin(i);return this.set(s*l,s*c,-s*(l*r+c*a)+r+t,-o*c,o*l,-o*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return sa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wh.makeScale(t,e)),this}rotate(t){return sa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wh.makeRotation(-t)),this}translate(t,e){return sa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,s=t.elements;for(let o=0;o<9;o++)if(e[o]!==s[o])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wh=new Ie,Ju=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);je=Qm();hc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{qi===void 0&&(qi=fa("canvas")),qi.width=t.width,qi.height=t.height;let o=qi.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),s=qi}return s.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),i=o.data;for(let r=0;r<i.length;r++)i[r]=xo(i[r]/255)*255;return s.putImageData(o,0,0),e}else if(t.data){let e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(xo(e[s]/255)*255):e[s]=xo(e[s]);return{data:e,width:t.width,height:t.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t2=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=Ao(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let i;if(Array.isArray(o)){i=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?i.push(bh(o[r].image)):i.push(bh(o[r]))}else i=bh(o);s.url=i}return e||(t.images[this.uuid]=s),s}};e2=0,Th=new H,ns=class n extends Qs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,s=ps,o=ps,i=es,r=So,a=Gs,l=hs,c=n.DEFAULT_ANISOTROPY,h=_o){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=Ao(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=i,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let s=t[e];if(s===void 0){be(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){be(`Texture.setValues(): property '${e}' does not exist.`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ve:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ve:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ns.DEFAULT_IMAGE=null;ns.DEFAULT_MAPPING=mf;ns.DEFAULT_ANISOTROPY=1;hn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,s=0,o=1){this.x=t,this.y=e,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,o){return this.x=t,this.y=e,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,s=this.y,o=this.z,i=this.w,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*o+r[12]*i,this.y=r[1]*e+r[5]*s+r[9]*o+r[13]*i,this.z=r[2]*e+r[6]*s+r[10]*o+r[14]*i,this.w=r[3]*e+r[7]*s+r[11]*o+r[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,o,i,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(u+1)/2,T=(g+1)/2,S=(h+d)/4,E=(f+x)/4,R=(p+m)/4;return b>M&&b>T?b<.01?(s=0,o=.707106781,i=.707106781):(s=Math.sqrt(b),o=S/s,i=E/s):M>T?M<.01?(s=.707106781,o=0,i=.707106781):(o=Math.sqrt(M),s=S/o,i=R/o):T<.01?(s=.707106781,o=.707106781,i=0):(i=Math.sqrt(T),s=E/i,o=R/i),this.set(s,o,i,e),this}let w=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(f-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Ue(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends Qs{constructor(t=1,e=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:es,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=s.depth,this.scissor=new hn(0,0,t,e),this.scissorTest=!1,this.viewport=new hn(0,0,t,e),this.textures=[];let o=s.count;for(let i=0;i<o;i++)this.textures[i]=new ns({width:t,height:e,depth:s.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:es,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,s=1){if(this.width!==t||this.height!==e||this.depth!==s){this.width=t,this.height=e,this.depth=s;for(let o=0,i=this.textures.length;o<i;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=s,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,s=t.textures.length;e<s;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let o=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(o)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ms=class extends fc{constructor(t=1,e=1,s={}){super(t,e,s),this.isWebGLRenderTarget=!0}},da=class extends ns{constructor(t=null,e=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:s,depth:o},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},uc=class extends ns{constructor(t=null,e=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:s,depth:o},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Re=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,s,o,i,r,a,l,c,h,f,d,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,o,i,r,a,l,c,h,f,d,u,p,x,m)}set(t,e,s,o,i,r,a,l,c,h,f,d,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=s,g[12]=o,g[1]=i,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){let e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,s=t.elements,o=1/ji.setFromMatrixColumn(t,0).length(),i=1/ji.setFromMatrixColumn(t,1).length(),r=1/ji.setFromMatrixColumn(t,2).length();return e[0]=s[0]*o,e[1]=s[1]*o,e[2]=s[2]*o,e[3]=0,e[4]=s[4]*i,e[5]=s[5]*i,e[6]=s[6]*i,e[7]=0,e[8]=s[8]*r,e[9]=s[9]*r,e[10]=s[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,s=t.x,o=t.y,i=t.z,r=Math.cos(s),a=Math.sin(s),l=Math.cos(o),c=Math.sin(o),h=Math.cos(i),f=Math.sin(i);if(t.order==="XYZ"){let d=r*h,u=r*f,p=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+u*c,e[10]=r*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d+x*a,e[4]=p*a-u,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=u*a-p,e[6]=x+d*a,e[10]=r*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d-x*a,e[4]=-r*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let d=r*h,u=r*f,p=a*h,x=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,u=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=r*l,u=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=r*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n2,t,s2)}lookAt(t,e,s){let o=this.elements;return us.subVectors(t,e),us.lengthSq()===0&&(us.z=1),us.normalize(),Bo.crossVectors(s,us),Bo.lengthSq()===0&&(Math.abs(s.z)===1?us.x+=1e-4:us.z+=1e-4,us.normalize(),Bo.crossVectors(s,us)),Bo.normalize(),Al.crossVectors(us,Bo),o[0]=Bo.x,o[4]=Al.x,o[8]=us.x,o[1]=Bo.y,o[5]=Al.y,o[9]=us.y,o[2]=Bo.z,o[6]=Al.z,o[10]=us.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,o=e.elements,i=this.elements,r=s[0],a=s[4],l=s[8],c=s[12],h=s[1],f=s[5],d=s[9],u=s[13],p=s[2],x=s[6],m=s[10],g=s[14],w=s[3],b=s[7],M=s[11],T=s[15],S=o[0],E=o[4],R=o[8],I=o[12],z=o[1],B=o[5],F=o[9],G=o[13],L=o[2],U=o[6],J=o[10],W=o[14],gt=o[3],q=o[7],K=o[11],ft=o[15];return i[0]=r*S+a*z+l*L+c*gt,i[4]=r*E+a*B+l*U+c*q,i[8]=r*R+a*F+l*J+c*K,i[12]=r*I+a*G+l*W+c*ft,i[1]=h*S+f*z+d*L+u*gt,i[5]=h*E+f*B+d*U+u*q,i[9]=h*R+f*F+d*J+u*K,i[13]=h*I+f*G+d*W+u*ft,i[2]=p*S+x*z+m*L+g*gt,i[6]=p*E+x*B+m*U+g*q,i[10]=p*R+x*F+m*J+g*K,i[14]=p*I+x*G+m*W+g*ft,i[3]=w*S+b*z+M*L+T*gt,i[7]=w*E+b*B+M*U+T*q,i[11]=w*R+b*F+M*J+T*K,i[15]=w*I+b*G+M*W+T*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[4],o=t[8],i=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],w=l*u-c*d,b=a*u-c*f,M=a*d-l*f,T=r*u-c*h,S=r*d-l*h,E=r*f-a*h;return e*(x*w-m*b+g*M)-s*(p*w-m*T+g*S)+o*(p*b-x*T+g*E)-i*(p*M-x*S+m*E)}determinantAffine(){let t=this.elements,e=t[0],s=t[4],o=t[8],i=t[1],r=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-a*c)-s*(i*h-a*l)+o*(i*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){let o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=s),this}invert(){let t=this.elements,e=t[0],s=t[1],o=t[2],i=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],w=e*a-s*r,b=e*l-o*r,M=e*c-i*r,T=s*l-o*a,S=s*c-i*a,E=o*c-i*l,R=h*x-f*p,I=h*m-d*p,z=h*g-u*p,B=f*m-d*x,F=f*g-u*x,G=d*g-u*m,L=w*G-b*F+M*B+T*z-S*I+E*R;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(a*G-l*F+c*B)*U,t[1]=(o*F-s*G-i*B)*U,t[2]=(x*E-m*S+g*T)*U,t[3]=(d*S-f*E-u*T)*U,t[4]=(l*z-r*G-c*I)*U,t[5]=(e*G-o*z+i*I)*U,t[6]=(m*M-p*E-g*b)*U,t[7]=(h*E-d*M+u*b)*U,t[8]=(r*F-a*z+c*R)*U,t[9]=(s*z-e*F-i*R)*U,t[10]=(p*S-x*M+g*w)*U,t[11]=(f*M-h*S-u*w)*U,t[12]=(a*I-r*B-l*R)*U,t[13]=(e*B-s*I+o*R)*U,t[14]=(x*b-p*T-m*w)*U,t[15]=(h*T-f*b+d*w)*U,this}scale(t){let e=this.elements,s=t.x,o=t.y,i=t.z;return e[0]*=s,e[4]*=o,e[8]*=i,e[1]*=s,e[5]*=o,e[9]*=i,e[2]*=s,e[6]*=o,e[10]*=i,e[3]*=s,e[7]*=o,e[11]*=i,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,o))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let s=Math.cos(e),o=Math.sin(e),i=1-s,r=t.x,a=t.y,l=t.z,c=i*r,h=i*a;return this.set(c*r+s,c*a-o*l,c*l+o*a,0,c*a+o*l,h*a+s,h*l-o*r,0,c*l-o*a,h*l+o*r,i*l*l+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,o,i,r){return this.set(1,s,i,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,s){let o=this.elements,i=e._x,r=e._y,a=e._z,l=e._w,c=i+i,h=r+r,f=a+a,d=i*c,u=i*h,p=i*f,x=r*h,m=r*f,g=a*f,w=l*c,b=l*h,M=l*f,T=s.x,S=s.y,E=s.z;return o[0]=(1-(x+g))*T,o[1]=(u+M)*T,o[2]=(p-b)*T,o[3]=0,o[4]=(u-M)*S,o[5]=(1-(d+g))*S,o[6]=(m+w)*S,o[7]=0,o[8]=(p+b)*E,o[9]=(m-w)*E,o[10]=(1-(d+x))*E,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,s){let o=this.elements;t.x=o[12],t.y=o[13],t.z=o[14];let i=this.determinantAffine();if(i===0)return s.set(1,1,1),e.identity(),this;let r=ji.set(o[0],o[1],o[2]).length(),a=ji.set(o[4],o[5],o[6]).length(),l=ji.set(o[8],o[9],o[10]).length();i<0&&(r=-r),Hs.copy(this);let c=1/r,h=1/a,f=1/l;return Hs.elements[0]*=c,Hs.elements[1]*=c,Hs.elements[2]*=c,Hs.elements[4]*=h,Hs.elements[5]*=h,Hs.elements[6]*=h,Hs.elements[8]*=f,Hs.elements[9]*=f,Hs.elements[10]*=f,e.setFromRotationMatrix(Hs),s.x=r,s.y=a,s.z=l,this}makePerspective(t,e,s,o,i,r,a=ys,l=!1){let c=this.elements,h=2*i/(e-t),f=2*i/(s-o),d=(e+t)/(e-t),u=(s+o)/(s-o),p,x;if(l)p=i/(r-i),x=r*i/(r-i);else if(a===ys)p=-(r+i)/(r-i),x=-2*r*i/(r-i);else if(a===cr)p=-r/(r-i),x=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,s,o,i,r,a=ys,l=!1){let c=this.elements,h=2/(e-t),f=2/(s-o),d=-(e+t)/(e-t),u=-(s+o)/(s-o),p,x;if(l)p=1/(r-i),x=r/(r-i);else if(a===ys)p=-2/(r-i),x=-(r+i)/(r-i);else if(a===cr)p=-1/(r-i),x=-i/(r-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,s=t.elements;for(let o=0;o<16;o++)if(e[o]!==s[o])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}},ji=new H,Hs=new Re,n2=new H(0,0,0),s2=new H(1,1,1),Bo=new H,Al=new H,us=new H,td=new Re,ed=new Mn,Is=class n{constructor(t=0,e=0,s=0,o=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,o=this._order){return this._x=t,this._y=e,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){let o=t.elements,i=o[0],r=o[4],a=o[8],l=o[1],c=o[5],h=o[9],f=o[2],d=o[6],u=o[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,i),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,i));break;case"ZYX":this._y=Math.asin(-Ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,i)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,i)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,i)):(this._x=Math.atan2(-h,u),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(td,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ed.setFromEuler(this),this.setFromQuaternion(ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Is.DEFAULT_ORDER="XYZ";pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},o2=0,nd=new H,$i=new Mn,fo=new Re,Hl=new H,Zr=new H,i2=new H,r2=new Mn,sd=new H(1,0,0),od=new H(0,1,0),id=new H(0,0,1),rd={type:"added"},a2={type:"removed"},Ki={type:"childadded",child:null},vh={type:"childremoved",child:null},Hn=class n extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=Ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Is,s=new Mn,o=new H(1,1,1);function i(){s.setFromEuler(e,!1)}function r(){e.setFromQuaternion(s,void 0,!1)}e._onChange(i),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Re},normalMatrix:{value:new Ie}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(sd,t)}rotateY(t){return this.rotateOnAxis(od,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return nd.copy(t).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sd,t)}translateY(t){return this.translateOnAxis(od,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fo.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?Hl.copy(t):Hl.set(t,e,s);let o=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fo.lookAt(Zr,Hl,this.up):fo.lookAt(Hl,Zr,this.up),this.quaternion.setFromRotationMatrix(fo),o&&(fo.extractRotation(o.matrixWorld),$i.setFromRotationMatrix(fo),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rd),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(a2),vh.child=t,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fo.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fo.multiply(t.parent.matrixWorld)),t.applyMatrix4(fo),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rd),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,o=this.children.length;s<o;s++){let r=this.children[s].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);let o=this.children;for(let i=0,r=o.length;i<r;i++)o[i].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,i2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,r2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let s=0,o=e.length;s<o;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let s=0,o=e.length;s<o;s++)e[s].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,s=t.y,o=t.z,i=this.matrix.elements;i[12]+=e-i[0]*e-i[4]*s-i[8]*o,i[13]+=s-i[1]*e-i[5]*s-i[9]*o,i[14]+=o-i[2]*e-i[6]*s-i[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let s=0,o=e.length;s<o;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e,s=!1){let o=this.parent;if(t===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0,s)}}toJSON(t){let e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function i(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=i(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];i(t.shapes,f)}else i(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(i(t.materials,this.material[l]));o.material=a}else o.material=i(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];o.animations.push(i(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),p=r(t.nodes);a.length>0&&(s.geometries=a),l.length>0&&(s.materials=l),c.length>0&&(s.textures=c),h.length>0&&(s.images=h),f.length>0&&(s.shapes=f),d.length>0&&(s.skeletons=d),u.length>0&&(s.animations=u),p.length>0&&(s.nodes=p)}return s.object=o,s;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Hn.DEFAULT_UP=new H(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;St=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},l2={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let s of t.hand.values())this._getHandJoint(e,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,s){let o=null,i=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,s),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(o=e.getPose(t.targetRaySpace,s),o===null&&i!==null&&(o=i),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l2)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=i!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let s=new St;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[e.jointName]=s,t.add(s)}return t.joints[e.jointName]}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},No={h:0,s:0,l:0},Cl={h:0,s:0,l:0};Ft=class{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){let o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,je.colorSpaceToWorking(this,e),this}setRGB(t,e,s,o=je.workingColorSpace){return this.r=t,this.g=e,this.b=s,je.colorSpaceToWorking(this,o),this}setHSL(t,e,s,o=je.workingColorSpace){if(t=Cf(t,1),e=Ue(e,0,1),s=Ue(s,0,1),e===0)this.r=this.g=this.b=s;else{let i=s<=.5?s*(1+e):s+e-s*e,r=2*s-i;this.r=Sh(r,i,t+1/3),this.g=Sh(r,i,t),this.b=Sh(r,i,t-1/3)}return je.colorSpaceToWorking(this,o),this}setStyle(t,e=oe){function s(i){i!==void 0&&parseFloat(i)<1&&be("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let i,r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return s(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return s(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,e);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return s(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:be("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let i=o[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(i,16),e);be("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oe){let s=pp[t.toLowerCase()];return s!==void 0?this.setHex(s,e):be("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xo(t.r),this.g=xo(t.g),this.b=xo(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oe){return je.workingToColorSpace(Yn.copy(this),t),Math.round(Ue(Yn.r*255,0,255))*65536+Math.round(Ue(Yn.g*255,0,255))*256+Math.round(Ue(Yn.b*255,0,255))}getHexString(t=oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=je.workingColorSpace){je.workingToColorSpace(Yn.copy(this),e);let s=Yn.r,o=Yn.g,i=Yn.b,r=Math.max(s,o,i),a=Math.min(s,o,i),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let f=r-a;switch(c=h<=.5?f/(r+a):f/(2-r-a),r){case s:l=(o-i)/f+(o<i?6:0);break;case o:l=(i-s)/f+2;break;case i:l=(s-o)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=je.workingColorSpace){return je.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=oe){je.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,s=Yn.g,o=Yn.b;return t!==oe?`color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,e,s){return this.getHSL(No),this.setHSL(No.h+t,No.s+e,No.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(No),t.getHSL(Cl);let s=ia(No.h,Cl.h,e),o=ia(No.s,Cl.s,e),i=ia(No.l,Cl.l,e);return this.setHSL(s,o,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,s=this.g,o=this.b,i=t.elements;return this.r=i[0]*e+i[3]*s+i[6]*o,this.g=i[1]*e+i[4]*s+i[7]*o,this.b=i[2]*e+i[5]*s+i[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Ft;Ft.NAMES=pp;ma=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Eo=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Is,this.environmentIntensity=1,this.environmentRotation=new Is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Cs=new H,uo=new H,Rh=new H,po=new H,Zi=new H,Ji=new H,ad=new H,_h=new H,Ah=new H,Hh=new H,Ch=new hn,zh=new hn,Ph=new hn,Oo=class n{constructor(t=new H,e=new H,s=new H){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,o){o.subVectors(s,e),Cs.subVectors(t,e),o.cross(Cs);let i=o.lengthSq();return i>0?o.multiplyScalar(1/Math.sqrt(i)):o.set(0,0,0)}static getBarycoord(t,e,s,o,i){Cs.subVectors(o,e),uo.subVectors(s,e),Rh.subVectors(t,e);let r=Cs.dot(Cs),a=Cs.dot(uo),l=Cs.dot(Rh),c=uo.dot(uo),h=uo.dot(Rh),f=r*c-a*a;if(f===0)return i.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(r*h-a*l)*d;return i.set(1-u-p,p,u)}static containsPoint(t,e,s,o){return this.getBarycoord(t,e,s,o,po)===null?!1:po.x>=0&&po.y>=0&&po.x+po.y<=1}static getInterpolation(t,e,s,o,i,r,a,l){return this.getBarycoord(t,e,s,o,po)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(i,po.x),l.addScaledVector(r,po.y),l.addScaledVector(a,po.z),l)}static getInterpolatedAttribute(t,e,s,o,i,r){return Ch.setScalar(0),zh.setScalar(0),Ph.setScalar(0),Ch.fromBufferAttribute(t,e),zh.fromBufferAttribute(t,s),Ph.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(Ch,i.x),r.addScaledVector(zh,i.y),r.addScaledVector(Ph,i.z),r}static isFrontFacing(t,e,s,o){return Cs.subVectors(s,e),uo.subVectors(t,e),Cs.cross(uo).dot(o)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,o){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,s,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cs.subVectors(this.c,this.b),uo.subVectors(this.a,this.b),Cs.cross(uo).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,o,i){return n.getInterpolation(t,this.a,this.b,this.c,e,s,o,i)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let s=this.a,o=this.b,i=this.c,r,a;Zi.subVectors(o,s),Ji.subVectors(i,s),_h.subVectors(t,s);let l=Zi.dot(_h),c=Ji.dot(_h);if(l<=0&&c<=0)return e.copy(s);Ah.subVectors(t,o);let h=Zi.dot(Ah),f=Ji.dot(Ah);if(h>=0&&f<=h)return e.copy(o);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(s).addScaledVector(Zi,r);Hh.subVectors(t,i);let u=Zi.dot(Hh),p=Ji.dot(Hh);if(p>=0&&u<=p)return e.copy(i);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(s).addScaledVector(Ji,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return ad.subVectors(i,o),a=(f-h)/(f-h+(u-p)),e.copy(o).addScaledVector(ad,a);let g=1/(m+x+d);return r=x*g,a=d*g,e.copy(s).addScaledVector(Zi,r).addScaledVector(Ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uo=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(zs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(zs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let s=zs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let i=s.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=i.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,zs):zs.fromBufferAttribute(i,r),zs.applyMatrix4(t.matrixWorld),this.expandByPoint(zs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zl.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),zl.copy(s.boundingBox)),zl.applyMatrix4(t.matrixWorld),this.union(zl)}let o=t.children;for(let i=0,r=o.length;i<r;i++)this.expandByObject(o[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zs),zs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jr),Pl.subVectors(this.max,Jr),Qi.subVectors(t.a,Jr),tr.subVectors(t.b,Jr),er.subVectors(t.c,Jr),Do.subVectors(tr,Qi),Fo.subVectors(er,tr),di.subVectors(Qi,er);let e=[0,-Do.z,Do.y,0,-Fo.z,Fo.y,0,-di.z,di.y,Do.z,0,-Do.x,Fo.z,0,-Fo.x,di.z,0,-di.x,-Do.y,Do.x,0,-Fo.y,Fo.x,0,-di.y,di.x,0];return!Ih(e,Qi,tr,er,Pl)||(e=[1,0,0,0,1,0,0,0,1],!Ih(e,Qi,tr,er,Pl))?!1:(Il.crossVectors(Do,Fo),e=[Il.x,Il.y,Il.z],Ih(e,Qi,tr,er,Pl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mo),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mo=[new H,new H,new H,new H,new H,new H,new H,new H],zs=new H,zl=new Uo,Qi=new H,tr=new H,er=new H,Do=new H,Fo=new H,di=new H,Jr=new H,Pl=new H,Il=new H,pi=new H;An=new H,Ll=new vt,c2=0,_e=class extends Qs{constructor(t,e,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=Af,this.updateRanges=[],this.gpuType=Ds,this.version=0,this._normalizationScale=t!==void 0?w0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let o=0,i=this.itemSize;o<i;o++)this.array[t+o]=e.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)Ll.fromBufferAttribute(this,e),Ll.applyMatrix3(t),this.setXY(e,Ll.x,Ll.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)An.fromBufferAttribute(this,e),An.applyMatrix3(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,e,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,e,s,o,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):If(t,this.array)}},pr=class extends _e{constructor(t,e,s){super(new Uint16Array(t),e,s)}},mr=class extends _e{constructor(t,e,s){super(new Uint32Array(t),e,s)}},Nt=class extends _e{constructor(t,e,s){super(new Float32Array(t),e,s)}},h2=new Uo,Qr=new H,Lh=new H,yo=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let s=this.center;e!==void 0?s.copy(e):h2.setFromPoints(t).getCenter(s);let o=0;for(let i=0,r=t.length;i<r;i++)o=Math.max(o,s.distanceToSquared(t[i]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let s=Math.sqrt(e),o=(s-this.radius)*.5;this.center.addScaledVector(Qr,o/s),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Lh)),this.expandByPoint(Qr.copy(t.center).sub(Lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},f2=0,Es=new Re,kh=new Hn,nr=new H,ds=new Uo,ta=new Uo,Nn=new H,Zt=class n extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f2++}),this.uuid=Ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bm(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let i=new Ie().getNormalMatrix(t);s.applyNormalMatrix(i),s.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Es.makeRotationFromQuaternion(t),this.applyMatrix4(Es),this}rotateX(t){return Es.makeRotationX(t),this.applyMatrix4(Es),this}rotateY(t){return Es.makeRotationY(t),this.applyMatrix4(Es),this}rotateZ(t){return Es.makeRotationZ(t),this.applyMatrix4(Es),this}translate(t,e,s){return Es.makeTranslation(t,e,s),this.applyMatrix4(Es),this}scale(t,e,s){return Es.makeScale(t,e,s),this.applyMatrix4(Es),this}lookAt(t){return kh.lookAt(t),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let s=[];for(let o=0,i=t.length;o<i;o++){let r=t[o];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Nt(s,3))}else{let s=Math.min(t.length,e.count);for(let o=0;o<s;o++){let i=t[o];e.setXYZ(o,i.x,i.y,i.z||0)}t.length>e.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Uo);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let i=e[s];ds.setFromBufferAttribute(i),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,ds.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,ds.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(ds.min),this.boundingBox.expandByPoint(ds.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yo);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let s=this.boundingSphere.center;if(ds.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let a=e[i];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(ds.min,ta.min),ds.expandByPoint(Nn),Nn.addVectors(ds.max,ta.max),ds.expandByPoint(Nn)):(ds.expandByPoint(ta.min),ds.expandByPoint(ta.max))}ds.getCenter(s);let o=0;for(let i=0,r=t.count;i<r;i++)Nn.fromBufferAttribute(t,i),o=Math.max(o,s.distanceToSquared(Nn));if(e)for(let i=0,r=e.length;i<r;i++){let a=e[i],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Nn.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(t,c),Nn.add(nr)),o=Math.max(o,s.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=e.position,o=e.normal,i=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==s.count)&&(r=new _e(new Float32Array(4*s.count),4),this.setAttribute("tangent",r));let a=[],l=[],c=new Uint8Array(s.count);for(let I=0;I<s.count;I++)a[I]=new H,l[I]=new H;let h=new H,f=new H,d=new H,u=new vt,p=new vt,x=new vt,m=new H,g=new H;function w(I,z,B){c[I]=c[z]=c[B]=1,h.fromBufferAttribute(s,I),f.fromBufferAttribute(s,z),d.fromBufferAttribute(s,B),u.fromBufferAttribute(i,I),p.fromBufferAttribute(i,z),x.fromBufferAttribute(i,B),f.sub(h),d.sub(h),p.sub(u),x.sub(u);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(F),a[I].add(m),a[z].add(m),a[B].add(m),l[I].add(g),l[z].add(g),l[B].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,z=b.length;I<z;++I){let B=b[I],F=B.start,G=B.count;for(let L=F,U=F+G;L<U;L+=3)w(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new H,T=new H,S=new H,E=new H;function R(I){S.fromBufferAttribute(o,I),E.copy(S);let z=a[I];M.copy(z),M.sub(S.multiplyScalar(S.dot(z))).normalize(),T.crossVectors(E,z);let F=T.dot(l[I])<0?-1:1;r.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,z=s.count;I<z;++I)c[I]&&R(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==e.count)s=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let d=0,u=s.count;d<u;d++)s.setXYZ(d,0,0,0);let o=new H,i=new H,r=new H,a=new H,l=new H,c=new H,h=new H,f=new H;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);o.fromBufferAttribute(e,p),i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,i),f.subVectors(o,i),h.cross(f),a.fromBufferAttribute(s,p),l.fromBufferAttribute(s,x),c.fromBufferAttribute(s,m),a.add(h),l.add(h),c.add(h),s.setXYZ(p,a.x,a.y,a.z),s.setXYZ(x,l.x,l.y,l.z),s.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)o.fromBufferAttribute(e,d+0),i.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,i),f.subVectors(o,i),h.cross(f),s.setXYZ(d+0,h.x,h.y,h.z),s.setXYZ(d+1,h.x,h.y,h.z),s.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)Nn.fromBufferAttribute(t,e),Nn.normalize(),t.setXYZ(e,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[u++]}return new _e(d,h,f)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,s=this.index.array,o=this.attributes;for(let a in o){let l=o[a],c=t(l,s);e.setAttribute(a,c)}let i=this.morphAttributes;for(let a in i){let l=[],c=i[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,s);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let s=this.attributes;for(let l in s){let c=s[l];t.data.attributes[l]=c.toJSON(t.data)}let o={},i=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(o[l]=h,i=!0)}i&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let s=t.index;s!==null&&this.setIndex(s.clone());let o=t.attributes;for(let c in o){let h=o[c];this.setAttribute(c,h.clone(e))}let i=t.morphAttributes;for(let c in i){let h=[],f=i[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ga=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Af,this.updateRanges=[],this.version=0,this.uuid=Ao()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,s){t*=this.stride,s*=e.stride;for(let o=0,i=this.stride;o<i;o++)this.array[t+o]=e.array[s+o];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let s=new this.array.constructor(t.arrayBuffers[e]),o=new this.constructor(s,this.stride);return o.setUsage(this.usage),o}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let s={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}};ts=new H,xa=class n{constructor(t,e,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=s,this.normalized=o,this._normalizationScale=t!==void 0?w0(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,s=this.data.count;e<s;e++)ts.fromBufferAttribute(this,e),ts.applyMatrix4(t),this.setXYZ(e,ts.x,ts.y,ts.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)ts.fromBufferAttribute(this,e),ts.applyNormalMatrix(t),this.setXYZ(e,ts.x,ts.y,ts.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)ts.fromBufferAttribute(this,e),ts.transformDirection(t),this.setXYZ(e,ts.x,ts.y,ts.z);return this}getComponent(t,e){let s=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,e,s){return this.normalized&&(s=this._normalize(s)),this.data.array[t*this.data.stride+this.offset+e]=s,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=s,this}setXYZ(t,e,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,e,s,o,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=i,this}clone(t){if(t===void 0){ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[o+i])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[o+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):If(t,this.data.array)}},Bh=new H,u2=new H,d2=new Ie,Ps=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,s,o){return this.normal.set(t,e,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,s){let o=Bh.subVectors(s,e).cross(u2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,s=!0){let o=t.delta(Bh),i=this.normal.dot(o);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return s===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(o,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return e<0&&s>0||s<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let s=e||d2.getNormalMatrix(t),o=this.coplanarPoint(Bh).applyMatrix4(t),i=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},p2=0,ws=class extends Qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p2++}),this.uuid=Ao(),this.name="",this.type="Material",this.blending=vr,this.side=vo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rf,this.blendDst=af,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ec,this.stencilZFail=ec,this.stencilZPass=ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let s=t[e];if(s===void 0){be(`Material: parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){be(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector2&&s&&s.isVector2||o&&o.isEuler&&s&&s.isEuler||o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(i){let r=[];for(let a in i){let l=i[a];delete l.metadata,r.push(l)}return r}if(e){let i=o(t.textures),r=o(t.images);i.length>0&&(s.textures=i),r.length>0&&(s.images=r)}return s}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new Ps().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new vt().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,s=null;if(e!==null){let o=e.length;s=new Array(o);for(let i=0;i!==o;++i)s[i]=e[i].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},go=new H,Nh=new H,kl=new H,Bl=new H,gr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,go)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=go.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(go.copy(this.origin).addScaledVector(this.direction,e),go.distanceToSquared(t))}distanceSqToSegment(t,e,s,o){Nh.copy(t).add(e).multiplyScalar(.5),kl.copy(e).sub(t).normalize(),Bl.copy(this.origin).sub(Nh);let i=t.distanceTo(e)*.5,r=-this.direction.dot(kl),a=Bl.dot(this.direction),l=-Bl.dot(kl),c=Bl.lengthSq(),h=Math.abs(1-r*r),f,d,u,p;if(h>0)if(f=r*l-a,d=r*a-l,p=i*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+r*d+2*a)+d*(r*f+d+2*l)+c}else d=i,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*l)+c;else d=-i,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-r*i+a)),d=f>0?-i:Math.min(Math.max(-i,-l),i),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-i,-l),i),u=d*(d+2*l)+c):(f=Math.max(0,-(r*i+a)),d=f>0?i:Math.min(Math.max(-i,-l),i),u=-f*f+d*(d+2*l)+c);else d=r>0?-i:i,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*l)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,f),o&&o.copy(Nh).addScaledVector(kl,d),u}intersectSphere(t,e){if(t.radius<0)return null;go.subVectors(t.center,this.origin);let s=go.dot(this.direction),o=go.dot(go)-s*s,i=t.radius*t.radius;if(o>i)return null;let r=Math.sqrt(i-o),a=s-r,l=s+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){let s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,o,i,r,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(s=(t.min.x-d.x)*c,o=(t.max.x-d.x)*c):(s=(t.max.x-d.x)*c,o=(t.min.x-d.x)*c),h>=0?(i=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(i=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),s>r||i>o||((i>s||isNaN(s))&&(s=i),(r<o||isNaN(o))&&(o=r),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),s>l||a>o)||((a>s||s!==s)&&(s=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(s>=0?s:o,e)}intersectsBox(t){return this.intersectBox(t,go)!==null}intersectTriangle(t,e,s,o,i){let r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-r.x,d=t.y-r.y,u=t.z-r.z,p=e.x-r.x,x=e.y-r.y,m=e.z-r.z,g=s.x-r.x,w=s.y-r.y,b=s.z-r.z,M=Math.abs(l),T=Math.abs(c),S=Math.abs(h),E,R,I,z,B,F,G,L,U,J,W,gt;if(M>=T&&M>=S?(I=l,F=f,U=p,gt=g,l>=0?(E=c,R=h,z=d,B=u,G=x,L=m,J=w,W=b):(E=h,R=c,z=u,B=d,G=m,L=x,J=b,W=w)):T>=S?(I=c,F=d,U=x,gt=w,c>=0?(E=h,R=l,z=u,B=f,G=m,L=p,J=b,W=g):(E=l,R=h,z=f,B=u,G=p,L=m,J=g,W=b)):(I=h,F=u,U=m,gt=b,h>=0?(E=l,R=c,z=f,B=d,G=p,L=x,J=g,W=w):(E=c,R=l,z=d,B=f,G=x,L=p,J=w,W=g)),I===0)return null;let q=E/I,K=R/I,ft=1/I,Et=z-q*F,Wt=B-K*F,et=G-q*U,$=L-K*U,ut=J-q*gt,wt=W-K*gt,st=ut*$-wt*et,rt=Et*wt-Wt*ut,Xt=et*Wt-$*Et;if(o){if(st<0||rt<0||Xt<0)return null}else if((st<0||rt<0||Xt<0)&&(st>0||rt>0||Xt>0))return null;let Ot=st+rt+Xt;if(Ot===0)return null;let Qt=ft*(st*F+rt*U+Xt*gt);return(Ot>0?Qt<0:Qt>0)?null:this.at(Qt/Ot,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Is,this.combine=lf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cd=new Re,mi=new gr,Nl=new yo,hd=new H,Dl=new H,Fl=new H,Gl=new H,Dh=new H,Ol=new H,fd=new H,Ul=new H,A=class extends Hn{constructor(t=new Zt,e=new pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let o=e[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=o.length;i<r;i++){let a=o[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(t,e){let s=this.geometry,o=s.attributes.position,i=s.morphAttributes.position,r=s.morphTargetsRelative;e.fromBufferAttribute(o,t);let a=this.morphTargetInfluences;if(i&&a){Ol.set(0,0,0);for(let l=0,c=i.length;l<c;l++){let h=a[l],f=i[l];h!==0&&(Dh.fromBufferAttribute(f,t),r?Ol.addScaledVector(Dh,h):Ol.addScaledVector(Dh.sub(e),h))}e.add(Ol)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,o=this.material,i=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Nl.copy(s.boundingSphere),Nl.applyMatrix4(i),mi.copy(t.ray).recast(t.near),!(Nl.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Nl,hd)===null||mi.origin.distanceToSquared(hd)>(t.far-t.near)**2))&&(cd.copy(i).invert(),mi.copy(t.ray).applyMatrix4(cd),!(s.boundingBox!==null&&mi.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,s){let o,i=this.geometry,r=this.material,a=i.index,l=i.attributes.position,c=i.attributes.uv,h=i.attributes.uv1,f=i.attributes.normal,d=i.groups,u=i.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],w=Math.max(m.start,u.start),b=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=w,T=b;M<T;M+=3){let S=a.getX(M),E=a.getX(M+1),R=a.getX(M+2);o=Vl(this,g,t,s,c,h,f,S,E,R),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let w=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);o=Vl(this,r,t,s,c,h,f,w,b,M),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],w=Math.max(m.start,u.start),b=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=w,T=b;M<T;M+=3){let S=M,E=M+1,R=M+2;o=Vl(this,g,t,s,c,h,f,S,E,R),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let w=m,b=m+1,M=m+2;o=Vl(this,r,t,s,c,h,f,w,b,M),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}}};dc=class extends ns{constructor(t=null,e=1,s=1,o,i,r,a,l,c=Dn,h=Dn,f,d){super(null,r,a,l,c,h,o,i,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xr=class extends _e{constructor(t,e,s,o=1){super(t,e,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gi=new yo,g2=new vt(.5,.5),Wl=new H,Vo=class{constructor(t=new Ps,e=new Ps,s=new Ps,o=new Ps,i=new Ps,r=new Ps){this.planes=[t,e,s,o,i,r]}set(t,e,s,o,i,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(s),a[3].copy(o),a[4].copy(i),a[5].copy(r),this}copy(t){let e=this.planes;for(let s=0;s<6;s++)e[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,e=ys,s=!1){let o=this.planes,i=t.elements,r=i[0],a=i[1],l=i[2],c=i[3],h=i[4],f=i[5],d=i[6],u=i[7],p=i[8],x=i[9],m=i[10],g=i[11],w=i[12],b=i[13],M=i[14],T=i[15];if(o[0].setComponents(c-r,u-h,g-p,T-w).normalize(),o[1].setComponents(c+r,u+h,g+p,T+w).normalize(),o[2].setComponents(c+a,u+f,g+x,T+b).normalize(),o[3].setComponents(c-a,u-f,g-x,T-b).normalize(),s)o[4].setComponents(l,d,m,M).normalize(),o[5].setComponents(c-l,u-d,g-m,T-M).normalize();else if(o[4].setComponents(c-l,u-d,g-m,T-M).normalize(),e===ys)o[5].setComponents(c+l,u+d,g+m,T+M).normalize();else if(e===cr)o[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);let e=g2.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){let e=this.planes,s=t.center,o=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let e=this.planes;for(let s=0;s<6;s++){let o=e[s];if(Wl.x=o.normal.x>0?t.max.x:t.min.x,Wl.y=o.normal.y>0?t.max.y:t.min.y,Wl.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ud=new Re,pc=class n{constructor(){this.coordinateSystem=ys,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,s=this._frustums;for(let o=0;o<e.length;o++){let i=e[o];ud.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),s[o]===void 0&&(s[o]=new Vo),s[o].setFromProjectionMatrix(ud,i.coordinateSystem,i.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,s=t._frustums;for(let o=0;o<t._count;o++)e[o]===void 0&&(e[o]=new Vo),e[o].copy(s[o]);return this._count=t._count,this}clone(){return new n().copy(this)}},xi=class extends ws{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},mc=new H,gc=new H,dd=new Re,ea=new gr,Xl=new yo,Fh=new H,pd=new H,xc=class extends Hn{constructor(t=new Zt,e=new xi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,s=[0];for(let o=1,i=e.count;o<i;o++)mc.fromBufferAttribute(e,o-1),gc.fromBufferAttribute(e,o),s[o]=s[o-1],s[o]+=mc.distanceTo(gc);t.setAttribute("lineDistance",new Nt(s,1))}else be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,o=this.matrixWorld,i=t.params.Line.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Xl.copy(s.boundingSphere),Xl.applyMatrix4(o),Xl.radius+=i,t.ray.intersectsSphere(Xl)===!1)return;dd.copy(o).invert(),ea.copy(t.ray).applyMatrix4(dd);let a=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=s.index,d=s.attributes.position;if(h!==null){let u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let x=u,m=p-1;x<m;x+=c){let g=h.getX(x),w=h.getX(x+1),b=Yl(this,t,ea,l,g,w,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(u),g=Yl(this,t,ea,l,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let x=u,m=p-1;x<m;x+=c){let g=Yl(this,t,ea,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Yl(this,t,ea,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let o=e[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=o.length;i<r;i++){let a=o[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};md=new H,gd=new H,Mr=class extends xc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,s=[];for(let o=0,i=e.count;o<i;o+=2)md.fromBufferAttribute(e,o),gd.fromBufferAttribute(e,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+md.distanceTo(gd);t.setAttribute("lineDistance",new Nt(s,1))}else be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mi=class extends ws{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xd=new Re,jh=new gr,ql=new yo,jl=new H,wo=class extends Hn{constructor(t=new Zt,e=new Mi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,o=this.matrixWorld,i=t.params.Points.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),ql.copy(s.boundingSphere),ql.applyMatrix4(o),ql.radius+=i,t.ray.intersectsSphere(ql)===!1)return;xd.copy(o).invert(),jh.copy(t.ray).applyMatrix4(xd);let a=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=s.index,f=s.attributes.position;if(c!==null){let d=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let p=d,x=u;p<x;p++){let m=c.getX(p);jl.fromBufferAttribute(f,m),Md(jl,m,l,o,t,e,this)}}else{let d=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let p=d,x=u;p<x;p++)jl.fromBufferAttribute(f,p),Md(jl,p,l,o,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let o=e[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=o.length;i<r;i++){let a=o[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};Ma=class extends ns{constructor(t=[],e=bi,s,o,i,r,a,l,c,h){super(t,e,s,o,i,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ye=class extends ns{constructor(t,e,s,o,i,r,a,l,c){super(t,e,s,o,i,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bo=class extends ns{constructor(t,e,s=Ns,o,i,r,a=Dn,l=Dn,c,h=Mo,f=1){if(h!==Mo&&h!==Ro)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,o,i,r,a,l,h,s,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends bo{constructor(t,e=Ns,s=bi,o,i,r=Dn,a=Dn,l,c=Mo){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,s,o,i,r,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ya=class extends ns{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},X=class n extends Zt{constructor(t=1,e=1,s=1,o=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:o,heightSegments:i,depthSegments:r};let a=this;o=Math.floor(o),i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,s,e,t,r,i,0),p("z","y","x",1,-1,s,e,-t,r,i,1),p("x","z","y",1,1,t,s,e,o,r,2),p("x","z","y",1,-1,t,s,-e,o,r,3),p("x","y","z",1,-1,t,e,s,o,i,4),p("x","y","z",-1,-1,t,e,-s,o,i,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2));function p(x,m,g,w,b,M,T,S,E,R,I){let z=M/E,B=T/R,F=M/2,G=T/2,L=S/2,U=E+1,J=R+1,W=0,gt=0,q=new H;for(let K=0;K<J;K++){let ft=K*B-G;for(let Et=0;Et<U;Et++){let Wt=Et*z-F;q[x]=Wt*w,q[m]=ft*b,q[g]=L,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=S>0?1:-1,h.push(q.x,q.y,q.z),f.push(Et/E),f.push(1-K/R),W+=1}}for(let K=0;K<R;K++)for(let ft=0;ft<E;ft++){let Et=d+ft+U*K,Wt=d+ft+U*(K+1),et=d+(ft+1)+U*(K+1),$=d+(ft+1)+U*K;l.push(Et,Wt,$),l.push(Wt,et,$),gt+=6}a.addGroup(u,gt,I),u+=gt,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ls=class n extends Zt{constructor(t=1,e=1,s=4,o=8,i=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:s,radialSegments:o,heightSegments:i},e=Math.max(0,e),s=Math.max(1,Math.floor(s)),o=Math.max(3,Math.floor(o)),i=Math.max(1,Math.floor(i));let r=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,d=e,u=2*f+d,p=s*2+i,x=o+1,m=new H,g=new H;for(let w=0;w<=p;w++){let b=0,M=0,T=0,S=0;if(w<=s){let I=w/s,z=I*Math.PI/2;M=-h-t*Math.cos(z),T=t*Math.sin(z),S=-t*Math.cos(z),b=I*f}else if(w<=s+i){let I=(w-s)/i;M=-h+I*e,T=t,S=0,b=f+I*d}else{let I=(w-s-i)/s,z=I*Math.PI/2;M=h+t*Math.sin(z),T=t*Math.cos(z),S=t*Math.sin(z),b=f+d+I*f}let E=Math.max(0,Math.min(1,b/u)),R=0;w===0?R=.5/o:w===p&&(R=-.5/o);for(let I=0;I<=o;I++){let z=I/o,B=z*Math.PI*2,F=Math.sin(B),G=Math.cos(B);g.x=-T*G,g.y=M,g.z=T*F,a.push(g.x,g.y,g.z),m.set(-T*G,S,T*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(z+R,E)}if(w>0){let I=(w-1)*x;for(let z=0;z<o;z++){let B=I+z,F=I+z+1,G=w*x+z,L=w*x+z+1;r.push(B,F,G),r.push(F,L,G)}}}this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Cn=class n extends Zt{constructor(t=1,e=32,s=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:s,thetaLength:o},e=Math.max(3,e);let i=[],r=[],a=[],l=[],c=new H,h=new vt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=s+f/e*o;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)i.push(f,f+1,0);this.setIndex(i),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rt=class n extends Zt{constructor(t=1,e=1,s=1,o=32,i=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:o,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:l};let c=this;o=Math.floor(o),i=Math.floor(i);let h=[],f=[],d=[],u=[],p=0,x=[],m=s/2,g=0;w(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(u,2));function w(){let M=new H,T=new H,S=0,E=(e-t)/s;for(let R=0;R<=i;R++){let I=[],z=R/i,B=z*(e-t)+t;for(let F=0;F<=o;F++){let G=F/o,L=G*l+a,U=Math.sin(L),J=Math.cos(L);T.x=B*U,T.y=-z*s+m,T.z=B*J,f.push(T.x,T.y,T.z),M.set(U,E,J).normalize(),d.push(M.x,M.y,M.z),u.push(G,1-z),I.push(p++)}x.push(I)}for(let R=0;R<o;R++)for(let I=0;I<i;I++){let z=x[I][R],B=x[I+1][R],F=x[I+1][R+1],G=x[I][R+1];(t>0||I!==0)&&(h.push(z,B,G),S+=3),(e>0||I!==i-1)&&(h.push(B,F,G),S+=3)}c.addGroup(g,S,0),g+=S}function b(M){let T=p,S=new vt,E=new H,R=0,I=M===!0?t:e,z=M===!0?1:-1;for(let F=1;F<=o;F++)f.push(0,m*z,0),d.push(0,z,0),u.push(.5,.5),p++;let B=p;for(let F=0;F<=o;F++){let L=F/o*l+a,U=Math.cos(L),J=Math.sin(L);E.x=I*J,E.y=m*z,E.z=I*U,f.push(E.x,E.y,E.z),d.push(0,z,0),S.x=U*.5+.5,S.y=J*.5*z+.5,u.push(S.x,S.y),p++}for(let F=0;F<o;F++){let G=T+F,L=B+F;M===!0?h.push(L,L+1,G):h.push(L+1,L,G),R+=3}c.addGroup(g,R,M===!0?1:2),g+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},an=class n extends Rt{constructor(t=1,e=1,s=32,o=1,i=!1,r=0,a=Math.PI*2){super(0,t,e,s,o,i,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:s,heightSegments:o,openEnded:i,thetaStart:r,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){be("Curve: .getPoint() not implemented.")}getPointAt(t,e){let s=this.getUtoTmapping(t);return this.getPoint(s,e)}getPoints(t=5){let e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return e}getSpacedPoints(t=5){let e=[];for(let s=0;s<=t;s++)e.push(this.getPointAt(s/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],s,o=this.getPoint(0),i=0;e.push(0);for(let r=1;r<=t;r++)s=this.getPoint(r/t),i+=s.distanceTo(o),e.push(i),o=s;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let s=this.getLengths(),o=0,i=s.length,r;e?r=e:r=t*s[i-1];let a=0,l=i-1,c;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),c=s[o]-r,c<0)a=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,s[o]===r)return o/(i-1);let h=s[o],d=s[o+1]-h,u=(r-h)/d;return(o+u)/(i-1)}getTangent(t,e){let o=t-1e-4,i=t+1e-4;o<0&&(o=0),i>1&&(i=1);let r=this.getPoint(o),a=this.getPoint(i),l=e||(r.isVector2?new vt:new H);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let s=this.getUtoTmapping(t);return this.getTangent(s,e)}computeFrenetFrames(t,e=!1){let s=new H,o=[],i=[],r=[],a=new H,l=new Re;for(let u=0;u<=t;u++){let p=u/t;o[u]=this.getTangentAt(p,new H)}i[0]=new H,r[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(o[0].x),f=Math.abs(o[0].y),d=Math.abs(o[0].z);h<=c&&(c=h,s.set(1,0,0)),f<=c&&(c=f,s.set(0,1,0)),d<=c&&s.set(0,0,1),a.crossVectors(o[0],s).normalize(),i[0].crossVectors(o[0],a),r[0].crossVectors(o[0],i[0]);for(let u=1;u<=t;u++){if(i[u]=i[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(o[u-1],o[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ue(o[u-1].dot(o[u]),-1,1));i[u].applyMatrix4(l.makeRotationAxis(a,p))}r[u].crossVectors(o[u],i[u])}if(e===!0){let u=Math.acos(Ue(i[0].dot(i[t]),-1,1));u/=t,o[0].dot(a.crossVectors(i[0],i[t]))>0&&(u=-u);for(let p=1;p<=t;p++)i[p].applyMatrix4(l.makeRotationAxis(o[p],u*p)),r[p].crossVectors(o[p],i[p])}return{tangents:o,normals:i,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends gs{constructor(t=0,e=0,s=1,o=1,i=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=s,this.yRadius=o,this.aStartAngle=i,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let s=e,o=Math.PI*2,i=this.aEndAngle-this.aStartAngle,r=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=o;for(;i>o;)i-=o;i<Number.EPSILON&&(r?i=0:i=o),this.aClockwise===!0&&!r&&(i===o?i=-o:i=i-o);let a=this.aStartAngle+t*i,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return s.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mc=class extends Er{constructor(t,e,s,o,i,r){super(t,e,s,s,o,i,r),this.isArcCurve=!0,this.type="ArcCurve"}};Ed=new H,yd=new H,Gh=new Lf,Oh=new Lf,Uh=new Lf,On=class extends gs{constructor(t=[],e=!1,s="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=s,this.tension=o}getPoint(t,e=new H){let s=e,o=this.points,i=o.length,r=(i-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/i)+1)*i:l===0&&a===i-1&&(a=i-2,l=1);let c,h;this.closed||a>0?c=o[(a-1)%i]:(yd.subVectors(o[0],o[1]).add(o[0]),c=yd);let f=o[a%i],d=o[(a+1)%i];if(this.closed||a+2<i?h=o[(a+2)%i]:(Ed.subVectors(o[i-1],o[i-2]).add(o[i-1]),h=Ed),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Gh.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,x,m),Oh.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,x,m),Uh.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Oh.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Uh.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return s.set(Gh.calc(l),Oh.calc(l),Uh.calc(l)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){let o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let o=t.points[e];this.points.push(new H().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};wa=class extends gs{constructor(t=new vt,e=new vt,s=new vt,o=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=s,this.v3=o}getPoint(t,e=new vt){let s=e,o=this.v0,i=this.v1,r=this.v2,a=this.v3;return s.set(aa(t,o.x,i.x,r.x,a.x),aa(t,o.y,i.y,r.y,a.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ec=class extends gs{constructor(t=new H,e=new H,s=new H,o=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=s,this.v3=o}getPoint(t,e=new H){let s=e,o=this.v0,i=this.v1,r=this.v2,a=this.v3;return s.set(aa(t,o.x,i.x,r.x,a.x),aa(t,o.y,i.y,r.y,a.y),aa(t,o.z,i.z,r.z,a.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends gs{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends gs{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends gs{constructor(t=new vt,e=new vt,s=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new vt){let s=e,o=this.v0,i=this.v1,r=this.v2;return s.set(ra(t,o.x,i.x,r.x),ra(t,o.y,i.y,r.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends gs{constructor(t=new H,e=new H,s=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new H){let s=e,o=this.v0,i=this.v1,r=this.v2;return s.set(ra(t,o.x,i.x,r.x),ra(t,o.y,i.y,r.y),ra(t,o.z,i.z,r.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends gs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let s=e,o=this.points,i=(o.length-1)*t,r=Math.floor(i),a=i-r,l=o[r===0?r:r-1],c=o[r],h=o[r>o.length-2?o.length-1:r+1],f=o[r>o.length-3?o.length-1:r+2];return s.set(wd(a,l.x,c.x,h.x,f.x),wd(a,l.y,c.y,h.y,f.y)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let o=t.points[e];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){let o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let o=t.points[e];this.points.push(new vt().fromArray(o))}return this}},yc=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:On,CubicBezierCurve:wa,CubicBezierCurve3:Ec,EllipseCurve:Er,LineCurve:ba,LineCurve3:Ta,QuadraticBezierCurve:va,QuadraticBezierCurve3:Sa,SplineCurve:Ra}),_a=class extends gs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[s](e,t))}return this}getPoint(t,e){let s=t*this.getLength(),o=this.getCurveLengths(),i=0;for(;i<o.length;){if(o[i]>=s){let r=o[i]-s,a=this.curves[i],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}i++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let s=0,o=this.curves.length;s<o;s++)e+=this.curves[s].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],s;for(let o=0,i=this.curves;o<i.length;o++){let r=i[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];s&&s.equals(h)||(e.push(h),s=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){let o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,s=this.curves.length;e<s;e++){let o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){let o=t.curves[e];this.curves.push(new yc[o.type]().fromJSON(o))}return this.cacheLengths=null,this}},Aa=class extends _a{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,s=t.length;e<s;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let s=new ba(this.currentPoint.clone(),new vt(t,e));return this.curves.push(s),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,s,o){let i=new va(this.currentPoint.clone(),new vt(t,e),new vt(s,o));return this.curves.push(i),this.currentPoint.set(s,o),this}bezierCurveTo(t,e,s,o,i,r){let a=new wa(this.currentPoint.clone(),new vt(t,e),new vt(s,o),new vt(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),s=new Ra(e);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,s,o,i,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,s,o,i,r),this}absarc(t,e,s,o,i,r){return this.absellipse(t,e,s,s,o,i,r),this}ellipse(t,e,s,o,i,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,s,o,i,r,a,l),this}absellipse(t,e,s,o,i,r,a,l){let c=new Er(t,e,s,o,i,r,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zn=class extends Aa{constructor(t){super(t),this.uuid=Ao(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let s=0,o=this.holes.length;s<o;s++)e[s]=this.holes[s].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){let o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,s=this.holes.length;e<s;e++){let o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){let o=t.holes[e];this.holes.push(new Aa().fromJSON(o))}return this}};Zh=class{static triangulate(t,e,s=2){return v2(t,e,s)}},jn=class n{static area(t){let e=t.length,s=0;for(let o=e-1,i=0;i<e;o=i++)s+=t[o].x*t[i].y-t[i].x*t[o].y;return s*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let s=[],o=[],i=[];Td(t),vd(s,t);let r=t.length;e.forEach(Td);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,vd(s,e[l]);let a=Zh.triangulate(s,o);for(let l=0;l<a.length;l+=3)i.push(a.slice(l,l+3));return i}};Ls=class n extends Zt{constructor(t=new zn([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let s=this,o=[],i=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];r(c)}this.setAttribute("position",new Nt(o,3)),this.setAttribute("uv",new Nt(i,2)),this.computeVertexNormals();function r(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:O2,b,M=!1,T,S,E,R;if(g){b=g.getSpacedPoints(h),M=!0,d=!1;let dt=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,dt),S=new H,E=new H,R=new H}d||(m=0,u=0,p=0,x=0);let I=a.extractPoints(c),z=I.shape,B=I.holes;if(!jn.isClockWise(z)){z=z.reverse();for(let dt=0,at=B.length;dt<at;dt++){let Ht=B[dt];jn.isClockWise(Ht)&&(B[dt]=Ht.reverse())}}function G(dt){let Ht=10000000000000001e-36,At=dt[0];for(let Lt=1;Lt<=dt.length;Lt++){let ge=Lt%dt.length,Jt=dt[ge],le=Jt.x-At.x,ve=Jt.y-At.y,ot=le*le+ve*ve,P=Math.max(Math.abs(Jt.x),Math.abs(Jt.y),Math.abs(At.x),Math.abs(At.y)),Ut=Ht*P*P;if(ot<=Ut){dt.splice(ge,1),Lt--;continue}At=Jt}}G(z),B.forEach(G);let L=B.length,U=z;for(let dt=0;dt<L;dt++){let at=B[dt];z=z.concat(at)}function J(dt,at,Ht){return at||Pe("ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(at,Ht)}let W=z.length;function gt(dt,at,Ht){let At,Lt,ge,Jt=dt.x-at.x,le=dt.y-at.y,ve=Ht.x-dt.x,ot=Ht.y-dt.y,P=Jt*Jt+le*le,Ut=Jt*ot-le*ve;if(Math.abs(Ut)>Number.EPSILON){let Yt=Math.sqrt(P),Ae=Math.sqrt(ve*ve+ot*ot),_t=at.x-le/Yt,Ne=at.y+Jt/Yt,lt=Ht.x-ot/Ae,Tt=Ht.y+ve/Ae,C=((lt-_t)*ot-(Tt-Ne)*ve)/(Jt*ot-le*ve);At=_t+Jt*C-dt.x,Lt=Ne+le*C-dt.y;let v=At*At+Lt*Lt;if(v<=2)return new vt(At,Lt);ge=Math.sqrt(v/2)}else{let Yt=!1;Jt>Number.EPSILON?ve>Number.EPSILON&&(Yt=!0):Jt<-Number.EPSILON?ve<-Number.EPSILON&&(Yt=!0):Math.sign(le)===Math.sign(ot)&&(Yt=!0),Yt?(At=-le,Lt=Jt,ge=Math.sqrt(P)):(At=Jt,Lt=le,ge=Math.sqrt(P/2))}return new vt(At/ge,Lt/ge)}let q=[];for(let dt=0,at=U.length,Ht=at-1,At=dt+1;dt<at;dt++,Ht++,At++)Ht===at&&(Ht=0),At===at&&(At=0),q[dt]=gt(U[dt],U[Ht],U[At]);let K=[],ft,Et=q.concat();for(let dt=0,at=L;dt<at;dt++){let Ht=B[dt];ft=[];for(let At=0,Lt=Ht.length,ge=Lt-1,Jt=At+1;At<Lt;At++,ge++,Jt++)ge===Lt&&(ge=0),Jt===Lt&&(Jt=0),ft[At]=gt(Ht[At],Ht[ge],Ht[Jt]);K.push(ft),Et=Et.concat(ft)}let Wt;if(m===0)Wt=jn.triangulateShape(U,B);else{let dt=[],at=[];for(let Ht=0;Ht<m;Ht++){let At=Ht/m,Lt=u*Math.cos(At*Math.PI/2),ge=p*Math.sin(At*Math.PI/2)+x;for(let Jt=0,le=U.length;Jt<le;Jt++){let ve=J(U[Jt],q[Jt],ge);rt(ve.x,ve.y,-Lt),At===0&&dt.push(ve)}for(let Jt=0,le=L;Jt<le;Jt++){let ve=B[Jt];ft=K[Jt];let ot=[];for(let P=0,Ut=ve.length;P<Ut;P++){let Yt=J(ve[P],ft[P],ge);rt(Yt.x,Yt.y,-Lt),At===0&&ot.push(Yt)}At===0&&at.push(ot)}}Wt=jn.triangulateShape(dt,at)}let et=Wt.length,$=p+x;for(let dt=0;dt<W;dt++){let at=d?J(z[dt],Et[dt],$):z[dt];M?(E.copy(T.normals[0]).multiplyScalar(at.x),S.copy(T.binormals[0]).multiplyScalar(at.y),R.copy(b[0]).add(E).add(S),rt(R.x,R.y,R.z)):rt(at.x,at.y,0)}for(let dt=1;dt<=h;dt++)for(let at=0;at<W;at++){let Ht=d?J(z[at],Et[at],$):z[at];M?(E.copy(T.normals[dt]).multiplyScalar(Ht.x),S.copy(T.binormals[dt]).multiplyScalar(Ht.y),R.copy(b[dt]).add(E).add(S),rt(R.x,R.y,R.z)):rt(Ht.x,Ht.y,f/h*dt)}for(let dt=m-1;dt>=0;dt--){let at=dt/m,Ht=u*Math.cos(at*Math.PI/2),At=p*Math.sin(at*Math.PI/2)+x;for(let Lt=0,ge=U.length;Lt<ge;Lt++){let Jt=J(U[Lt],q[Lt],At);rt(Jt.x,Jt.y,f+Ht)}for(let Lt=0,ge=B.length;Lt<ge;Lt++){let Jt=B[Lt];ft=K[Lt];for(let le=0,ve=Jt.length;le<ve;le++){let ot=J(Jt[le],ft[le],At);M?rt(ot.x,ot.y+b[h-1].y,b[h-1].x+Ht):rt(ot.x,ot.y,f+Ht)}}}ut(),wt();function ut(){let dt=o.length/3;if(d){let at=0,Ht=W*at;for(let At=0;At<et;At++){let Lt=Wt[At];Xt(Lt[2]+Ht,Lt[1]+Ht,Lt[0]+Ht)}at=h+m*2,Ht=W*at;for(let At=0;At<et;At++){let Lt=Wt[At];Xt(Lt[0]+Ht,Lt[1]+Ht,Lt[2]+Ht)}}else{for(let at=0;at<et;at++){let Ht=Wt[at];Xt(Ht[2],Ht[1],Ht[0])}for(let at=0;at<et;at++){let Ht=Wt[at];Xt(Ht[0]+W*h,Ht[1]+W*h,Ht[2]+W*h)}}s.addGroup(dt,o.length/3-dt,0)}function wt(){let dt=o.length/3,at=0;st(U,at),at+=U.length;for(let Ht=0,At=B.length;Ht<At;Ht++){let Lt=B[Ht];st(Lt,at),at+=Lt.length}s.addGroup(dt,o.length/3-dt,1)}function st(dt,at){let Ht=dt.length;for(;--Ht>=0;){let At=Ht,Lt=Ht-1;Lt<0&&(Lt=dt.length-1);for(let ge=0,Jt=h+m*2;ge<Jt;ge++){let le=W*ge,ve=W*(ge+1),ot=at+At+le,P=at+Lt+le,Ut=at+Lt+ve,Yt=at+At+ve;Ot(ot,P,Ut,Yt)}}}function rt(dt,at,Ht){l.push(dt),l.push(at),l.push(Ht)}function Xt(dt,at,Ht){Qt(dt),Qt(at),Qt(Ht);let At=o.length/3,Lt=w.generateTopUV(s,o,At-3,At-2,At-1);ee(Lt[0]),ee(Lt[1]),ee(Lt[2])}function Ot(dt,at,Ht,At){Qt(dt),Qt(at),Qt(At),Qt(at),Qt(Ht),Qt(At);let Lt=o.length/3,ge=w.generateSideWallUV(s,o,Lt-6,Lt-3,Lt-2,Lt-1);ee(ge[0]),ee(ge[1]),ee(ge[3]),ee(ge[1]),ee(ge[2]),ee(ge[3])}function Qt(dt){o.push(l[dt*3+0]),o.push(l[dt*3+1]),o.push(l[dt*3+2])}function ee(dt){i.push(dt.x),i.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,s=this.parameters.options;return U2(e,s,t)}static fromJSON(t,e){let s=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];s.push(a)}let o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new yc[o.type]().fromJSON(o)),new n(s,t.options)}},O2={generateTopUV:function(n,t,e,s,o){let i=t[e*3],r=t[e*3+1],a=t[s*3],l=t[s*3+1],c=t[o*3],h=t[o*3+1];return[new vt(i,r),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(n,t,e,s,o,i){let r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[s*3],h=t[s*3+1],f=t[s*3+2],d=t[o*3],u=t[o*3+1],p=t[o*3+2],x=t[i*3],m=t[i*3+1],g=t[i*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new vt(r,1-l),new vt(c,1-f),new vt(d,1-p),new vt(x,1-g)]:[new vt(a,1-l),new vt(h,1-f),new vt(u,1-p),new vt(m,1-g)]}};ks=class n extends Zt{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,s=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:s,phiLength:o},e=Math.floor(e),o=Ue(o,0,Math.PI*2);let i=[],r=[],a=[],l=[],c=[],h=1/e,f=new H,d=new vt,u=new H,p=new H,x=new H,m=0,g=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,g=t[w+1].y-t[w].y,u.x=g*1,u.y=-m,u.z=g*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[w+1].x-t[w].x,g=t[w+1].y-t[w].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let w=0;w<=e;w++){let b=s+w*h*o,M=Math.sin(b),T=Math.cos(b);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*M,f.y=t[S].y,f.z=t[S].x*T,r.push(f.x,f.y,f.z),d.x=w/e,d.y=S/(t.length-1),a.push(d.x,d.y);let E=l[3*S+0]*M,R=l[3*S+1],I=l[3*S+0]*T;c.push(E,R,I)}}for(let w=0;w<e;w++)for(let b=0;b<t.length-1;b++){let M=b+w*t.length,T=M,S=M+t.length,E=M+t.length+1,R=M+1;i.push(T,S,R),i.push(E,R,S)}this.setIndex(i),this.setAttribute("position",new Nt(r,3)),this.setAttribute("uv",new Nt(a,2)),this.setAttribute("normal",new Nt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ue=class n extends Zt{constructor(t=1,e=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:o};let i=t/2,r=e/2,a=Math.floor(s),l=Math.floor(o),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let w=g*d-r;for(let b=0;b<c;b++){let M=b*f-i;p.push(M,-w,0),x.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){let b=w+c*g,M=w+c*(g+1),T=w+1+c*(g+1),S=w+1+c*g;u.push(b,M,S),u.push(M,T,S)}this.setIndex(u),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Wo=class n extends Zt{constructor(t=.5,e=1,s=32,o=1,i=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:s,phiSegments:o,thetaStart:i,thetaLength:r},s=Math.max(3,s),o=Math.max(1,o);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/o,u=new H,p=new vt;for(let x=0;x<=o;x++){for(let m=0;m<=s;m++){let g=i+m/s*r;u.x=f*Math.cos(g),u.y=f*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let x=0;x<o;x++){let m=x*(s+1);for(let g=0;g<s;g++){let w=g+m,b=w,M=w+s+1,T=w+s+2,S=w+1;a.push(b,M,S),a.push(M,T,S)}}this.setIndex(a),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Bs=class n extends Zt{constructor(t=new zn([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let s=[],o=[],i=[],r=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(s),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(i,3)),this.setAttribute("uv",new Nt(r,2));function c(h){let f=o.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;jn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){let w=p[m];jn.isClockWise(w)===!0&&(p[m]=w.reverse())}let x=jn.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){let w=p[m];u=u.concat(w)}for(let m=0,g=u.length;m<g;m++){let w=u[m];o.push(w.x,w.y,0),i.push(0,0,1),r.push(w.x,w.y)}for(let m=0,g=x.length;m<g;m++){let w=x[m],b=w[0]+f,M=w[1]+f,T=w[2]+f;s.push(b,M,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return V2(e,t)}static fromJSON(t,e){let s=[];for(let o=0,i=t.shapes.length;o<i;o++){let r=e[t.shapes[o]];s.push(r)}return new n(s,t.curveSegments)}};de=class n extends Zt{constructor(t=1,e=32,s=16,o=0,i=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:o,phiLength:i,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));let l=Math.min(r+a,Math.PI),c=0,h=[],f=new H,d=new H,u=[],p=[],x=[],m=[];for(let g=0;g<=s;g++){let w=[],b=g/s,M=r+b*a,T=t*Math.cos(M),S=Math.sqrt(t*t-T*T),E=0;g===0&&r===0?E=.5/e:g===s&&l===Math.PI&&(E=-.5/e);for(let R=0;R<=e;R++){let I=R/e,z=o+I*i;f.x=-S*Math.cos(z),f.y=T,f.z=S*Math.sin(z),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(I+E,1-b),w.push(c++)}h.push(w)}for(let g=0;g<s;g++)for(let w=0;w<e;w++){let b=h[g][w+1],M=h[g][w],T=h[g+1][w],S=h[g+1][w+1];(g!==0||r>0)&&u.push(b,M,S),(g!==s-1||l<Math.PI)&&u.push(M,T,S)}this.setIndex(u),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},$e=class n extends Zt{constructor(t=1,e=.4,s=12,o=48,i=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:s,tubularSegments:o,arc:i,thetaStart:r,thetaLength:a},s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=new H,u=new H,p=new H;for(let x=0;x<=s;x++){let m=r+x/s*a;for(let g=0;g<=o;g++){let w=g/o*i;u.x=(t+e*Math.cos(m))*Math.cos(w),u.y=(t+e*Math.cos(m))*Math.sin(w),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(g/o),f.push(x/s)}}for(let x=1;x<=s;x++)for(let m=1;m<=o;m++){let g=(o+1)*x+m-1,w=(o+1)*(x-1)+m-1,b=(o+1)*(x-1)+m,M=(o+1)*x+m;l.push(g,w,M),l.push(w,b,M)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},cs=class n extends Zt{constructor(t=new Sa(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,s=1,o=8,i=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:s,radialSegments:o,closed:i};let r=t.computeFrenetFrames(e,i);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new H,l=new H,c=new vt,h=new H,f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(u,2));function x(){for(let b=0;b<e;b++)m(b);m(i===!1?e:0),w(),g()}function m(b){h=t.getPointAt(b/e,h);let M=r.normals[b],T=r.binormals[b];for(let S=0;S<=o;S++){let E=S/o*Math.PI*2,R=Math.sin(E),I=-Math.cos(E);l.x=I*M.x+R*T.x,l.y=I*M.y+R*T.y,l.z=I*M.z+R*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+s*l.x,a.y=h.y+s*l.y,a.z=h.z+s*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=e;b++)for(let M=1;M<=o;M++){let T=(o+1)*(b-1)+(M-1),S=(o+1)*b+(M-1),E=(o+1)*b+M,R=(o+1)*(b-1)+M;p.push(T,S,R),p.push(S,E,R)}}function w(){for(let b=0;b<=e;b++)for(let M=0;M<=o;M++)c.x=b/e,c.y=M/o,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new yc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Ep={clone:vi,merge:$n},X2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ss=class extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X2,this.fragmentShader=Y2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vi(t.uniforms),this.uniformsGroups=W2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let o in this.uniforms){let r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let s={};for(let o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(e.extensions=s),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let s in t.uniforms){let o=t.uniforms[s];switch(this.uniforms[s]={},o.type){case"t":this.uniforms[s].value=e[o.value]||null;break;case"c":this.uniforms[s].value=new Ft().setHex(o.value);break;case"v2":this.uniforms[s].value=new vt().fromArray(o.value);break;case"v3":this.uniforms[s].value=new H().fromArray(o.value);break;case"v4":this.uniforms[s].value=new hn().fromArray(o.value);break;case"m3":this.uniforms[s].value=new Ie().fromArray(o.value);break;case"m4":this.uniforms[s].value=new Re().fromArray(o.value);break;default:this.uniforms[s].value=o.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wc=class extends ss{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gt=class extends ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=y0,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pa=class extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bc=class extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Xo=class{constructor(t,e,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new e.constructor(s),this.sampleValues=e,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,s=this._cachedIndex,o=e[s],i=e[s-1];n:{t:{let r;e:{s:if(!(t<o)){for(let a=s+2;;){if(o===void 0){if(t<i)break s;return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===a)break;if(i=o,o=e[++s],t<o)break t}r=e.length;break e}if(!(t>=i)){let a=e[1];t<a&&(s=2,i=a);for(let l=s-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===l)break;if(o=i,i=e[--s-1],t>=i)break t}r=s,s=0;break e}break n}for(;s<r;){let a=s+r>>>1;t<e[a]?r=a:s=a+1}if(o=e[s],i=e[s-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,i,o)}return this.interpolate_(s,i,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,s=this.sampleValues,o=this.valueSize,i=t*o;for(let r=0;r!==o;++r)e[r]=s[i+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends Xo{constructor(t,e,s,o){super(t,e,s,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,s){let o=this.parameterPositions,i=t-2,r=t+1,a=o[i],l=o[r];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:i=t,a=2*e-s;break;case qh:i=o.length-2,a=e+o[i]-o[i+1];break;default:i=t,a=s}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:r=t,l=2*s-e;break;case qh:r=1,l=s+o[1]-o[0];break;default:r=t-1,l=e}let c=(s-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-s),this._offsetPrev=i*h,this._offsetNext=r*h}interpolate_(t,e,s,o){let i=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(s-e)/(o-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-u)*m+(1.5+u)*x+.5*p,M=u*m-u*x;for(let T=0;T!==a;++T)i[T]=g*r[h+T]+w*r[c+T]+b*r[l+T]+M*r[f+T];return i}},vc=class extends Xo{constructor(t,e,s,o){super(t,e,s,o)}interpolate_(t,e,s,o){let i=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(s-e)/(o-e),f=1-h;for(let d=0;d!==a;++d)i[d]=r[c+d]*f+r[l+d]*h;return i}},Sc=class extends Xo{constructor(t,e,s,o){super(t,e,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}},Rc=class extends Xo{interpolate_(t,e,s,o){let i=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(s-e)/(o-e),x=1-p;for(let m=0;m!==a;++m)i[m]=r[c+m]*x+r[l+m]*p;return i}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let x=r[c+p],m=r[l+p],g=u*d+p*2,w=f[g],b=f[g+1],M=t*d+p*2,T=h[M],S=h[M+1],E=j2(s,e,w,T,o);i[p]=yp(E,x,b,S,m)}return i}};xs=class{constructor(t,e,s,o){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,s;if(e.toJSON!==this.toJSON)s=e.toJSON(t);else{s={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let o=t.getInterpolation();o!==t.DefaultInterpolation&&(s.interpolation=o),Zl(t.settings)&&(s.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case la:e=this.InterpolantFactoryMethodDiscrete;break;case cc:e=this.InterpolantFactoryMethodLinear;break;case tc:e=this.InterpolantFactoryMethodSmooth;break;case Wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return be("KeyframeTrack:",s),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let s=0,o=e.length;s!==o;++s)e[s]+=t;Zl(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let s=0,o=e.length;s!==o;++s)e[s]*=t;Zl(this.settings)&&(_d(this.settings.inTangents,t),_d(this.settings.outTangents,t))}return this}trim(t,e){let s=this.times,o=s.length,i=0,r=o-1;for(;i!==o&&s[i]<t;)++i;for(;r!==-1&&s[r]>e;)--r;if(++r,i!==0||r!==o){i>=r&&(r=Math.max(r,1),i=r-1);let a=this.getValueSize();this.times=s.slice(i,r),this.values=this.values.slice(i*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let s=this.times,o=this.values,i=s.length;i===0&&(Pe("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==i;a++){let l=s[a];if(typeof l=="number"&&isNaN(l)){Pe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){Pe("KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(o!==void 0&&Nm(o))for(let a=0,l=o.length;a!==l;++a){let c=o[a];if(isNaN(c)){Pe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===tc,i=t.length-1,r=1;for(let a=1;a<i;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(o)l=!0;else{let f=a*s,d=f-s,u=f+s;for(let p=0;p!==s;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let f=a*s,d=r*s;for(let u=0;u!==s;++u)e[d+u]=e[f+u]}++r}}if(i>0){t[r]=t[i];for(let a=i*s,l=r*s,c=0;c!==s;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*s)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),s=this.constructor,o=new s(this.name,t,e);return o.createInterpolant=this.createInterpolant,Zl(this.settings)&&(o.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),o}};xs.prototype.ValueTypeName="";xs.prototype.TimeBufferType=Float32Array;xs.prototype.ValueBufferType=Float32Array;xs.prototype.DefaultInterpolation=cc;Yo=class extends xs{constructor(t,e,s){super(t,e,s)}};Yo.prototype.ValueTypeName="bool";Yo.prototype.ValueBufferType=Array;Yo.prototype.DefaultInterpolation=la;Yo.prototype.InterpolantFactoryMethodLinear=void 0;Yo.prototype.InterpolantFactoryMethodSmooth=void 0;_c=class extends xs{constructor(t,e,s,o){super(t,e,s,o)}};_c.prototype.ValueTypeName="color";Ac=class extends xs{constructor(t,e,s,o){super(t,e,s,o)}};Ac.prototype.ValueTypeName="number";Hc=class extends Xo{constructor(t,e,s,o){super(t,e,s,o)}interpolate_(t,e,s,o){let i=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(s-e)/(o-e),c=t*a;for(let h=c+a;c!==h;c+=4)Mn.slerpFlat(i,0,r,c-a,r,c,l);return i}},Ia=class extends xs{constructor(t,e,s,o){super(t,e,s,o)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;qo=class extends xs{constructor(t,e,s){super(t,e,s)}};qo.prototype.ValueTypeName="string";qo.prototype.ValueBufferType=Array;qo.prototype.DefaultInterpolation=la;qo.prototype.InterpolantFactoryMethodLinear=void 0;qo.prototype.InterpolantFactoryMethodSmooth=void 0;Cc=class extends xs{constructor(t,e,s,o){super(t,e,s,o)}};Cc.prototype.ValueTypeName="vector";zc=class{constructor(t,e,s){let o=this,i=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=s,this._abortController=null,this.itemStart=function(h){a++,i===!1&&o.onStart!==void 0&&o.onStart(h,r,a),i=!0},this.itemEnd=function(h){r++,o.onProgress!==void 0&&o.onProgress(h,r,a),r===a&&(i=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(h){o.onError!==void 0&&o.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wp=new zc,Pc=class{constructor(t){this.manager=t!==void 0?t:wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let s=this;return new Promise(function(o,i){s.load(t,o,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pc.DEFAULT_MATERIAL_NAME="__DEFAULT";wr=class extends Hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},To=class extends wr{constructor(t,e,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new Re,Ad=new H,Hd=new H,La=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=hs,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vo,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ad),Hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,s,o){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let i=this._frameExtents,r=o?o.z/i.x:1,a=o?o.w/i.y:1,l=o?o.x/i.x:0,c=o?o.y/i.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jl=new H,Ql=new Mn,Js=new H,ka=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=ys,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jl,Ql,Js),Js.x===1&&Js.y===1&&Js.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jl,Ql,Js.set(1,1,1)).invert()}updateWorldMatrix(t,e,s=!1){super.updateWorldMatrix(t,e,s),this.matrixWorld.decompose(Jl,Ql,Js),Js.x===1&&Js.y===1&&Js.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jl,Ql,Js.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Go=new H,Cd=new vt,zd=new vt,qn=class extends ka{constructor(t=50,e=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,s){Go.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Go.x,Go.y).multiplyScalar(-t/Go.z),Go.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Go.x,Go.y).multiplyScalar(-t/Go.z)}getViewSize(t,e){return this.getViewBounds(t,Cd,zd),e.subVectors(zd,Cd)}setViewOffset(t,e,s,o,i,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=o,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oa*.5*this.fov)/this.zoom,s=2*e,o=this.aspect*s,i=-.5*o,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;i+=r.offsetX*o/l,e-=r.offsetY*s/c,o*=r.width/l,s*=r.height/c}let a=this.filmOffset;a!==0&&(i+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+o,e,e-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Jh=class extends La{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}},en=class extends wr{constructor(t,e,s=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ba=class extends ka{constructor(t=-1,e=1,s=1,o=-1,i=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=s,this.bottom=o,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,s,o,i,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=o,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,i=s-t,r=s+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=c*this.view.offsetX,r=i+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(i,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qh=class extends La{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Na=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new Qh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},or=-90,ir=1,br=class extends Hn{constructor(t,e,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new qn(or,ir,t,e);o.layers=this.layers,this.add(o);let i=new qn(or,ir,t,e);i.layers=this.layers,this.add(i);let r=new qn(or,ir,t,e);r.layers=this.layers,this.add(r);let a=new qn(or,ir,t,e);a.layers=this.layers,this.add(a);let l=new qn(or,ir,t,e);l.layers=this.layers,this.add(l);let c=new qn(or,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[s,o,i,r,a,l]=e;for(let c of e)this.remove(c);if(t===ys)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[i,r,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(s,0,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,i),t.setRenderTarget(s,1,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(s,2,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(s,3,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(s,4,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),s.texture.mipmapsAutoUpdate=x,t.setRenderTarget(s,5,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,s.texture.needsPMREMUpdate=!0}},Ic=class extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Bf="\\[\\]\\.:\\/",$2=new RegExp("["+Bf+"]","g"),Nf="[^"+Bf+"]",K2="[^"+Bf.replace("\\.","")+"]",Z2=/((?:WC+[\/:])*)/.source.replace("WC",Nf),J2=/(WCOD+)?/.source.replace("WCOD",K2),Q2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),eg=new RegExp("^"+Z2+J2+Q2+tg+"$"),ng=["material","materials","bones","map"],tf=class{constructor(t,e,s){let o=s||fn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,o)}getValue(t,e){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];o!==void 0&&o.getValue(t,e)}setValue(t,e){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,i=s.length;o!==i;++o)s[o].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].unbind()}},fn=class n{constructor(t,e,s){this.path=e,this.parsedPath=s||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,s){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,s):new n(t,e,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($2,"")}static parseTrackName(t){let e=eg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let i=s.nodeName.substring(o+1);ng.indexOf(i)!==-1&&(s.nodeName=s.nodeName.substring(0,o),s.objectName=i)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(e);if(s!==void 0)return s}if(t.children){let s=function(i){for(let r=0;r<i.length;r++){let a=i[r];if(a.name===e||a.uuid===e)return a;let l=s(a.children);if(l)return l}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let s=this.resolvedProperty;for(let o=0,i=s.length;o!==i;++o)t[e++]=s[o]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let s=this.resolvedProperty;for(let o=0,i=s.length;o!==i;++o)s[o]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let s=this.resolvedProperty;for(let o=0,i=s.length;o!==i;++o)s[o]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let s=this.resolvedProperty;for(let o=0,i=s.length;o!==i;++o)s[o]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,s=e.objectName,o=e.propertyName,i=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let c=e.objectIndex;switch(s){case"materials":if(!t.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(c!==void 0){if(t[c]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[o];if(r===void 0){let c=e.nodeName;Pe("PropertyBinding: Trying to update property for track: "+c+"."+o+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(i!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[i]!==void 0&&(i=t.morphTargetDictionary[i])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=i}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=o;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=tf;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];_w=new Float32Array(1),ef=class{static{this.prototype.isMatrix2=!0}constructor(t,e,s,o){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,s,o)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let s=0;s<4;s++)this.elements[s]=t[s+e];return this}set(t,e,s,o){let i=this.elements;return i[0]=t,i[2]=e,i[1]=s,i[3]=o,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Yp(){let n=null,t=!1,e=null,s=null;function o(i,r){s=n.requestAnimationFrame(o),e(i,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(s=n.requestAnimationFrame(o),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){n=i}}}function lg(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function s(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function i(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,a,l),c.version=a.version}}return{get:o,remove:i,update:r}}function V3(n,t,e,s,o,i){let r=new Ft(0),a=o===!0?0:1,l,c,h=null,f=0,d=null;function u(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let M=w.backgroundBlurriness>0;b=t.get(b,M)}return b}function p(w){let b=!1,M=u(w);M===null?m(r,a):M&&M.isColor&&(m(M,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,i):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,i),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(w,b){let M=u(b);M&&M.isCubeTexture?(c===void 0&&(c=new A(new X(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:vi(so.backgroundCube.uniforms),vertexShader:so.backgroundCube.vertexShader,fragmentShader:so.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U3.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qp),c.material.toneMapped=je.getTransfer(M.colorSpace)!==tn,(h!==M||f!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new A(new ue(2,2),new ss({name:"BackgroundMaterial",uniforms:vi(so.background.uniforms),vertexShader:so.background.vertexShader,fragmentShader:so.background.fragmentShader,side:vo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=je.getTransfer(M.colorSpace)!==tn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,b){w.getRGB(b0,kf(n)),e.buffers.color.setClear(b0.r,b0.g,b0.b,b,i)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,b=1){r.set(w),a=b,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,m(r,a)},render:p,addToRenderList:x,dispose:g}}function W3(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),s={},o=d(null),i=o,r=!1;function a(B,F,G,L,U){let J=!1,W=f(B,L,G,F);i!==W&&(i=W,c(i.object)),J=u(B,L,G,U),J&&p(B,L,G,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,M(B,F,G,L),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function f(B,F,G,L){let U=L.wireframe===!0,J=s[F.id];J===void 0&&(J={},s[F.id]=J);let W=B.isInstancedMesh===!0?B.id:0,gt=J[W];gt===void 0&&(gt={},J[W]=gt);let q=gt[G.id];q===void 0&&(q={},gt[G.id]=q);let K=q[U];return K===void 0&&(K=d(l()),q[U]=K),K}function d(B){let F=[],G=[],L=[];for(let U=0;U<e;U++)F[U]=0,G[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:L,object:B,attributes:{},index:null}}function u(B,F,G,L){let U=i.attributes,J=F.attributes,W=0,gt=G.getAttributes();for(let q in gt)if(gt[q].location>=0){let ft=U[q],Et=J[q];if(Et===void 0&&(q==="instanceMatrix"&&B.instanceMatrix&&(Et=B.instanceMatrix),q==="instanceColor"&&B.instanceColor&&(Et=B.instanceColor)),ft===void 0||ft.attribute!==Et||Et&&ft.data!==Et.data)return!0;W++}return i.attributesNum!==W||i.index!==L}function p(B,F,G,L){let U={},J=F.attributes,W=0,gt=G.getAttributes();for(let q in gt)if(gt[q].location>=0){let ft=J[q];ft===void 0&&(q==="instanceMatrix"&&B.instanceMatrix&&(ft=B.instanceMatrix),q==="instanceColor"&&B.instanceColor&&(ft=B.instanceColor));let Et={};Et.attribute=ft,ft&&ft.data&&(Et.data=ft.data),U[q]=Et,W++}i.attributes=U,i.attributesNum=W,i.index=L}function x(){let B=i.newAttributes;for(let F=0,G=B.length;F<G;F++)B[F]=0}function m(B){g(B,0)}function g(B,F){let G=i.newAttributes,L=i.enabledAttributes,U=i.attributeDivisors;G[B]=1,L[B]===0&&(n.enableVertexAttribArray(B),L[B]=1),U[B]!==F&&(n.vertexAttribDivisor(B,F),U[B]=F)}function w(){let B=i.newAttributes,F=i.enabledAttributes;for(let G=0,L=F.length;G<L;G++)F[G]!==B[G]&&(n.disableVertexAttribArray(G),F[G]=0)}function b(B,F,G,L,U,J,W){W===!0?n.vertexAttribIPointer(B,F,G,U,J):n.vertexAttribPointer(B,F,G,L,U,J)}function M(B,F,G,L){x();let U=L.attributes,J=G.getAttributes(),W=F.defaultAttributeValues;for(let gt in J){let q=J[gt];if(q.location>=0){let K=U[gt];if(K===void 0&&(gt==="instanceMatrix"&&B.instanceMatrix&&(K=B.instanceMatrix),gt==="instanceColor"&&B.instanceColor&&(K=B.instanceColor)),K!==void 0){let ft=K.normalized,Et=K.itemSize,Wt=t.get(K);if(Wt===void 0)continue;let et=Wt.buffer,$=Wt.type,ut=Wt.bytesPerElement,wt=$===n.INT||$===n.UNSIGNED_INT||K.gpuType===Nc;if(K.isInterleavedBufferAttribute){let st=K.data,rt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Xt=K.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Ot=0;Ot<q.locationSize;Ot++)g(q.location+Ot,st.meshPerAttribute);B.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ot=0;Ot<q.locationSize;Ot++)m(q.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,et);for(let Ot=0;Ot<q.locationSize;Ot++)b(q.location+Ot,Et/q.locationSize,$,ft,rt*ut,(Xt+Et/q.locationSize*Ot)*ut,wt)}else{if(K.isInstancedBufferAttribute){for(let st=0;st<q.locationSize;st++)g(q.location+st,K.meshPerAttribute);B.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let st=0;st<q.locationSize;st++)m(q.location+st);n.bindBuffer(n.ARRAY_BUFFER,et);for(let st=0;st<q.locationSize;st++)b(q.location+st,Et/q.locationSize,$,ft,Et*ut,Et/q.locationSize*st*ut,wt)}}else if(W!==void 0){let ft=W[gt];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(q.location,ft);break;case 3:n.vertexAttrib3fv(q.location,ft);break;case 4:n.vertexAttrib4fv(q.location,ft);break;default:n.vertexAttrib1fv(q.location,ft)}}}}w()}function T(){I();for(let B in s){let F=s[B];for(let G in F){let L=F[G];for(let U in L){let J=L[U];for(let W in J)h(J[W].object),delete J[W];delete L[U]}}delete s[B]}}function S(B){if(s[B.id]===void 0)return;let F=s[B.id];for(let G in F){let L=F[G];for(let U in L){let J=L[U];for(let W in J)h(J[W].object),delete J[W];delete L[U]}}delete s[B.id]}function E(B){for(let F in s){let G=s[F];for(let L in G){let U=G[L];if(U[B.id]===void 0)continue;let J=U[B.id];for(let W in J)h(J[W].object),delete J[W];delete U[B.id]}}}function R(B){for(let F in s){let G=s[F],L=B.isInstancedMesh===!0?B.id:0,U=G[L];if(U!==void 0){for(let J in U){let W=U[J];for(let gt in W)h(W[gt].object),delete W[gt];delete U[J]}delete G[L],Object.keys(G).length===0&&delete s[F]}}}function I(){z(),r=!0,i!==o&&(i=o,c(i.object))}function z(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:I,resetDefaultState:z,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:R,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function X3(n,t,e){let s;function o(l){s=l}function i(l,c){n.drawArrays(s,l,c),e.update(c,s,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(s,l,c,h),e.update(c,s,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,s,1)}this.setMode=o,this.render=i,this.renderInstances=r,this.renderMultiDraw=a}function Y3(n,t,e,s){let o;function i(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(E){return!(E!==Gs&&s.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==hs&&E!==Ds&&!R&&s.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:S}}function q3(n){let t=this,e=null,s=0,o=!1,i=!1,r=new Ps,a=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||s!==0||o;return o=d,s=f.length,u},this.beginShadows=function(){i=!0,h(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!o||p===null||p.length===0||i&&!m)i?h(null):c();else{let w=i?0:s,b=w*4,M=g.clippingState||null;l.value=M,M=h(p,d,b,u);for(let T=0;T!==b;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=u;b!==x;++b,M+=4)r.copy(f[b]).applyMatrix4(w,a),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function vp(n,t,e){return new Ka(n,{minFilter:So,generateMipmaps:t,type:Fs,colorSpace:ca,depthBuffer:e})}function Za(n,t,e){return new ss({name:n,uniforms:t,vertexShader:Ge.cube_vert,fragmentShader:e,side:wn,blending:yi,depthTest:!1,depthWrite:!1})}function Q3(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jp}u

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
	`)}function t5(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$p}},`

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
	`)}function e5(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$3}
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
	`)}function Sp(){return Za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rp(){return Za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function n5(n){let t=new WeakMap,e=new WeakMap,s=null;function o(d,u=!1){return d==null?null:u?r(d):i(d)}function i(d){if(d&&d.isTexture){let u=d.mapping;if(u===Lc||u===kc)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ka(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===Lc||u===kc,x=u===bi||u===Sr;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return s===null&&(s=new v0(n)),m=p?s.fromEquirectangular(d,m):s.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let w=d.image;return p&&w&&w.height>0||x&&w&&l(w)?(s===null&&(s=new v0(n)),m=p?s.fromEquirectangular(d):s.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===Lc?d.mapping=bi:u===kc&&(d.mapping=Sr),d}function l(d){let u=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:o,dispose:f}}function s5(n){let t={};function e(s){if(t[s]!==void 0)return t[s];let o=n.getExtension(s);return t[s]=o,o}return{has:function(s){return e(s)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(s){let o=e(s);return o===null&&sa("WebGLRenderer: "+s+" extension not supported."),o}}}function o5(n,t,e,s){let o={},i=new WeakMap,r=new FinalizationRegistry(p=>delete o[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete o[p.id],r.unregister(p);let x=i.get(p);x&&(t.remove(x),i.delete(p)),s.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return o[x.id]!==void 0||(x.addEventListener("dispose",a),o[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let w=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?mr:pr,M=new b(Math.ceil(w/3)*6,1),T=M.array;if(x!==null){let E=x.array;g=x.version;for(let R=0,I=0;R<w;R+=3){let z=E[R+0],B=E[R+1],F=E[R+2];T[I++]=z,T[I++]=B,T[I++]=B,T[I++]=F,T[I++]=F,T[I++]=z}}else{g=m.version;for(let E=0,R=0;E<w;E+=3){let I=E+0,z=E+1,B=E+2;T[R++]=I,T[R++]=z,T[R++]=z,T[R++]=B,T[R++]=B,T[R++]=I}}M.version=g;let S=i.get(p);S&&t.remove(S),i.set(p,M)}function d(p){let x=i.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return i.get(p)}function u(){for(let p in o){let x=o[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function i5(n,t,e){let s;function o(f){s=f}let i,r;function a(f){i=f.type,r=f.bytesPerElement}function l(f,d){n.drawElements(s,d,i,f*r),e.update(d,s,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(s,d,i,f*r,u),e.update(d,s,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,d,0,i,f,0,u);let x=0;for(let m=0;m<u;m++)x+=d[m];e.update(x,s,1)}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function r5(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function s(i,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(i/3);break;case n.LINES:e.lines+=a*(i/2);break;case n.LINE_STRIP:e.lines+=a*(i-1);break;case n.LINE_LOOP:e.lines+=a*i;break;case n.POINTS:e.points+=a*i;break;default:Pe("WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:s}}function a5(n,t,e){let s=new WeakMap,o=new hn;function i(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=s.get(a);if(d===void 0||d.count!==f){let I=function(){E.dispose(),s.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*T*4*f),E=new da(S,M,T,f);E.type=Ds,E.needsUpdate=!0;let R=b*4;for(let z=0;z<f;z++){let B=m[z],F=g[z],G=w[z],L=M*T*4*z;for(let U=0;U<B.count;U++){let J=U*R;u===!0&&(o.fromBufferAttribute(B,U),S[L+J+0]=o.x,S[L+J+1]=o.y,S[L+J+2]=o.z,S[L+J+3]=0),p===!0&&(o.fromBufferAttribute(F,U),S[L+J+4]=o.x,S[L+J+5]=o.y,S[L+J+6]=o.z,S[L+J+7]=0),x===!0&&(o.fromBufferAttribute(G,U),S[L+J+8]=o.x,S[L+J+9]=o.y,S[L+J+10]=o.z,S[L+J+11]=G.itemSize===4?o.w:1)}}d={count:f,texture:E,size:new vt(M,T)},s.set(a,d),a.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:i}}function l5(n,t,e,s,o){let i=new WeakMap;function r(c){let h=o.render.frame,f=c.geometry,d=t.get(c,f);if(i.get(d)!==h&&(t.update(d),i.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),i.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),i.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==h&&(u.update(),i.set(u,h))}return d}function a(){i=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),s.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}function h5(n,t,e,s,o,i){let r=new ms(t,e,{type:n,depthBuffer:o,stencilBuffer:i,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Zt;h.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let f=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new A(h,f),u=new Ba(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,w=null,b=[],M=!1;this.setSize=function(T,S){r.setSize(T,S),a!==null&&a.setSize(T,S),l!==null&&l.setSize(T,S);for(let E=0;E<b.length;E++){let R=b[E];R.setSize&&R.setSize(T,S)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let S=r.width,E=r.height;b.length>0&&a===null&&(a=new ms(S,E,{type:Fs,depthBuffer:!1,stencilBuffer:!1}),l=new ms(S,E,{type:Fs,depthBuffer:!1,stencilBuffer:!1}));let R=o===!0&&b.some(I=>I.needsDepthTexture===!0);R!==(r.depthTexture!==null)&&(R===!0&&c===null&&(c=new bo(S,E),i===!0&&(c.format=Ro,c.type=Ti)),r.dispose(),r.depthTexture=R?c:null,r.resolveDepthBuffer=R,r.storeMultisampledDepthBuffer=R);for(let I=0;I<b.length;I++){let z=b[I];z.setSize&&z.setSize(S,E),R&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(T,S){if(m||T.toneMapping===eo&&b.length===0)return!1;if(w=S,S!==null){let E=S.width,R=S.height;(r.width!==E||r.height!==R)&&this.setSize(E,R)}return M===!1&&T.setRenderTarget(r),g=T.toneMapping,T.toneMapping=eo,!0},this.hasRenderPass=function(){return M},this.end=function(T,S){T.toneMapping=g,m=!0;let E=r,R=a;for(let I=0;I<b.length;I++){let z=b[I];z.enabled!==!1&&(z.render(T,R,E,S),z.needsSwap!==!1&&(E=R,R=R===a?l:a))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,f.defines={},je.getTransfer(p)===tn&&(f.defines.SRGB_TRANSFER="");let I=c5[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,T.setRenderTarget(w),T.render(d,u),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function Ar(n,t,e){let s=n[0];if(s<=0||s>0)return n;let o=t*e,i=_p[o];if(i===void 0&&(i=new Float32Array(o),_p[o]=i),t!==0){s.toArray(i,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(i,a)}return i}function Ln(n,t){if(n.length!==t.length)return!1;for(let e=0,s=n.length;e<s;e++)if(n[e]!==t[e])return!1;return!0}function kn(n,t){for(let e=0,s=t.length;e<s;e++)n[e]=t[e]}function R0(n,t){let e=Ap[t];e===void 0&&(e=new Int32Array(t),Ap[t]=e);for(let s=0;s!==t;++s)e[s]=n.allocateTextureUnit();return e}function f5(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function u5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;n.uniform2fv(this.addr,t),kn(e,t)}}function d5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ln(e,t))return;n.uniform3fv(this.addr,t),kn(e,t)}}function p5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;n.uniform4fv(this.addr,t),kn(e,t)}}function m5(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(Ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),kn(e,t)}else{if(Ln(e,s))return;zp.set(s),n.uniformMatrix2fv(this.addr,!1,zp),kn(e,s)}}function g5(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(Ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),kn(e,t)}else{if(Ln(e,s))return;Cp.set(s),n.uniformMatrix3fv(this.addr,!1,Cp),kn(e,s)}}function x5(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(Ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),kn(e,t)}else{if(Ln(e,s))return;Hp.set(s),n.uniformMatrix4fv(this.addr,!1,Hp),kn(e,s)}}function M5(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function E5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;n.uniform2iv(this.addr,t),kn(e,t)}}function y5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ln(e,t))return;n.uniform3iv(this.addr,t),kn(e,t)}}function w5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;n.uniform4iv(this.addr,t),kn(e,t)}}function b5(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function T5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;n.uniform2uiv(this.addr,t),kn(e,t)}}function v5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ln(e,t))return;n.uniform3uiv(this.addr,t),kn(e,t)}}function S5(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;n.uniform4uiv(this.addr,t),kn(e,t)}}function _0(n){return n.version===0&&(n.compareFunction=_f,n.needsUpdate=!0),n}function R5(n,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o);let i;this.type===n.SAMPLER_2D_SHADOW?i=_0(Zp):i=Kp,e.setTexture2D(t||i,o)}function _5(n,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o),e.setTexture3D(t||t1,o)}function A5(n,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o);let i;this.type===n.SAMPLER_CUBE_SHADOW?i=_0(Jp):i=e1,e.setTextureCube(t||i,o)}function H5(n,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o),e.setTexture2DArray(t||Qp,o)}function C5(n){switch(n){case 5126:return f5;case 35664:return u5;case 35665:return d5;case 35666:return p5;case 35674:return m5;case 35675:return g5;case 35676:return x5;case 5124:case 35670:return M5;case 35667:case 35671:return E5;case 35668:case 35672:return y5;case 35669:case 35673:return w5;case 5125:return b5;case 36294:return T5;case 36295:return v5;case 36296:return S5;case 35678:case 36198:case 36298:case 36306:case 35682:return R5;case 35679:case 36299:case 36307:return _5;case 35680:case 36300:case 36308:case 36293:return A5;case 36289:case 36303:case 36311:case 36292:return H5}}function z5(n,t){n.uniform1fv(this.addr,t)}function P5(n,t){let e=Ar(t,this.size,2);n.uniform2fv(this.addr,e)}function I5(n,t){let e=Ar(t,this.size,3);n.uniform3fv(this.addr,e)}function L5(n,t){let e=Ar(t,this.size,4);n.uniform4fv(this.addr,e)}function k5(n,t){let e=Ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function B5(n,t){let e=Ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function N5(n,t){let e=Ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function D5(n,t){n.uniform1iv(this.addr,t)}function F5(n,t){n.uniform2iv(this.addr,t)}function G5(n,t){n.uniform3iv(this.addr,t)}function O5(n,t){n.uniform4iv(this.addr,t)}function U5(n,t){n.uniform1uiv(this.addr,t)}function V5(n,t){n.uniform2uiv(this.addr,t)}function W5(n,t){n.uniform3uiv(this.addr,t)}function X5(n,t){n.uniform4uiv(this.addr,t)}function Y5(n,t,e){let s=this.cache,o=t.length,i=R0(e,o);Ln(s,i)||(n.uniform1iv(this.addr,i),kn(s,i));let r;this.type===n.SAMPLER_2D_SHADOW?r=_0(Zp):r=Kp;for(let a=0;a!==o;++a)e.setTexture2D(t[a]||r,i[a])}function q5(n,t,e){let s=this.cache,o=t.length,i=R0(e,o);Ln(s,i)||(n.uniform1iv(this.addr,i),kn(s,i));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||t1,i[r])}function j5(n,t,e){let s=this.cache,o=t.length,i=R0(e,o);Ln(s,i)||(n.uniform1iv(this.addr,i),kn(s,i));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=_0(Jp):r=e1;for(let a=0;a!==o;++a)e.setTextureCube(t[a]||r,i[a])}function $5(n,t,e){let s=this.cache,o=t.length,i=R0(e,o);Ln(s,i)||(n.uniform1iv(this.addr,i),kn(s,i));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||Qp,i[r])}function K5(n){switch(n){case 5126:return z5;case 35664:return P5;case 35665:return I5;case 35666:return L5;case 35674:return k5;case 35675:return B5;case 35676:return N5;case 5124:case 35670:return D5;case 35667:case 35671:return F5;case 35668:case 35672:return G5;case 35669:case 35673:return O5;case 5125:return U5;case 36294:return V5;case 36295:return W5;case 36296:return X5;case 35678:case 36198:case 36298:case 36306:case 35682:return Y5;case 35679:case 36299:case 36307:return q5;case 35680:case 36300:case 36308:case 36293:return j5;case 36289:case 36303:case 36311:case 36292:return $5}}function Pp(n,t){n.seq.push(t),n.map[t.id]=t}function Z5(n,t,e){let s=n.name,o=s.length;for(Ff.lastIndex=0;;){let i=Ff.exec(s),r=Ff.lastIndex,a=i[1],l=i[2]==="]",c=i[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){Pp(e,c===void 0?new Of(a,n,t):new Uf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Vf(a),Pp(e,f)),e=f}}}function Ip(n,t,e){let s=n.createShader(t);return n.shaderSource(s,e),n.compileShader(s),s}function tM(n,t){let e=n.split(`
`),s=[],o=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let r=o;r<i;r++){let a=r+1;s.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return s.join(`
`)}function eM(n){je._getMatrix(Lp,je.workingColorSpace,n);let t=`mat3( ${Lp.elements.map(e=>e.toFixed(4))} )`;switch(je.getTransfer(n)){case ha:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kp(n,t,e){let s=n.getShaderParameter(t,n.COMPILE_STATUS),i=(n.getShaderInfoLog(t)||"").trim();if(s&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+tM(n.getShaderSource(t),a)}else return i}function nM(n,t){let e=eM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function oM(n,t){let e=sM[t];return e===void 0?(be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function iM(){je.getLuminanceCoefficients(T0);let n=T0.x.toFixed(4),t=T0.y.toFixed(4),e=T0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function aM(n){let t=[];for(let e in n){let s=n[e];s!==!1&&t.push("#define "+e+" "+s)}return t.join(`
`)}function lM(n,t){let e={},s=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){let i=n.getActiveAttrib(t,o),r=i.name,a=1;i.type===n.FLOAT_MAT2&&(a=2),i.type===n.FLOAT_MAT3&&(a=3),i.type===n.FLOAT_MAT4&&(a=4),e[r]={type:i.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function $a(n){return n!==""}function Bp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Np(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Wf(n){return n.replace(cM,hM)}function hM(n,t){let e=Ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wf(e)}function Dp(n){return n.replace(fM,uM)}function uM(n,t,e,s){let o="";for(let i=parseInt(t);i<parseInt(e);i++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return o}function Fp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function pM(n){return dM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function gM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function MM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xM[n.combine]||"ENVMAP_BLENDING_NONE"}function EM(n,t,e,s){let o=n.getContext(),i=e.defines,r=e.vertexShader,a=e.fragmentShader,l=pM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gM(e),f=MM(e),d=rM(e),u=aM(i),p=o.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter($a).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter($a).join(`
`),m.length>0&&(m+=`
`)):(x=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),m=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==eo?"#define TONE_MAPPING":"",e.toneMapping!==eo?Ge.tonemapping_pars_fragment:"",e.toneMapping!==eo?oM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,nM("linearToOutputTexel",e.outputColorSpace),iM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($a).join(`
`)),r=Wf(r),r=Bp(r,e),r=Np(r,e),a=Wf(a),a=Bp(a,e),a=Np(a,e),r=Dp(r),a=Dp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=g+x+r,b=g+m+a,M=Ip(o,o.VERTEX_SHADER,w),T=Ip(o,o.FRAGMENT_SHADER,b);o.attachShader(p,M),o.attachShader(p,T),e.index0AttributeName!==void 0?o.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&o.bindAttribLocation(p,0,"position"),o.linkProgram(p);function S(z){if(n.debug.checkShaderErrors){let B=o.getProgramInfoLog(p)||"",F=o.getShaderInfoLog(M)||"",G=o.getShaderInfoLog(T)||"",L=B.trim(),U=F.trim(),J=G.trim(),W=!0,gt=!0;if(o.getProgramParameter(p,o.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,p,M,T);else{let q=kp(o,M,"vertex"),K=kp(o,T,"fragment");Pe("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(p,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+L+`
`+q+`
`+K)}else L!==""?be("WebGLProgram: Program Info Log:",L):(U===""||J==="")&&(gt=!1);gt&&(z.diagnostics={runnable:W,programLog:L,vertexShader:{log:U,prefix:x},fragmentShader:{log:J,prefix:m}})}o.deleteShader(M),o.deleteShader(T),E=new _r(o,p),R=lM(o,p)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let R;this.getAttributes=function(){return R===void 0&&S(this),R};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=o.getProgramParameter(p,J5)),I},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q5++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}function wM(n){return n===jo||n===Xa||n===Ya}function bM(n,t,e,s,o,i){let r=new pa,a=new Xf,l=new Set,c=[],h=new Map,f=s.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(E){return l.add(E),E===0?"uv":`uv${E}`}function p(E,R,I,z,B,F){let G=z.fog,L=B.geometry,U=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,J=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,W=t.get(E.envMap||U,J),gt=d[E.type],q=s.precision;E.precision!==null&&(q=s.getMaxPrecision(E.precision),q!==E.precision&&be("WebGLProgram.getParameters:",E.precision,"not supported, using",q,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ft=K!==void 0?K.length:0,Et=0;L.morphAttributes.position!==void 0&&(Et=1),L.morphAttributes.normal!==void 0&&(Et=2),L.morphAttributes.color!==void 0&&(Et=3);let Wt,et,$,ut;if(gt){let qt=so[gt];Wt=qt.vertexShader,et=qt.fragmentShader}else{Wt=E.vertexShader,et=E.fragmentShader;let qt=a.getVertexShaderStage(E),Fe=a.getFragmentShaderStage(E);a.update(E,qt,Fe),$=qt.id,ut=Fe.id}let wt=n.getRenderTarget(),st=n.state.buffers.depth.getReversed(),rt=B.isInstancedMesh===!0,Xt=B.isBatchedMesh===!0,Ot=!!E.map,Qt=!!E.matcap,ee=!!W,dt=ee&&W.isPMREMTexture===!0,at=!!E.aoMap,Ht=!!E.lightMap,At=!!E.bumpMap&&E.wireframe===!1,Lt=!!E.normalMap,ge=!!E.displacementMap,Jt=!!E.emissiveMap,le=!!E.metalnessMap,ve=!!E.roughnessMap,ot=E.anisotropy>0,P=E.clearcoat>0,Ut=E.diffuseRoughness>0,Yt=E.dispersion>0,Ae=E.retroreflectivity>0,_t=E.iridescence>0,Ne=E.sheen>0,lt=E.transmission>0,Tt=ot&&!!E.anisotropyMap,C=P&&!!E.clearcoatMap,v=P&&!!E.clearcoatNormalMap,V=P&&!!E.clearcoatRoughnessMap,Mt=Ut&&!!E.diffuseRoughnessMap,it=_t&&!!E.iridescenceMap,k=_t&&!!E.iridescenceThicknessMap,Bt=Ne&&!!E.sheenColorMap,ct=Ne&&!!E.sheenRoughnessMap,ht=!!E.specularMap,Dt=!!E.specularColorMap,N=!!E.specularIntensityMap,pt=lt&&!!E.transmissionMap,nt=lt&&!!E.thicknessMap,kt=!!E.gradientMap,zt=!!E.alphaMap,It=E.alphaTest>0,ce=!!E.alphaHash,Le=!!E.extensions,bt=eo;E.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(bt=n.toneMapping);let ie=dt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Se={shaderID:gt,shaderType:E.type,shaderName:E.name,vertexShader:Wt,fragmentShader:et,defines:E.defines,customVertexShaderID:$,customFragmentShaderID:ut,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:q,batching:Xt,batchingColor:Xt&&B._colorsTexture!==null,instancing:rt,instancingColor:rt&&B.instanceColor!==null,instancingMorph:rt&&B.morphTexture!==null,outputColorSpace:wt===null?n.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Ot,matcap:Qt,envMap:ee,envMapMode:ee&&W.mapping,envMapPMREM:dt,envMapMaxLod:dt?ie.length-1:null,envMapSize:dt?ie[0].width:null,aoMap:at,lightMap:Ht,bumpMap:At,normalMap:Lt,displacementMap:ge,emissiveMap:Jt,normalMapObjectSpace:Lt&&E.normalMapType===sp,normalMapTangentSpace:Lt&&E.normalMapType===y0,packedNormalMap:Lt&&E.normalMapType===y0&&wM(E.normalMap.format),metalnessMap:le,roughnessMap:ve,anisotropy:ot,anisotropyMap:Tt,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:Ut,diffuseRoughnessMap:Mt,dispersion:Yt,retroreflection:Ae,iridescence:_t,iridescenceMap:it,iridescenceThicknessMap:k,sheen:Ne,sheenColorMap:Bt,sheenRoughnessMap:ct,specularMap:ht,specularColorMap:Dt,specularIntensityMap:N,transmission:lt,transmissionMap:pt,thicknessMap:nt,gradientMap:kt,opaque:E.transparent===!1&&E.blending===vr&&E.alphaToCoverage===!1,alphaMap:zt,alphaTest:It,alphaHash:ce,combine:E.combine,mapUv:Ot&&u(E.map.channel),aoMapUv:at&&u(E.aoMap.channel),lightMapUv:Ht&&u(E.lightMap.channel),bumpMapUv:At&&u(E.bumpMap.channel),normalMapUv:Lt&&u(E.normalMap.channel),displacementMapUv:ge&&u(E.displacementMap.channel),emissiveMapUv:Jt&&u(E.emissiveMap.channel),metalnessMapUv:le&&u(E.metalnessMap.channel),roughnessMapUv:ve&&u(E.roughnessMap.channel),anisotropyMapUv:Tt&&u(E.anisotropyMap.channel),clearcoatMapUv:C&&u(E.clearcoatMap.channel),clearcoatNormalMapUv:v&&u(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&u(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&u(E.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(E.iridescenceMap.channel),iridescenceThicknessMapUv:k&&u(E.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&u(E.sheenColorMap.channel),sheenRoughnessMapUv:ct&&u(E.sheenRoughnessMap.channel),specularMapUv:ht&&u(E.specularMap.channel),specularColorMapUv:Dt&&u(E.specularColorMap.channel),specularIntensityMapUv:N&&u(E.specularIntensityMap.channel),transmissionMapUv:pt&&u(E.transmissionMap.channel),thicknessMapUv:nt&&u(E.thicknessMap.channel),alphaMapUv:zt&&u(E.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Lt||ot),vertexNormals:!!L.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!L.attributes.uv&&(Ot||zt),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||L.attributes.normal===void 0&&Lt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Et,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:F.filter(qt=>qt.texture!==null).length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:Ot&&E.map.isVideoTexture===!0&&je.getTransfer(E.map.colorSpace)===tn,decodeVideoTextureEmissive:Jt&&E.emissiveMap.isVideoTexture===!0&&je.getTransfer(E.emissiveMap.colorSpace)===tn,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===He,flipSided:E.side===wn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Le&&E.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&E.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function x(E){let R=[];if(E.shaderID?R.push(E.shaderID):(R.push(E.customVertexShaderID),R.push(E.customFragmentShaderID)),E.defines!==void 0)for(let I in E.defines)R.push(I),R.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(m(R,E),g(R,E),R.push(n.outputColorSpace)),R.push(E.customProgramCacheKey),R.join()}function m(E,R){E.push(R.precision),E.push(R.outputColorSpace),E.push(R.envMapMode),E.push(R.envMapPMREM),E.push(R.envMapMaxLod),E.push(R.envMapSize),E.push(R.mapUv),E.push(R.alphaMapUv),E.push(R.lightMapUv),E.push(R.aoMapUv),E.push(R.bumpMapUv),E.push(R.normalMapUv),E.push(R.displacementMapUv),E.push(R.emissiveMapUv),E.push(R.metalnessMapUv),E.push(R.roughnessMapUv),E.push(R.anisotropyMapUv),E.push(R.clearcoatMapUv),E.push(R.clearcoatNormalMapUv),E.push(R.clearcoatRoughnessMapUv),E.push(R.diffuseRoughnessMapUv),E.push(R.iridescenceMapUv),E.push(R.iridescenceThicknessMapUv),E.push(R.sheenColorMapUv),E.push(R.sheenRoughnessMapUv),E.push(R.specularMapUv),E.push(R.specularColorMapUv),E.push(R.specularIntensityMapUv),E.push(R.transmissionMapUv),E.push(R.thicknessMapUv),E.push(R.combine),E.push(R.fogExp2),E.push(R.sizeAttenuation),E.push(R.morphTargetsCount),E.push(R.numSunLights),E.push(R.numDirLights),E.push(R.numPointLights),E.push(R.numSpotLights),E.push(R.numSpotLightMaps),E.push(R.numHemiLights),E.push(R.numRectAreaLights),E.push(R.numSunLightShadows),E.push(R.numDirLightShadows),E.push(R.numPointLightShadows),E.push(R.numSpotLightShadows),E.push(R.numSpotLightShadowsWithMaps),E.push(R.numLightProbes),E.push(R.numLightProbeGrids),E.push(R.shadowMapType),E.push(R.toneMapping),E.push(R.numClippingPlanes),E.push(R.numClipIntersection),E.push(R.depthPacking)}function g(E,R){r.disableAll(),R.instancing&&r.enable(0),R.instancingColor&&r.enable(1),R.instancingMorph&&r.enable(2),R.matcap&&r.enable(3),R.envMap&&r.enable(4),R.normalMapObjectSpace&&r.enable(5),R.normalMapTangentSpace&&r.enable(6),R.clearcoat&&r.enable(7),R.iridescence&&r.enable(8),R.alphaTest&&r.enable(9),R.vertexColors&&r.enable(10),R.vertexAlphas&&r.enable(11),R.vertexUv1s&&r.enable(12),R.vertexUv2s&&r.enable(13),R.vertexUv3s&&r.enable(14),R.vertexTangents&&r.enable(15),R.anisotropy&&r.enable(16),R.alphaHash&&r.enable(17),R.batching&&r.enable(18),R.dispersion&&r.enable(19),R.retroreflection&&r.enable(24),R.diffuseRoughness&&r.enable(25),R.batchingColor&&r.enable(20),R.gradientMap&&r.enable(21),R.packedNormalMap&&r.enable(22),R.vertexNormals&&r.enable(23),E.push(r.mask),r.disableAll(),R.fog&&r.enable(0),R.useFog&&r.enable(1),R.flatShading&&r.enable(2),R.logarithmicDepthBuffer&&r.enable(3),R.reversedDepthBuffer&&r.enable(4),R.skinning&&r.enable(5),R.morphTargets&&r.enable(6),R.morphNormals&&r.enable(7),R.morphColors&&r.enable(8),R.premultipliedAlpha&&r.enable(9),R.shadowMapEnabled&&r.enable(10),R.doubleSided&&r.enable(11),R.flipSided&&r.enable(12),R.useDepthPacking&&r.enable(13),R.dithering&&r.enable(14),R.transmission&&r.enable(15),R.sheen&&r.enable(16),R.opaque&&r.enable(17),R.pointsUvs&&r.enable(18),R.decodeVideoTexture&&r.enable(19),R.decodeVideoTextureEmissive&&r.enable(20),R.alphaToCoverage&&r.enable(21),R.numLightProbeGrids>0&&r.enable(22),R.hasPositionAttribute&&r.enable(23),E.push(r.mask)}function w(E){let R=d[E.type],I;if(R){let z=so[R];I=Ep.clone(z.uniforms)}else I=E.uniforms;return I}function b(E,R){let I=h.get(R);return I!==void 0?++I.usedTimes:(I=new EM(n,R,E,o),c.push(I),h.set(R,I)),I}function M(E){if(--E.usedTimes===0){let R=c.indexOf(E);c[R]=c[c.length-1],c.pop(),h.delete(E.cacheKey),E.destroy()}}function T(E){a.remove(E)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:w,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:S}}function TM(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function s(r){n.delete(r)}function o(r,a,l){n.get(r)[a]=l}function i(){n=new WeakMap}return{has:t,get:e,remove:s,update:o,dispose:i}}function vM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Gp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Op(){let n=[],t=0,e=[],s=[],o=[];function i(){t=0,e.length=0,s.length=0,o.length=0}function r(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,x,m,g){let w=n[t];return w===void 0?(w={id:d.id,object:d,geometry:u,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=w):(w.id=d.id,w.object=d,w.geometry=u,w.material=p,w.materialVariant=r(d),w.groupOrder=x,w.renderOrder=d.renderOrder,w.z=m,w.group=g),t++,w}function l(d,u,p,x,m,g,w){w.reversedDepth===!0&&(m=-m);let b=a(d,u,p,x,m,g);p.transmission>0?s.push(b):p.transparent===!0?o.push(b):e.push(b)}function c(d,u,p,x,m,g){let w=a(d,u,p,x,m,g);p.transmission>0?s.unshift(w):p.transparent===!0?o.unshift(w):e.unshift(w)}function h(d,u){e.length>1&&e.sort(d||vM),s.length>1&&s.sort(u||Gp),o.length>1&&o.sort(u||Gp)}function f(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:s,transparent:o,init:i,push:l,unshift:c,finish:f,sort:h}}function SM(){let n=new WeakMap;function t(s,o){let i=n.get(s),r;return i===void 0?(r=new Op,n.set(s,[r])):o>=i.length?(r=new Op,i.push(r)):r=i[o],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function RM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Ft};break;case"SpotLight":e={position:new H,direction:new H,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function _M(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function HM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function CM(n){let t=new RM,e=_M(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new H);let o=new H,i=new Re,r=new Re;function a(c){let h=0,f=0,d=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,w=0,b=0,M=0,T=0,S=0,E=0,R=0,I=0,z=0;c.sort(HM);for(let F=0,G=c.length;F<G;F++){let L=c[F],U=L.color,J=L.intensity,W=L.distance,gt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===jo?gt=L.shadow.map.texture:gt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*J,f+=U.g*J,d+=U.b*J;else if(L.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(L.sh.coefficients[q],J);z++}else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ft=e.get(L);ft.shadowIntensity=K.intensity,ft.shadowBias=K.bias,ft.shadowNormalBias=K.normalBias,ft.shadowRadius=K.radius,ft.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),s.sunShadow[p]=ft,s.sunShadowMap[p]=gt;let Et=K.getViewportCount();for(let Wt=0;Wt<Et;Wt++)s.sunShadowMatrix[x+Wt]=K.getMatrix(Wt),s.sunShadowCascade[x+Wt]=K._cascadeData[Wt];x+=Et,p++}s.sun[u]=q,u++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ft=e.get(L);ft.shadowIntensity=K.intensity,ft.shadowBias=K.bias,ft.shadowNormalBias=K.normalBias,ft.shadowRadius=K.radius,ft.shadowMapSize=K.mapSize,s.directionalShadow[m]=ft,s.directionalShadowMap[m]=gt,s.directionalShadowMatrix[m]=L.shadow.matrix,T++}s.directional[m]=q,m++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(U).multiplyScalar(J),q.distance=W,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,s.spot[w]=q;let K=L.shadow;if(L.map&&(s.spotLightMap[R]=L.map,R++,K.updateMatrices(L),L.castShadow&&I++),s.spotLightMatrix[w]=K.matrix,L.castShadow){let ft=e.get(L);ft.shadowIntensity=K.intensity,ft.shadowBias=K.bias,ft.shadowNormalBias=K.normalBias,ft.shadowRadius=K.radius,ft.shadowMapSize=K.mapSize,s.spotShadow[w]=ft,s.spotShadowMap[w]=gt,E++}w++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(U).multiplyScalar(J),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),s.rectArea[b]=q,b++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let K=L.shadow,ft=e.get(L);ft.shadowIntensity=K.intensity,ft.shadowBias=K.bias,ft.shadowNormalBias=K.normalBias,ft.shadowRadius=K.radius,ft.shadowMapSize=K.mapSize,ft.shadowCameraNear=K.camera.near,ft.shadowCameraFar=K.camera.far,s.pointShadow[g]=ft,s.pointShadowMap[g]=gt,s.pointShadowMatrix[g]=L.shadow.matrix,S++}s.point[g]=q,g++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(J),q.groundColor.copy(L.groundColor).multiplyScalar(J),s.hemi[M]=q,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Kt.LTC_FLOAT_1,s.rectAreaLTC2=Kt.LTC_FLOAT_2):(s.rectAreaLTC1=Kt.LTC_HALF_1,s.rectAreaLTC2=Kt.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=f,s.ambient[2]=d;let B=s.hash;(B.sunLength!==u||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==w||B.rectAreaLength!==b||B.hemiLength!==M||B.numSunShadows!==p||B.numDirectionalShadows!==T||B.numPointShadows!==S||B.numSpotShadows!==E||B.numSpotMaps!==R||B.numLightProbes!==z)&&(s.sun.length=u,s.directional.length=m,s.spot.length=w,s.rectArea.length=b,s.point.length=g,s.hemi.length=M,s.sunShadow.length=p,s.sunShadowMap.length=p,s.sunShadowMatrix.length=x,s.sunShadowCascade.length=x,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.directionalShadowMatrix.length=T,s.pointShadow.length=S,s.pointShadowMap.length=S,s.pointShadowMatrix.length=S,s.spotShadow.length=E,s.spotShadowMap.length=E,s.spotLightMatrix.length=E+R-I,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=z,B.sunLength=u,B.directionalLength=m,B.pointLength=g,B.spotLength=w,B.rectAreaLength=b,B.hemiLength=M,B.numSunShadows=p,B.numDirectionalShadows=T,B.numPointShadows=S,B.numSpotShadows=E,B.numSpotMaps=R,B.numLightProbes=z,s.version=AM++)}function l(c,h){let f=0,d=0,u=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let w=0,b=c.length;w<b;w++){let M=c[w];if(M.isSunLight){let T=s.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let T=s.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(g),d++}else if(M.isSpotLight){let T=s.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=s.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),r.identity(),i.copy(M.matrixWorld),i.premultiply(g),r.extractRotation(i),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),x++}else if(M.isPointLight){let T=s.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let T=s.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:s}}function Up(n){let t=new CM(n),e=[],s=[],o=[];function i(f){h.camera=f,e.length=0,s.length=0,o.length=0}function r(f){f.isLightProbeGrid?o.push(f):e.push(f)}function a(f){s.push(f)}function l(){t.setup(e),o.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:s,lightProbeGridArray:o,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function zM(n){let t=new WeakMap;function e(o,i=0){let r=t.get(o),a;return r===void 0?(a=new Up(n),t.set(o,[a])):i>=r.length?(a=new Up(n),r.push(a)):a=r[i],a}function s(){t=new WeakMap}return{get:e,dispose:s}}function BM(n,t,e){let s=new Vo,o=new vt,i=new vt,r=new hn,a=new Pa,l=new bc,c={},h=e.maxTextureSize,f={[vo]:wn,[wn]:vo,[He]:He},d=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:PM,fragmentShader:IM}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Zt;p.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new A(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let g=this.type;this.render=function(S,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Ld&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Da);let I=n.getRenderTarget(),z=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),F=n.state;F.setBlending(yi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=g!==this.type;G&&E.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=S.length;L<U;L++){let J=S[L],W=J.shadow;if(W===void 0){be("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);let gt=W.getFrameExtents();o.multiply(gt),i.copy(W.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(i.x=Math.floor(h/gt.x),o.x=i.x*gt.x,W.mapSize.x=i.x),o.y>h&&(i.y=Math.floor(h/gt.y),o.y=i.y*gt.y,W.mapSize.y=i.y));let q=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||G===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Tr){if(J.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new ms(o.x,o.y,{format:jo,type:Fs,minFilter:es,magFilter:es,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new bo(o.x,o.y,Ds),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=Mo,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Dn,W.map.depthTexture.magFilter=Dn}else J.isPointLight?(W.map=new Ka(o.x),W.map.depthTexture=new Ea(o.x,Ns)):(W.map=new ms(o.x,o.y),W.map.depthTexture=new bo(o.x,o.y,Ns)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=Mo,this.type===Da?(W.map.depthTexture.compareFunction=q?Rf:Sf,W.map.depthTexture.minFilter=es,W.map.depthTexture.magFilter=es):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Dn,W.map.depthTexture.magFilter=Dn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==o.x||W.map.height!==o.y)&&W.map.setSize(o.x,o.y);let K=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,R);let ft=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:R.layers;for(let Et=0;Et<K;Et++){let Wt=W.getCamera(Et);if(J.isPointLight){let et=W.camera,$=W.matrix,ut=J.distance||et.far;ut!==et.far&&(et.far=ut,et.updateProjectionMatrix()),ja.setFromMatrixPosition(J.matrixWorld),et.position.copy(ja),Gf.copy(et.position),Gf.add(LM[Et]),et.up.copy(kM[Et]),et.lookAt(Gf),et.updateMatrixWorld(),$.makeTranslation(-ja.x,-ja.y,-ja.z),Vp.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Vp,et.coordinateSystem,et.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Et),n.clear();else{Et===0&&(n.setRenderTarget(W.map),n.clear());let et=W.getViewport(Et);r.set(i.x*et.x,i.y*et.y,i.x*et.z,i.y*et.w),F.viewport(r)}s=W.getFrustum(Et),M(E,R,Wt,J,ft,this.type)}W.isPointLightShadow!==!0&&this.type===Tr&&w(W,R),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(I,z,B)};function w(S,E){let R=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new ms(o.x,o.y,{format:jo,type:Fs}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,R,d,x,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,R,u,x,null)}function b(S,E,R,I){let z=null,B=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)z=B;else if(z=R.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=z.uuid,G=E.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let U=L[G];U===void 0&&(U=z.clone(),L[G]=U,E.addEventListener("dispose",T)),z=U}if(z.visible=E.visible,z.wireframe=E.wireframe,I===Tr?z.side=E.shadowSide!==null?E.shadowSide:E.side:z.side=E.shadowSide!==null?E.shadowSide:f[E.side],z.alphaMap=E.alphaMap,z.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,z.map=E.map,z.clipShadows=E.clipShadows,z.clippingPlanes=E.clippingPlanes,z.clipIntersection=E.clipIntersection,z.displacementMap=E.displacementMap,z.displacementScale=E.displacementScale,z.displacementBias=E.displacementBias,z.wireframeLinewidth=E.wireframeLinewidth,z.linewidth=E.linewidth,R.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let F=n.properties.get(z);F.light=R}return z}function M(S,E,R,I,z,B){if(S.visible===!1)return;if(S.layers.test(z)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===Tr)&&(!S.frustumCulled||S.intersectsFrustum(s))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let L=t.update(S),U=S.material;if(Array.isArray(U)){let J=L.groups;for(let W=0,gt=J.length;W<gt;W++){let q=J[W],K=U[q.materialIndex];if(K&&K.visible){let ft=b(S,K,I,B);S.onBeforeShadow(n,S,E,R,L,ft,q),n.renderBufferDirect(R,null,L,ft,S,q),S.onAfterShadow(n,S,E,R,L,ft,q)}}}else if(U.visible){let J=b(S,U,I,B);S.onBeforeShadow(n,S,E,R,L,J,null),n.renderBufferDirect(R,null,L,J,S,null),S.onAfterShadow(n,S,E,R,L,J,null)}}let G=S.children;for(let L=0,U=G.length;L<U;L++)M(G[L],E,R,I,z,B)}function T(S){S.target.removeEventListener("dispose",T);for(let R in c){let I=c[R],z=S.target.uuid;z in I&&(I[z].dispose(),delete I[z])}}}function NM(n,t){function e(){let N=!1,pt=new hn,nt=null,kt=new hn(0,0,0,0);return{setMask:function(zt){nt!==zt&&!N&&(n.colorMask(zt,zt,zt,zt),nt=zt)},setLocked:function(zt){N=zt},setClear:function(zt,It,ce,Le,bt){bt===!0&&(zt*=Le,It*=Le,ce*=Le),pt.set(zt,It,ce,Le),kt.equals(pt)===!1&&(n.clearColor(zt,It,ce,Le),kt.copy(pt))},reset:function(){N=!1,nt=null,kt.set(-1,0,0,0)}}}function s(){let N=!1,pt=!1,nt=null,kt=null,zt=null;return{setReversed:function(It){if(pt!==It){let ce=t.get("EXT_clip_control");It?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),pt=It;let Le=zt;zt=null,this.setClear(Le)}},getReversed:function(){return pt},setTest:function(It){It?st(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(It){nt!==It&&!N&&(n.depthMask(It),nt=It)},setFunc:function(It){if(pt&&(It=dp[It]),kt!==It){switch(It){case nc:n.depthFunc(n.NEVER);break;case sc:n.depthFunc(n.ALWAYS);break;case oc:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case ic:n.depthFunc(n.EQUAL);break;case rc:n.depthFunc(n.GEQUAL);break;case lr:n.depthFunc(n.GREATER);break;case ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}kt=It}},setLocked:function(It){N=It},setClear:function(It){zt!==It&&(zt=It,pt&&(It=1-It),n.clearDepth(It))},reset:function(){N=!1,nt=null,kt=null,zt=null,pt=!1}}}function o(){let N=!1,pt=null,nt=null,kt=null,zt=null,It=null,ce=null,Le=null,bt=null;return{setTest:function(ie){N||(ie?st(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(ie){pt!==ie&&!N&&(n.stencilMask(ie),pt=ie)},setFunc:function(ie,Se,qt){(nt!==ie||kt!==Se||zt!==qt)&&(n.stencilFunc(ie,Se,qt),nt=ie,kt=Se,zt=qt)},setOp:function(ie,Se,qt){(It!==ie||ce!==Se||Le!==qt)&&(n.stencilOp(ie,Se,qt),It=ie,ce=Se,Le=qt)},setLocked:function(ie){N=ie},setClear:function(ie){bt!==ie&&(n.clearStencil(ie),bt=ie)},reset:function(){N=!1,pt=null,nt=null,kt=null,zt=null,It=null,ce=null,Le=null,bt=null}}}let i=new e,r=new s,a=new o,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],x=null,m=!1,g=null,w=null,b=null,M=null,T=null,S=null,E=null,R=new Ft(0,0,0),I=0,z=!1,B=null,F=null,G=null,L=null,U=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,gt=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=gt>=1):q.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=gt>=2);let K=null,ft={},Et=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),et=new hn().fromArray(Et),$=new hn().fromArray(Wt);function ut(N,pt,nt,kt){let zt=new Uint8Array(4),It=n.createTexture();n.bindTexture(N,It),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<nt;ce++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,kt,0,n.RGBA,n.UNSIGNED_BYTE,zt):n.texImage2D(pt+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,zt);return It}let wt={};wt[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),st(n.DEPTH_TEST),r.setFunc(ar),At(!1),Lt(nf),st(n.CULL_FACE),at(yi);function st(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function rt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Xt(N,pt){return d[N]!==pt?(n.bindFramebuffer(N,pt),d[N]=pt,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=pt),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function Ot(N,pt){let nt=p,kt=!1;if(N){nt=u.get(pt),nt===void 0&&(nt=[],u.set(pt,nt));let zt=N.textures;if(nt.length!==zt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let It=0,ce=zt.length;It<ce;It++)nt[It]=n.COLOR_ATTACHMENT0+It;nt.length=zt.length,kt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,kt=!0);kt&&n.drawBuffers(nt)}function Qt(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let ee={[wi]:n.FUNC_ADD,[Bd]:n.FUNC_SUBTRACT,[Nd]:n.FUNC_REVERSE_SUBTRACT};ee[Dd]=n.MIN,ee[Fd]=n.MAX;let dt={[Gd]:n.ZERO,[Od]:n.ONE,[Ud]:n.SRC_COLOR,[rf]:n.SRC_ALPHA,[jd]:n.SRC_ALPHA_SATURATE,[Yd]:n.DST_COLOR,[Wd]:n.DST_ALPHA,[Vd]:n.ONE_MINUS_SRC_COLOR,[af]:n.ONE_MINUS_SRC_ALPHA,[qd]:n.ONE_MINUS_DST_COLOR,[Xd]:n.ONE_MINUS_DST_ALPHA,[$d]:n.CONSTANT_COLOR,[Kd]:n.ONE_MINUS_CONSTANT_COLOR,[Zd]:n.CONSTANT_ALPHA,[Jd]:n.ONE_MINUS_CONSTANT_ALPHA};function at(N,pt,nt,kt,zt,It,ce,Le,bt,ie){if(N===yi){m===!0&&(rt(n.BLEND),m=!1);return}if(m===!1&&(st(n.BLEND),m=!0),N!==kd){if(N!==g||ie!==z){if((w!==wi||T!==wi)&&(n.blendEquation(n.FUNC_ADD),w=wi,T=wi),ie)switch(N){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case to:n.blendFunc(n.ONE,n.ONE);break;case sf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case of:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Pe("WebGLState: Invalid blending: ",N);break}else switch(N){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case to:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case sf:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case of:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",N);break}b=null,M=null,S=null,E=null,R.set(0,0,0),I=0,g=N,z=ie}return}zt=zt||pt,It=It||nt,ce=ce||kt,(pt!==w||zt!==T)&&(n.blendEquationSeparate(ee[pt],ee[zt]),w=pt,T=zt),(nt!==b||kt!==M||It!==S||ce!==E)&&(n.blendFuncSeparate(dt[nt],dt[kt],dt[It],dt[ce]),b=nt,M=kt,S=It,E=ce),(Le.equals(R)===!1||bt!==I)&&(n.blendColor(Le.r,Le.g,Le.b,bt),R.copy(Le),I=bt),g=N,z=!1}function Ht(N,pt){N.side===He?rt(n.CULL_FACE):st(n.CULL_FACE);let nt=N.side===wn;pt&&(nt=!nt),At(nt),N.blending===vr&&N.transparent===!1?at(yi):at(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),i.setMask(N.colorWrite);let kt=N.stencilWrite;a.setTest(kt),kt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Jt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(N){B!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),B=N)}function Lt(N){N!==Pd?(st(n.CULL_FACE),N!==F&&(N===nf?n.cullFace(n.BACK):N===Id?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),F=N}function ge(N){N!==G&&(W&&n.lineWidth(N),G=N)}function Jt(N,pt,nt){N?(st(n.POLYGON_OFFSET_FILL),(L!==pt||U!==nt)&&(L=pt,U=nt,r.getReversed()&&(pt=-pt,nt=-nt),n.polygonOffset(pt,nt))):rt(n.POLYGON_OFFSET_FILL)}function le(N){N?st(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function ve(N){N===void 0&&(N=n.TEXTURE0+J-1),K!==N&&(n.activeTexture(N),K=N)}function ot(N,pt,nt){nt===void 0&&(K===null?nt=n.TEXTURE0+J-1:nt=K);let kt=ft[nt];kt===void 0&&(kt={type:void 0,texture:void 0},ft[nt]=kt),(kt.type!==N||kt.texture!==pt)&&(K!==nt&&(n.activeTexture(nt),K=nt),n.bindTexture(N,pt||wt[N]),kt.type=N,kt.texture=pt)}function P(){let N=ft[K];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ut(){try{n.compressedTexImage2D(...arguments)}catch(N){Pe("WebGLState:",N)}}function Yt(){try{n.compressedTexImage3D(...arguments)}catch(N){Pe("WebGLState:",N)}}function Ae(){try{n.texSubImage2D(...arguments)}catch(N){Pe("WebGLState:",N)}}function _t(){try{n.texSubImage3D(...arguments)}catch(N){Pe("WebGLState:",N)}}function Ne(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Pe("WebGLState:",N)}}function lt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Pe("WebGLState:",N)}}function Tt(){try{n.texStorage2D(...arguments)}catch(N){Pe("WebGLState:",N)}}function C(){try{n.texStorage3D(...arguments)}catch(N){Pe("WebGLState:",N)}}function v(){try{n.texImage2D(...arguments)}catch(N){Pe("WebGLState:",N)}}function V(){try{n.texImage3D(...arguments)}catch(N){Pe("WebGLState:",N)}}function Mt(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function it(N,pt){f[N]!==pt&&(n.pixelStorei(N,pt),f[N]=pt)}function k(N){et.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),et.copy(N))}function Bt(N){$.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function ct(N,pt){let nt=c.get(pt);nt===void 0&&(nt=new WeakMap,c.set(pt,nt));let kt=nt.get(N);kt===void 0&&(kt=n.getUniformBlockIndex(pt,N.name),n.uniformBlockBinding(pt,kt,kt),nt.set(N,kt))}function ht(N,pt,nt){let zt=c.get(pt).get(N);l[zt]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,zt,nt),l[zt]=nt)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,ft={},d={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,w=null,b=null,M=null,T=null,S=null,E=null,R=new Ft(0,0,0),I=0,z=!1,B=null,F=null,G=null,L=null,U=null,et.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:st,disable:rt,bindFramebuffer:Xt,drawBuffers:Ot,useProgram:Qt,setBlending:at,setMaterial:Ht,setFlipSided:At,setCullFace:Lt,setLineWidth:ge,setPolygonOffset:Jt,setScissorTest:le,activeTexture:ve,bindTexture:ot,unbindTexture:P,compressedTexImage2D:Ut,compressedTexImage3D:Yt,texImage2D:v,texImage3D:V,pixelStorei:it,getParameter:Mt,updateUBOMapping:ct,uniformBlockBinding:ht,texStorage2D:Tt,texStorage3D:C,texSubImage2D:Ae,texSubImage3D:_t,compressedTexSubImage2D:Ne,compressedTexSubImage3D:lt,scissor:k,viewport:Bt,reset:Dt}}function DM(n,t,e,s,o,i,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,v){return m?new OffscreenCanvas(C,v):fa("canvas")}function w(C,v,V){let Mt=1,it=Tt(C);if((it.width>V||it.height>V)&&(Mt=V/Math.max(it.width,it.height)),Mt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let k=Math.floor(Mt*it.width),Bt=Math.floor(Mt*it.height);d===void 0&&(d=g(k,Bt));let ct=v?g(k,Bt):d;return ct.width=k,ct.height=Bt,ct.getContext("2d").drawImage(C,0,0,k,Bt),be("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+k+"x"+Bt+")."),ct}else return"data"in C&&be("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function b(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,v,V,Mt,it,k=!1){if(C!==null){if(n[C]!==void 0)return n[C];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Bt;Mt&&(Bt=t.get("EXT_texture_norm16"),Bt||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=v;if(v===n.RED&&(V===n.FLOAT&&(ct=n.R32F),V===n.HALF_FLOAT&&(ct=n.R16F),V===n.UNSIGNED_BYTE&&(ct=n.R8),V===n.UNSIGNED_SHORT&&Bt&&(ct=Bt.R16_EXT),V===n.SHORT&&Bt&&(ct=Bt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ct=n.R8UI),V===n.UNSIGNED_SHORT&&(ct=n.R16UI),V===n.UNSIGNED_INT&&(ct=n.R32UI),V===n.BYTE&&(ct=n.R8I),V===n.SHORT&&(ct=n.R16I),V===n.INT&&(ct=n.R32I)),v===n.RG&&(V===n.FLOAT&&(ct=n.RG32F),V===n.HALF_FLOAT&&(ct=n.RG16F),V===n.UNSIGNED_BYTE&&(ct=n.RG8),V===n.UNSIGNED_SHORT&&Bt&&(ct=Bt.RG16_EXT),V===n.SHORT&&Bt&&(ct=Bt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(ct=n.RG8UI),V===n.UNSIGNED_SHORT&&(ct=n.RG16UI),V===n.UNSIGNED_INT&&(ct=n.RG32UI),V===n.BYTE&&(ct=n.RG8I),V===n.SHORT&&(ct=n.RG16I),V===n.INT&&(ct=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),V===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),V===n.UNSIGNED_INT&&(ct=n.RGB32UI),V===n.BYTE&&(ct=n.RGB8I),V===n.SHORT&&(ct=n.RGB16I),V===n.INT&&(ct=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),V===n.UNSIGNED_INT&&(ct=n.RGBA32UI),V===n.BYTE&&(ct=n.RGBA8I),V===n.SHORT&&(ct=n.RGBA16I),V===n.INT&&(ct=n.RGBA32I)),v===n.RGB&&(V===n.UNSIGNED_SHORT&&Bt&&(ct=Bt.RGB16_EXT),V===n.SHORT&&Bt&&(ct=Bt.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(ct=n.R11F_G11F_B10F)),v===n.RGBA){let ht=k?ha:je.getTransfer(it);V===n.FLOAT&&(ct=n.RGBA32F),V===n.HALF_FLOAT&&(ct=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ct=ht===tn?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&Bt&&(ct=Bt.RGBA16_EXT),V===n.SHORT&&Bt&&(ct=Bt.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function E(C,v){let V;return C?v===null||v===Ns||v===Ti?V=n.DEPTH24_STENCIL8:v===Ds?V=n.DEPTH32F_STENCIL8:v===Rr&&(V=n.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ns||v===Ti?V=n.DEPTH_COMPONENT24:v===Ds?V=n.DEPTH_COMPONENT32F:v===Rr&&(V=n.DEPTH_COMPONENT16),V}function R(C,v){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Dn&&C.minFilter!==es?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function I(C){let v=new WeakRef(C);s.get(C).__ref=v,p.add(v),x.register(C,v,v)}function z(C){let v=s.get(C).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function B(C){G(C.target)}function F(C){L(C.target)}function G(C){C.removeEventListener("dispose",B),z(C),J(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function L(C){C.removeEventListener("dispose",F),z(C),gt(C)}function U(){for(let C of p){let v=C.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):G(v))}p.clear(),f.clear()}function J(C){let v=s.get(C);if(v.__webglInit===void 0)return;let V=C.source,Mt=u.get(V);if(Mt){let it=Mt[v.__cacheKey];it.usedTimes--,it.usedTimes===0&&W(C),Object.keys(Mt).length===0&&u.delete(V)}s.remove(C)}function W(C){let v=s.get(C);n.deleteTexture(v.__webglTexture);let V=C.source,Mt=u.get(V);delete Mt[v.__cacheKey],r.memory.textures--}function gt(C){let v=s.get(C);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&G(V),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(v.__webglFramebuffer[it]))for(let k=0;k<v.__webglFramebuffer[it].length;k++)n.deleteFramebuffer(v.__webglFramebuffer[it][k]);else n.deleteFramebuffer(v.__webglFramebuffer[it]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[it])}else{if(Array.isArray(v.__webglFramebuffer))for(let it=0;it<v.__webglFramebuffer.length;it++)n.deleteFramebuffer(v.__webglFramebuffer[it]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let it=0;it<v.__webglColorRenderbuffer.length;it++)v.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[it]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Mt=C.textures;for(let it=0,k=Mt.length;it<k;it++){let Bt=s.get(Mt[it]);Bt.__webglTexture&&(n.deleteTexture(Bt.__webglTexture),r.memory.textures--),s.remove(Mt[it])}s.remove(C)}let q=0;function K(){q=0}function ft(){return q}function Et(C){q=C}function Wt(){let C=q;return C>=o.maxTextures&&be("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+o.maxTextures),q+=1,C}function et(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.mipmapsAutoUpdate),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function $(C,v){let V=s.get(C);if(C.isVideoTexture&&Ne(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let Mt=C.image;if(Mt===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(V,C,v);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function ut(C,v){let V=s.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ht(V,C,v);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function wt(C,v){let V=s.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ht(V,C,v);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function st(C,v){let V=s.get(C);if(C.version>0&&V.__version!==C.version){At(V,C,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let rt={[Ve]:n.REPEAT,[ps]:n.CLAMP_TO_EDGE,[lc]:n.MIRRORED_REPEAT},Xt={[Dn]:n.NEAREST,[ep]:n.NEAREST_MIPMAP_NEAREST,[Ga]:n.NEAREST_MIPMAP_LINEAR,[es]:n.LINEAR,[Bc]:n.LINEAR_MIPMAP_NEAREST,[So]:n.LINEAR_MIPMAP_LINEAR},Ot={[ip]:n.NEVER,[_f]:n.ALWAYS,[rp]:n.LESS,[Sf]:n.LEQUAL,[ap]:n.EQUAL,[Rf]:n.GEQUAL,[lp]:n.GREATER,[cp]:n.NOTEQUAL};function Qt(C,v){if(v.type===Ds&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===es||v.magFilter===Bc||v.magFilter===Ga||v.magFilter===So||v.minFilter===es||v.minFilter===Bc||v.minFilter===Ga||v.minFilter===So)&&be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,rt[v.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,rt[v.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,rt[v.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Xt[v.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Xt[v.minFilter]),v.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ot[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Dn||v.minFilter!==Ga&&v.minFilter!==So||v.type===Ds&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||s.get(v).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,o.getMaxAnisotropy())),s.get(v).__currentAnisotropy=v.anisotropy}}}function ee(C,v){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",B),I(v));let Mt=v.source,it=u.get(Mt);it===void 0&&(it={},u.set(Mt,it));let k=et(v);if(k!==C.__cacheKey){it[k]===void 0&&(it[k]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,V=!0),it[k].usedTimes++;let Bt=it[C.__cacheKey];Bt!==void 0&&(it[C.__cacheKey].usedTimes--,Bt.usedTimes===0&&W(v)),C.__cacheKey=k,C.__webglTexture=it[k].texture}return V}function dt(C,v,V){return Math.floor(Math.floor(C/V)/v)}function at(C,v,V,Mt){let k=C.updateRanges;if(k.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,V,Mt,v.data);else{k.sort((N,pt)=>N.start-pt.start);let Bt=0;for(let N=1;N<k.length;N++){let pt=k[Bt],nt=k[N],kt=pt.start+pt.count,zt=dt(nt.start,v.width,4),It=dt(pt.start,v.width,4);nt.start<=kt+1&&zt===It&&dt(nt.start+nt.count-1,v.width,4)===zt?pt.count=Math.max(pt.count,nt.start+nt.count-pt.start):(++Bt,k[Bt]=nt)}k.length=Bt+1;let ct=e.getParameter(n.UNPACK_ROW_LENGTH),ht=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let N=0,pt=k.length;N<pt;N++){let nt=k[N],kt=Math.floor(nt.start/4),zt=Math.ceil(nt.count/4),It=kt%v.width,ce=Math.floor(kt/v.width),Le=zt,bt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,It),e.pixelStorei(n.UNPACK_SKIP_ROWS,ce),e.texSubImage2D(n.TEXTURE_2D,0,It,ce,Le,bt,V,Mt,v.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ct),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function Ht(C,v,V){let Mt=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Mt=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Mt=n.TEXTURE_3D);let it=ee(C,v),k=v.source;e.bindTexture(Mt,C.__webglTexture,n.TEXTURE0+V);let Bt=s.get(k);if(k.version!==Bt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let bt=je.getPrimaries(je.workingColorSpace),ie=v.colorSpace===_o?null:je.getPrimaries(v.colorSpace),Se=v.colorSpace===_o||bt===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let ht=w(v.image,!1,o.maxTextureSize);ht=lt(v,ht);let Dt=i.convert(v.format,v.colorSpace),N=i.convert(v.type),pt=S(v.internalFormat,Dt,N,v.normalized,v.colorSpace,v.isVideoTexture);Qt(Mt,v);let nt,kt=v.mipmaps,zt=v.isVideoTexture!==!0,It=Bt.__version===void 0||it===!0,ce=k.dataReady,Le=R(v,ht);if(v.isDepthTexture)pt=E(v.format===Ro,v.type),It&&(zt?e.texStorage2D(n.TEXTURE_2D,1,pt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,pt,ht.width,ht.height,0,Dt,N,null));else if(v.isDataTexture)if(kt.length>0){zt&&It&&e.texStorage2D(n.TEXTURE_2D,Le,pt,kt[0].width,kt[0].height);for(let bt=0,ie=kt.length;bt<ie;bt++)nt=kt[bt],zt?ce&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,nt.width,nt.height,Dt,N,nt.data):e.texImage2D(n.TEXTURE_2D,bt,pt,nt.width,nt.height,0,Dt,N,nt.data);v.generateMipmaps=!1}else zt?(It&&e.texStorage2D(n.TEXTURE_2D,Le,pt,ht.width,ht.height),ce&&at(v,ht,Dt,N)):e.texImage2D(n.TEXTURE_2D,0,pt,ht.width,ht.height,0,Dt,N,ht.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){zt&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Le,pt,kt[0].width,kt[0].height,ht.depth);for(let bt=0,ie=kt.length;bt<ie;bt++)if(nt=kt[bt],v.format!==Gs)if(Dt!==null)if(zt){if(ce)if(v.layerUpdates.size>0){let Se=Df(nt.width,nt.height,v.format,v.type);for(let qt of v.layerUpdates){let Fe=nt.data.subarray(qt*Se/nt.data.BYTES_PER_ELEMENT,(qt+1)*Se/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,qt,nt.width,nt.height,1,Dt,Fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,nt.width,nt.height,ht.depth,Dt,nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,bt,pt,nt.width,nt.height,ht.depth,0,nt.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?ce&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,nt.width,nt.height,ht.depth,Dt,N,nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,bt,pt,nt.width,nt.height,ht.depth,0,Dt,N,nt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{zt&&It&&e.texStorage2D(n.TEXTURE_2D,Le,pt,kt[0].width,kt[0].height);for(let bt=0,ie=kt.length;bt<ie;bt++)nt=kt[bt],v.format!==Gs?Dt!==null?zt?ce&&e.compressedTexSubImage2D(n.TEXTURE_2D,bt,0,0,nt.width,nt.height,Dt,nt.data):e.compressedTexImage2D(n.TEXTURE_2D,bt,pt,nt.width,nt.height,0,nt.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?ce&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,nt.width,nt.height,Dt,N,nt.data):e.texImage2D(n.TEXTURE_2D,bt,pt,nt.width,nt.height,0,Dt,N,nt.data)}else if(v.isDataArrayTexture)if(zt){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Le,pt,ht.width,ht.height,ht.depth),ce)if(v.layerUpdates.size>0){let bt=Df(ht.width,ht.height,v.format,v.type);for(let ie of v.layerUpdates){let Se=ht.data.subarray(ie*bt/ht.data.BYTES_PER_ELEMENT,(ie+1)*bt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,ht.width,ht.height,1,Dt,N,Se)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Dt,N,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,pt,ht.width,ht.height,ht.depth,0,Dt,N,ht.data);else if(v.isData3DTexture)zt?(It&&e.texStorage3D(n.TEXTURE_3D,Le,pt,ht.width,ht.height,ht.depth),ce&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Dt,N,ht.data)):e.texImage3D(n.TEXTURE_3D,0,pt,ht.width,ht.height,ht.depth,0,Dt,N,ht.data);else if(v.isFramebufferTexture){if(It)if(zt)e.texStorage2D(n.TEXTURE_2D,Le,pt,ht.width,ht.height);else{let bt=ht.width,ie=ht.height;for(let Se=0;Se<Le;Se++)e.texImage2D(n.TEXTURE_2D,Se,pt,bt,ie,0,Dt,N,null),bt>>=1,ie>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let bt=n.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),ht.parentNode!==bt){bt.appendChild(ht),f.add(v),bt.onpaint=ie=>{let Se=ie.changedElements;for(let qt of f)Se.includes(qt.image)&&(qt.needsUpdate=!0)},bt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ht);else{let Se=n.RGBA,qt=n.RGBA,Fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Se,qt,Fe,ht)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(kt.length>0){if(zt&&It){let bt=Tt(kt[0]);e.texStorage2D(n.TEXTURE_2D,Le,pt,bt.width,bt.height)}for(let bt=0,ie=kt.length;bt<ie;bt++)nt=kt[bt],zt?ce&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,Dt,N,nt):e.texImage2D(n.TEXTURE_2D,bt,pt,Dt,N,nt);v.generateMipmaps=!1}else if(zt){if(It){let bt=Tt(ht);e.texStorage2D(n.TEXTURE_2D,Le,pt,bt.width,bt.height)}ce&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,N,ht)}else e.texImage2D(n.TEXTURE_2D,0,pt,Dt,N,ht);b(v)&&v.mipmapsAutoUpdate===!0&&M(Mt),Bt.__version=k.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function At(C,v,V){if(v.image.length!==6)return;let Mt=ee(C,v),it=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);let k=s.get(it);if(it.version!==k.__version||Mt===!0){e.activeTexture(n.TEXTURE0+V);let Bt=je.getPrimaries(je.workingColorSpace),ct=v.colorSpace===_o?null:je.getPrimaries(v.colorSpace),ht=v.colorSpace===_o||Bt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Dt=v.isCompressedTexture||v.image[0].isCompressedTexture,N=v.image[0]&&v.image[0].isDataTexture,pt=[];for(let qt=0;qt<6;qt++)!Dt&&!N?pt[qt]=w(v.image[qt],!0,o.maxCubemapSize):pt[qt]=N?v.image[qt].image:v.image[qt],pt[qt]=lt(v,pt[qt]);let nt=pt[0],kt=i.convert(v.format,v.colorSpace),zt=i.convert(v.type),It=S(v.internalFormat,kt,zt,v.normalized,v.colorSpace),ce=v.isVideoTexture!==!0,Le=k.__version===void 0||Mt===!0,bt=it.dataReady,ie=R(v,nt);Qt(n.TEXTURE_CUBE_MAP,v);let Se;if(v.isDepthTexture){if(It=E(v.format===Ro,v.type),Le)if(ce)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,It,nt.width,nt.height);else for(let qt=0;qt<6;qt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,It,nt.width,nt.height,0,kt,zt,null)}else if(Dt){ce&&Le&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,It,nt.width,nt.height);for(let qt=0;qt<6;qt++){Se=pt[qt].mipmaps;for(let Fe=0;Fe<Se.length;Fe++){let mn=Se[Fe];v.format!==Gs?kt!==null?ce?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe,0,0,mn.width,mn.height,kt,mn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe,It,mn.width,mn.height,0,mn.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe,0,0,mn.width,mn.height,kt,zt,mn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe,It,mn.width,mn.height,0,kt,zt,mn.data)}}}else{if(Se=v.mipmaps,ce&&Le){Se.length>0&&ie++;let qt=Tt(pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,It,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(N){ce?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,pt[qt].width,pt[qt].height,kt,zt,pt[qt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,It,pt[qt].width,pt[qt].height,0,kt,zt,pt[qt].data);for(let Fe=0;Fe<Se.length;Fe++){let fs=Se[Fe].image[qt].image;ce?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe+1,0,0,fs.width,fs.height,kt,zt,fs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe+1,It,fs.width,fs.height,0,kt,zt,fs.data)}}else{ce?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,kt,zt,pt[qt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,It,kt,zt,pt[qt]);for(let Fe=0;Fe<Se.length;Fe++){let mn=Se[Fe];ce?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe+1,0,0,kt,zt,mn.image[qt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe+1,It,kt,zt,mn.image[qt])}}}b(v)&&v.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),k.__version=it.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Lt(C,v,V,Mt,it,k){let Bt=i.convert(V.format,V.colorSpace),ct=i.convert(V.type),ht=S(V.internalFormat,Bt,ct,V.normalized,V.colorSpace),Dt=s.get(v),N=s.get(V);if(N.__renderTarget=v,!Dt.__hasExternalTextures){let pt=Math.max(1,v.width>>k),nt=Math.max(1,v.height>>k);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,k,ht,pt,nt,v.depth,0,Bt,ct,null):e.texImage2D(it,k,ht,pt,nt,0,Bt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),_t(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,it,N.__webglTexture,0,Ae(v)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Mt,it,N.__webglTexture,k),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(C,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),v.depthBuffer){let Mt=v.depthTexture,it=Mt&&Mt.isDepthTexture?Mt.type:null,k=E(v.stencilBuffer,it),Bt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_t(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(v),k,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(v),k,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,k,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,C)}else{let Mt=v.textures;for(let it=0;it<Mt.length;it++){let k=Mt[it],Bt=i.convert(k.format,k.colorSpace),ct=i.convert(k.type),ht=S(k.internalFormat,Bt,ct,k.normalized,k.colorSpace);_t(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(v),ht,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(v),ht,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ht,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Jt(C,v,V){let Mt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=s.get(v.depthTexture);it.__renderTarget=v;let k=Mt?v.depthTexture.image[0]:v.depthTexture.image;(!it.__webglTexture||k.width!==v.width||k.height!==v.height)&&(k.width=v.width,k.height=v.height,v.depthTexture.needsUpdate=!0),Mt?st(v.depthTexture,0):$(v.depthTexture,0);let Bt=it.__webglTexture,ct=Ae(v),ht=Mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,Dt=v.depthTexture.format===Ro?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Mo)_t(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,ht,Bt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,ht,Bt,0);else if(v.depthTexture.format===Ro)_t(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,ht,Bt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,ht,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(C){let v=s.get(C),V=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let Mt=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Mt){let it=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Mt.removeEventListener("dispose",it)};Mt.addEventListener("dispose",it),v.__depthDisposeCallback=it}v.__boundDepthTexture=Mt}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let Mt=0;Mt<6;Mt++)Jt(v.__webglFramebuffer[Mt],C,Mt);else C.texture.mipmaps.length>0?Jt(v.__webglFramebuffer[0],C,0):Jt(v.__webglFramebuffer,C,0);else if(V){v.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[Mt]),v.__webglDepthbuffer[Mt]===void 0)v.__webglDepthbuffer[Mt]=n.createRenderbuffer(),ge(v.__webglDepthbuffer[Mt],C,!1);else{let it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=v.__webglDepthbuffer[Mt];n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,k)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ge(v.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,k)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(C,v,V){let Mt=s.get(C);v!==void 0&&Lt(Mt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&le(C)}function ot(C){let v=C.texture,V=s.get(C),Mt=s.get(v);C.addEventListener("dispose",F),I(C);let it=C.textures,k=C.isWebGLCubeRenderTarget===!0,Bt=it.length>1;if(Bt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture()),Mt.__version=v.version,r.memory.textures++),k){V.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(v.mipmaps.length>0){V.__webglFramebuffer[ct]=[];for(let ht=0;ht<v.mipmaps.length;ht++)V.__webglFramebuffer[ct][ht]=n.createFramebuffer()}else V.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let ct=0;ct<v.mipmaps.length;ct++)V.__webglFramebuffer[ct]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let ct=0,ht=it.length;ct<ht;ct++){let Dt=s.get(it[ct]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&_t(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ct=0;ct<it.length;ct++){let ht=it[ct];V.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ct]);let Dt=i.convert(ht.format,ht.colorSpace),N=i.convert(ht.type),pt=S(ht.internalFormat,Dt,N,ht.normalized,ht.colorSpace,C.isXRRenderTarget===!0),nt=Ae(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,pt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,V.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(k){e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),Qt(n.TEXTURE_CUBE_MAP,v);for(let ct=0;ct<6;ct++)if(v.mipmaps.length>0)for(let ht=0;ht<v.mipmaps.length;ht++)Lt(V.__webglFramebuffer[ct][ht],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else Lt(V.__webglFramebuffer[ct],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);b(v)?M(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(Bt){for(let ct=0,ht=it.length;ct<ht;ct++){let Dt=it[ct],N=s.get(Dt),pt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,N.__webglTexture),Qt(pt,Dt),Lt(V.__webglFramebuffer,C,Dt,n.COLOR_ATTACHMENT0+ct,pt,0),b(Dt)&&M(pt)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,Mt.__webglTexture),Qt(ct,v),v.mipmaps.length>0)for(let ht=0;ht<v.mipmaps.length;ht++)Lt(V.__webglFramebuffer[ht],C,v,n.COLOR_ATTACHMENT0,ct,ht);else Lt(V.__webglFramebuffer,C,v,n.COLOR_ATTACHMENT0,ct,0);b(v)?M(ct):v.mipmaps.length>0&&n.texParameteri(ct,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&le(C)}function P(C){let v=C.textures;for(let V=0,Mt=v.length;V<Mt;V++){let it=v[V];if(b(it)&&it.mipmapsAutoUpdate===!0){let k=T(C),Bt=s.get(it).__webglTexture;e.bindTexture(k,Bt),M(k),e.unbindTexture()}}}let Ut=[];function Yt(C){if(C.samples>0){if(_t(C)===!1){let v=C.textures,V=C.width,Mt=C.height,it=n.COLOR_BUFFER_BIT,k=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=s.get(C),ct=v.length>1;if(ct)for(let Dt=0;Dt<v.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Dt=0;Dt<v.length;Dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Dt]);let N=s.get(v[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,V,Mt,0,0,V,Mt,it,n.NEAREST),l===!0&&(Ut.length=0,Ut.push(n.COLOR_ATTACHMENT0+Dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ut.push(k),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let Dt=0;Dt<v.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Dt]);let N=s.get(v[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let v=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ae(C){return Math.min(o.maxSamples,C.samples)}function _t(C){let v=s.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ne(C){let v=r.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function lt(C,v){let V=C.colorSpace,Mt=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==ca&&V!==_o&&(je.getTransfer(V)===tn?(Mt!==Gs||it!==hs)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",V)),v}function Tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=K,this.getTextureUnits=ft,this.setTextureUnits=Et,this.setTexture2D=$,this.setTexture2DArray=ut,this.setTexture3D=wt,this.setTextureCube=st,this.rebindTextures=ve,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=_t,this.dispose=U}function FM(n,t){function e(s,o=_o){let i,r=je.getTransfer(o);if(s===hs)return n.UNSIGNED_BYTE;if(s===Dc)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Fc)return n.UNSIGNED_SHORT_5_5_5_1;if(s===Mf)return n.UNSIGNED_INT_5_9_9_9_REV;if(s===Ef)return n.UNSIGNED_INT_10F_11F_11F_REV;if(s===gf)return n.BYTE;if(s===xf)return n.SHORT;if(s===Rr)return n.UNSIGNED_SHORT;if(s===Nc)return n.INT;if(s===Ns)return n.UNSIGNED_INT;if(s===Ds)return n.FLOAT;if(s===Fs)return n.HALF_FLOAT;if(s===yf)return n.ALPHA;if(s===wf)return n.RGB;if(s===Gs)return n.RGBA;if(s===Mo)return n.DEPTH_COMPONENT;if(s===Ro)return n.DEPTH_STENCIL;if(s===bf)return n.RED;if(s===Gc)return n.RED_INTEGER;if(s===jo)return n.RG;if(s===Oc)return n.RG_INTEGER;if(s===Uc)return n.RGBA_INTEGER;if(s===Oa||s===Ua||s===Va||s===Wa)if(r===tn)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(s===Oa)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ua)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Va)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Wa)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(s===Oa)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ua)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Va)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Wa)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Vc||s===Wc||s===Xc||s===Yc)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(s===Vc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Wc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Xc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Yc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===qc||s===jc||s===$c||s===Kc||s===Zc||s===Xa||s===Jc)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(s===qc||s===jc)return r===tn?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(s===$c)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(s===Kc)return i.COMPRESSED_R11_EAC;if(s===Zc)return i.COMPRESSED_SIGNED_R11_EAC;if(s===Xa)return i.COMPRESSED_RG11_EAC;if(s===Jc)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Qc||s===t0||s===e0||s===n0||s===s0||s===o0||s===i0||s===r0||s===a0||s===l0||s===c0||s===h0||s===f0||s===u0)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(s===Qc)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===t0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===e0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===n0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===s0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===o0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===i0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===r0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===a0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===l0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===c0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===h0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===f0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===u0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===d0||s===p0||s===m0)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(s===d0)return r===tn?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===p0)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===m0)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===g0||s===x0||s===Ya||s===M0)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(s===g0)return i.COMPRESSED_RED_RGTC1_EXT;if(s===x0)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ya)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===M0)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ti?n.UNSIGNED_INT_24_8:n[s]!==void 0?n[s]:null}return{convert:e}}function VM(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function s(m,g){g.color.getRGB(m.fogColor.value,kf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function o(m,g,w,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?i(m,g):g.isMeshLambertMaterial?(i(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(i(m,g),f(m,g)):g.isMeshPhongMaterial?(i(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(i(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,M)):g.isMeshMatcapMaterial?(i(m,g),p(m,g)):g.isMeshDepthMaterial?i(m,g):g.isMeshDistanceMaterial?(i(m,g),x(m,g)):g.isMeshNormalMaterial?i(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,w,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function i(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=t.get(g),b=w.envMap,M=w.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(n1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,w){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let w=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function WM(n,t,e,s){let o={},i={};function r(w,b){let M=b.program;s.uniformBlockBinding(w,M,o[w.id])}function a(w,b){let M=o[w.id];M===void 0&&(p(w),M=l(w),o[w.id]=M,w.addEventListener("dispose",m));let T=b.program;s.updateUBOMapping(w,T);let S=t.render.frame;i[w.id]!==S&&(c(w),i[w.id]=S)}function l(w){let b=n.createBuffer(),M=w.__size,T=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(w){let b=o[w.id],M=w.uniforms,T=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,E=M.length;S<E;S++){let R=M[S];if(Array.isArray(R))for(let I=0,z=R.length;I<z;I++)h(R[I],S,I,T);else h(R,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(w,b,M,T){if(d(w,b,M,T)===!0){let S=w.__offset,E=w.value;if(Array.isArray(E)){let R=0;for(let I=0;I<E.length;I++){let z=E[I],B=x(z,!0);f(z,w.__data,R),R+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(E,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,w.__data)}}function f(w,b,M){typeof w=="number"||typeof w=="boolean"?b[M]=w:w.isMatrix3?(b[M]=w.elements[0],b[M+1]=w.elements[1],b[M+2]=w.elements[2],b[M+3]=0,b[M+4]=w.elements[3],b[M+5]=w.elements[4],b[M+6]=w.elements[5],b[M+7]=0,b[M+8]=w.elements[6],b[M+9]=w.elements[7],b[M+10]=w.elements[8],b[M+11]=0):ArrayBuffer.isView(w)?b.set(w.subarray(0,b.length-M),M):w.toArray(b,M)}function d(w,b,M,T){let S=w.value,E=b+"_"+M;if(Array.isArray(S)){T[E]===void 0&&(T[E]=[]);let R=T[E],I=!1;for(let z=0;z<S.length;z++)u(S[z],R,z)===!0&&(I=!0);return I}return u(S,T,E)}function u(w,b,M){if(b[M]===void 0)return typeof w=="number"||typeof w=="boolean"?b[M]=w:ArrayBuffer.isView(w)?b[M]=w.slice():b[M]=w.clone(),!0;{let T=b[M];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return b[M]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(T.equals(w)===!1)return T.copy(w),!0}}return!1}function p(w){let b=w.uniforms,M=0,T=16;for(let E=0,R=b.length;E<R;E++){let I=Array.isArray(b[E])?b[E]:[b[E]];for(let z=0,B=I.length;z<B;z++){let F=I[z],G=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(b[E])||Array.isArray(F.value),U=M;for(let W=0,gt=G.length;W<gt;W++){let q=G[W],K=x(q,L),ft=M%T,Et=ft%K.boundary,Wt=ft+Et;M+=Et,Wt!==0&&T-Wt<K.storage&&(M+=T-Wt),W===0&&(U=M),M+=K.storage}let J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((M-U)/Float32Array.BYTES_PER_ELEMENT),F.__offset=U}}let S=M%T;return S>0&&(M+=T-S),w.__size=M,w.__cache={},this}function x(w,b){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=16,M.storage=48):w.isMatrix4?(M.boundary=16,M.storage=64):w.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(M.boundary=16,M.storage=w.byteLength):be("WebGLRenderer: Unsupported uniform value type.",w),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(w){let b=w.target;b.removeEventListener("dispose",m),n.deleteBuffer(o[b.id]),delete o[b.id],delete i[b.id]}function g(){for(let w in o)n.deleteBuffer(o[w]);o={},i={}}return{bind:r,update:a,dispose:g}}function YM(){return no===null&&(no=new dc(XM,16,16,jo,Fs),no.name="DFG_LUT",no.minFilter=es,no.magFilter=es,no.wrapS=ps,no.wrapT=ps,no.generateMipmaps=!1,no.needsUpdate=!0),no}var cg,hg,fg,ug,dg,pg,mg,gg,xg,Mg,Eg,yg,wg,bg,Tg,vg,Sg,Rg,_g,Ag,Hg,Cg,zg,Pg,Ig,Lg,kg,Bg,Ng,Dg,Fg,Gg,Og,Ug,Vg,Wg,Xg,Yg,qg,jg,$g,Kg,Zg,Jg,Qg,tx,ex,nx,sx,ox,ix,rx,ax,lx,cx,hx,fx,ux,dx,px,mx,gx,xx,Mx,Ex,yx,wx,bx,Tx,vx,Sx,Rx,_x,Ax,Hx,Cx,zx,Px,Ix,Lx,kx,Bx,Nx,Dx,Fx,Gx,Ox,Ux,Vx,Wx,Xx,Yx,qx,jx,$x,Kx,Zx,Jx,Qx,t3,e3,n3,s3,o3,i3,r3,a3,l3,c3,h3,f3,u3,d3,p3,m3,g3,x3,M3,E3,y3,w3,b3,T3,v3,S3,R3,_3,A3,H3,C3,z3,P3,I3,L3,k3,B3,N3,D3,F3,G3,O3,Ge,Kt,so,b0,U3,qp,Ka,Tp,j3,$3,jp,$p,K3,Z3,J3,v0,c5,Kp,Zp,Jp,Qp,t1,e1,_p,Ap,Hp,Cp,zp,Of,Uf,Vf,Ff,_r,J5,Q5,Lp,sM,T0,cM,fM,dM,mM,xM,yM,Xf,Yf,AM,PM,IM,LM,kM,Vp,ja,Gf,GM,OM,qf,jf,UM,n1,XM,no,S0,me=Eh(()=>{qa();qa();cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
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
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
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
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xg=`#ifdef USE_BATCHING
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
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Tg=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,Kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,rx=`uniform sampler2D dfgLUT;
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
}`,ax=`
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mx=`#if defined( USE_POINTS_UV )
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
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qx=`float getShadowMask() {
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
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n3=`#ifdef USE_TRANSMISSION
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
#endif`,s3=`#ifdef USE_TRANSMISSION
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
#endif`,o3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c3=`uniform sampler2D t2D;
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
}`,h3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f3=`uniform float backgroundBlurriness;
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
}`,u3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p3=`#include <common>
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
}`,m3=`#if DEPTH_PACKING == 3200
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
}`,g3=`#define DISTANCE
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
}`,x3=`#define DISTANCE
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
}`,M3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y3=`uniform float scale;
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
}`,w3=`uniform vec3 diffuse;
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
}`,b3=`#include <common>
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
}`,T3=`uniform vec3 diffuse;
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
}`,v3=`#define LAMBERT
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
}`,S3=`#define LAMBERT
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
}`,R3=`#define MATCAP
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
}`,_3=`#define MATCAP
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
}`,A3=`#define NORMAL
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
}`,H3=`#define NORMAL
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
}`,C3=`#define PHONG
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
}`,z3=`#define PHONG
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
}`,P3=`#define STANDARD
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
}`,I3=`#define STANDARD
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
}`,L3=`#define TOON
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
}`,k3=`#define TOON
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
}`,B3=`uniform float size;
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
}`,N3=`uniform vec3 diffuse;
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
}`,D3=`#include <common>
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
}`,F3=`uniform vec3 color;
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
}`,G3=`uniform float rotation;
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
}`,O3=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:cg,alphahash_pars_fragment:hg,alphamap_fragment:fg,alphamap_pars_fragment:ug,alphatest_fragment:dg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:xg,batching_vertex:Mg,begin_vertex:Eg,beginnormal_vertex:yg,bsdfs:wg,iridescence_fragment:bg,bumpmap_pars_fragment:Tg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:Rg,clipping_planes_vertex:_g,color_fragment:Ag,color_pars_fragment:Hg,color_pars_vertex:Cg,color_vertex:zg,common:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:kg,emissivemap_fragment:Bg,emissivemap_pars_fragment:Ng,colorspace_fragment:Dg,colorspace_pars_fragment:Fg,envmap_fragment:Gg,envmap_common_pars_fragment:Og,envmap_pars_fragment:Ug,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:tx,envmap_vertex:Wg,fog_vertex:Xg,fog_pars_vertex:Yg,fog_fragment:qg,fog_pars_fragment:jg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:Kg,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Qg,lights_toon_fragment:ex,lights_toon_pars_fragment:nx,lights_phong_fragment:sx,lights_phong_pars_fragment:ox,lights_physical_fragment:ix,lights_physical_pars_fragment:rx,lights_fragment_begin:ax,lights_fragment_maps:lx,lights_fragment_end:cx,lightprobes_pars_fragment:hx,logdepthbuf_fragment:fx,logdepthbuf_pars_fragment:ux,logdepthbuf_pars_vertex:dx,logdepthbuf_vertex:px,map_fragment:mx,map_pars_fragment:gx,map_particle_fragment:xx,map_particle_pars_fragment:Mx,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:yx,morphinstance_vertex:wx,morphcolor_vertex:bx,morphnormal_vertex:Tx,morphtarget_pars_vertex:vx,morphtarget_vertex:Sx,normal_fragment_begin:Rx,normal_fragment_maps:_x,normal_pars_fragment:Ax,normal_pars_vertex:Hx,normal_vertex:Cx,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:kx,opaque_fragment:Bx,packing:Nx,premultiplied_alpha_fragment:Dx,project_vertex:Fx,dithering_fragment:Gx,dithering_pars_fragment:Ox,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Vx,shadowmap_pars_fragment:Wx,shadowmap_pars_vertex:Xx,shadowmap_vertex:Yx,shadowmask_pars_fragment:qx,skinbase_vertex:jx,skinning_pars_vertex:$x,skinning_vertex:Kx,skinnormal_vertex:Zx,specularmap_fragment:Jx,specularmap_pars_fragment:Qx,tonemapping_fragment:t3,tonemapping_pars_fragment:e3,transmission_fragment:n3,transmission_pars_fragment:s3,uv_pars_fragment:o3,uv_pars_vertex:i3,uv_vertex:r3,worldpos_vertex:a3,background_vert:l3,background_frag:c3,backgroundCube_vert:h3,backgroundCube_frag:f3,cube_vert:u3,cube_frag:d3,depth_vert:p3,depth_frag:m3,distance_vert:g3,distance_frag:x3,equirect_vert:M3,equirect_frag:E3,linedashed_vert:y3,linedashed_frag:w3,meshbasic_vert:b3,meshbasic_frag:T3,meshlambert_vert:v3,meshlambert_frag:S3,meshmatcap_vert:R3,meshmatcap_frag:_3,meshnormal_vert:A3,meshnormal_frag:H3,meshphong_vert:C3,meshphong_frag:z3,meshphysical_vert:P3,meshphysical_frag:I3,meshtoon_vert:L3,meshtoon_frag:k3,points_vert:B3,points_frag:N3,shadow_vert:D3,shadow_frag:F3,sprite_vert:G3,sprite_frag:O3},Kt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},so={basic:{uniforms:$n([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:$n([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:$n([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:$n([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:$n([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:$n([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:$n([Kt.points,Kt.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:$n([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:$n([Kt.common,Kt.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:$n([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:$n([Kt.sprite,Kt.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:$n([Kt.common,Kt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:$n([Kt.lights,Kt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};so.physical={uniforms:$n([so.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};b0={r:0,b:0,g:0},U3=new Re,qp=new Ie;qp.set(-1,0,0,0,1,0,0,0,1);Ka=class extends ms{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new Ma(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new X(5,5,5),i=new ss({name:"CubemapFromEquirect",uniforms:vi(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:wn,blending:yi});i.uniforms.tEquirect.value=e;let r=new A(o,i),a=e.minFilter;return e.minFilter===So&&(e.minFilter=es),new br(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,s=!0,o=!0){let i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,s,o);t.setRenderTarget(i)}},Tp=256,j3=3,$3=20,jp=256,$p=16,K3=3,Z3=new H,J3=new Ft,v0=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new br(1,10,null),this._boxMesh=new A(new X(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,s=.1,o=100,i={}){let{size:r=256,position:a=Z3}=i,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(J3));let m=new br(s,o,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tp,zf(t))}_fromTexture(t,e){t.mapping===bi||t.mapping===Sr?this._setSize(t.image.length===0?Tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let s=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){let t=this._cubeSize,e=vp(t,!1,!1),s=Math.log2(t)-j3;for(let o=0;o<=s;o++)e.texture.mipmaps.push({width:t>>o,height:t>>o});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==e||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=vp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,s){let o=this._boxMesh,i=this._cubeCamera;o.material=s,i.renderTarget=t,i.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),i.update(this._renderer,o),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===bi||t.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q3(),this._integrationMaterial=t5());let e=this._cubeSize,s=t.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;let i=this._integrationMaterial.uniforms;i.envMap.value=this._sourceTarget.texture,i.sourceLod.value=Math.log2(e/$p);for(let r=0;r<=s;r++){let a=n.lodToRoughness(r,s);if(r>s-K3)i.roughness.value=a,this._renderCube(t,r,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(jp*Math.pow(a,4)))+.5:0;o.roughness.value=a,o.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=e5());let s=this._blurMaterial,o=s.uniforms,i=this._sourceTarget;o.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,o.envMap.value=i.texture,this._renderCube(t,0,s),o.envMap.value=t.texture,this._renderCube(i,0,s)}};c5={[cf]:"LINEAR_TONE_MAPPING",[hf]:"REINHARD_TONE_MAPPING",[ff]:"CINEON_TONE_MAPPING",[Fa]:"ACES_FILMIC_TONE_MAPPING",[df]:"AGX_TONE_MAPPING",[pf]:"NEUTRAL_TONE_MAPPING",[uf]:"CUSTOM_TONE_MAPPING"};Kp=new ns,Zp=new bo(1,1),Jp=new Ea(1),Qp=new da,t1=new uc,e1=new Ma,_p=[],Ap=[],Hp=new Float32Array(16),Cp=new Float32Array(9),zp=new Float32Array(4);Of=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.setValue=C5(e.type)}},Uf=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K5(e.type)}},Vf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,s){let o=this.seq;for(let i=0,r=o.length;i!==r;++i){let a=o[i];a.setValue(t,e[a.id],s)}}},Ff=/(\w+)(\])?(\[|\.)?/g;_r=class{constructor(t,e){this.seq=[],this.map={};let s=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<s;++r){let a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);Z5(a,l,this)}let o=[],i=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?o.push(r):i.push(r);o.length>0&&(this.seq=o.concat(i))}setValue(t,e,s,o){let i=this.map[e];i!==void 0&&i.setValue(t,s,o)}setOptional(t,e,s){let o=e[s];o!==void 0&&this.setValue(t,s,o)}static upload(t,e,s,o){for(let i=0,r=e.length;i!==r;++i){let a=e[i],l=s[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){let s=[];for(let o=0,i=t.length;o!==i;++o){let r=t[o];r.id in e&&s.push(r)}return s}};J5=37297,Q5=0;Lp=new Ie;sM={[cf]:"Linear",[hf]:"Reinhard",[ff]:"Cineon",[Fa]:"ACESFilmic",[df]:"AgX",[pf]:"Neutral",[uf]:"Custom"};T0=new H;cM=/^[ \t]*#include +<([\w\d./]+)>/gm;fM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;dM={[Da]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};mM={[Sr]:"ENVMAP_MODE_REFRACTION"};xM={[lf]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};yM=0,Xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,s){let o=this._getShaderCacheForMaterial(t);return o.has(e)===!1&&(o.add(e),e.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let s of e)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,s=e.get(t);return s===void 0&&(s=new Set,e.set(t,s)),s}_getShaderStage(t){let e=this.shaderCache,s=e.get(t);return s===void 0&&(s=new Yf(t),e.set(t,s)),s}},Yf=class{constructor(t){this.id=yM++,this.code=t,this.usedTimes=0}};AM=0;PM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IM=`uniform sampler2D shadow_pass;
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
}`,LM=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],kM=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Vp=new Re,ja=new H,Gf=new H;GM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OM=`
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

}`,qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let s=new ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,s=new ss({vertexShader:GM,fragmentShader:OM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new A(new ue(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jf=class extends Qs{constructor(t,e){super();let s=this,o=null,i=1,r=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new qf,g={},w=e.getContextAttributes(),b=null,M=null,T=[],S=[],E=new vt,R=null,I=null,z=new qn;z.viewport=new hn;let B=new qn;B.viewport=new hn;let F=[z,B],G=new Ic,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let $=T[et];return $===void 0&&($=new dr,T[et]=$),$.getTargetRaySpace()},this.getControllerGrip=function(et){let $=T[et];return $===void 0&&($=new dr,T[et]=$),$.getGripSpace()},this.getHand=function(et){let $=T[et];return $===void 0&&($=new dr,T[et]=$),$.getHandSpace()};function J(et){let $=S.indexOf(et.inputSource);if($===-1)return;let ut=T[$];ut!==void 0&&(ut.update(et.inputSource,et.frame,c||r),ut.dispatchEvent({type:et.type,data:et.inputSource}))}function W(){o.removeEventListener("select",J),o.removeEventListener("selectstart",J),o.removeEventListener("selectend",J),o.removeEventListener("squeeze",J),o.removeEventListener("squeezestart",J),o.removeEventListener("squeezeend",J),o.removeEventListener("end",W),o.removeEventListener("inputsourceschange",gt);for(let et=0;et<T.length;et++){let $=S[et];$!==null&&(S[et]=null,T[et].disconnect($))}L=null,U=null,m.reset();for(let et in g)delete g[et];if(t.setRenderTarget(b),u=null,d=null,f=null,o=null,M=null,Wt.stop(),s.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),I!==null){let et=I.camera;et.fov=I.fov,et.zoom=I.zoom,et.updateProjectionMatrix(),I=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){i=et,s.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,s.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(o,e)),f},this.getFrame=function(){return p},this.getSession=function(){return o},this.setSession=async function(et){if(o=et,o!==null){if(b=t.getRenderTarget(),o.addEventListener("select",J),o.addEventListener("selectstart",J),o.addEventListener("selectend",J),o.addEventListener("squeeze",J),o.addEventListener("squeezestart",J),o.addEventListener("squeezeend",J),o.addEventListener("end",W),o.addEventListener("inputsourceschange",gt),w.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,wt=null,st=null;w.depth&&(st=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=w.stencil?Ro:Mo,wt=w.stencil?Ti:Ns);let rt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:i};f=this.getBinding(),d=f.createProjectionLayer(rt),o.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ms(d.textureWidth,d.textureHeight,{format:Gs,type:hs,depthTexture:new bo(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ut={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:i};u=new XRWebGLLayer(o,e,ut),o.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new ms(u.framebufferWidth,u.framebufferHeight,{format:Gs,type:hs,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),Wt.setContext(o),Wt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function gt(et){for(let $=0;$<et.removed.length;$++){let ut=et.removed[$],wt=S.indexOf(ut);wt>=0&&(S[wt]=null,T[wt].disconnect(ut))}for(let $=0;$<et.added.length;$++){let ut=et.added[$],wt=S.indexOf(ut);if(wt===-1){for(let rt=0;rt<T.length;rt++)if(rt>=S.length){S.push(ut),wt=rt;break}else if(S[rt]===null){S[rt]=ut,wt=rt;break}if(wt===-1)break}let st=T[wt];st&&st.connect(ut)}}function q(et,$){$===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices($.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(o===null)return;let $=et.near,ut=et.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),G.near=B.near=z.near=$,G.far=B.far=z.far=ut,(L!==G.near||U!==G.far)&&(o.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,U=G.far),G.layers.mask=et.layers.mask|6,z.layers.mask=G.layers.mask&-5,B.layers.mask=G.layers.mask&-3;let wt=et.parent,st=G.cameras;q(G,wt);for(let rt=0;rt<st.length;rt++)q(st[rt],wt);G.projectionMatrix.copy(z.projectionMatrix),G.projectionMatrixInverse.copy(z.projectionMatrixInverse),I===null&&et.isPerspectiveCamera&&(I={camera:et,fov:et.fov,zoom:et.zoom}),K(et,G,wt)};function K(et,$,ut){ut===null?et.matrix.copy($.matrixWorld):(et.matrix.copy(ut.matrixWorld),et.matrix.invert(),et.matrix.multiply($.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy($.projectionMatrix),et.projectionMatrixInverse.copy($.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=fr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(et){return g[et]};let ft=null;function Et(et,$){if(h=$.getViewerPose(c||r),p=$,h!==null){let ut=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let wt=!1;ut.length!==G.cameras.length&&(G.cameras.length=0,wt=!0);for(let Ot=0;Ot<ut.length;Ot++){let Qt=ut[Ot],ee=null;if(u!==null)ee=u.getViewport(Qt);else{let at=f.getViewSubImage(d,Qt);ee=at.viewport,Ot===0&&(t.setRenderTargetTextures(M,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(M))}let dt=F[Ot];dt===void 0&&(dt=new qn,dt.layers.enable(Ot),dt.viewport=new hn,F[Ot]=dt),dt.matrix.fromArray(Qt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Qt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(ee.x,ee.y,ee.width,ee.height),Ot===0&&(G.matrix.copy(dt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),wt===!0&&G.cameras.push(dt)}let st=o.enabledFeatures;if(st&&st.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&x){f=s.getBinding();let Ot=f.getDepthInformation(ut[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,o.renderState)}if(st&&st.includes("camera-access")&&x){t.state.unbindTexture(),f=s.getBinding();for(let Ot=0;Ot<ut.length;Ot++){let Qt=ut[Ot].camera;if(Qt){let ee=g[Qt];ee||(ee=new ya,g[Qt]=ee);let dt=f.getCameraImage(Qt);ee.sourceTexture=dt}}}}for(let ut=0;ut<T.length;ut++){let wt=S[ut],st=T[ut];wt!==null&&st!==void 0&&st.update(wt,$,c||r)}ft&&ft(et,$),$.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:$}),p=null}let Wt=new Yp;Wt.setAnimationLoop(Et),this.setAnimationLoop=function(et){ft=et},this.dispose=function(){}}},UM=new Re,n1=new Ie;n1.set(-1,0,0,0,1,0,0,0,1);XM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),no=null;S0=class{constructor(t={}){let{canvas:e=hp(),context:s=null,depth:o=!0,stencil:i=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=hs}=t;this.isWebGLRenderer=!0;let p;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=s.getContextAttributes().alpha}else p=r;let x=u,m=new Set([Uc,Oc,Gc]),g=new Set([hs,Ns,Rr,Ti,Dc,Fc]),w=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,S=null,E=[],R=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=eo,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,B=!1,F=null,G=null,L=null,U=null;this._outputColorSpace=oe;let J=0,W=0,gt=null,q=-1,K=null,ft=new hn,Et=new hn,Wt=null,et=new Ft(0),$=0,ut=e.width,wt=e.height,st=1,rt=null,Xt=null,Ot=new hn(0,0,ut,wt),Qt=new hn(0,0,ut,wt),ee=!1,dt=new Vo,at=new pc,Ht=!1,At=!1,Lt=new Re,ge=new H,Jt=new hn,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ot(){return gt===null?st:1}let P=s;function Ut(_,D){return e.getContext(_,D)}let Yt,Ae,_t,Ne,lt,Tt,C,v,V,Mt,it,k,Bt,ct,ht,Dt,N,pt,nt,kt,zt,It,ce;try{let _={alpha:!0,depth:o,stencil:i,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Se,!1),e.addEventListener("webglcontextcreationerror",qt,!1),P===null){let D="webgl2";if(P=Ut(D,_),P===null)throw Ut(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(_){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),Pe("WebGLRenderer: "+_.message),_}function Le(){Yt=new s5(P),Yt.init(),zt=new FM(P,Yt),Ae=new Y3(P,Yt,t,zt),_t=new NM(P,Yt),Ae.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),G=P.createFramebuffer(),L=P.createFramebuffer(),U=P.createFramebuffer(),Ne=new r5(P),lt=new TM,Tt=new DM(P,Yt,_t,lt,Ae,zt,Ne),C=new n5(z),v=new lg(P),It=new W3(P,v),V=new o5(P,v,Ne,It),Mt=new l5(P,V,v,It,Ne),pt=new a5(P,Ae,Tt),ht=new q3(lt),it=new bM(z,C,Yt,Ae,It,ht),k=new VM(z,lt),Bt=new SM,ct=new zM(Yt),N=new V3(z,C,_t,Mt,p,l),Dt=new BM(z,Mt,Ae),ce=new WM(P,Ne,Ae,_t),nt=new X3(P,Yt,Ne),kt=new i5(P,Yt,Ne),Ne.programs=it.programs,z.capabilities=Ae,z.extensions=Yt,z.properties=lt,z.renderLists=Bt,z.shadowMap=Dt,z.state=_t,z.info=Ne}x!==hs&&(I=new h5(x,e.width,e.height,a,o,i));let bt=new jf(z,P);this.xr=bt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let _=Yt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Yt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(_){_!==void 0&&(st=_,this.setSize(ut,wt,!1))},this.getSize=function(_){return _.set(ut,wt)},this.setSize=function(_,D,Q=!0){if(bt.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=_,wt=D,e.width=Math.floor(_*st),e.height=Math.floor(D*st),Q===!0&&(e.style.width=_+"px",e.style.height=D+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(ut*st,wt*st).floor()},this.setDrawingBufferSize=function(_,D,Q){ut=_,wt=D,st=Q,e.width=Math.floor(_*Q),e.height=Math.floor(D*Q),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(x===hs){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ft)},this.getViewport=function(_){return _.copy(Ot)},this.setViewport=function(_,D,Q,j){_.isVector4?Ot.set(_.x,_.y,_.z,_.w):Ot.set(_,D,Q,j),_t.viewport(ft.copy(Ot).multiplyScalar(ot()).round())},this.getScissor=function(_){return _.copy(Qt)},this.setScissor=function(_,D,Q,j){_.isVector4?Qt.set(_.x,_.y,_.z,_.w):Qt.set(_,D,Q,j),_t.scissor(Et.copy(Qt).multiplyScalar(ot()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(_){_t.setScissorTest(ee=_)},this.setOpaqueSort=function(_){rt=_},this.setTransparentSort=function(_){Xt=_},this.getClearColor=function(_){return _.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,Q=!0){let j=0;if(_){let Y=!1;if(gt!==null){let Pt=gt.texture.format;Y=m.has(Pt)}if(Y){let Pt=gt.texture.type,te=g.has(Pt),Vt=N.getClearColor(),$t=N.getClearAlpha(),xe=Vt.r,Be=Vt.g,Ye=Vt.b;te?(w[0]=xe,w[1]=Be,w[2]=Ye,w[3]=$t,P.clearBufferuiv(P.COLOR,0,w)):(b[0]=xe,b[1]=Be,b[2]=Ye,b[3]=$t,P.clearBufferiv(P.COLOR,0,b))}else j|=P.COLOR_BUFFER_BIT}D&&(j|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),F=_},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),N.dispose(),Bt.dispose(),ct.dispose(),Tt.dispose(),lt.dispose(),C.dispose(),Mt.dispose(),V.dispose(),It.dispose(),ce.dispose(),it.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Rs),bt.removeEventListener("sessionend",Zs),as.stop()};function ie(_){_.preventDefault(),ua("WebGLRenderer: Context Lost."),B=!0}function Se(){ua("WebGLRenderer: Context Restored."),B=!1;let _=Ne.autoReset,D=Dt.enabled,Q=Dt.autoUpdate,j=Dt.needsUpdate,Y=Dt.type;Le(),Ne.autoReset=_,Dt.enabled=D,Dt.autoUpdate=Q,Dt.needsUpdate=j,Dt.type=Y}function qt(_){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Fe(_){let D=_.target;D.removeEventListener("dispose",Fe),mn(D)}function mn(_){fs(_),lt.remove(_)}function fs(_){let D=lt.get(_).programs;D!==void 0&&(D.forEach(function(Q){it.releaseProgram(Q)}),_.isShaderMaterial&&it.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,Q,j,Y,Pt){D===null&&(D=le);let te=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Vt=ze(_,D,Q,j,Y);_t.setMaterial(j,te);let $t=Q.index,xe=1;if(j.wireframe===!0){if($t=V.getWireframeAttribute(Q),$t===void 0)return;xe=2}let Be=Q.drawRange,Ye=Q.attributes.position,he=Be.start*xe,qe=(Be.start+Be.count)*xe;Pt!==null&&(he=Math.max(he,Pt.start*xe),qe=Math.min(qe,(Pt.start+Pt.count)*xe)),$t!==null?(he=Math.max(he,0),qe=Math.min(qe,$t.count)):Ye!=null&&(he=Math.max(he,0),qe=Math.min(qe,Ye.count));let _n=qe-he;if(_n<0||_n===1/0)return;It.setup(Y,j,Vt,Q,$t);let cn,rn=nt;if($t!==null&&(cn=v.get($t),rn=kt,rn.setIndex(cn)),Y.isMesh)j.wireframe===!0?(_t.setLineWidth(j.wireframeLinewidth*ot()),rn.setMode(P.LINES)):rn.setMode(P.TRIANGLES);else if(Y.isLine){let Vn=j.linewidth;Vn===void 0&&(Vn=1),_t.setLineWidth(Vn*ot()),Y.isLineSegments?rn.setMode(P.LINES):Y.isLineLoop?rn.setMode(P.LINE_LOOP):rn.setMode(P.LINE_STRIP)}else Y.isPoints?rn.setMode(P.POINTS):Y.isSprite&&rn.setMode(P.TRIANGLES);if(Y.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))rn.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Vn=Y._multiDrawStarts,fe=Y._multiDrawCounts,Qn=Y._multiDrawCount,Qe=$t?v.get($t).bytesPerElement:1,fi=lt.get(j).currentProgram.getUniforms();for(let Wn=0;Wn<Qn;Wn++)fi.setValue(P,"_gl_DrawID",Wn),rn.render(Vn[Wn]/Qe,fe[Wn])}else if(Y.isInstancedMesh)rn.renderInstances(he,_n,Y.count);else if(Q.isInstancedBufferGeometry){let Vn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,fe=Math.min(Q.instanceCount,Vn);rn.renderInstances(he,_n,fe)}else rn.render(he,_n)};function ci(_,D,Q,j){F!==null&&_.isNodeMaterial&&F.setObject(j,_),Ht===!0&&ht.setState(_,Q,!1),_.transparent===!0&&_.side===He&&_.forceSinglePass===!1?(_.side=wn,_.needsUpdate=!0,O(_,D,j),_.side=vo,_.needsUpdate=!0,O(_,D,j),_.side=He):O(_,D,j)}this.compile=function(_,D,Q=null){Q===null&&(Q=_),F!==null&&F.renderStart(_,D,Q),S=ct.get(Q),S.init(D),R.push(S),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(D.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),_!==Q&&_.traverseVisible(function(Y){Y.isLight&&Y.layers.test(D.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),At=this.localClippingEnabled,Ht=ht.init(this.clippingPlanes,At),Ht===!0&&ht.setGlobalState(this.clippingPlanes,D),F!==null&&Dt.render(S.state.shadowsArray,Q,D);let j=new Set;return _.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Pt=Y.material;if(Pt)if(Array.isArray(Pt))for(let te=0;te<Pt.length;te++){let Vt=Pt[te];ci(Vt,Q,D,Y),j.add(Vt)}else ci(Pt,Q,D,Y),j.add(Pt)}),S=R.pop(),F!==null&&F.renderEnd(),j},this.compileAsync=function(_,D,Q=null){let j=this.compile(_,D,Q);return new Promise(Y=>{function Pt(){if(j.forEach(function(te){let $t=lt.get(te).currentProgram;($t===void 0||$t.isReady())&&j.delete(te)}),j.size===0){Y(_);return}setTimeout(Pt,10)}Yt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Io=null;function hi(_){Io&&Io(_)}function Rs(){as.stop()}function Zs(){as.start()}let as=new Yp;as.setAnimationLoop(hi),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(_){Io=_,bt.setAnimationLoop(_),_===null?as.stop():as.start()},bt.addEventListener("sessionstart",Rs),bt.addEventListener("sessionend",Zs),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;F!==null&&F.renderStart(_,D);let Q=bt.enabled===!0&&bt.isPresenting===!0,j=I!==null&&(gt===null||Q)&&I.begin(z,gt);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(D),D=bt.getCamera()),_.isScene===!0&&_.onBeforeRender(z,_,D,gt),S=ct.get(_,R.length),S.init(D),S.state.textureUnits=Tt.getTextureUnits(),R.push(S),Lt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?at.setFromArrayCamera(D):dt.setFromProjectionMatrix(Lt,ys,D.reversedDepth),At=this.localClippingEnabled,Ht=ht.init(this.clippingPlanes,At),T=Bt.get(_,E.length),T.init(),E.push(T),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let te=z.xr.getDepthSensingMesh();te!==null&&_s(te,D,-1/0,z.sortObjects)}_s(_,D,0,z.sortObjects),T.finish(),F!==null&&F.updateLights(S.state.lightsArray),z.sortObjects===!0&&T.sort(rt,Xt),ve=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,ve&&N.addToRenderList(T,_),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&ht.beginShadows();let Y=S.state.shadowsArray;if(Dt.render(Y,_,D),Ht===!0&&ht.endShadows(),(j&&I.hasRenderPass())===!1){let te=T.opaque,Vt=T.transmissive;if(S.setupLights(),D.isArrayCamera){let $t=D.cameras;if(Vt.length>0)for(let xe=0,Be=$t.length;xe<Be;xe++){let Ye=$t[xe];Lo(te,Vt,_,Ye)}ve&&N.render(_);for(let xe=0,Be=$t.length;xe<Be;xe++){let Ye=$t[xe];co(T,_,Ye,Ye.viewport)}}else Vt.length>0&&Lo(te,Vt,_,D),ve&&N.render(_),co(T,_,D)}gt!==null&&W===0&&(Tt.updateMultisampleRenderTarget(gt),Tt.updateRenderTargetMipmap(gt)),j&&I.end(z),_.isScene===!0&&_.onAfterRender(z,_,D),It.resetDefaultState(),q=-1,K=null,R.pop(),R.length>0?(S=R[R.length-1],Tt.setTextureUnits(S.state.textureUnits),Ht===!0&&ht.setGlobalState(z.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?T=E[E.length-1]:T=null,F!==null&&F.renderEnd()};function _s(_,D,Q,j){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)Q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)S.pushLight(_),_.castShadow&&S.pushShadow(_);else if(_.isSprite){let te=D.isArrayCamera?at:dt;if(!_.frustumCulled||_.intersectsFrustum(te)){j&&Jt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Lt);let Vt=Mt.update(_),$t=_.material;$t.visible&&T.push(_,Vt,$t,Q,Jt.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){let te=D.isArrayCamera?at:dt;if(!_.frustumCulled||_.intersectsFrustum(te)){let Vt=Mt.update(_),$t=_.material;if(j&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Jt.copy(_.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Jt.copy(Vt.boundingSphere.center)),Jt.applyMatrix4(_.matrixWorld).applyMatrix4(Lt)),Array.isArray($t)){let xe=Vt.groups;for(let Be=0,Ye=xe.length;Be<Ye;Be++){let he=xe[Be],qe=$t[he.materialIndex];qe&&qe.visible&&T.push(_,Vt,qe,Q,Jt.z,he,D)}}else $t.visible&&T.push(_,Vt,$t,Q,Jt.z,null,D)}}}let Pt=_.children;for(let te=0,Vt=Pt.length;te<Vt;te++)_s(Pt[te],D,Q,j)}function co(_,D,Q,j){let{opaque:Y,transmissive:Pt,transparent:te}=_;S.setupLightsView(Q),Ht===!0&&ht.setGlobalState(z.clippingPlanes,Q),j&&_t.viewport(ft.copy(j)),Y.length>0&&Z(Y,D,Q),Pt.length>0&&Z(Pt,D,Q),te.length>0&&Z(te,D,Q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Lo(_,D,Q,j){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let he=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new ms(1,1,{generateMipmaps:!0,type:he?Fs:hs,minFilter:So,samples:Math.max(4,Ae.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let Pt=S.state.transmissionRenderTarget[j.id],te=j.viewport||ft;Pt.setSize(te.z*z.transmissionResolutionScale,te.w*z.transmissionResolutionScale);let Vt=z.getRenderTarget(),$t=z.getActiveCubeFace(),xe=z.getActiveMipmapLevel();z.setRenderTarget(Pt),z.getClearColor(et),$=z.getClearAlpha(),$<1&&z.setClearColor(16777215,.5),z.clear(),ve&&N.render(Q);let Be=z.toneMapping;z.toneMapping=eo;let Ye=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),Ht===!0&&ht.setGlobalState(z.clippingPlanes,j),Z(_,Q,j),Tt.updateMultisampleRenderTarget(Pt),Tt.updateRenderTargetMipmap(Pt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let qe=0,_n=D.length;qe<_n;qe++){let cn=D[qe],{object:rn,geometry:Vn,material:fe,group:Qn}=cn;if(fe.side===He&&rn.layers.test(j.layers)){let Qe=fe.side;fe.side=wn,fe.needsUpdate=!0,xt(rn,Q,j,Vn,fe,Qn),fe.side=Qe,fe.needsUpdate=!0,he=!0}}he===!0&&(Tt.updateMultisampleRenderTarget(Pt),Tt.updateRenderTargetMipmap(Pt))}z.setRenderTarget(Vt,$t,xe),z.setClearColor(et,$),Ye!==void 0&&(j.viewport=Ye),z.toneMapping=Be}function Z(_,D,Q){let j=D.isScene===!0?D.overrideMaterial:null;for(let Y=0,Pt=_.length;Y<Pt;Y++){let te=_[Y],{object:Vt,geometry:$t,group:xe}=te,Be=te.material;Be.allowOverride===!0&&j!==null&&(Be=j),Vt.layers.test(Q.layers)&&xt(Vt,D,Q,$t,Be,xe)}}function xt(_,D,Q,j,Y,Pt){F!==null&&Y.isNodeMaterial&&F.setObject(_,Y),_.onBeforeRender(z,D,Q,j,Y,Pt),_.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),Y.onBeforeRender(z,D,Q,j,_,Pt),Y.transparent===!0&&Y.side===He&&Y.forceSinglePass===!1?(Y.side=wn,Y.needsUpdate=!0,z.renderBufferDirect(Q,D,j,Y,_,Pt),Y.side=vo,Y.needsUpdate=!0,z.renderBufferDirect(Q,D,j,Y,_,Pt),Y.side=He):z.renderBufferDirect(Q,D,j,Y,_,Pt),_.onAfterRender(z,D,Q,j,Y,Pt)}function y(_){let D=0;for(let Q of _)Q.texture!==null&&D++;return D}function O(_,D,Q){D.isScene!==!0&&(D=le);let j=lt.get(_),Y=S.state.lights,Pt=S.state.shadowsArray,te=Y.state.version,Vt=it.getParameters(_,Y.state,Pt,D,Q,S.state.lightProbeGridArray),$t=it.getProgramCacheKey(Vt),xe=j.programs;j.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,j.fog=D.fog;let Be=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;j.envMap=C.get(_.envMap||j.environment,Be),j.envMapRotation=j.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,xe===void 0&&(_.addEventListener("dispose",Fe),xe=new Map,j.programs=xe,j.programVariants=new Map);let Ye=xe.get($t);if(Ye!==void 0){if(j.currentProgram===Ye&&j.lightsStateVersion===te)return se(_,Vt),Ye}else Vt.uniforms=it.getUniforms(_),F!==null&&_.isNodeMaterial&&F.build(_,Q,Vt),_.onBeforeCompile(Vt,z),Ye=it.acquireProgram(Vt,$t),xe.set($t,Ye),j.uniforms=Vt.uniforms;let he=j.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(he.clippingPlanes=ht.uniform),se(_,Vt),j.needsLights=Oe(_),j.lightsStateVersion=te,j.needsLights&&(he.ambientLightColor.value=Y.state.ambient,he.lightProbe.value=Y.state.probe,he.sunLights.value=Y.state.sun,he.sunLightShadows.value=Y.state.sunShadow,he.directionalLights.value=Y.state.directional,he.directionalLightShadows.value=Y.state.directionalShadow,he.spotLights.value=Y.state.spot,he.spotLightShadows.value=Y.state.spotShadow,he.rectAreaLights.value=Y.state.rectArea,he.ltc_1.value=Y.state.rectAreaLTC1,he.ltc_2.value=Y.state.rectAreaLTC2,he.pointLights.value=Y.state.point,he.pointLightShadows.value=Y.state.pointShadow,he.hemisphereLights.value=Y.state.hemi,he.sunShadowMatrix.value=Y.state.sunShadowMatrix,he.sunShadowCascade.value=Y.state.sunShadowCascade,he.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,he.spotLightMatrix.value=Y.state.spotLightMatrix,he.spotLightMap.value=Y.state.spotLightMap,he.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.numLightProbeGrids=y(S.state.lightProbeGridArray),j.currentProgram=Ye,j.uniformsList=null,Ye}function tt(_,D,Q,j,Y){let Pt=lt.get(_),te=Pt.currentProgram.id+","+j+","+Y,Vt=Pt.programVariants.get(te);return Vt===void 0?(Vt=O(_,D,Q),Pt.programVariants.set(te,Vt)):(Pt.currentProgram=Vt,Pt.uniformsList=null,Pt.outputColorSpace=j,Pt.toneMapping=Y),Vt}function yt(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=_r.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function se(_,D){let Q=lt.get(_);Q.outputColorSpace=D.outputColorSpace,Q.batching=D.batching,Q.batchingColor=D.batchingColor,Q.instancing=D.instancing,Q.instancingColor=D.instancingColor,Q.instancingMorph=D.instancingMorph,Q.skinning=D.skinning,Q.morphTargets=D.morphTargets,Q.morphNormals=D.morphNormals,Q.morphColors=D.morphColors,Q.morphTargetsCount=D.morphTargetsCount,Q.numClippingPlanes=D.numClippingPlanes,Q.numIntersection=D.numClipIntersection,Q.vertexAlphas=D.vertexAlphas,Q.vertexTangents=D.vertexTangents,Q.toneMapping=D.toneMapping}function ze(_,D,Q,j,Y){D.isScene!==!0&&(D=le),Tt.resetTextureUnits();let Pt=D.fog,te=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?D.environment:null,Vt=gt===null?z.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:je.workingColorSpace,$t=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,xe=C.get(j.envMap||te,$t),Be=j.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ye=!!Q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),he=!!Q.morphAttributes.position,qe=!!Q.morphAttributes.normal,_n=!!Q.morphAttributes.color,cn=eo;j.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(cn=z.toneMapping);let rn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Vn=rn!==void 0?rn.length:0,fe=lt.get(j),Qn=S.state.lights;if(Ht===!0&&(At===!0||_!==K)){let gn=_===K&&j.id===q;ht.setState(j,_,gn)}let Qe=!1,fi=!1;j.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==Qn.state.version||Y.isBatchedMesh&&fe.batching===!1||!Y.isBatchedMesh&&fe.batching===!0||Y.isBatchedMesh&&fe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&fe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&fe.instancing===!1||!Y.isInstancedMesh&&fe.instancing===!0||Y.isSkinnedMesh&&fe.skinning===!1||!Y.isSkinnedMesh&&fe.skinning===!0||Y.isInstancedMesh&&fe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&fe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&fe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&fe.instancingMorph===!1&&Y.morphTexture!==null||fe.envMap!==xe||j.fog===!0&&fe.fog!==Pt||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==ht.numPlanes||fe.numIntersection!==ht.numIntersection)||fe.vertexAlphas!==Be||fe.vertexTangents!==Ye||fe.morphTargets!==he||fe.morphNormals!==qe||fe.morphColors!==_n||fe.morphTargetsCount!==Vn||fe.numLightProbeGrids!==y(S.state.lightProbeGridArray)?Qe=!0:(fe.outputColorSpace!==Vt||fe.toneMapping!==cn)&&(fi=!0):(Qe=!0,fe.__version=j.version);let Wn=fe.currentProgram;(Qe===!0||fi===!0)&&(Wn=fi===!0?tt(j,D,Y,Vt,cn):O(j,D,Y),F&&j.isNodeMaterial&&F.onUpdateProgram(j,Wn,fe));let _l=!1,ko=!1,ui=!1,Ze=Wn.getUniforms(),Gn=fe.uniforms;if(_t.useProgram(Wn.program)&&(_l=!0,ko=!0,ui=!0),j.id!==q&&(q=j.id,ko=!0),_l||K!==_){_t.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Ze.setValue(P,"projectionMatrix",_.projectionMatrix),Ze.setValue(P,"viewMatrix",_.matrixWorldInverse);let Bn=Ze.map.cameraPosition;Bn!==void 0&&Bn.setValue(P,ge.setFromMatrixPosition(_.matrixWorld)),Ae.logarithmicDepthBuffer&&Ze.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ze.setValue(P,"isOrthographic",_.isOrthographicCamera===!0),K!==_&&(K=_,ko=!0,ui=!0)}if(fe.needsLights&&(Qn.state.sunShadowMap.length>0&&Ze.setValue(P,"sunShadowMap",Qn.state.sunShadowMap,Tt),Qn.state.directionalShadowMap.length>0&&Ze.setValue(P,"directionalShadowMap",Qn.state.directionalShadowMap,Tt),Qn.state.spotShadowMap.length>0&&Ze.setValue(P,"spotShadowMap",Qn.state.spotShadowMap,Tt),Qn.state.pointShadowMap.length>0&&Ze.setValue(P,"pointShadowMap",Qn.state.pointShadowMap,Tt)),Y.isSkinnedMesh){Ze.setOptional(P,Y,"bindMatrix"),Ze.setOptional(P,Y,"bindMatrixInverse");let gn=Y.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ze.setValue(P,"boneTexture",gn.boneTexture,Tt))}Y.isBatchedMesh&&(Ze.setOptional(P,Y,"batchingTexture"),Ze.setValue(P,"batchingTexture",Y._matricesTexture,Tt),Ze.setOptional(P,Y,"batchingIdTexture"),Ze.setValue(P,"batchingIdTexture",Y._indirectTexture,Tt),Ze.setOptional(P,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ze.setValue(P,"batchingColorTexture",Y._colorsTexture,Tt));let As=Q.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&pt.update(Y,Q,Wn),(ko||fe.receiveShadow!==Y.receiveShadow)&&(fe.receiveShadow=Y.receiveShadow,Ze.setValue(P,"receiveShadow",Y.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&D.environment!==null&&(Gn.envMapIntensity.value=D.environmentIntensity),Gn.dfgLUT!==void 0&&(Gn.dfgLUT.value=YM()),ko){if(Ze.setValue(P,"toneMappingExposure",z.toneMappingExposure),fe.needsLights&&ke(Gn,ui),Pt&&j.fog===!0&&k.refreshFogUniforms(Gn,Pt),k.refreshMaterialUniforms(Gn,j,st,wt,S.state.transmissionRenderTarget[_.id]),fe.needsLights&&fe.numLightProbeGrids>0){let gn=M,Bn=0;for(let ho of S.state.lightProbeGridArray)ho.texture!==null&&(gn.textures[Bn]=ho.texture,gn.min[Bn]=ho.boundingBox.min,gn.max[Bn]=ho.boundingBox.max,gn.resolution[Bn]=ho.resolution,Bn++);for(let ho in gn)gn[ho].length=Bn;Gn.probesSH.value=gn.textures,Gn.probesMin.value=gn.min,Gn.probesMax.value=gn.max,Gn.probesResolution.value=gn.resolution}_r.upload(P,yt(fe),Gn,Tt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(_r.upload(P,yt(fe),Gn,Tt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ze.setValue(P,"center",Y.center),Ze.setValue(P,"modelViewMatrix",Y.modelViewMatrix),Ze.setValue(P,"normalMatrix",Y.normalMatrix),Ze.setValue(P,"modelMatrix",Y.matrixWorld),j.uniformsGroups!==void 0){let gn=j.uniformsGroups;for(let Bn=0,ho=gn.length;Bn<ho;Bn++){let ju=gn[Bn];ce.update(ju,Wn),ce.bind(ju,Wn)}}return Wn}function ke(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function Oe(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(_,D,Q){let j=lt.get(_);j.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),lt.get(_.texture).__webglTexture=D,lt.get(_.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let Q=lt.get(_);Q.__webglFramebuffer=D,Q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,Q=0){gt=_,J=D,W=Q;let j=null,Y=!1,Pt=!1;if(_){let Vt=lt.get(_);if(Vt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(P.FRAMEBUFFER,Vt.__webglFramebuffer),ft.copy(_.viewport),Et.copy(_.scissor),Wt=_.scissorTest,_t.viewport(ft),_t.scissor(Et),_t.setScissorTest(Wt),q=-1;return}else if(Vt.__webglFramebuffer===void 0)Tt.setupRenderTarget(_);else if(Vt.__hasExternalTextures)Tt.rebindTextures(_,lt.get(_.texture).__webglTexture,lt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Be=_.depthTexture;if(Vt.__boundDepthTexture!==Be){if(Be!==null&&lt.has(Be)&&(_.width!==Be.image.width||_.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(_)}}let $t=_.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Pt=!0);let xe=lt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(xe[D])?j=xe[D][Q]:j=xe[D],Y=!0):_.samples>0&&Tt.useMultisampledRTT(_)===!1?j=lt.get(_).__webglMultisampledFramebuffer:Array.isArray(xe)?j=xe[Q]:j=xe,ft.copy(_.viewport),Et.copy(_.scissor),Wt=_.scissorTest}else ft.copy(Ot).multiplyScalar(st).floor(),Et.copy(Qt).multiplyScalar(st).floor(),Wt=ee;if(Q!==0&&(j=G),_t.bindFramebuffer(P.FRAMEBUFFER,j)&&_t.drawBuffers(_,j),_t.viewport(ft),_t.scissor(Et),_t.setScissorTest(Wt),Y){let Vt=lt.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,Vt.__webglTexture,Q)}else if(Pt){let Vt=D;for(let $t=0;$t<_.textures.length;$t++){let xe=lt.get(_.textures[$t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+$t,xe.__webglTexture,Q,Vt)}}else if(_!==null&&Q!==0){let Vt=lt.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,Q)}q=-1};function re(_){let D=lt.get(_);return(D.__readFormat!==_.format||D.__readType!==_.type)&&(D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=Ae.textureFormatReadable(_.format),D.__typeReadable=Ae.textureTypeReadable(_.type)),D}this.readRenderTargetPixels=function(_,D,Q,j,Y,Pt,te,Vt=0){if(!(_&&_.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=lt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&te!==void 0&&($t=$t[te],Array.isArray($t)&&($t=$t[0])),$t){_t.bindFramebuffer(P.FRAMEBUFFER,$t);try{let xe=_.textures[Vt],Be=xe.format,Ye=xe.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Vt);let he=re(xe);if(he.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-j&&Q>=0&&Q<=_.height-Y&&P.readPixels(D,Q,j,Y,zt.convert(Be),zt.convert(Ye),Pt)}finally{let xe=gt!==null?lt.get(gt).__webglFramebuffer:null;_t.bindFramebuffer(P.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(_,D,Q,j,Y,Pt,te,Vt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=lt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&te!==void 0&&($t=$t[te],Array.isArray($t)&&($t=$t[0])),$t)if(D>=0&&D<=_.width-j&&Q>=0&&Q<=_.height-Y){_t.bindFramebuffer(P.FRAMEBUFFER,$t);let xe=_.textures[Vt],Be=xe.format,Ye=xe.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Vt);let he=re(xe);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.bufferData(P.PIXEL_PACK_BUFFER,Pt.byteLength,P.STREAM_READ),P.readPixels(D,Q,j,Y,zt.convert(Be),zt.convert(Ye),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let _n=gt!==null?lt.get(gt).__webglFramebuffer:null;_t.bindFramebuffer(P.FRAMEBUFFER,_n);let cn=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await up(P,cn,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Pt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(qe),P.deleteSync(cn),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,Q=0){let j=Math.pow(2,-Q),Y=Math.floor(_.image.width*j),Pt=Math.floor(_.image.height*j),te=D!==null?D.x:0,Vt=D!==null?D.y:0;Tt.setTexture2D(_,0),P.copyTexSubImage2D(P.TEXTURE_2D,Q,0,0,te,Vt,Y,Pt),_t.unbindTexture()},this.copyTextureToTexture=function(_,D,Q=null,j=null,Y=0,Pt=0){let te,Vt,$t,xe,Be,Ye,he,qe,_n,cn=_.isCompressedTexture?_.mipmaps[Pt]:_.image;if(Q!==null)te=Q.max.x-Q.min.x,Vt=Q.max.y-Q.min.y,$t=Q.isBox3?Q.max.z-Q.min.z:1,xe=Q.min.x,Be=Q.min.y,Ye=Q.isBox3?Q.min.z:0;else{let Ze=Math.pow(2,-Y);te=Math.floor(cn.width*Ze),Vt=Math.floor(cn.height*Ze),_.isDataArrayTexture?$t=cn.depth:_.isData3DTexture?$t=Math.floor(cn.depth*Ze):$t=1,xe=0,Be=0,Ye=0}j!==null?(he=j.x,qe=j.y,_n=j.z):(he=0,qe=0,_n=0);let rn=zt.convert(D.format),Vn=zt.convert(D.type),fe;D.isData3DTexture?(Tt.setTexture3D(D,0),fe=P.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Tt.setTexture2DArray(D,0),fe=P.TEXTURE_2D_ARRAY):(Tt.setTexture2D(D,0),fe=P.TEXTURE_2D),_t.activeTexture(P.TEXTURE0),_t.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),_t.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),_t.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);let Qn=_t.getParameter(P.UNPACK_ROW_LENGTH),Qe=_t.getParameter(P.UNPACK_IMAGE_HEIGHT),fi=_t.getParameter(P.UNPACK_SKIP_PIXELS),Wn=_t.getParameter(P.UNPACK_SKIP_ROWS),_l=_t.getParameter(P.UNPACK_SKIP_IMAGES);_t.pixelStorei(P.UNPACK_ROW_LENGTH,cn.width),_t.pixelStorei(P.UNPACK_IMAGE_HEIGHT,cn.height),_t.pixelStorei(P.UNPACK_SKIP_PIXELS,xe),_t.pixelStorei(P.UNPACK_SKIP_ROWS,Be),_t.pixelStorei(P.UNPACK_SKIP_IMAGES,Ye);let ko=_.isDataArrayTexture||_.isData3DTexture,ui=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let Ze=lt.get(_),Gn=lt.get(D),As=lt.get(Ze.__renderTarget),gn=lt.get(Gn.__renderTarget);_t.bindFramebuffer(P.READ_FRAMEBUFFER,As.__webglFramebuffer),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let Bn=0;Bn<$t;Bn++)ko&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.get(_).__webglTexture,Y,Ye+Bn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.get(D).__webglTexture,Pt,_n+Bn)),P.blitFramebuffer(xe,Be,xe+te,Be+Vt,he,qe,he+te,qe+Vt,P.DEPTH_BUFFER_BIT,P.NEAREST);_t.bindFramebuffer(P.READ_FRAMEBUFFER,null),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Y!==0||_.isRenderTargetTexture||lt.has(_)){let Ze=lt.get(_),Gn=lt.get(D);_t.bindFramebuffer(P.READ_FRAMEBUFFER,L),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,U);for(let As=0;As<$t;As++)ko?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ze.__webglTexture,Y,Ye+As):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ze.__webglTexture,Y),ui?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gn.__webglTexture,Pt,_n+As):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Gn.__webglTexture,Pt),Y!==0?P.blitFramebuffer(xe,Be,xe+te,Be+Vt,he,qe,he+te,qe+Vt,P.COLOR_BUFFER_BIT,P.NEAREST):ui?P.copyTexSubImage3D(fe,Pt,he,qe,_n+As,xe,Be,te,Vt):P.copyTexSubImage2D(fe,Pt,he,qe,xe,Be,te,Vt);_t.bindFramebuffer(P.READ_FRAMEBUFFER,null),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ui?_.isDataTexture||_.isData3DTexture?P.texSubImage3D(fe,Pt,he,qe,_n,te,Vt,$t,rn,Vn,cn.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(fe,Pt,he,qe,_n,te,Vt,$t,rn,cn.data):P.texSubImage3D(fe,Pt,he,qe,_n,te,Vt,$t,rn,Vn,cn):_.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Pt,he,qe,te,Vt,rn,Vn,cn.data):_.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Pt,he,qe,cn.width,cn.height,rn,cn.data):P.texSubImage2D(P.TEXTURE_2D,Pt,he,qe,te,Vt,rn,Vn,cn);_t.pixelStorei(P.UNPACK_ROW_LENGTH,Qn),_t.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Qe),_t.pixelStorei(P.UNPACK_SKIP_PIXELS,fi),_t.pixelStorei(P.UNPACK_SKIP_ROWS,Wn),_t.pixelStorei(P.UNPACK_SKIP_IMAGES,_l),Pt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&P.generateMipmap(fe),_t.unbindTexture()},this.initRenderTarget=function(_){lt.get(_).__webglFramebuffer===void 0&&Tt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Tt.setTextureCube(_,0):_.isData3DTexture?Tt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Tt.setTexture2DArray(_,0):Tt.setTexture2D(_,0),_t.unbindTexture()},this.resetState=function(){J=0,W=0,gt=null,_t.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=je._getDrawingBufferColorSpace(t),e.unpackColorSpace=je._getUnpackColorSpace()}}});var o1={};km(o1,{computeMikkTSpaceTangents:()=>qM,computeMorphedAttributes:()=>QM,deepCloneAttribute:()=>jM,deinterleaveAttribute:()=>A0,deinterleaveGeometry:()=>KM,estimateBytesUsed:()=>ZM,interleaveAttributes:()=>$M,mergeAttributes:()=>$f,mergeGeometries:()=>jt,mergeGroups:()=>tE,mergeVertices:()=>s1,remapAttribute:()=>Kf,toCreasedNormals:()=>eE,toTrianglesDrawMode:()=>JM});function qM(n,t,e=!0){if(!t||!t.isReady)throw new Error("THREE.BufferGeometryUtils: Initialized MikkTSpace library required.");if(!n.hasAttribute("position")||!n.hasAttribute("normal")||!n.hasAttribute("uv"))throw new Error('THREE.BufferGeometryUtils: Tangents require "position", "normal", and "uv" attributes.');function s(l){if(l.normalized||l.isInterleavedBufferAttribute){let c=new Float32Array(l.count*l.itemSize);for(let h=0,f=0;h<l.count;h++)c[f++]=l.getX(h),c[f++]=l.getY(h),l.itemSize>2&&(c[f++]=l.getZ(h));return c}return l.array instanceof Float32Array?l.array:new Float32Array(l.array)}let o=n.index?n.toNonIndexed():n,i=t.generateTangents(s(o.attributes.position),s(o.attributes.normal),s(o.attributes.uv));if(e)for(let l=3;l<i.length;l+=4)i[l]*=-1;let r=o.attributes.normal,a=r.array;if(r.normalized&&(a instanceof Int8Array||a instanceof Int16Array)){let l=new a.constructor(i.length);for(let c=0;c<i.length;c++)l[c]=$o.normalize(i[c],l);o.setAttribute("tangent",new _e(l,4,!0))}else o.setAttribute("tangent",new _e(i,4));return n!==o&&n.copy(o),n}function jt(n,t=!1){let e=n[0].index!==null,s=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),i={},r={},a=n[0].morphTargetsRelative,l=new Zt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;i[p]===void 0&&(i[p]=[]),i[p].push(f.attributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.morphAttributes[p]),u++}if(u!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in i){let f=$f(i[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<r[h].length;++x)u.push(r[h][x][d]);let p=$f(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function $f(n){let t,e,s,o=-1,i=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=h.normalized),s!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=h.gpuType),o!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=h.count*e}let r=new t(i),a=new _e(r,e,s),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+f,p,x)}}else r.set(h.array,l);l+=h.count*e}return o!==void 0&&(a.gpuType=o),a}function jM(n){return n.isInstancedInterleavedBufferAttribute||n.isInterleavedBufferAttribute?A0(n):n.isInstancedBufferAttribute?new xr().copy(n):new _e().copy(n)}function $M(n){let t,e=0,s=0;for(let c=0,h=n.length;c<h;++c){let f=n[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("AttributeBuffers of different types cannot be interleaved"),null;e+=f.array.length,s+=f.itemSize}let o=new ga(new t(e),s),i=0,r=[],a=["getX","getY","getZ","getW"],l=["setX","setY","setZ","setW"];for(let c=0,h=n.length;c<h;c++){let f=n[c],d=f.itemSize,u=f.count,p=new xa(o,d,i,f.normalized);r.push(p),i+=d;for(let x=0;x<u;x++)for(let m=0;m<d;m++)p[l[m]](x,f[a[m]](x))}return r}function A0(n){let t=n.data.array.constructor,e=n.count,s=n.itemSize,o=n.normalized,i=new t(e*s),r;n.isInstancedInterleavedBufferAttribute?r=new xr(i,s,o,n.meshPerAttribute):r=new _e(i,s,o);for(let a=0;a<e;a++)r.setX(a,n.getX(a)),s>=2&&r.setY(a,n.getY(a)),s>=3&&r.setZ(a,n.getZ(a)),s>=4&&r.setW(a,n.getW(a));return r}function KM(n){let t=n.attributes,e=n.morphAttributes,s=new Map;for(let o in t){let i=t[o];i.isInterleavedBufferAttribute&&(s.has(i)||s.set(i,A0(i)),t[o]=s.get(i))}for(let o in e){let i=e[o];for(let r=0,a=i.length;r<a;r++){let l=i[r];l.isInterleavedBufferAttribute&&(s.has(l)||s.set(l,A0(l)),i[r]=s.get(l))}}}function ZM(n){let t=0;for(let s in n.attributes){let o=n.getAttribute(s);t+=o.count*o.itemSize*o.array.BYTES_PER_ELEMENT}let e=n.getIndex();return t+=e?e.count*e.itemSize*e.array.BYTES_PER_ELEMENT:0,t}function s1(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},s=n.getIndex(),o=n.getAttribute("position"),i=s?s.count:o.count,r=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],f=["getX","getY","getZ","getW"],d=t*.5,u=Math.log10(1/t),p=Math.pow(10,u),x=d*p;for(let g=0;g<i;g++){let w=s?s.getX(g):g,b="";for(let M=0,T=a.length;M<T;M++){let S=a[M],E=n.getAttribute(S),R=E.itemSize;for(let I=0;I<R;I++)b+=`${Math.trunc(E[f[I]](w)*p+x)},`}b in e?h.push(e[b]):(l.push(w),e[b]=r,h.push(r),r++)}let m=n.clone();for(let g in n.attributes)m.setAttribute(g,Kf(n.attributes[g],l,c));for(let g in n.morphAttributes)m.morphAttributes[g]=n.morphAttributes[g].map(w=>Kf(w,l,c));return m.setIndex(h),m}function JM(n,t){if(t===Tf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(t===E0||t===vf){let e=n.getIndex();if(e===null){let i=[],r=n.getAttribute("position");if(r!==void 0){for(let a=0;a<r.count;a++)i.push(a);n.setIndex(i),e=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let s=e.count-2,o=[];if(t===E0)for(let i=1;i<=s;i++)o.push(e.getX(0)),o.push(e.getX(i)),o.push(e.getX(i+1));else for(let i=0;i<s;i++)i%2===0?(o.push(e.getX(i)),o.push(e.getX(i+1)),o.push(e.getX(i+2))):(o.push(e.getX(i+2)),o.push(e.getX(i+1)),o.push(e.getX(i)));return o.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(o),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),n}function QM(n){let t=new H,e=new H,s=new H,o=new H,i=new H,r=new H,a=new H,l=new H,c=new H;function h(q,K,ft,Et,Wt,et,$,ut){t.fromBufferAttribute(K,Wt),e.fromBufferAttribute(K,et),s.fromBufferAttribute(K,$);let wt=q.morphTargetInfluences;if(ft&&wt){a.set(0,0,0),l.set(0,0,0),c.set(0,0,0);for(let st=0,rt=ft.length;st<rt;st++){let Xt=wt[st],Ot=ft[st];Xt!==0&&(o.fromBufferAttribute(Ot,Wt),i.fromBufferAttribute(Ot,et),r.fromBufferAttribute(Ot,$),Et?(a.addScaledVector(o,Xt),l.addScaledVector(i,Xt),c.addScaledVector(r,Xt)):(a.addScaledVector(o.sub(t),Xt),l.addScaledVector(i.sub(e),Xt),c.addScaledVector(r.sub(s),Xt)))}t.add(a),e.add(l),s.add(c)}q.isSkinnedMesh&&(q.applyBoneTransform(Wt,t),q.applyBoneTransform(et,e),q.applyBoneTransform($,s)),ut[Wt*3+0]=t.x,ut[Wt*3+1]=t.y,ut[Wt*3+2]=t.z,ut[et*3+0]=e.x,ut[et*3+1]=e.y,ut[et*3+2]=e.z,ut[$*3+0]=s.x,ut[$*3+1]=s.y,ut[$*3+2]=s.z}let f=n.geometry,d=n.material,u,p,x,m=f.index,g=f.attributes.position,w=f.morphAttributes.position,b=f.morphTargetsRelative,M=f.attributes.normal,T=f.morphAttributes.normal,S=f.groups,E=f.drawRange,R,I,z,B,F,G,L,U=new Float32Array(g.count*g.itemSize),J=new Float32Array(M.count*M.itemSize);if(m!==null)if(Array.isArray(d))for(R=0,z=S.length;R<z;R++)for(F=S[R],G=Math.max(F.start,E.start),L=Math.min(F.start+F.count,E.start+E.count),I=G,B=L;I<B;I+=3)u=m.getX(I),p=m.getX(I+1),x=m.getX(I+2),h(n,g,w,b,u,p,x,U),h(n,M,T,b,u,p,x,J);else for(G=Math.max(0,E.start),L=Math.min(m.count,E.start+E.count),R=G,z=L;R<z;R+=3)u=m.getX(R),p=m.getX(R+1),x=m.getX(R+2),h(n,g,w,b,u,p,x,U),h(n,M,T,b,u,p,x,J);else if(Array.isArray(d))for(R=0,z=S.length;R<z;R++)for(F=S[R],G=Math.max(F.start,E.start),L=Math.min(F.start+F.count,E.start+E.count),I=G,B=L;I<B;I+=3)u=I,p=I+1,x=I+2,h(n,g,w,b,u,p,x,U),h(n,M,T,b,u,p,x,J);else for(G=Math.max(0,E.start),L=Math.min(g.count,E.start+E.count),R=G,z=L;R<z;R+=3)u=R,p=R+1,x=R+2,h(n,g,w,b,u,p,x,U),h(n,M,T,b,u,p,x,J);let W=new Nt(U,3),gt=new Nt(J,3);return{positionAttribute:g,normalAttribute:M,morphedPositionAttribute:W,morphedNormalAttribute:gt}}function tE(n){if(n.groups.length===0)return console.warn("THREE.BufferGeometryUtils.mergeGroups(): No groups are defined. Nothing to merge."),n;let t=n.groups;if(t=t.sort((r,a)=>r.materialIndex!==a.materialIndex?r.materialIndex-a.materialIndex:r.start-a.start),n.getIndex()===null){let r=n.getAttribute("position"),a=[];for(let l=0;l<r.count;l+=3)a.push(l,l+1,l+2);n.setIndex(a)}let e=n.getIndex(),s=[];for(let r=0;r<t.length;r++){let a=t[r];a.count===1/0&&(a.count=e.count-a.start);let l=a.start,c=l+a.count;for(let h=l;h<c;h++)s.push(e.getX(h))}n.dispose(),n.setIndex(s);let o=0;for(let r=0;r<t.length;r++){let a=t[r];a.start=o,o+=a.count}let i=t[0];n.groups=[i];for(let r=1;r<t.length;r++){let a=t[r];i.materialIndex===a.materialIndex?i.count+=a.count:(i=a,n.groups.push(i))}return n}function eE(n,t=Math.PI/3){let e=n.index?n.toNonIndexed():n,s=e.attributes.position,o=s.count,i;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)i=s.array;else{i=new Float64Array(o*3);for(let M=0;M<o;M++)i[3*M+0]=s.getX(M),i[3*M+1]=s.getY(M),i[3*M+2]=s.getZ(M)}let r=Math.cos(t),a=(1+1e-10)*100,l=o/3,c=new Float64Array(l*3);for(let M=0;M<l;M++){let T=9*M,S=i[T+0],E=i[T+1],R=i[T+2],I=i[T+3],z=i[T+4],B=i[T+5],F=i[T+6],G=i[T+7],L=i[T+8],U=F-I,J=G-z,W=L-B,gt=S-I,q=E-z,K=R-B,ft=J*K-W*q,Et=W*gt-U*K,Wt=U*q-J*gt,et=1/(Math.sqrt(ft*ft+Et*Et+Wt*Wt)||1);c[3*M+0]=ft*et,c[3*M+1]=Et*et,c[3*M+2]=Wt*et}let h=new Int32Array(o),f=new Float64Array(o*3),d=1;for(;d<o*2;)d<<=1;let u=d-1,p=new Int32Array(d),x=0;for(let M=0;M<o;M++){let T=3*M,S=Math.trunc(i[T+0]*a),E=Math.trunc(i[T+1]*a),R=Math.trunc(i[T+2]*a),I=(Math.imul(S,73856093)^Math.imul(E,19349663)^Math.imul(R,83492791))&u;for(;;){let z=p[I];if(z===0){let F=3*x;f[F+0]=S,f[F+1]=E,f[F+2]=R,p[I]=x+1,h[M]=x++;break}let B=3*(z-1);if(f[B+0]===S&&f[B+1]===E&&f[B+2]===R){h[M]=z-1;break}I=I+1&u}}let m=new Int32Array(x+1);for(let M=0;M<o;M++)m[h[M]+1]++;for(let M=0;M<x;M++)m[M+1]+=m[M];let g=new Int32Array(o),w=m.slice(0,x);for(let M=0;M<l;M++){let T=3*M;g[w[h[T+0]]++]=M,g[w[h[T+1]]++]=M,g[w[h[T+2]]++]=M}let b=new Float32Array(o*3);for(let M=0;M<l;M++){let T=3*M,S=c[T+0],E=c[T+1],R=c[T+2];for(let I=0;I<3;I++){let z=T+I,B=h[z],F=0,G=0,L=0;for(let J=m[B],W=m[B+1];J<W;J++){let gt=3*g[J],q=c[gt+0],K=c[gt+1],ft=c[gt+2];S*q+E*K+R*ft>r&&(F+=q,G+=K,L+=ft)}let U=1/(Math.sqrt(F*F+G*G+L*L)||1);b[3*z+0]=F*U,b[3*z+1]=G*U,b[3*z+2]=L*U}}return e.setAttribute("normal",new _e(b,3,!1)),e}function Kf(n,t,e=new Map){let s=n.isInterleavedBufferAttribute,o=s?n.data:n,i=s?o.stride:n.itemSize,r=s?e.get(o):void 0;if(r===void 0){let l=new o.array.constructor(t.length*i);for(let c=0;c<t.length;c++)for(let h=0;h<i;h++)l[c*i+h]=o.array[t[c]*i+h];r=s?new o.constructor(l,i,o.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),r.setUsage(o.usage),s&&e.set(o,r)}let a=s?new n.constructor(r,n.itemSize,n.offset,n.normalized):r;return a.name=n.name,s||(a.gpuType=n.gpuType),a}var De=Eh(()=>{me()});me();me();me();De();me();var Kn={W:null,jobs:new Map,id:0,all:[]};if(typeof Worker<"u"&&typeof OffscreenCanvas<"u"&&!globalThis.__noPaintWorker)try{Kn.W=new Worker(new URL("./paintworker.js",import.meta.url),{type:"module"}),Kn.W.onmessage=n=>{let t=Kn.jobs.get(n.data.id);t&&(Kn.jobs.delete(n.data.id),n.data.error?t.fail(n.data.error):t.put(n.data.bitmaps))},Kn.W.onerror=n=>{n.preventDefault?.(),Kn.W=null;for(let t of[...Kn.jobs.values()])t.fail("worker error");Kn.jobs.clear()}}catch{Kn.W=null}function Ri(n,t,e,s,o){if(!Kn.W){o();return}Kn.all.push(new Promise(i=>{let r=++Kn.id,a=()=>{for(let l of s)l.needsUpdate=!0;i()};Kn.jobs.set(r,{put:l=>{l.forEach((c,h)=>{e[h].getContext("2d").drawImage(c,0,0),c.close()}),a()},fail:l=>{console.warn("\uADF8\uB9BC \uC77C\uAFBC \uC2E4\uD328, \uD654\uBA74 \uCABD\uC5D0\uC11C \uADF8\uB9B0\uB2E4:",l),o(),a()}});try{Kn.W.postMessage({id:r,kind:n,job:t,sizes:e.map(l=>[l.width,l.height])})}catch(l){Kn.jobs.get(r).fail(l),Kn.jobs.delete(r)}}))}var Hr={para:0,top:32,typ:160,ground:672};function nE(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}var H0=n=>n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4),sE=n=>n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055,Zf=n=>Math.round(Math.max(0,Math.min(255,sE(n)*255))),Qf=null;function l1(n){Qf=n}var i1=new Map;function oE(n){let t=/^\#([A-Fa-f\d]+)$/.exec(n);if(t&&t[1].length===6){let e=parseInt(t[1],16);return[H0((e>>16&255)/255),H0((e>>8&255)/255),H0((e&255)/255)]}if(t&&t[1].length===3)return[0,1,2].map(e=>H0(parseInt(t[1].charAt(e),16)/15));if(Qf)return Qf(n);throw new Error("\uC678\uAD00 \uC0C9\uC744 \uC77D\uC9C0 \uBABB\uD568: "+n)}function _i(n,t){let e=i1.get(n);e||(e=oE(n),i1.set(n,e));let[s,o,i]=e;return t>=0?(s+=(1-s)*t,o+=(1-o)*t,i+=(1-i)*t):(s*=1+t,o*=1+t,i*=1+t),"#"+("000000"+(Zf(s)*65536+Zf(o)*256+Zf(i)).toString(16)).slice(-6)}function Ko(n,t,e,s,o,i,r,a,l){n.fillStyle=o,n.fillRect(i,r,a,l);let c=h=>`rgba(${t()<.5?"0,0,0":"255,255,255"},${t()*h})`;if(s==="brick"){n.fillStyle=e.joint||"rgba(220,210,200,.5)",n.globalAlpha=.55,n.fillRect(i,r,a,l),n.globalAlpha=1;for(let d=r,u=0;d<r+l;d+=5,u++)for(let p=i-(u%2?12/2:0);p<i+a;p+=12){let x=(t()-.5)*.16;n.fillStyle=_i(o,x),n.fillRect(Math.max(i,p),d,Math.min(11,i+a-p,p+12-1-i),4)}}else if(s==="tile"||s==="panel"||s==="stone"){let h=e.tileW||32,f=e.tileH||24,d=s==="stone"?.1:s==="tile"?.06:.035;for(let u=r,p=0;u<r+l;u+=f,p++){let x=s==="stone"&&p%2?h/2:0;for(let m=i-x;m<i+a;m+=h)n.fillStyle=_i(o,(t()-.5)*d),n.fillRect(Math.max(i,m),u,Math.min(h,i+a-m),Math.min(f,r+l-u))}n.fillStyle=e.joint||_i(o,-.12);for(let u=r;u<r+l;u+=f)n.fillRect(i,u,a,1);for(let u=r,p=0;u<r+l;u+=f,p++){let x=s==="stone"&&p%2?h/2:0;for(let m=i-x;m<i+a;m+=h)m>=i&&n.fillRect(m,u,1,Math.min(f,r+l-u))}}else if(s==="concrete"){for(let h=0;h<a*l/60;h++)n.fillStyle=c(.07),n.fillRect(i+t()*a,r+t()*l,2+t()*6,1+t()*3);n.fillStyle="rgba(0,0,0,.06)";for(let h=r;h<r+l;h+=32)n.fillRect(i,h,a,1);for(let h=i;h<i+a;h+=64)n.fillRect(h,r,1,l);n.fillStyle="rgba(0,0,0,.12)";for(let h=r+8;h<r+l;h+=16)for(let f=i+10;f<i+a;f+=21)n.fillRect(f,h,1.5,1.5);if(e.boards)for(let h=i;h<i+a;h+=5)n.fillStyle=`rgba(${t()<.5?"0,0,0":"255,255,255"},${.03+t()*.06})`,n.fillRect(h,r,2+t()*3,l);if(e.grooves){n.fillStyle="rgba(0,0,0,.2)";for(let h=i+e.grooves/2;h<i+a;h+=e.grooves)n.fillRect(h,r,1.5,l)}}else if(s==="stucco")for(let h=0;h<a*l/40;h++)n.fillStyle=c(.05),n.fillRect(i+t()*a,r+t()*l,1+t()*3,1+t()*2);else if(s==="metal")for(let h=i;h<i+a;h+=6)n.fillStyle="rgba(255,255,255,.18)",n.fillRect(h,r,2,l),n.fillStyle="rgba(0,0,0,.12)",n.fillRect(h+3,r,1,l);if(s!=="plain")for(let h=0;h<a/40;h++){let f=i+t()*a,d=n.createLinearGradient(0,r,0,r+l);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,.05)"),n.fillStyle=d,n.fillRect(f,r,3+t()*8,l)}}function Os(n,t,e,s,o,i,r,a,l,c=1,h=s.frame){let f=n.createLinearGradient(o,i,o+r*.3,i+a);f.addColorStop(0,s.glass[1]),f.addColorStop(.55,s.glass[0]),f.addColorStop(1,_i(s.glass[0],-.15)),n.fillStyle=f,n.fillRect(o,i,r,a),n.fillStyle="rgba(255,255,255,.07)",n.beginPath(),n.moveTo(o+r*.15,i),n.lineTo(o+r*.45,i),n.lineTo(o+r*.2,i+a),n.lineTo(o,i+a),n.lineTo(o,i+a*.6),n.fill();let d=r/c;for(let u=0;u<c;u++){let p=o+u*d;e()<(s.blinds??.3)&&(n.fillStyle=e()<.5?"rgba(230,226,214,.55)":"rgba(200,205,210,.45)",n.fillRect(p+1,i+1,d-2,a*(.2+e()*.5))),e()<l&&(t.fillStyle=e()<.75?"#ffd9a0":"#d6ebff",t.fillRect(p+1,i+1,d-2,a-2))}n.fillStyle=h;for(let u=1;u<c;u++)n.fillRect(o+u*d-1.5,i,3,a);if(s.panes){let u=s.panes,p=a*(u.top||0),x=(m,g,w,b)=>{for(let M=1;M<w;M++)n.fillRect(o+M*r/w-1,m,2,g);for(let M=1;M<b;M++)n.fillRect(o,m+M*g/b-1,r,2)};p&&(x(i,p,u.topCols||2,u.topRows||2),n.fillRect(o,i+p-3,r,6)),x(i+p,a-p,u.cols||4,u.rows||4)}n.strokeStyle=h,n.lineWidth=3,n.strokeRect(o+1.5,i+1.5,r-3,a-3),n.fillStyle="rgba(0,0,0,.22)",n.fillRect(o+3,i+3,r-6,3),n.fillRect(o+3,i+3,3,a-6)}function r1(n,t,e,s,o){let i=s/2;n.beginPath(),n.moveTo(t,e+o),n.lineTo(t,e+i),n.arc(t+i,e+i,i,Math.PI,0),n.lineTo(t+s,e+o),n.closePath()}function Jf(n,t,e){n.fillStyle="#d5d6d2",n.fillRect(t,e,18,12),n.fillStyle="#9a9c98",n.beginPath(),n.arc(t+11,e+6,4,0,Math.PI*2),n.fill(),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(t,e+12,18,2)}function Ja(n,t,e,s,o,i){let l=i==="top"&&s.top&&s.top!=="same"?s.top:s.win;if(i==="top"&&l==="glass")return a1(n,t,e,s,o,(s.fins??5)>0);if(l==="none")return;let c=.17,h=128*(s.winH??.5),f=o+(128-h)*.42;if(l==="punched"||l==="pair"||l==="arch"||l==="round"||l==="slit"){let d=l==="pair"?2:l==="slit"?s.split||4:1;for(let u=0;u<4;u++){let p=u*128,x=128/d;s.accentBay===u&&s.accent&&Ko(n,e,s,"panel",s.accent,p,o,128,128);for(let m=0;m<d;m++){let g=l==="slit"?x*.42*(s.winW??1)*2:x*(s.winW??.5)*(l==="pair"?1.6:1),w=p+m*x+(x-Math.min(g,x-4))/2,b=Math.min(g,x-4);if(l==="round"){let M=Math.min(b,h)/2,T=w+b/2,S=f+h/2;if(s.surround){let E=M+11;n.fillStyle=s.surround,n.fillRect(T-E,S-E,E*2,E*2+12)}n.fillStyle="rgba(70,72,74,.7)",n.fillRect(T-M*.7,S+M+8,M*1.4,6),n.fillStyle=s.frame,n.beginPath(),n.arc(T,S,M+3,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(T,S,M,0,Math.PI*2),n.clip(),Os(n,t,e,s,T-M,S-M,M*2,M*2,c,1,"rgba(0,0,0,0)"),n.restore();continue}if(s.surround&&(n.fillStyle=s.surround,n.fillRect(w-9,f-8,b+18,h+16)),l==="arch"){let M=h*1.1;n.fillStyle=s.frame,r1(n,w-3,f-3-h*.1,b+6,M+6),n.fill(),n.save(),r1(n,w,f-h*.1,b,M),n.clip(),Os(n,t,e,s,w,f-h*.1,b,M,c,s.split||1),n.restore()}else Os(n,t,e,s,w,f,b,h,c,l==="slit"?1:s.split||1);if(s.apron&&(n.fillStyle=s.apron,n.fillRect(w,f+h,b,h*(s.apronH??.3))),s.sill&&(n.fillStyle=s.sill,n.fillRect(w-4,f+h,b+8,5)),s.lintel&&l!=="arch"&&(n.fillStyle=s.lintel,n.fillRect(w-5,f-11,b+10,8),n.fillStyle="rgba(0,0,0,.2)",n.fillRect(w-5,f-3,b+10,2)),s.vents&&m===0){n.fillStyle=s.vents;for(let M of u===0?[0,512]:[p])for(let T=f+2;T<f+h-4;T+=8)n.fillRect(M-6,T,3,5),n.fillRect(M+3,T,3,5)}if(s.awning){let M=w-8,T=b+16,S=Math.min(30,h*.48),E=f-S*.4;n.fillStyle="rgba(0,0,0,.28)",n.fillRect(w,E+S,b,7),n.fillStyle=s.awning,n.fillRect(M,E,T,S),n.fillStyle="rgba(255,255,255,.22)",n.fillRect(M,E,T,3),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(M,E+S-3,T,3),n.fillStyle="rgba(240,240,240,.8)",n.fillRect(M+T*.32,E+S*.45,T*.36,2)}s.ac&&i!=="ground"&&e()<s.ac&&Jf(n,w+b/2-9+(e()-.5)*20,f+h+7)}}}else if(l==="stagger"){if(s.ribs)for(let u=0;u<512;u+=32)n.fillStyle=s.ribs,n.fillRect(u-1,o,3,128),n.fillStyle="rgba(0,0,0,.16)",n.fillRect(u+2,o,2,128);for(let u=0;u<4;u++){let p=e()<.55?2:e()<.78?3:1,x=Math.floor(e()*(5-p)),m=u*128+x*32+3,g=p*32-6;n.fillStyle=s.frame,n.fillRect(m-3,f-3,g+6,h+6),Os(n,t,e,s,m,f,g,h,c,p)}}else if(l==="ribbon"){if(s.spandrel&&(n.fillStyle=s.spandrel,n.fillRect(0,o,512,128)),Os(n,t,e,s,0,f,512,h,c,(s.split||3)*4),s.sill&&(n.fillStyle=s.sill,n.fillRect(0,f+h,512,7),n.fillStyle="rgba(0,0,0,.18)",n.fillRect(0,f+h+7,512,2)),s.lintel&&(n.fillStyle=s.lintel,n.fillRect(0,f-6,512,6)),s.ac&&i!=="ground")for(let d=0;d<4;d++)e()<s.ac&&Jf(n,d*128+20+e()*80,f+h+12)}else if(l==="curtain"||l==="fins")a1(n,t,e,s,o,l==="fins");else if(l==="pv"){let u=s.pvFrame||"#8f9498";n.fillStyle=u,n.fillRect(0,o,512,128);let p=(g,w)=>{for(let b=0;b<8;b++){let M=b*64,T=n.createLinearGradient(M,g,M+64*.5,g+w);T.addColorStop(0,"#2e3c50"),T.addColorStop(1,"#151d28"),n.fillStyle=T,n.fillRect(M+3,g+3,58,w-6),n.fillStyle="rgba(150,170,195,.2)";for(let S=M+10;S<M+64-4;S+=8)n.fillRect(S,g+3,1,w-6);for(let S=g+10;S<g+w-4;S+=8)n.fillRect(M+3,S,58,1)}},x=Math.round(128*.33),m=Math.round(128*.36);p(o,x),Os(n,t,e,s,0,o+x,512,m,c,(s.split||4)*4,s.frame),p(o+x+m,128-x-m)}else if(l==="grid"){let d=s.gridPier||16,u=14;n.fillStyle=s.spandrel||_i(s.wall,-.06);for(let p=0;p<4;p++){let x=p*128+d/2,m=128-d;n.fillRect(x,o+u,m,128-u*2);let g=m*(s.winW??.8),w=(128-u*2)*(s.winH??.6),b=x+(m-g)/2,M=o+u+4;n.fillStyle="rgba(0,0,0,.35)",n.fillRect(b-4,M-4,g+8,w+8),Os(n,t,e,s,b,M,g,w,c,s.split||2),s.ac&&e()<s.ac&&Jf(n,b+6+e()*(g-30),M+w+6),n.fillStyle="rgba(0,0,0,.28)",n.fillRect(x,o+u,m,6),n.fillRect(x,o+u,5,128-u*2)}}if(s.glassBay!=null){let d=s.glassBay*128;n.fillStyle=s.frame,n.fillRect(d,o,128,128),Os(n,t,e,{...s,glass:s.bayGlass||s.glass},d+6,o,116,118,.45,2)}s.band&&(n.fillStyle=s.band,n.fillRect(0,o+128-7,512,7)),s.piers&&tu(n,s,o,128)}function tu(n,t,e,s){let o=t.pierW||10;for(let i=0;i<4;i++){let r=i*128+128-o/2;n.fillStyle="rgba(0,0,0,.22)",n.fillRect(r+o,e,4,s),n.fillStyle=t.piers,n.fillRect(r,e,o,s),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(r,e,2,s)}}function a1(n,t,e,s,o,i){if(Os(n,t,e,s,0,o,512,116,.45,(s.split||3)*4),n.fillStyle=s.band||s.frame,n.fillRect(0,o+128-12,512,12),n.fillStyle="rgba(0,0,0,.2)",n.fillRect(0,o+128-12-3,512,3),i){let c=(s.fins||6)*4,h=512/c;for(let f=0;f<c;f++){let d=f*h+h*.3,u=s.finW||6;n.fillStyle="rgba(0,0,0,.25)",n.fillRect(d+u-1,o,3,128),n.fillStyle=s.fin||"#eeeeea",n.fillRect(d,o,u,128)}}}function iE(n,t,e,s,o){if(rE(n,t,e,s,o),s.piers&&s.groundPiers&&tu(n,s,o,128),s.groundCap){n.fillStyle=s.groundCap,n.fillRect(0,o,512,21.76),n.fillStyle="rgba(0,0,0,.38)";for(let r=2;r<512;r+=9)n.fillRect(r,o+5,4,21.76-9);n.fillStyle="rgba(0,0,0,.25)",n.fillRect(0,o+21.76,512,3)}}function rE(n,t,e,s,o){let a=s.ground||"same";if(a==="same")return Ja(n,t,e,s.groundWinH?{...s,winH:s.groundWinH,ac:0}:s,o,"ground");if(a==="blank")return Ko(n,e,s,s.groundMat||s.mat,s.groundWall||s.wall,0,o,512,128);if(a==="solid"){Ko(n,e,s,s.groundMat||s.mat,s.groundWall||s.wall,0,o,512,128);let c={...s,winW:.5,winH:.42,sill:null,ac:0};Ja(n,t,e,{...c,win:"punched"},o,"ground");return}let l=s.groundFrame||s.frame;if(a==="glass"||a==="shop"){let c=o+20.48,h=128*.84-4;if(a==="shop")for(let d=0;d<4;d++){let u=["#c8463c","#2f6db3","#f0b429","#3d9a5b","#e0e0e0","#8a3fa0"];n.fillStyle=u[Math.floor(e()*u.length)],n.fillRect(d*128+4,o+4,120,128*.13),t.fillStyle="rgba(255,240,200,.8)",t.fillRect(d*128+4,o+4,120,128*.13)}else n.fillStyle=l,n.fillRect(0,o+128*.08,512,128*.08);Os(n,t,e,s,0,c,512,h,a==="shop"?.9:.7,12,l);let f=162;n.fillStyle="rgba(20,25,30,.55)",n.fillRect(f,c+h*.3,60,h*.7),n.fillStyle=l,n.fillRect(f+29,c+h*.3,2,h*.7)}else if(a==="pilotis"||a==="arcade"){let c=n.createLinearGradient(0,o,0,o+128);c.addColorStop(0,"#1f2226"),c.addColorStop(1,"#3a3d40"),n.fillStyle=c,n.fillRect(0,o,512,128),a==="arcade"?Os(n,t,e,{...s,glass:[_i(s.glass[0],-.3),_i(s.glass[1],-.35)]},0,o+128*.22,512,128*.72,.6,12,l):aE(n,t,e,o,128),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(0,o,512,8);for(let h=0;h<=4;h++){let f=h*128-9;Ko(n,e,s,s.mat==="brick"?"brick":"plain",s.wall,Math.max(0,f),o,18,128),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(f+15,o,3,128)}}}function aE(n,t,e,s,o){let r=37.64705882352941,a=o/3;n.fillStyle="#6a6d70",n.fillRect(0,s,512,o*.13),n.fillStyle="#3c3f43",n.fillRect(0,s+o*.13,512,o*.75),n.fillStyle="rgba(255,255,255,.05)";for(let c=0;c<512;c+=32)n.fillRect(c,s+o*.13,1,o*.75);n.fillStyle="#56585b",n.fillRect(0,s+o*.88,512,o*.12);let l=Math.floor(e()*4);for(let c=0;c<4;c++){let h=c*128;if(n.fillStyle="#eef0f0",n.fillRect(h+128*.3,s+o*.045,128*.4,3),t.fillStyle="rgba(235,245,255,.9)",t.fillRect(h+128*.3,s+o*.045,128*.4,3),n.fillStyle="rgba(240,240,230,.55)",n.fillRect(h+4,s+o*.93,3,o*.07),c===l){let w=1.6*r,b=2.2*a,M=h+(128-w)/2,T=s+o*.88-b;n.fillStyle="#6f6a60",n.fillRect(M-4,T-4,w+8,b+4),n.fillStyle="#9fb0b8",n.fillRect(M,T,w,b),t.fillStyle="rgba(255,236,190,.7)",t.fillRect(M,T,w,b),n.fillStyle="rgba(255,255,255,.25)",n.fillRect(M+3,T+3,w*.18,b-6),n.fillStyle="#3d4246",n.fillRect(M+w/2-1,T,2,b),n.fillRect(M,T+b*.45,w,2),n.fillStyle="#b8b2a4",n.fillRect(M+w+8,T+b*.35,.5*r,.6*a),l=-1;continue}if(e()<.25)continue;let f=(1.75+e()*.1)*r,d=(1.45+e()*.25)*a,u=h+(128-f)/2+(e()-.5)*10,p=s+o*.97,x=["#e9eaea","#e9eaea","#1d2023","#8e9398","#5d6266","#2f4a6e","#9b2c26"][Math.floor(e()*7)];n.fillStyle="#141516",n.fillRect(u+f*.06,p-.35*a,f*.2,.35*a),n.fillRect(u+f*.74,p-.35*a,f*.2,.35*a);let m=p-d,g=m+d*.42;n.fillStyle=x,n.beginPath(),n.moveTo(u,p-.25*a),n.lineTo(u,g+4),n.lineTo(u+f*.14,m+3),n.lineTo(u+f*.86,m+3),n.lineTo(u+f,g+4),n.lineTo(u+f,p-.25*a),n.closePath(),n.fill(),n.fillStyle="#1b2228",n.fillRect(u+f*.17,m+d*.1,f*.66,d*.28),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(u+f*.2,m+d*.12,f*.2,d*.08),n.fillStyle="#c21f1f",n.fillRect(u+2,g+6,f*.17,d*.1),n.fillRect(u+f*.83-2,g+6,f*.17,d*.1),n.fillStyle="#f2f2ee",n.fillRect(u+f*.38,g+d*.2,f*.24,d*.09),n.fillStyle="rgba(0,0,0,.45)",n.fillRect(u,p-.3*a,f,.08*a)}}function c1(n,t,e,s,o=1){let i=e;n.setTransform(o,0,0,o,0,0),t.setTransform(o/2,0,0,o/2,0,0);let r=nE(s);t.fillStyle="#000",t.fillRect(0,0,512,800),Ko(n,r,i,i.mat||"plain",i.wall,0,0,512,800),i.parapet&&Ko(n,r,i,i.parapetMat||(i.mat==="brick"?"brick":"plain"),i.parapet,0,Hr.para,512,32),n.fillStyle="rgba(255,255,255,.22)",n.fillRect(0,0,512,4),n.fillStyle="rgba(0,0,0,.18)",n.fillRect(0,29,512,3),i.coping&&(n.fillStyle=i.coping,n.fillRect(0,0,512,6),n.fillStyle="rgba(0,0,0,.2)",n.fillRect(0,6,512,2)),i.piers&&i.piersTop&&tu(n,i,0,32);let a=i.topFloor?{...i,...i.topFloor}:i;if(i.topFloor?.wall&&Ko(n,r,a,a.mat||"plain",a.wall,0,Hr.top,512,128),a.ledge){let l=Hr.top+(128-128*(a.winH??.5))*.42+128*(a.winH??.5);n.fillStyle=a.ledge,n.fillRect(0,l,512,9),n.fillStyle="rgba(0,0,0,.32)",n.fillRect(0,l+9,512,4)}Ja(n,t,r,a,Hr.top,"top");for(let l=0;l<4;l++){let c=Hr.typ+l*128;if(l===3&&i.ground2){Ko(n,r,i,i.groundMat||i.mat,i.groundWall||i.wall,0,c,512,128),Ja(n,t,r,{...i,win:i.ground2,surround:null,ac:0},c,"typ");continue}Ja(n,t,r,i,c,"typ")}iE(n,t,r,i,Hr.ground)}var eu=128/800;l1(n=>{let t=new Ft(n);return[t.r,t.g,t.b]});var oo={ground:[0,128/800],typ:[128/800,640/800],top:[640/800,768/800],para:[768/800,1]},Cr={redbrick:{wall:"#8c4434",mat:"brick",joint:"#b9a99a",win:"ribbon",winW:1,winH:.46,split:3,glass:["#3c4f60","#8597a6"],frame:"#d9d6cf",sill:"#e4dfd4",lintel:"#d6d0c4",spandrel:null,ground:"same",parapet:"#7d3c2f",roof:"#7a7c78",ac:.12,tint:.05},redbrickPunched:{wall:"#7e3d31",mat:"brick",joint:"#a8968a",win:"punched",winW:.62,winH:.46,split:3,glass:["#344757","#7d909f"],frame:"#eceae4",sill:"#ddd6c9",ground:"same",parapet:"#71372c",roof:"#80807a",ac:.12,tint:.04},redbrickSci:{wall:"#9a4f3b",mat:"brick",joint:"#c2ab98",win:"punched",winW:.42,winH:.42,split:2,glass:["#2f4b4a","#7aa39a"],frame:"#f0ede6",sill:"#e6e0d4",ground:"glass",groundFrame:"#d8d2c4",lintel:"#ece7dc",vents:"rgba(48,30,24,.78)",parapet:"#e2dccf",roof:"#6f8a5c",tint:.03},redbrickArch:{wall:"#7c3a2f",mat:"brick",joint:"#a89485",win:"punched",winW:.5,winH:.5,split:2,glass:["#3a4e60","#90a5b6"],frame:"#f0ede6",sill:"#e8e3da",ground:"same",top:"arch",parapet:"#6f342a",roof:"#7c6a55",ac:.35,tint:.03,bay:3},redbrickGlass:{wall:"#96503f",mat:"brick",joint:"#bba898",win:"punched",winW:.66,winH:.56,split:3,glass:["#3f5a58","#86a39c"],frame:"#3d4744",sill:"#8a4a3c",ground:"same",parapet:"#7a4034",roof:"#7d6550",tint:.03},redbrickHQ:{wall:"#ab573d",mat:"brick",joint:"#c9a896",win:"punched",winW:.62,winH:.54,split:2,glass:["#35597a","#a9c3d8"],frame:"#4d5a66",surround:"#93492f",sill:null,ground:"same",groundWinH:.8,groundFrame:"#55585a",top:"glass",topFloors:2,topFloor:{glass:["#7f98ab","#d3e0ea"],frame:"#8a98a3"},fins:0,parapet:"#93abbb",parapetMat:"plain",coping:"#7d8a94",roof:"#8e7a5c",ac:0,tint:.02},redbrickBlock:{wall:"#a24f3a",mat:"brick",joint:"#c9ae98",win:"punched",winW:.2,winH:.36,split:1,glass:["#262e36","#5d6a76"],frame:"#4a2e24",ground:"glass",groundFrame:"#3c4146",parapet:"#a24f3a",roof:"#8a5a48",tint:.01,bay:4.5},darkCurtain:{wall:"#2f3337",mat:"plain",win:"pv",split:4,bay:2.7,top:"pv",blinds:0,glass:["#1f2a33","#5d7182"],frame:"#3a3f44",band:"#8f9498",pvFrame:"#8f9498",ground:"glass",groundFrame:"#25282b",parapet:"#3a3e42",roof:"#55595c",tint:.01},greyPunched:{wall:"#b9bbbb",mat:"panel",joint:"#a3a5a5",tileW:40,tileH:32,win:"punched",winW:.3,winH:.3,split:1,glass:["#22282e","#525d68"],frame:"#2f3337",ground:"glass",groundFrame:"#3e4246",parapet:"#c0c2c2",roof:"#6d8a5c",tint:.01,bay:3},greyStone:{wall:"#9a9996",mat:"stone",joint:"#8a8986",tileW:44,tileH:30,win:"none",ground:"same",glass:["#4f5d60","#aebdb8"],frame:"#2b2e30",parapet:"#9a9996",parapetMat:"stone",roof:"#8d8f90",tint:.01,bay:3.4},oldbrick:{wall:"#6e4234",mat:"brick",joint:"#9a8a7c",win:"punched",winW:.3,winH:.62,split:1,glass:["#2c3640","#6a7a86"],frame:"#e6e1d6",sill:"#cfc6b6",ground:"same",parapet:"#6e4234",roof:"#5a5f64",roofType:"gable",floor:4.6,tint:.04,bay:3},stucco:{wall:"#ece6d8",mat:"stucco",win:"arch",winW:.4,winH:.58,split:1,glass:["#3b4650","#7b8a95"],frame:"#8a7f70",ground:"same",parapet:"#e4ddcd",roof:"#5a5f63",roofType:"gable",floor:5.5,tint:.02},redbrickLib:{wall:"#9b513f",mat:"brick",joint:"#c2a493",win:"punched",winW:.72,winH:.44,split:3,glass:["#34516c","#98b6cf"],frame:"#3b4147",sill:null,piers:"#a45946",pierW:12,ground:"same",parapet:"#954e3d",roof:"#c9c6be",tint:.02},tileBeige:{wall:"#cbbfa8",mat:"tile",joint:"#ada08a",tileW:60,tileH:30,win:"punched",winW:.5,winH:.52,split:2,glass:["#2f6a70","#93c9c8"],frame:"#a3a7a4",sill:null,piers:"#d6cbb5",pierW:14,ground:"same",groundFrame:"#5b4b48",parapet:"#c4b8a1",roof:"#86705c",tint:.03},beigeFins:{wall:"#dccdab",mat:"tile",joint:"#cbbb98",tileW:32,tileH:32,win:"punched",winW:.56,winH:.5,split:2,glass:["#2c4f5c","#7fb0bb"],frame:"#53616b",surround:"#cfbf9c",piers:"#6f8ea6",pierW:12,ground:"glass",groundFrame:"#7d7568",parapet:"#d5c6a4",roof:"#5f6266",tint:.02},whiteFrame:{wall:"#e6e3dc",mat:"concrete",win:"grid",winW:.82,winH:.62,split:2,gridPier:14,glass:["#4f6f8f","#b4cadb"],frame:"#2d62a3",spandrel:"#bdb5a8",ground:"arcade",parapet:"#ebe6de",roof:"#d9d6d0",tint:.02},concreteGrid:{wall:"#b3b1a9",mat:"concrete",win:"grid",winW:.5,winH:.5,split:2,gridPier:22,glass:["#2e3a46","#66788a"],frame:"#6d6f6c",spandrel:"#aaa8a0",ground:"same",parapet:"#b0aea6",roof:"#c9c7c0",ac:.4,tint:.03},concreteBoard:{wall:"#8e8c85",mat:"concrete",boards:!0,win:"slit",winW:.3,winH:.6,split:1,glass:["#26303a","#5d7080"],frame:"#4d4b46",ground:"glass",groundFrame:"#55534e",parapet:"#6f6d67",roof:"#5f7356",tint:.02},metalSilver:{wall:"#c3c9d0",mat:"panel",joint:"#a9b0b9",tileW:64,tileH:42,win:"stagger",winH:.44,ribs:"#dfe3e8",glass:["#4a8189","#a9d3d6"],frame:"#6a7682",ground:"glass",groundFrame:"#55606b",parapet:"#cdd2d8",roof:"#8d939a",tint:.02},panelGrey:{wall:"#e3e1db",mat:"tile",joint:"#d2d0ca",tileW:32,tileH:32,win:"punched",winW:.6,winH:.46,split:2,glass:["#34495c","#8399ac"],frame:"#4d5258",apron:"#a5a7a8",apronH:.5,ground:"solid",groundWall:"#cbb68c",groundMat:"panel",parapet:"#d8d6d0",roof:"#9a9c9c",tint:.02},finsWhite:{wall:"#e9e9e4",mat:"plain",win:"fins",fins:6,finW:10,fin:"#f8f8f4",glass:["#5d9cbc","#c2e3f0"],frame:"#a9b3b8",band:"#e4e6e5",ground:"arcade",groundFrame:"#4e5759",parapet:"#efefea",roof:"#6c7074",tint:.01,bay:3.6},darkStone:{wall:"#6b6e71",mat:"stone",joint:"#5c5f62",tileW:40,tileH:32,win:"punched",winW:.3,winH:.32,split:1,glass:["#22303b","#52687a"],frame:"#3a3d40",ground:"glass",groundFrame:"#3a3d40",top:"glass",fin:"#d8dcdc",fins:5,parapet:"#4a4d50",roof:"#4f5356",tint:.01},sidaeBrick:{wall:"#8a4537",mat:"brick",joint:"#b39d8e",win:"pair",winW:.36,winH:.5,split:2,glass:["#33444d","#a3b5bc"],frame:"#2c2d2f",sill:null,ground:"same",topFloor:{wall:"#d6c7ab",mat:"stucco",win:"punched",winW:.74,winH:.6,split:4,ledge:"#c9bba1"},piers:"#ebe8e1",pierW:12,piersTop:!0,parapet:"#d6c7ab",parapetMat:"stucco",coping:"#3f9a76",roof:"#cfd1ce",tint:.02,bay:6.4},boardRed:{wall:"#a3624b",mat:"panel",joint:"#7d4636",tileW:7,tileH:128,win:"punched",winW:.6,winH:.56,split:2,glass:["#3b4d55","#b7c8ce"],frame:"#aab4b8",ground:"same",parapet:"#93563f",roof:"#9a9c98",tint:.02,bay:4},sidaeMid:{wall:"#8a4537",mat:"brick",joint:"#b39d8e",win:"none",ground:"same",topFloor:{wall:"#d6c7ab",mat:"stucco",win:"none"},parapet:"#d6c7ab",parapetMat:"stucco",coping:"#3f9a76",roof:"#cfd1ce",tint:.02,bay:6.4},sidaeEnd:{wall:"#d8c9ae",mat:"stucco",win:"punched",winW:.3,winH:.46,split:2,glass:["#33444d","#a3b5bc"],frame:"#2c2d2f",ground:"same",parapet:"#d8c9ae",parapetMat:"stucco",roof:"#c9cbc8",tint:.02,bay:4.2},sidaeTower:{wall:"#d4bf8c",mat:"stucco",win:"punched",winW:.86,winH:.66,split:3,glass:["#33444d","#a3b5bc"],frame:"#2c2d2f",ground:"blank",top:"none",parapet:"#d4bf8c",parapetMat:"stucco",coping:"#3f9a76",roof:"#7fa891",tint:.01,bay:2.2},concreteGlass:{wall:"#8e908f",mat:"concrete",win:"curtain",split:3,glass:["#4a5c74","#a6b8cc"],frame:"#6b737a",band:"#7e8285",ground:"solid",groundWall:"#9a9b99",parapet:"#8a8c8b",roof:"#8c8e8d",tint:.02},stoneGrid:{wall:"#dcdad4",mat:"stone",joint:"#c9c6bf",tileW:32,tileH:32,win:"pair",winW:.22,winH:.16,split:1,glass:["#2b4f55","#7aa9ab"],frame:"#8f8c86",ground:"same",parapet:"#e2e0da",roof:"#cfccc4",tint:.01},curtain:{wall:"#e6e8e6",mat:"panel",joint:"#cfd2d0",tileW:64,tileH:64,win:"curtain",split:3,glass:["#4d6b78","#a9c4cc"],frame:"#c9cfd1",band:"#e3e6e4",ground:"glass",groundFrame:"#b5bcbf",parapet:"#e9ebe9",roof:"#6d8a5c",tint:.01},shed:{wall:"#c3c6c4",mat:"metal",win:"punched",winW:.3,winH:.25,split:1,glass:["#3b4650","#7b8a95"],frame:"#8a8f92",ground:"solid",groundWall:"#a9acaa",parapet:"#b9bcba",roof:"#5f7d9c",tint:.03,floor:4.5},dorm:{wall:"#b8694b",mat:"brick",joint:"#d8c2b0",win:"round",winW:.42,winH:.42,split:1,glass:["#3f6a72","#8fc0c4"],frame:"#f2f0ea",surround:"#f2f0ea",ground:"solid",groundWall:"#dcdedb",groundMat:"stone",ground2:"round",parapet:"#e6e6e2",roof:"#8d8a84",tint:.02,bay:2.8},dormRect:{wall:"#b8694b",mat:"brick",joint:"#d8c2b0",win:"punched",winW:.46,winH:.42,split:2,glass:["#3f6a72","#8fc0c4"],frame:"#f2f0ea",apron:"#ecebe6",apronH:.22,ground:"solid",groundWall:"#dcdedb",groundMat:"stone",ground2:"round",parapet:"#e6e6e2",roof:"#8d8a84",tint:.02,bay:3},dormWhite:{wall:"#dfe0dc",mat:"stone",joint:"#c9cbc6",tileW:48,tileH:30,win:"punched",winW:.56,winH:.5,split:2,glass:["#3f6a72","#8fc0c4"],frame:"#5d6563",sill:"#eceeea",ground:"same",parapet:"#e9eae6",roof:"#c9c9c4",tint:.02,bay:3.2},dormSlit:{wall:"#dfe0dc",mat:"stone",joint:"#c9cbc6",tileW:48,tileH:30,win:"slit",winW:.17,winH:.6,split:1,glass:["#3f6a72","#8fc0c4"],frame:"#c3c6c2",apron:"#a3a6a4",apronH:.15,ground:"same",parapet:"#e9eae6",roof:"#c9c9c4",tint:.02,bay:2.7},dormPanel:{wall:"#e6dcc4",mat:"panel",joint:"#d4c9b0",tileW:64,tileH:64,win:"punched",winW:.5,winH:.5,split:2,glass:["#3a4c5c","#8698a8"],frame:"#8e8070",accentBay:2,accent:"#8a4c38",sill:"#cfc4ad",ground:"same",parapet:"#d9cfb6",roof:"#7d8288",roofType:"gable",tint:.02},stone:{wall:"#c9b796",mat:"stone",joint:"#b8a684",tileW:42,tileH:32,win:"punched",winW:.56,winH:.52,split:2,glass:["#334c62","#7d98ad"],frame:"#6a5b48",sill:"#ddd0b6",ground:"same",parapet:"#c0ad8b",roof:"#8a857c",tint:.04},modern:{wall:"#d6d3cc",mat:"panel",joint:"#c2bfb8",tileW:64,tileH:64,win:"punched",winW:.74,winH:.56,split:3,glass:["#3b5e7d","#9dbad1"],frame:"#4a525c",band:"#c4c1ba",ground:"glass",groundFrame:"#4a525c",parapet:"#dcd9d2",roof:"#8f918f",tint:.04},villa:{wall:"#d8cdb8",mat:"stucco",win:"punched",winW:.42,winH:.46,split:2,glass:["#3a4a58","#7d8b96"],frame:"#8a8a88",sill:"#c9bfa9",ground:"pilotis",parapet:"#cfc3ad",roof:"#8c8f8a",floor:3,ac:.25,tint:.08},villaB:{wall:"#a96a52",mat:"brick",joint:"#c8b8a6",win:"punched",winW:.4,winH:.46,split:2,glass:["#34434f","#76858f"],frame:"#d9d4c8",sill:"#d4ccbd",ground:"pilotis",parapet:"#9a5f49",roof:"#868a86",floor:3,ac:.25,tint:.08},villaC:{wall:"#e6e2da",mat:"tile",joint:"#d6d1c8",tileW:32,tileH:16,win:"punched",winW:.46,winH:.46,split:2,glass:["#3a4a58","#7d8b96"],frame:"#6f7377",ground:"same",parapet:"#dcd7cd",roof:"#7f8c86",floor:3,ac:.3,tint:.06},houseA:{wall:"#9c5c47",mat:"brick",joint:"#c2b2a0",win:"punched",winW:.36,winH:.44,split:2,glass:["#34434f","#76858f"],frame:"#d3cec3",sill:"#cfc6b6",ground:"same",parapet:"#8e5341",roof:"#7f837e",floor:3,ac:.2,tint:.09},houseB:{wall:"#cbbda4",mat:"stucco",win:"punched",winW:.38,winH:.44,split:2,glass:["#3a4a58","#7d8b96"],frame:"#76716a",sill:"#bfb29a",ground:"same",parapet:"#c0b298",roof:"#878985",floor:3,ac:.2,tint:.09},apt:{wall:"#ece9e2",mat:"plain",win:"ribbon",winW:1,winH:.5,split:3,glass:["#40566a","#8ea3b4"],frame:"#b5b2aa",sill:"#d7d3ca",ground:"same",parapet:"#e2dfd8",roof:"#8a8d8a",floor:3,tint:.04},comm:{wall:"#b8bcc0",mat:"panel",joint:"#a6aaae",tileW:64,tileH:48,win:"punched",winW:.8,winH:.58,split:2,glass:["#30475c","#88a5bb"],frame:"#5d646b",ground:"shop",parapet:"#aeb2b6",roof:"#7f8285",floor:3.2,tint:.06}};for(let n of["villa","villaB","villaC","houseA","houseB"])Cr[n].roofMix=!0;for(let n of["villa","villaB","villaC","houseA","houseB","apt"])Cr[n+"Shop"]={...Cr[n],ground:"shop"};function nu(n,t,e=1){let s=document.createElement("canvas");s.width=512*e,s.height=800*e;let o=document.createElement("canvas");o.width=512*e/2,o.height=800*e/2;let i=l=>{let c=new ye(l);return c.wrapS=Ve,c.wrapT=ps,c.anisotropy=4,c.colorSpace=oe,c},r=i(s),a=i(o);return Ri("facade",{spec:n,seed:t,scale:e},[s,o],[r,a],()=>c1(s.getContext("2d"),o.getContext("2d"),n,t,e)),{map:r,em:a}}me();De();me();De();var lE=["fillStyle","strokeStyle","lineWidth","lineJoin","lineCap","globalAlpha","globalCompositeOperation"],cE=new Set(["lineWidth","globalAlpha"]),hE=17,Qa=class{constructor(){this.a=new Float64Array(65536),this.n=0,this.s=[],this.si=new Map,this.pats=[]}room(t){if(this.n+t<=this.a.length)return;let e=new Float64Array(Math.max(this.a.length*2,this.n+t));e.set(this.a.subarray(0,this.n)),this.a=e}str(t){let e=this.si.get(t);return e===void 0&&(e=this.s.length,this.s.push(t),this.si.set(t,e)),e}beginPath(){this.room(1),this.a[this.n++]=0}moveTo(t,e){this.room(3);let s=this.a;s[this.n++]=1,s[this.n++]=t,s[this.n++]=e}lineTo(t,e){this.room(3);let s=this.a;s[this.n++]=2,s[this.n++]=t,s[this.n++]=e}closePath(){this.room(1),this.a[this.n++]=3}fill(){this.room(1),this.a[this.n++]=4}stroke(){this.room(1),this.a[this.n++]=5}fillRect(t,e,s,o){this.room(5);let i=this.a;i[this.n++]=6,i[this.n++]=t,i[this.n++]=e,i[this.n++]=s,i[this.n++]=o}arc(t,e,s,o,i){this.room(6);let r=this.a;r[this.n++]=7,r[this.n++]=t,r[this.n++]=e,r[this.n++]=s,r[this.n++]=o,r[this.n++]=i}setLineDash(t){this.room(2+t.length);let e=this.a;e[this.n++]=8,e[this.n++]=t.length;for(let s of t)e[this.n++]=s}setTransform(t,e,s,o,i,r){this.room(7);let a=this.a;a[this.n++]=9,a[this.n++]=t,a[this.n++]=e,a[this.n++]=s,a[this.n++]=o,a[this.n++]=i,a[this.n++]=r}save(){this.room(1),this.a[this.n++]=18}restore(){this.room(1),this.a[this.n++]=19}translate(t,e){this.room(3);let s=this.a;s[this.n++]=20,s[this.n++]=t,s[this.n++]=e}rotate(t){this.room(2);let e=this.a;e[this.n++]=21,e[this.n++]=t}rect(t,e,s,o){this.room(5);let i=this.a;i[this.n++]=22,i[this.n++]=t,i[this.n++]=e,i[this.n++]=s,i[this.n++]=o}clip(){this.room(1),this.a[this.n++]=23}clearRect(t,e,s,o){this.room(5);let i=this.a;i[this.n++]=24,i[this.n++]=t,i[this.n++]=e,i[this.n++]=s,i[this.n++]=o}ellipse(t,e,s,o,i,r,a){this.room(8);let l=this.a;l[this.n++]=25,l[this.n++]=t,l[this.n++]=e,l[this.n++]=s,l[this.n++]=o,l[this.n++]=i,l[this.n++]=r,l[this.n++]=a}quadraticCurveTo(t,e,s,o){this.room(5);let i=this.a;i[this.n++]=26,i[this.n++]=t,i[this.n++]=e,i[this.n++]=s,i[this.n++]=o}createPattern(t,e){return this.pats.push({w:t.w,h:t.h,data:t.data,rep:e}),{pat:this.pats.length-1}}pack(){return{a:this.a.slice(0,this.n),s:this.s,pats:this.pats}}};lE.forEach((n,t)=>Object.defineProperty(Qa.prototype,n,{set(e){if(this.room(2),n==="fillStyle"&&typeof e=="object"){this.a[this.n++]=hE,this.a[this.n++]=e.pat;return}this.a[this.n++]=10+t,this.a[this.n++]=cE.has(n)?e:this.str(e)}}));me();De();me();De();var uE=11.2;var dE=.3,pE=1.8,mE=pE*1.99;var gE=dE+mE+.25,I6=uE-gE-.3;me();me();var B6=new H,N6=new Ie,D6=new Float64Array(24),F6=new Float64Array(18);De();var xE=[{name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uC55E \uB9C8\uB2F9",level:33.9-14.5,building:{name:"\uC815\uBCF4\uAE30\uC220\uAD00",floorUp:.15,noGrade:!0},pts:[[111,-14.5],[122.5,-14.5],[122.5,-21],[125.8,-21],[125.8,5],[127.5,5],[127.5,20],[81.6,19],[81.6,13.4],[111,13.4]],stairs:[{a:[114.05,-24.6],b:[113.95,-14.5],w:3.5,name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uBD81\uCABD \uACC4\uB2E8"},{a:[85.7,4.95],b:[85.6,13.4],w:6.9,name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uB0A8\uAD00 \uC11C\uCABD \uACC4\uB2E8"},{a:[103.5,5.6],b:[103.4,13.4],w:9.6,name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uB0A8\uAD00 \uB3D9\uCABD \uACC4\uB2E8"}]},{name:"21\uC138\uAE30\uAD00 \uC11C\uCABD \uAD11\uC7A5",level:17,building:{name:"21\uC138\uAE30\uAD00",h:26.6,floorUp:.1},pts:[[-122.5,-7.35],[-127.5,-7.8],[-125.16,-43.4],[-112.9,-43.4],[-114,-28.5],[-108.8,-28.1],[-109.68,-15.98],[-98.54,-15.98],[-99.1,-7.7],[-110.29,-7.7]],stairs:[{a:[-126.8,-18.45],b:[-128.05,-18.55],w:21.3,name:"21\uC138\uAE30\uAD00 \uC11C\uCABD \uD070 \uACC4\uB2E8"},{a:[-117.7,-44.8],b:[-117.7,-43.4],w:3.3,name:"21\uC138\uAE30\uAD00 \uAD11\uC7A5 \uBD81\uCABD \uACC4\uB2E8"}]},{name:"\uD559\uC0DD\uD68C\uAD00 \uC11C\uCABD \uBCBD\uB3CC\uAE38",level:14.35,color:"#9c7766",open:!0,pts:[[10.2,-59.8],[17.1,-59.8],[17.3,-46],[18,-40],[6.8,-40],[7.4,-46.1],[9.9,-46.2]],walk:[[13.65,-59.75],[13.2,-46],[12.4,-40]],stairs:[{a:[13.65,-59.75],b:[13.6,-63.6],w:6.8,name:"\uD559\uC0DD\uD68C\uAD00 \uC11C\uCABD \uACC4\uB2E8"}],reroute:[[[11,-61],[13.6,-66.2]]]},{name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8 \uCE35\uACC4\uCC38",level:15.7,color:"#9c7766",open:!0,grid:[[10,-105,16.6],[10,-100,15.7],[20,-100,15.7]],pts:[[11.9,-100.7],[17.4,-100.7],[18.6,-99],[11.9,-99]],stairs:[{a:[14.7,-100.7],b:[14.75,-103.7],w:5.5,steps:8,cheekH:.3,midRail:-1,name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8"},{a:[15.15,-97.4],b:[15.15,-99],w:6.6,cheeks:!1,name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8"}]},{name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8 \uC704",level:16.75,open:!0,groundTop:!0,pts:[[12.05,-104.95],[18.1,-104.95],[18.1,-103.7],[12,-103.7]]},{name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8 \uC704 \uC624\uB974\uB9C9",ramp:{a:[15,-114],b:[15,-106],y1:16.75},open:!0,groundTop:!0,pts:[[12.3,-114],[17.9,-114],[18.1,-104.95],[12.05,-104.95]]},{name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uBB38 \uAE38",level:16.45,color:"#9c7766",wall:"#9c7766",open:!0,cutPaths:!0,pts:[[98.6,-90.1],[119.35,-90.1],[119.35,-85.6],[98.6,-85.6]],stairs:[{a:[97.4,-87.75],b:[98.6,-87.75],w:3.8,color:"#9c7766",wall:"#9c7766",name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uBB38 \uAE38 \uACC4\uB2E8"},{a:[101.05,-84.3],b:[101.05,-85.6],w:2,color:"#9c7766",wall:"#9c7766",name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uC6D0 \uB760 \uACC4\uB2E8"}]},{name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uBB38 \uC55E\uB9C8\uB2F9",level:17.05,color:"#9c7766",wall:"#9c7766",open:!0,cutPaths:[[[120.7,-91.2],[129.9,-91.2],[129.3,-81.8],[120.9,-82.8],[120.7,-85.1]],[[125,-91.2],[130.9,-91.2],[131.3,-99.4],[125.2,-99.6]],[[120.4,-91.3],[125,-91.2],[125,-94.9],[120.8,-94.8],[120.3,-94.7],[119.6,-93.8],[119.4,-92.6]],[[120.9,-82.8],[134.4,-81.7],[134.3,-78.5],[120.2,-79.1],[119.6,-79.5],[119,-80.3],[118.9,-81.4],[119.4,-82.3],[119.9,-82.7]]],building:{name:"\uC778\uBB38\uD559\uAD00",floorUp:.2,ground:-.45},pts:[[120.7,-85.1],[120.9,-82.8],[119.9,-82.7],[119.4,-82.3],[118.9,-81.4],[119,-80.3],[119.6,-79.5],[120.2,-79.1],[134.3,-78.5],[134.4,-81.7],[129.3,-81.8],[129.9,-91.2],[130.9,-91.2],[131.3,-99.4],[125.2,-99.6],[125,-94.9],[120.8,-94.8],[120.3,-94.7],[119.6,-93.8],[119.4,-92.6],[120.4,-91.3],[120.7,-91.2]],stairs:[{a:[119.35,-87.75],b:[120.7,-87.75],w:3.9,color:"#9c7766",wall:"#9c7766",name:"\uC778\uBB38\uD559\uAD00 \uC815\uBB38 \uC55E \uACC4\uB2E8"}]},{name:"\uC778\uBB38\uD559\uAD00 \uC815\uBB38 \uAE38 \uBD81\uCABD \uD654\uB2E8",level:16.95,color:"#4a4036",wall:"#9c7766",pts:[[98.6,-92],[119.35,-92],[119.35,-90.1],[98.6,-90.1]]},{name:"\uC778\uBB38\uD559\uAD00 \uC815\uBB38 \uAE38 \uB0A8\uCABD \uD654\uB2E8",level:16.95,color:"#4a4036",wall:"#9c7766",pts:[[103,-85.6],[119.35,-85.6],[119.35,-83.6],[103,-83.6]]},{name:"21\uC138\uAE30\uAD00 \uC548\uB730",level:13.7,sunken:!0,pts:[[-96.82,-23.7],[-38.66,-19.35],[-36.27,-1.69],[-50.85,-2.75],[-50.78,-4.62],[-69.71,-5.95],[-69.78,-4],[-71.99,-4.24],[-71.92,-6.1],[-79.56,-6.67],[-79.59,-4.87],[-99.23,-5.9],[-98.93,-10.3],[-98.58,-15.4],[-98.02,-23.7]],stairs:[{a:[-89.3,-12.55],b:[-98.85,-12.8],w:4.3,name:"21\uC138\uAE30\uAD00 \uC548\uB730 \uACC4\uB2E8"}]},{name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9",level:23.1,color:"#9c7766",open:!0,cutPaths:!0,building:{name:"\uC11C\uC6B8\uC2DC\uB9BD\uB300\uD559\uAD50\uBC15\uBB3C\uAD00",floorUp:.3},pts:[[-250.3,-12.45],[-257.95,-12.6],[-260.35,-9.6],[-260.35,-.4],[-256.35,0],[-250.3,.1]],stairs:[{a:[-254.1,-13.35],b:[-254.1,-12.5],w:7.6,color:"#9c7766",cheeks:!1,name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9 \uBD81\uCABD \uACC4\uB2E8"},{a:[-259.75,-11.6],b:[-259.15,-11.1],w:3.9,color:"#9c7766",cheeks:!1,name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9 \uBD81\uC11C \uACC4\uB2E8"},{a:[-261.2,-6.8],b:[-260.35,-6.8],w:5.6,color:"#9c7766",cheeks:!1,name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9 \uC11C\uCABD \uACC4\uB2E8"}]},{name:"\uC2DC\uB300\uC778\uC7AC\uAD00-\uD14C\uB2C8\uC2A4\uC7A5 \uC624\uB974\uB9C9\uAE38",ramp:{a:[131.8,-190.9],b:[129.73,-222.9],y1:25.37},color:"#9c7766",rail:!0,abut:!0,pts:[[133.4,-191],[131.33,-223],[128.14,-222.79],[130.2,-190.79]]},{name:"\uD14C\uB2C8\uC2A4\uC7A5 \uC11C\uCABD \uBB38 \uC55E",level:25.37,color:"#9c7766",rail:!0,abut:!0,walk:[[129.73,-222.9],[129.53,-226.1]],pts:[[131.33,-223],[131.13,-226.2],[127.93,-225.99],[128.14,-222.79]]},{name:"\uD14C\uB2C8\uC2A4\uC7A5 \uC11C\uCABD \uBB38 \uC55E \uBD81\uCABD \uB0B4\uB9AC\uB9C9",ramp:{a:[129.31,-229.5],b:[129.53,-226.1],y1:25.37},color:"#9c7766",rail:!0,abut:!0,pts:[[131.13,-226.2],[130.91,-229.6],[127.71,-229.39],[127.93,-225.99]]},{name:"\uC790\uC8FC\uD130 \uBD81\uC11C \uACC4\uB2E8 \uC704",level:16.7,open:!0,pts:[[-91.1,-113],[-77,-112.3],[-77,-115.6],[-91.1,-115.6]]},{name:"\uC790\uC8FC\uD130 \uBD81\uC11C \uB9C8\uB2F9",level:15.45,sunken:!0,grid:[[-95,-110,16.45],[-95,-105,16.45],[-90,-110,15.3]],pts:[[-91.1,-113],[-77,-112.3],[-77.1,-110.6],[-74.4,-110.6],[-74.4,-104.6],[-76.6,-104.6],[-82.6,-102.1],[-86.8,-101.8],[-88.2,-103.5],[-91.2,-104.9]],stairs:[{a:[-83.75,-110.38],b:[-83.65,-112.63],w:13,name:"\uC790\uC8FC\uD130 \uBD81\uC11C \uB9C8\uB2F9 \uACC4\uB2E8"}]},{name:"\uC628\uC2E4 \uC11C\uCABD \uB2E8",level:18.3,open:!0,groundTop:!0,building:{inside:!0,floorUp:.3,ground:0},pts:[[125.1,54.2],[137.8,54.2],[137.4,76.5],[136.8,100.5],[120.1,102],[115.4,101.5],[116.5,82.8],[124.3,83]]},{name:"\uC628\uC2E4 \uAC00\uC6B4\uB370 \uB2E8",level:20.4,open:!0,groundTop:!0,building:{inside:!0,floorUp:.3,ground:0},pts:[[137.8,54.2],[150.9,54.2],[150.5,76.9],[150,98.7],[136.8,100.5],[137.4,76.5]]},{name:"\uC628\uC2E4 \uB3D9\uCABD \uB2E8",level:22.9,open:!0,groundTop:!0,building:{inside:!0,floorUp:.3,ground:0},pts:[[150.9,54.2],[166.5,54.9],[170.4,57],[169.4,84.4],[169.5,90.5],[150.2,90.5],[150.5,76.9]]}];var oT=[[[-263.6,-101.9],[-234.3,-115.9],[0],!1],[[-261.7,-121.65],[-255.4,-121.65],[-.5,.5],!0],[[-249.4,-122.55],[-242.6,-122.55],[-.5,.5],!0],...[[-349.3,-39.3],[-342,-42.4],[-319.8,-53.9],[-314.9,-57.5],[-300,-64]].map((n,t,e)=>t?[e[t-1],n,[-.5],!0]:null).filter(Boolean),...[[313.56,-194.58],[315.71,-192.4],[318.3,-190.38],[321.04,-188.8],[324.12,-187.35]].map((n,t,e)=>t?[e[t-1],n,[.9],!0]:null).filter(Boolean)];me();me();De();qa();qa();function TE(){if(typeof Worker>"u"||globalThis.__noPathWorker)return null;try{let n=new Worker(new URL("./pathworker.js",import.meta.url),{type:"module"});return n.ready=!1,n.onmessage=t=>{t.data.ready&&(n.ready=!0)},n.onerror=t=>{t.preventDefault?.(),n.failed=!0},n}catch{return null}}var vE=[[2],[0],[1,3]],SE=()=>{let n=vE.map(()=>TE());if(n.every(Boolean))return n;for(let t of n)t?.terminate();return null},OT=SE();me();var RE=-.46199,XT=-RE;var _E=3.8,AE=.8,YT=AE+_E/2;me();De();me();De();me();De();var C0=3.9*Math.PI/180,cv={cx:-248.6,cz:-249,ux:Math.cos(C0),uz:-Math.sin(C0),vx:Math.sin(C0),vz:Math.cos(C0)};me();De();var gv=new H,xv=new H,Mv=new H(0,1,0);me();De();me();De();function z0(n,t){if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let[s,o]=n[e-1],[i,r]=n[e];return i-s<1e-9?r:o+(r-o)*(t-s)/(i-s)}return n[n.length-1][1]}function m1(n,t){let e=new Ft(t),s=n.attributes.position.count,o=new Float32Array(s*3);for(let i=0;i<s;i++)o[i*3]=e.r,o[i*3+1]=e.g,o[i*3+2]=e.b;return n.setAttribute("color",new _e(o,3)),n}function ru(n,t){let e=new Zt;return e.setAttribute("position",new Nt(n,3)),e.computeVertexNormals(),t?m1(e,t):e}function tl(n,t){return n.index&&(n=n.toNonIndexed()),n.deleteAttribute("uv"),t?m1(n,t):n}var En=(n,t,e,s,o,i,r)=>tl(new X(n,t,e).translate(s,o,i),r);function CE(n,t,e){let[s,o,i]=n,r=[o[0]-s[0],o[1]-s[1],o[2]-s[2]],a=[i[0]-s[0],i[1]-s[1],i[2]-s[2]],l=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]];l[0]*t[0]+l[1]*t[1]+l[2]*t[2]<0&&(n=n.slice().reverse());let c=[];for(let h=1;h+1<n.length;h++)c.push(...n[0],...n[h],...n[h+1]);return ru(c,e)}function u1(n,t){let e=n.map(a=>t(a).map(([l,c])=>[a,c,l])),s=e[0].length,o=[],i=(a,l,c)=>o.push(...a,...l,...c);for(let a=0;a+1<e.length;a++)for(let l=0;l<s;l++){let c=(l+1)%s,h=e[a][l],f=e[a+1][l],d=e[a+1][c],u=e[a][c];i(h,f,d),i(h,d,u)}let r=(a,l)=>{let c=[0,1,2].map(h=>a.reduce((f,d)=>f+d[h],0)/s);for(let h=0;h<s;h++){let f=(h+1)%s;l?i(c,a[f],a[h]):i(c,a[h],a[f])}};return r(e[0],!1),r(e[e.length-1],!0),ru(o)}function d1(n,t,e,s){let o=jn.triangulateShape(n.map(([r,a])=>new vt(r,a)),[]),i=[];for(let r of[1,-1])for(let a of o){let[l,c,h]=a.map(f=>n[f]);((c[0]-l[0])*(h[1]-l[1])-(c[1]-l[1])*(h[0]-l[0]))*r<0&&([c,h]=[h,c]);for(let[f,d]of[l,c,h])i.push(f,d,r*(t(f,d)+e))}return ru(i,s)}var iu={morning:{L:3.595,W:1.595,H:1.485,axles:[1.15,-1.25],R:.29,clr:.16,noseH:.76,xa:.92,cowlH:.93,xw:.12,xc:-1.38,xr:-1.7,beltR:1,tumble:.15,aPil:.1,cPil:.24,B:[-.36],lamp:"pair",tail:"pair",grille:.8},ray:{L:3.595,W:1.595,H:1.7,axles:[1.18,-1.34],R:.29,clr:.16,noseH:.86,xa:1.06,cowlH:.99,xw:.42,xc:-1.64,xr:-1.71,beltR:1.02,tumble:.08,aPil:.12,cPil:.16,B:[-.22,-1.18],lamp:"pair",tail:"vert",grille:.55},avante:{L:4.71,W:1.825,H:1.42,axles:[1.455,-1.265],R:.315,clr:.15,noseH:.72,xa:1.02,cowlH:.91,xw:.08,xc:-.95,xr:-1.62,beltR:.98,deck:.98,tumble:.17,aPil:.11,cPil:.3,B:[-.24],lamp:"pair",tail:"bar",grille:1.05},sonata:{L:4.91,W:1.86,H:1.445,axles:[1.505,-1.335],R:.33,clr:.15,noseH:.72,xa:1.1,cowlH:.9,xw:.1,xc:-.98,xr:-1.86,beltR:.98,deck:.97,tumble:.17,aPil:.11,cPil:.32,B:[-.24],lamp:"pair",tail:"bar",grille:1.1},grandeur:{L:5.035,W:1.88,H:1.46,axles:[1.5375,-1.3575],R:.34,clr:.15,noseH:.8,xa:1.18,cowlH:.95,xw:.22,xc:-.95,xr:-1.72,beltR:1,deck:1.01,tumble:.16,aPil:.12,cPil:.34,B:[-.2],lamp:"bar",tail:"bar",grille:1.25},tucson:{L:4.63,W:1.865,H:1.665,axles:[1.395,-1.36],R:.36,clr:.21,noseH:.92,xa:1.22,cowlH:1.06,xw:.42,xc:-1.95,xr:-2.2,beltR:1.12,tumble:.14,aPil:.12,cPil:.4,B:[-.15,-1.25],lamp:"pair",tail:"pair",grille:1.2,clad:!0,rails:!0,rim:"#7d8287"},sorento:{L:4.815,W:1.9,H:1.7,axles:[1.4575,-1.3575],R:.37,clr:.21,noseH:.98,xa:1.28,cowlH:1.09,xw:.5,xc:-2.08,xr:-2.3,beltR:1.14,tumble:.13,aPil:.12,cPil:.3,B:[-.12,-1.3],lamp:"pair",tail:"vert",grille:1.3,clad:!0,rails:!0},carnival:{L:5.155,W:1.995,H:1.775,axles:[1.6,-1.49],R:.355,clr:.18,noseH:.95,xa:1.55,cowlH:1.08,xw:.6,xc:-2.35,xr:-2.5,beltR:1.1,tumble:.1,aPil:.14,cPil:.28,B:[.15,-1.45],lamp:"pair",tail:"bar",grille:1.35,rails:!0},porter:{L:5.115,W:1.69,H:1.97,axles:[1.62,-1.02],R:.33,Rr:.29,clr:.46,noseH:1.3,xa:2.42,cowlH:1.32,xw:2.2,xc:.95,xr:.88,beltR:1.3,tumble:.06,aPil:.09,cPil:.2,B:[],cab:.86,bedW:1.74,rearPane:[.2,.7,.32],rim:"#c3c7cb"}};iu.taxi={...iu.sonata,sign:!0};function zE(n){let{L:t,W:e,H:s,R:o,clr:i}=n,r=t/2,a=e/2,l=o+.075,c=n.cab??-r,h=n.cab!==void 0,f=n.deck!==void 0?[[c,n.deck-.1],[c+.12,n.deck],[n.xr,n.beltR],[n.xa,n.cowlH],[r-.1,n.noseH],[r,n.noseH-.07]]:[[c,n.beltR-(h?.02:.08)],[n.xr,n.beltR],[n.xa,n.cowlH],[r-.1,n.noseH],[r,n.noseH-.07]],d=[[c,i+(h?.03:.16)],[c+.35,i],[r-.35,i],[r,i+.13]],u=h?[[c,a*.98],[c+.08,a],[r-.25,a],[r,a*.93]]:[[c,a*.84],[c+.18,a*.95],[c+.55,a],[r-.65,a],[r-.22,a*.94],[r,a*.78]],p=[[n.xr,n.beltR],[n.xc,s-.05],[n.xc+.3,s-.015],[n.xw-.35,s],[n.xw,s-.04],[n.xa,n.cowlH]],x=$=>z0(f,$),m=$=>z0(d,$),g=$=>z0(u,$),w=$=>z0(p,$),b=$=>{let ut=m($);for(let wt of n.axles){let st=Math.abs($-wt);st<=l+1e-6&&(ut=Math.max(ut,o+Math.sqrt(Math.max(0,l*l-st*st))))}return ut},M=($,ut,wt)=>[...new Set($)].filter(st=>st>=ut-1e-6&&st<=wt+1e-6).sort((st,rt)=>st-rt).filter((st,rt,Xt)=>rt===0||st-Xt[rt-1]>.01),T=[...f,...d,...u].map(([$])=>$);for(let $ of n.axles){for(let ut of[-1,-.87,-.5,0,.5,.87,1])T.push($+ut*l);T.push($-l-.012,$+l+.012)}let S=$=>{let ut=m($),wt=x($),st=g($),rt=wt-Math.min(.09,(wt-ut)*.3),Xt=Math.min(b($),rt-.07),Ot=Math.min(Xt+.06,rt-.01),Qt=[[st-.27,ut],[st-.27,Xt],[st-.03,Xt],[st,Ot],[st,rt],[st-.07,wt]];return[...Qt,...Qt.slice().reverse().map(([ee,dt])=>[-ee,dt])]},E=[u1(M(T,c,r),S)],R=$=>{let ut=x($)-.02,wt=Math.max(0,w($)-ut),st=g($)-.045;return{yb:ut,hg:wt,d:Math.min(.045,wt*.3),wb:st,wt:st-n.tumble*Math.min(1,wt/(s-n.cowlH)),k:Math.min(1,wt/.2)}},I=$=>{let ut=R($),wt=[[ut.wb,ut.yb],[ut.wt,ut.yb+ut.hg-ut.d],[ut.wt-.05*ut.k,ut.yb+ut.hg]];return[...wt,...wt.slice().reverse().map(([st,rt])=>[-st,rt])]};E.push(u1(M([n.xr,n.xc,n.xc+.3,n.xw-.35,n.xw,n.xa,...u.map(([$])=>$),...f.map(([$])=>$)],n.xr,n.xa),I));let z=($,ut)=>{let wt=R($),st=Math.min(1,Math.max(0,(ut-wt.yb)/Math.max(.01,wt.hg-wt.d)));return wt.wb+(wt.wt-wt.wb)*st},B=R(n.xa-.2);for(let $ of[1,-1])E.push(En(.2,.12,.16,n.xa-.22,n.cowlH+.14,$*(B.wb+.08)));let F=[],G=($,ut,wt,st,rt)=>{let Xt=R($),Ot=R(ut),Qt=w($),ee=w(ut),dt=Xt.wt-.05*Xt.k,at=Ot.wt-.05*Ot.k,Ht=ut-$,At=ee-Qt,Lt=Math.hypot(Ht,At),ge=At/Lt,Jt=-Ht/Lt,le=(ve,ot)=>[$+Ht*ve+ge*.012,Qt+At*ve+Jt*.012,ot*(dt+(at-dt)*ve-rt)];return CE([le(wt,1),le(st,1),le(st,-1),le(wt,-1)],[ge,Jt,0])};F.push(G(n.xa,n.xw,.05,.95,.07));let[L,U,J]=n.rearPane||[.06,.94,.08];F.push(G(n.xc,n.xr,L,U,J));let W=$=>Math.min(w($+n.aPil),w($-n.cPil))-.08,gt=[],q=[];for(let $=n.xr;$<=n.xa+1e-6;$+=.08){let ut=x($)+.03,wt=W($);wt-ut>.03&&(gt.push([$,ut]),q.push([$,wt]))}gt.length>1&&F.push(d1([...gt,...q.reverse()],z,.012));let K=[],ft=[],Et=($,ut,wt,st,rt,Xt,Ot,Qt)=>{K.push(En($,ut,wt,st,rt,Xt,Ot)),ft.push(En($+.01,ut+.01,wt+.01,st+Math.sign(st)*.006,rt,Xt,Qt))},Wt="#fff3d6",et="#ff2418";for(let $ of n.B)K.push(d1([[$-.045,x($)+.02],[$+.045,x($)+.02],[$+.045,W($)+.01],[$-.045,W($)+.01]],z,.02,"#111214"));if(n.axles.forEach(($,ut)=>{let wt=ut===0?o:n.Rr||o,st=h&&ut>0,rt=(h&&ut>0?n.bedW/2:a)-(st?.2:.14);for(let Xt of[1,-1]){K.push(tl(new Rt(wt,wt,st?.3:.21,14).rotateX(Math.PI/2).translate($,wt,Xt*rt),"#1a1b1d"));let Ot=new Cn(wt*.64,14);if(Xt<0&&Ot.rotateY(Math.PI),K.push(tl(Ot.translate($,wt,Xt*(rt+(st?.152:.107))),n.rim||"#a4a9ae")),!(h&&ut>0)){let Qt=new Cn(l,10,0,Math.PI);Xt<0&&Qt.rotateY(Math.PI),K.push(tl(Qt.translate($,o,Xt*(a-.265)),"#0b0b0c"))}}}),h){for(let Xt of[1,-1])Et(.05,.15,.3,r+.005,.98,Xt*.58,"#e3e8eb",Wt),K.push(En(.05,.15,.08,r+.005,.98,Xt*.78,"#de8b2c"));K.push(En(.04,.16,.7,r+.005,.98,0,"#202124")),K.push(En(.14,.22,n.bedW,r+.02,.56,0,"#4b4e52")),K.push(En(.02,.11,.52,r+.1,.56,0,"#f1f1ec"));let $="#c9ccce",ut=n.bedW/2,wt=n.cab-.08,st=wt+r,rt=(wt-r)/2;K.push(En(st,.1,n.bedW,rt,.83,0,$));for(let Xt of[1,-1])K.push(En(st,.4,.035,rt,1.08,Xt*(ut-.018),$));K.push(En(.035,.4,n.bedW,-r+.018,1.08,0,$)),K.push(En(.05,.8,n.bedW-.06,wt-.03,1.28,0,"#3a3c40")),K.push(En(st,.18,.9,rt,.69,0,"#1c1d1f"));for(let Xt of[1,-1])K.push(En(.75,.03,.36,n.axles[1],.77,Xt*(ut-.2),"#1c1d1f")),Et(.05,.1,.22,-r-.01,.7,Xt*.66,"#a3141b",et);K.push(En(.08,.08,1.4,-r+.04,.62,0,"#2a2b2d")),K.push(En(.02,.11,.52,-r-.03,.72,0,"#f1f1ec"))}else{let $=n.noseH,ut=x(-r+.02)-.07,wt="#f1f1ec";if(n.lamp==="bar"){Et(.08,.035,a*1.55,r-.06,$-.035,0,"#f3f6f8",Wt);for(let rt of[1,-1])Et(.1,.07,a*.3,r-.02,$-.2,rt*a*.6,"#dfe5e9",Wt)}else for(let rt of[1,-1])Et(.16,.09,a*.42,r-.07,$-.07,rt*a*.58,"#e3e8eb",Wt);let st=$-i-.34;if(K.push(En(.06,st,a*n.grille,r-.02,i+.2+st/2,0,"#17181a")),K.push(En(.05,.08,a*1.25,r-.012,i+.18,0,"#202124")),K.push(En(.02,.11,.52,r+.016,i+.29,0,wt)),n.tail==="bar"){Et(.06,.04,a*1.6,-r+.02,ut,0,"#a3141b",et);for(let rt of[1,-1])Et(.08,.08,a*.34,-r+.03,ut-.03,rt*a*.6,"#8f1218",et)}else if(n.tail==="vert")for(let rt of[1,-1])Et(.09,.3,.13,-r+.04,ut-.12,rt*a*.78,"#9a161c",et);else for(let rt of[1,-1])Et(.1,.1,a*.4,-r+.04,ut-.02,rt*a*.6,"#9a161c",et);if(K.push(En(.02,.11,.52,-r-.016,(i+.16+ut)/2-.04,0,wt)),K.push(En(.05,.07,a*1.45,-r+.008,i+.205,0,"#232427")),n.clad){for(let Ot of n.axles)for(let Qt of[1,-1]){let ee=new Wo(l-.01,l+.06,12,1,0,Math.PI);Qt<0&&ee.rotateY(Math.PI),K.push(tl(ee.translate(Ot,o,Qt*(a+.006)),"#222326"))}let[rt,Xt]=n.axles;for(let Ot of[1,-1])K.push(En(rt-Xt-2*l,.14,.02,(rt+Xt)/2,i+.08,Ot*(a+.004),"#222326"))}if(n.rails){let rt=R((n.xw+n.xc)/2),Xt=n.xc+.3,Ot=n.xw-.35;for(let Qt of[1,-1])K.push(En(Ot-Xt,.05,.045,(Xt+Ot)/2,s+.018,Qt*(rt.wt-.1),"#2a2b2e"))}n.sign&&K.push(En(.24,.14,.52,-.3,s+.06,0,"#f2e6b3"))}return{body:jt(E),glass:jt(F),detail:jt(K),lamps:jt(ft),len:t}}var PE=Object.fromEntries(Object.entries(iu).map(([n,t])=>[n,zE(t)])),IE=Object.keys(PE);var p1={morning:[["#f0f1ef",30],["#aeb2b6",10],["#5b5f64",10],["#16171a",8],["#c63a2e",6],["#e3c24f",5],["#7fb8ad",5],["#d9cdb4",5],["#3f6aa0",5],["#e07a35",3]],carnival:[["#eef0ef",34],["#16171a",26],["#5b5f64",16],["#2b3c55",8],["#aeb2b6",8],["#6e5a48",4]],porter:[["#f1f2f0",70],["#3966a8",18],["#b3b7bb",8],["#2d3036",4]],taxi:[["#dc9a52",70],["#eef0ef",30]]};p1.ray=p1.morning;me();De();me();me();De();me();De();var eS={C:[192.5,-64],rIn:25.3,rOut:43.2,n:6,a0:9*Math.PI/180,a1:91*Math.PI/180,chan:50.6*Math.PI/180,chanW:2.5,cap:.35,blend:10,edge:4},nS={rIn:6.5,rOut:14.3,ring:16.6,n:6,a0:9*Math.PI/180,a1:96*Math.PI/180,pad:2.7,edge:2.5,cap:.4,lift:.22,rail:1.05};me();me();me();De();var M1=14.5,cS={building:"\uB300\uD559\uBCF8\uBD80",level:36.4-M1,foot:34.9-M1,floorUp:.15,top:[-154.1,-150.5],bot:[-153.1,-139],w:6.8,flights:[{v:1.6,n:6},{v:5.12,n:7},{v:10.24,n:3,wide:[-3.9,3.55]}],tread:.42,pots:[{v:.8,r:.45},{v:4.62,r:.42},{v:9.15,r:.62}],beds:{west:3,east:4.4,v0:-.5,v1:10.24},westBed:{x0:-189.2,xm:-186.6,x1:-184.1,z0:-177.5,z1:-152.5},footWalls:[{side:1,pts:[[-157.1,-138.9],[-157,-137.3],[-157.1,-135.7],[-157.45,-134.7],[-158.15,-134.1],[-159.25,-133.9],[-161.95,-133.8]]},{side:-1,pts:[[-149.6,-139.2],[-149.55,-138],[-149.25,-137.1],[-148.6,-135.8],[-147.9,-134.9],[-146.9,-134.35],[-143.6,-134.3]]}],railFoot:[[-156.95,-137.4],[-149.7,-138.2]],westSteps:{x0:-189.2,x1:-185,z0:-156.7,n:7},westStair:{pts:[[-185.95,-178.1],[-187,-191.55],[-187.9,-203.2]],w:2,at35:11.5},box:{x0:-188,x1:-133,z0:-178,z1:-133},stairCols:[-157.9,-149.8],eastSteps:[{pts:[[-133.9,-169.85],[-124.75,-170.6]],w:3.6},{pts:[[-133.6,-163.4],[-124.15,-164]],w:3}]};me();De();me();De();var wS={x:-180.85,z:-134.35,type:"twin",rot:Math.atan2(.94,.34)};var BE=[[-349.3,-39.3],[-342,-42.4],[-319.8,-53.9],[-314.9,-57.5],[-300,-64]],NE=(n,t,e)=>{for(let s=1;s<n.length;s++){let[o,i]=n[s-1],[r,a]=n[s],l=Math.hypot(r-o,a-i);if(t<=l||s===n.length-1){let c=(r-o)/l,h=(a-i)/l;return[o+c*t+h*e,i+h*t-c*e]}t-=l}};var bS=[3,10,17,24,31,38,45,52].map(n=>NE(BE,n,1.4));var P0={x:-88.2,z0:-84.9,groups:[2,1,2,1],pair:.64,gap:2.2,rot:Math.PI/2,stones:[-96,-81.3]},TS=P0.groups.reduce((n,t,e)=>{let s=n.length?n[n.length-1]-(P0.gap+.62):P0.z0;for(let o=0;o<t;o++)o&&(s-=P0.pair),n.push(s);return n},[]);var vS={x:5,z:-133,rot:Math.PI/3};me();De();me();De();var DE="#5c391c";var _S=new pe({color:DE,side:wn});var AS=new Gt({vertexColors:!0,roughness:.8,side:He});var zr=[26.55,-59.48],L0=[28.33,-96],E1=Math.hypot(L0[0]-zr[0],L0[1]-zr[1]),k0=[(L0[0]-zr[0])/E1,(L0[1]-zr[1])/E1],y1=[-k0[1],k0[0]],au=(n,t)=>[zr[0]+k0[0]*n+y1[0]*t,zr[1]+k0[1]*n+y1[1]*t],Co={depth:5.5,tower:30.8,piers:[.65,6.65,12.65,18.65,24.65],pw:1.2,door:22.45,ramp:[19.25,21.05,5.6],tread:.34,statue:[17.4,-2],liftFloors:2,fh:3.5},Pr=[79.27,-93.37],B0=[77.45,-56.97],w1=Math.hypot(B0[0]-Pr[0],B0[1]-Pr[1]),N0=[(B0[0]-Pr[0])/w1,(B0[1]-Pr[1])/w1],b1=[N0[1],-N0[0]],FE=(n,t)=>[Pr[0]+N0[0]*n+b1[0]*t,Pr[1]+N0[1]*n+b1[1]*t],lu={s0:13.8,s1:27,d:6,h:.28},I0=(n,t,e,s,o)=>[n(t,s),n(e,s),n(e,o),n(t,o)];var GE=[I0(au,-.5,Co.tower,-1,Co.depth),I0(au,Co.ramp[0]-.4,Co.ramp[1]+.4,-Co.ramp[2]-.5,0),I0(au,Co.statue[0]-1.4,Co.statue[0]+1.4,Co.statue[1]-1.4,Co.statue[1]+1.4),I0(FE,lu.s0-.3,lu.s1+.3,0,lu.d+.6)];me();De();var OE=[{at:[-29.6,-26],dir:[0,1],tiers:4},{at:[-29.6,3],dir:[0,1],tiers:4},{at:[-7.8,-6],dir:[0,1],tiers:3},{at:[-355.6,-13],dir:[.6,.8],tiers:4,color:"#2f5fa8",keep:!0}],UE=OE.filter(n=>n.keep).map(({at:[n,t],dir:[e,s]})=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([o,i])=>[n+e*3.1*o-s*.6*i,t+s*3.1*o+e*.6*i]));me();De();me();De();var il=n=>n*Math.PI/180;function un(n,t){let e=Math.cos(il(t)),s=Math.sin(il(t));return{F:(i,r)=>[+(n[0]+e*i-s*r).toFixed(2),+(n[1]+s*i+e*r).toFixed(2)],U:[e,s],V:[-s,e]}}function ne(n,t,e,s,o,i,r){let a=l=>{let c=l[1]==="u"?n.U:n.V,h=l[0]==="-"?-1:1;return[c[0]*h,c[1]*h]};return{o:n.F(t,e),u:a("+"+s),n:a(o),count:i,...r?{w:r}:{}}}var Ir=un([-132,-103],4.3),bs=un([-106,38],1.5),Fn=un([70.2,-6.2],24.9),Us=un([38,-34],1.5),zi=un([38,-208],-2.6),nl=un([-24,-170],-2.6),D0=un([-184,-170],-1.7),F0=un([103.3,-191.2],-3.5),cu=un([32,50.4],3.5),sl=un([-56.5,-219.45],-1),G0=un([-124.1,-243.5],-5.6),VE=un([-238.9,-584.65],90),WE=un([-246,-581.6],90),T1=un([-242.6,-574.6],0),Tn=un([-662,-552],-60),Zo=un([-595.7,-520.3],-55.2),ol=un([-567.9,-571.5],33.2),hu=un([-1052.9,-690.1],-25.4),O0=un([-1154,74.9],-43.2),Ts=un([-995.3,420.1],-56.6),vs=un([285,-742],-18.5),U0=un([-224.75,-787.5],-6.6),XE=un([-219.5,-777.9],-4.8),Vs=un([376.25,-523.1],-16.6),W0=un([369,-446.2],64.4);function V0(n,t,e,s,o,i,r=45,a=2.5){let l=il(r),c=s==="+v"?1:-1,h=o*Math.cos(l),f=c*Math.sin(l);return{o:n.F(t,e),u:n.U,n:[n.U[0]*h+n.V[0]*f,n.U[1]*h+n.V[1]*f],count:i,w:a/Math.sin(l)}}function os(n,t,e,s,o,i,r="u"){let a=ne(n,t,e,r,s,1);return{o:a.o,u:a.u,n:a.n,w:o,hatch:i}}var QS=[{name:"\uAC74\uC124\uACF5\uD559\uAD00 \uB3D9\uCABD",near:[-114,-82],rows:[ne(Ir,8,6.4,"v","-u",10),ne(Ir,15,6,"v","+u",17),ne(Ir,25,6,"v","-u",17),ne(Ir,31,-12.5,"v","+u",24)],moves:[{from:[-121.3,-98.1],to:Ir.F(11.5,4)},{from:[-125.6,-51.5],to:Ir.F(11.5,50.9)}],lower:[[-130,-100,-125,-95],[-125,-100,-125,-95],[-130,-95,-125,-95],[-130,-90,-125,-90],[-130,-85,-125,-85],[-130,-80,-125,-80],[-130,-75,-125,-75],[-130,-70,-125,-70],[-130,-65,-125,-65]],raise:[-100,-95,-90,-85,-80,-75,-70,-65,-60,-55].map(n=>[-95,n,-100,n,99]),plane:[[-129,-95,17.6],[-94,-95,16.55],[-129,-50,17.6]]},{name:"\uC790\uC5F0\uACFC\uD559\uAD00 \uB3D9\uCABD",near:[-90,50],pts:[bs.F(4,-2),bs.F(35.6,-2),bs.F(35.6,19.8),bs.F(4,19.8)],rows:[ne(bs,9.2,1,"v","-u",5),ne(bs,14.4,-.5,"v","+u",6),ne(bs,24.6,-.5,"v","-u",6),ne(bs,30.3,-.5,"v","+u",7)],aisle:{ends:[[-78,31.7],[-94.1,30.5]],pts:[[-78,31.7],bs.F(27.6,-1),bs.F(27.6,17),bs.F(11.8,17),bs.F(11.8,-1),[-94.1,30.5]]}},{name:"\uB300\uAC15\uB2F9 \uB3D9\uCABD",near:[58,5],pts:[Us.F(.3,2.3),Us.F(30.5,2.3),Fn.F(5.6,-12),Fn.F(5.6,45),Fn.F(-5.3,50.5),Fn.F(-9.8,50),Fn.F(-9.8,39),Fn.F(-5.3,39),Fn.F(-5.3,15.2),Fn.F(-10.6,15.2),Fn.F(-10.6,-1.6),Fn.F(-5.3,-1.6),Fn.F(-5.3,-6),Us.F(29,15),Us.F(22.5,15),Us.F(22.5,19.8),Us.F(.3,19.8)],rows:[ne(Fn,.2,-11.5,"v","+u",14),ne(Fn,.2,27.3,"v","+u",6),ne(Fn,-4.6,-.3,"v","-u",6),ne(Fn,-4.4,39.5,"v","-u",4),ne(Us,1.8,9.3,"u","-v",9),ne(Us,2.3,14.6,"u","+v",8)],marks:[os(Us,24.3,9.3,"-v",2.3,1.2),os(Fn,.2,23.5,"+u",2.5,1.3,"v")],moves:[{from:[70.2,-6.2],to:Fn.F(-2.4,0)},{from:[40.8,-24.8],to:Us.F(2,12)},{from:[63.2,-23.7],to:Us.F(25.5,12)}],insert:[{after:[47.2,43.4],before:[70.2,-6.2],pt:Fn.F(-2.5,47)}],raise:[[55,-5,60,-5,14.78],[55,0,60,0,14.78],[55,5,60,5,14.78]]},{name:"\uBC30\uBD09\uAD00 \uB3D9\uCABD",near:[45,-175],rows:[ne(zi,8.7,14.5,"v","-u",12),ne(zi,11.2,10.7,"v","+u",2),ne(zi,15.4,26.5,"v","+u",9),ne(zi,25,25.5,"u","+v",11),ne(nl,18.6,12,"u","-v",6,2.32),ne(nl,50.9,11.2,"u","-v",6),ne(nl,5.5,16.9,"u","+v",9),ne(nl,47.6,16,"u","+v",12)],marks:[os(nl,46.6,11.2,"-v",2.6,1.7)],nudge:[{from:[8.2,-164.8],to:[9.3,-164.9]},{from:[8.5,-160.6],to:[9.6,-160.65]}],moves:[{from:[60.9,-183.1],to:zi.F(21.75,22.7)},{from:[87.8,-185.5],to:zi.F(48.73,22.7)}],insert:[{after:[44.3,-198.3],before:[50.6,-184.3],pt:zi.F(8.6,15)}],lower:[[-20,-155,-15,-155]]},{name:"\uB300\uD559\uBCF8\uBD80 \uB0A8\uC11C\uCABD",near:[-174,-162],rows:[ne(D0,.4,5.2,"u","-v",5),ne(D0,5.4,11,"v","-u",2)],marks:[os(D0,12.9,5.2,"-v",2.25,.5),os(D0,15.65,5.2,"-v",2.25,.5)]},{name:"\uAD11\uC7A5 \uB0A8\uCABD \uC21C\uD658\uB85C \uBD81\uCABD \uAC00",near:[-40,31.5],add:!0,pts:[[-63,28.85],[-50,29.7],[-33.8,30.65],[-25,30.65],[-20,33],[-16.8,34.6],[-16.8,37.4],[-29.4,35.6],[-50,33.9],[-63,32.9]],rows:[]},{name:"\uBC84\uC2A4 \uCC28\uACE0\uC9C0",near:[-355,0],rows:[],pts:[[-365.3,-3.5],[-364.9,-8],[-361,-8],[-361.2,-4.3],[-359.4,-1.8],[-358.7,-1.3],[-345.1,-1.2],[-345.2,9.7],[-353.3,9.7],[-353.3,14.2],[-383.9,14.2],[-383.9,-1.8],[-367.2,-1.8]],aisle:{ends:[[-359.3,-24.8],[-358.8,8.4]],pts:[[-359.3,-24.8],[-362.6,-19],[-362.6,-4.5],[-361.2,1]]}},{name:"\uAC74\uC124\uACF5\uD559\uAD00 \uB0A8\uCABD (\uBCC4\uAD00 \uC790\uB9AC)",near:[-150.6,-21.3],drop:!0},{name:"\uC2DC\uB300\uC778\uC7AC\uAD00 \uB0A8\uCABD",near:[110,-194],add:!0,pts:[F0.F(-3.9,-5.3),F0.F(17.9,-5.3),[120.3,-199.45],[127.06,-200.04],[129.7,-199.9],[130.3,-189.6],[121.6,-189.6],[104.2,-190.2],[101.3,-191.5],[99.4,-192.5]],rows:[ne(F0,0,0,"u","-v",7)],marks:[os(F0,-3.8,0,"-v",2.4,1.4)],lower:[100,105,110,115,120,125].map(n=>[n,-195,n,-190])},{name:"\uC790\uC5F0\uACFC\uD559\uAD00 \uB3D9\uCABD \uD1B5\uB85C",near:[34,58],add:!0,pts:[[31.3,50],cu.F(5,-.4),cu.F(5,15.8),[31.1,66]],rows:[ne(cu,0,0,"v","+u",6,2.6)]},{name:"\uCC3D\uC758\uD601\uC2E0\uAD00 \uC11C\uCABD \uD2C8",near:[-53,-212],add:!0,pts:[[-61.9,-220.7],[-44.6,-221],sl.F(11.9,14.4),sl.F(11.9,18),sl.F(-5.2,18),[-62.1,-212.4],[-62,-216]],rows:[ne(sl,0,2.5,"v","-u",6),ne(sl,6.75,-.8,"v","+u",6)],plane:[[-60.1,-210.2,20.5],[-41.5,-208.5,20.5],[-53,-221,20.6]]},{name:"\uD718\uACBD\uCD08 \uCC28\uC591 \uC8FC\uCC28\uC7A5",near:[-110,-240],rows:[ne(G0,-7.3,-.8,"u","-v",20,2.48),ne(G0,-7.1,6.8,"u","+v",19,2.48)],nudge:[{from:[-84,-256],to:[-82,-256.2]}],aisle:{ends:[[-135.1,-237.9],[-82.6,-242.1]],pts:[[-135.1,-237.9],G0.F(-6,2.7),G0.F(41.5,2.7)]}},{name:"\uB3D9\uCABD \uB9C8\uB2F9 \uC8FC\uCC28\uC7A5",near:[371.9,-414.7],pave:"concrete",rows:[{...ne(W0,8.5,5,"u","-v",20),fill:.2},{...ne(W0,9.5,17,"u","+v",9),fill:.75},{...ne(W0,43.5,17,"u","+v",6),fill:.75}],lower:[[365,-445,360,-445],[370,-445,360,-445],[370,-440,365,-440],[370,-435,365,-435],[375,-435,365,-435],[375,-430,370,-430],[375,-425,370,-425],[380,-425,370,-425],[380,-420,375,-420],[380,-415,375,-415],[385,-415,375,-415],[385,-410,380,-410],[385,-405,380,-405],[390,-405,380,-405],[390,-400,385,-400],[390,-395,385,-395],[395,-395,385,-395],[390,-390,385,-390],[395,-390,385,-390]],raise:[[355,-415,360,-415,99],[360,-410,365,-410,99],[360,-405,365,-405,99],[365,-400,370,-400,99],[365,-395,370,-395,99],[370,-390,375,-390,99],[370,-385,375,-385,99]]},{name:"\uBD81\uB3D9\uCABD \uD070 \uC8FC\uCC28\uC7A5",near:[307.7,-716.8],nudge:[{from:[318.4,-754.1],to:vs.F(37.5,-.9)},{from:[334.8,-723.9],to:vs.F(45.5,33)},{from:[323.7,-704],to:vs.F(30,48.5)},{from:[317.3,-688.4],to:vs.F(20.5,61)}],rows:[ne(vs,3.3,6.7,"u","+v",14),ne(vs,3.3,16.7,"u","-v",14),ne(vs,2.6,22.5,"u","+v",16),ne(vs,2.6,32.5,"u","-v",16),ne(vs,2.1,38.6,"u","+v",11),ne(vs,2.1,48.6,"u","-v",10),ne(vs,1.6,54.4,"u","+v",7),ne(vs,1.6,64.4,"u","-v",6)].map((n,t)=>({...n,fill:[.85,.7,.5,.75,.7,.4,.3,.65][t]}))},{name:"\uB9DD\uC6B0\uB85C \uB0A8\uCABD \uC791\uC740 \uB9C8\uB2F9",near:[-244,-580],pave:"concrete",rows:[{...ne(VE,0,0,"u","-v",4),fill:1},{...ne(WE,0,0,"u","+v",3,2.6),fill:1}]},{name:"\uB9DD\uC6B0\uB85C \uB0A8\uCABD \uB124\uBAA8 \uB9C8\uB2F9",near:[-235,-565],pave:"concrete",rows:[{...ne(T1,7.2,6.6,"u","-v",3),fill:1},{...ne(T1,1.65,12.1,"u","+v",5),fill:.8}]},{name:"\uCCAD\uB7C9\uACE0 \uC785\uAD6C \uAE38 \uC606 \uC8FC\uCC28\uC7A5",near:[-654,-575],pts:[Tn.F(45.4,-13.3),Tn.F(4,-20),Tn.F(-10.2,-20),Tn.F(-20.5,0),Tn.F(-23.5,8),Tn.F(-22,24),Tn.F(2,24),Tn.F(2,17.8),Tn.F(19,17.8),Tn.F(19,12.2),Tn.F(45.4,10.7)],marks:[0,1,2].map(n=>os(Tn,.6+3.3*n,12.6,"+v",3.3,0)),moves:[{from:[-663.9,-561.3],to:Tn.F(-3,4)},{from:[-664.7,-562.7],to:Tn.F(-3,-7)},{from:[-665.1,-564],to:Tn.F(2,-7)},{from:[-665,-565.2],to:Tn.F(10,-7)}],rows:[{...ne(Tn,5.5,-9.5,"u","-v",12),fill:.25},{...ne(Tn,3.5,-4.5,"u","+v",12),fill:.85},{...ne(Tn,.5,5.5,"u","-v",14),fill:.9},{...ne(Tn,40,-6.5,"v","+u",6),fill:1},{...ne(Tn,10.5,12.6,"u","+v",3),fill:1}]},{name:"\uC655\uC0B0\uB85C \uC11C\uCABD \uB0A8\uCABD \uCF58\uD06C\uB9AC\uD2B8 \uC8FC\uCC28\uC7A5",near:[-582,-525],pave:"concrete",nudge:[{from:[-595.7,-520.3],to:Zo.F(-2.8,0)},{from:[-582.2,-511.1],to:Zo.F(-2.8,16.3)},{from:[-582.6,-539.3],to:Zo.F(27.3,0)},{from:[-569.2,-530.1],to:Zo.F(27.3,16.2)}],marks:[os(Zo,-2.1,5,"-v",2.3,1.2),os(Zo,1.4,5,"-v",2.3,1.2)],rows:[{...ne(Zo,4.9,5,"u","-v",7),fill:.85},{...ne(Zo,-2.1,10.5,"u","+v",11,2.6),fill:.65}]},{name:"\uC655\uC0B0\uB85C \uC11C\uCABD \uBD81\uCABD \uCF58\uD06C\uB9AC\uD2B8 \uC8FC\uCC28\uC7A5",near:[-563,-557],pave:"concrete",nudge:[{from:[-548.2,-558.6],to:ol.F(26.8,0)},{from:[-558.4,-543.2],to:ol.F(26.8,20.2)},{from:[-578.1,-556],to:ol.F(0,20.2)}],rows:[{...ne(ol,.9,5.6,"u","-v",10,2.55),fill:.8},{...ne(ol,5.6,15,"u","+v",8,2.6),fill:.6}]},{name:"\uC11C\uCABD \uD759 \uBE48\uD130",near:[-955,-280],dirt:!0},{name:"\uBC84\uC2A4 \uCC28\uACE0 \uC606 \uB760 \uC8FC\uCC28\uC7A5",near:[-1032,-697],nudge:[{from:[-1052.9,-690.1],to:hu.F(0,-1.2)},{from:[-1013.7,-708.7],to:hu.F(43.4,-1.2)}],rows:[{...ne(hu,5.2,4.2,"u","-v",15),fill:1}]},{name:"\uCD08\uB85D \uC9C0\uBD95 \uAC74\uBB3C \uC606 \uBE48 \uC8FC\uCC28\uC7A5",near:[-1118,67],nudge:[{from:[-1128.5,100.4],to:O0.F(1.1,40.3)},{from:[-1083.2,60.1],to:O0.F(61.7,40.3)}],marks:[os(O0,57.3,35.3,"+v",3.2,0)],rows:[{...ne(O0,2.3,35.3,"u","+v",24,2.29),fill:.15}]},{name:"\uCC28\uB7C9\uAE30\uC9C0 \uC606 \uB760 \uC8FC\uCC28\uC7A5",near:[-940,340],nudge:[{from:[-995.3,420.1],to:Ts.F(2.5,-1.5)},{from:[-985.4,426.8],to:Ts.F(2.5,15.3)},{from:[-902.3,304.8],to:Ts.F(147.4,15.3)},{from:[-883.8,273.9],to:Ts.F(183.4,15.3)},{from:[-893.9,266.1],to:Ts.F(184.4,-2.6)}],marks:[os(Ts,9,-.6,"-u",3.3,.9,"v"),os(Ts,9,3.6,"-u",3.3,.9,"v"),os(Ts,9,7.8,"-u",3.3,.9,"v")],rows:[{...V0(Ts,17,4.5,"+v",-1,25),fill:.85},{...V0(Ts,118.5,4.5,"+v",-1,16),fill:.85},{...V0(Ts,14.5,12.4,"-v",1,24),fill:.7},{...V0(Ts,108,12.4,"-v",1,19),fill:.85}]},{name:"\uD68C\uAE30\uC5ED \uB0A8\uCABD \uB9C8\uB2F9",near:[-40,-727],rows:[],pave:"concrete"},{name:"\uB9DD\uC6B0\uB85C \uB0A8\uCABD \uD3C9\uBA74 \uC8FC\uCC28\uC7A5",near:[-210,-785],add:!0,pts:[[-230.5,-799.5],[-190.3,-799.5],[-190.3,-776.3],[-202.3,-772.3],[-222.7,-769.7],[-230.5,-770.6]],marks:[os(U0,0,5,"-v",3,.5),os(U0,3.5,5,"-v",3,.5)],rows:[{...ne(U0,0,-5,"u","+v",11),fill:.65},{...ne(U0,7,5,"u","-v",9),fill:.9},{...ne(XE,0,0,"u","+v",11),fill:.75}]},{name:"\uC0BC\uC721\uC11C\uC6B8\uBCD1\uC6D0 \uB0A8\uCABD \uB9C8\uB2F9 \uC8FC\uCC28\uC7A5",near:[400,-505],add:!0,pave:"concrete",pts:[Vs.F(-9.3,-11),Vs.F(52.5,-11),Vs.F(52.5,64),Vs.F(-9.3,64)],rows:[{...ne(Vs,-.75,-1.5,"u","+v",18),fill:.6},{...ne(Vs,14.25,15,"u","+v",8),fill:.5},{...ne(Vs,-4.3,8.5,"v","-u",11),fill:.45},{...ne(Vs,47.5,14,"v","+u",12),fill:.35},{...ne(Vs,-1.75,40,"u","+v",16),fill:0},{...ne(Vs,-1.75,57,"u","+v",16),fill:0}]},{name:"\uC0BC\uC721\uC11C\uC6B8\uBCD1\uC6D0 \uB2E8\uC9C0 \uAC00\uC6B4\uB370 \uC8FC\uCC28\uC7A5",near:[400,-636],add:!0,rows:[],pts:[[387.6,-650.9],[400,-646.2],[410,-643.4],[416.5,-643.2],[416.6,-631],[414.4,-626.5],[410,-621.6],[396.2,-623.2],[396.3,-626.6],[390.4,-627.1],[389.8,-623.6],[378.6,-625.1],[378.4,-630.2],[385.8,-629.6],[387.9,-645],[387.4,-649]]}],YE=[[3,.95],[13,1],[27,1.25],[50.5,1.05],[57.5,.95]].map(([n,t])=>{let[e,s]=W0.F(n,-2.5);return{sp:"cherry",x:e,z:s,s:t}}),qE=[[12,9.6,73.4],[19.5,9.6,73.4],[25.3,9.6,73.4],[8.5,22.2,73.4],[8.5,25.2,73.4],[30,31.5,163.4],[30,42.5,163.4],[-.5,59.5,163.4],[17.5,59.5,163.4],[30,59.5,163.4]],jE=[[393,-646.4,165],[398.6,-645,200],[392.6,-641.2,180],[403.5,-642.5,180],[401.8,-637.3,165],[397.6,-631.2,180],[400.1,-630.2,180],[402.5,-627.5,180],[386,-626.8,90],[414,-638.7,270],[414,-636.2,270],[414,-633.8,270],[414,-631.4,270]],$E=[[-45.2,-751.9,15],[-42.5,-753.8,15],[-39.4,-755.7,15],[-36.4,-754,15],[-27.6,-719.3,90],[-28.6,-711.7,90],...qE.map(([n,t,e])=>[...Vs.F(n,t),e]),...jE].map(([n,t,e])=>{let s=Math.sin(il(e)),o=-Math.cos(il(e));return{x:n,z:t,ax:-o,az:s,nx:s,nz:o,fill:1}});var KE=[[-541.6,10.7],[-545.7,17],[-550.1,22.9],[-612.8,119.8],[-626.5,142],[-632.2,149.3],[-637.2,157.3],[-641.7,164.7],[-646.8,173],[-651.9,181],[-656.5,186.8],[-661.8,195],[-667,203.2],[-671.8,210.7],[-675.8,217.1],[-692.7,243.2],[-707.7,266.5]],ZE=[[-537.7,-32.2],[-555.5,-3.8],[-560.8,5.3],[-565.1,11.9],[-570.1,19.6],[-577.4,30.9],[-581.4,36.9],[-586.8,45.1],[-592.1,52.9],[-600.9,66.4],[-618.4,92.8],[-624,100.3],[-628.6,106.4],[-649,141.3],[-652.3,147],[-655.1,150.2],[-665.5,167.4],[-675,181.3],[-681,190.7],[-690.6,205.8],[-698.8,218.5],[-706.4,230.3],[-711,236.5]],JE=[[-445.9,-63.2],[-439.2,-61.6],[-432.9,-60],[-428.3,-58.5],[-421.3,-56.1],[-402.1,-50.1]],QE=[[-34.4,-688.1],[-48.7,-682.9],[-75.6,-673.3],[-86.5,-669.6],[-96.9,-666]],ty=[...KE.map(([n,t],e)=>({sp:"zelkova",x:n,z:t,s:.76+e%3*.04})),...ZE.map(([n,t],e)=>({sp:"zelkova",x:n,z:t,s:.52+e%3*.04})),...JE.map(([n,t],e)=>({sp:"zelkova",x:n,z:t,s:.56+e%3*.04})),...QE.map(([n,t],e)=>({sp:"zelkova",x:n,z:t,s:.6+e%3*.04}))];me();me();De();me();De();me();De();me();me();De();var ey=3.6,v1=1,S1=ey/Math.tan(Math.PI/6),ny=1.8,wR=v1+S1+ny;var bR=v1+S1+.6;me();me();me();De();var R1=3.6,fu=.1,PR=(R1*R1/4+fu*fu)/(2*fu);me();De();var sy=[{kind:"bars",pts:[[-142.48,-222.05],[-131.03,-222.25]]},{kind:"bars",pts:[[-13.98,-229.16],[-12.44,-229.21],[-5.38,-227.52],[2.17,-225.61],[20.68,-220.41],[29.26,-218.14],[39.23,-216.38],[39.97,-216.33]]},{kind:"parapet",pts:[[148.43,3.51],[148.39,5.84],[147.47,27.98]]},{kind:"parapet",pts:[[89.02,38.97],[98.3,39.13],[121.89,40.12],[128.93,40.49],[136.99,40.73]]},{kind:"rail",pts:[[182.71,-140.9],[186.92,-141.36],[193.09,-140.93],[195.47,-140.38]]},{kind:"rail",pts:[[202.04,-141.2],[208.5,-139.47],[227.99,-134.86]]},{kind:"wood",pts:[[172,-132.59],[178.36,-134.58],[182.58,-135.6],[186.67,-135.67],[191.08,-135.35],[194.66,-134.43]]},{kind:"wood",pts:[[198.18,-133.49],[201.97,-132.44]]}];var BR=sy.map(n=>({P:n.pts,x0:Math.min(...n.pts.map(t=>t[0])),x1:Math.max(...n.pts.map(t=>t[0])),z0:Math.min(...n.pts.map(t=>t[1])),z1:Math.max(...n.pts.map(t=>t[1]))}));var NR=new Re,DR=new H,FR=new H,GR=new H(0,1,0),OR=new H(1,0,0);me();De();var oy=[{at:[-366.5,-23.4],face:[.468,-.884],kind:"stand"},{at:[128.2,-226.2],face:[0,-1],kind:"wall"}],iy={stand:{w:2.5,h:2.1,d:.3},wall:{w:2.9,h:2,d:.45}},Jo=[-368.7,-24.5],ry=[...oy.map(({at:[n,t],kind:e})=>{let s=iy[e].w/2+.6;return[[n-s,t-s],[n+s,t-s],[n+s,t+s],[n-s,t+s]]}),[[Jo[0]-.6,Jo[1]-.6],[Jo[0]+.6,Jo[1]-.6],[Jo[0]+.6,Jo[1]+.6],[Jo[0]-.6,Jo[1]+.6]]];me();De();me();De();me();De();var lA={uGrass:{value:new H(1,1,1)},uSnow:{value:0}};function el(n,t,e){let s=!1;for(let o=0,i=e.length-1;o<e.length;i=o++){let r=e[o][0],a=e[o][1],l=e[i][0],c=e[i][1];a>t!=c>t&&n<(l-r)*(t-a)/(c-a)+r&&(s=!s)}return s}function _1(n,t,e){let s=1/0,o=0,i=0,r=0,a=0;for(let l=0,c=e.length-1;l<e.length;c=l++){let h=e[c][0],f=e[c][1],d=e[l][0]-h,u=e[l][1]-f,p=d*d+u*u||1e-9,x=((n-h)*d+(t-f)*u)/p;x=x<0?0:x>1?1:x;let m=h+d*x,g=f+u*x,w=(n-m)**2+(t-g)**2;w<s&&(s=w,o=m,i=g,r=u,a=-d)}return{d:Math.sqrt(s),x:o,z:i,nx:r,nz:a}}function A1(){let n=new de(1800,32,16),t=new ss({side:wn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ft("#4f8fd6")},horizon:{value:new Ft("#cfe3f5")},bottom:{value:new Ft("#9fb0bf")},sunDir:{value:new H(0,1,0)},sunColor:{value:new Ft("#fff2cc")},stars:{value:0},time:{value:0},cloud:{value:.45}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunColor; uniform float stars; uniform float time; uniform float cloud; varying vec3 vDir;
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
      }`}),e=new A(n,t);return e.renderOrder=-1,e.frustumCulled=!1,e}var cA=[[-223.6,-64.6],[-223.6,-58.2],[-223.6,-52]].map(([n,t])=>({x:n,z:t,ax:0,az:1,nx:0,nz:1})).concat([{x:-38.2,z:31.75,ax:.08,az:-1,nx:.997,nz:.079}]);var ay=[];for(let n=210.9;n<=218.3;n+=1.25)ay.push({sp:"forsythia",x:n,z:-66.3,s:.95},{sp:"forsythia",x:n+.6,z:-65,s:.85});me();function ly(n){let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d");e.clearRect(0,0,64,64),e.fillStyle=n,e.fillRect(0,0,64,64),e.strokeStyle="rgba(255,255,255,0.95)",e.lineWidth=9,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(14,44),e.lineTo(32,22),e.lineTo(50,44),e.stroke();let s=new ye(t);return s.wrapS=s.wrapT=Ve,s.colorSpace=oe,s}var uu={main:"rgba(255,196,40,0.42)",sub:"rgba(50,140,255,0.42)"},X0=class{constructor(t,e,s=uu.main,o=.16){this.world=e,this.lift=o,this.tex=ly(s),this.mat=new pe({map:this.tex,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,fog:!1}),this.mesh=new A(new Zt,this.mat),this.mesh.renderOrder=3,this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh)}set(t){if(!t||t.length<2){this.mesh.visible=!1;return}let e=1.1,s=[];for(let c=1;c<t.length;c++){let[h,f]=t[c-1],[d,u]=t[c],p=Math.hypot(d-h,u-f),x=Math.max(1,Math.ceil(p/1));for(let m=c===1?0:1;m<=x;m++)s.push([h+(d-h)*m/x,f+(u-f)*m/x])}let o=[],i=[],r=[],a=0;for(let c=0;c<s.length;c++){let h=s[Math.max(0,c-1)],f=s[Math.min(s.length-1,c+1)],d=f[0]-h[0],u=f[1]-h[1],p=Math.hypot(d,u)||1,x=-u/p*e/2,m=d/p*e/2;c>0&&(a+=Math.hypot(s[c][0]-s[c-1][0],s[c][1]-s[c-1][1]));let[g,w]=s[c],b=this.world.groundAt(g+x,w+m)+this.lift,M=this.world.groundAt(g-x,w-m)+this.lift;if(o.push(g+x,b,w+m,g-x,M,w-m),i.push(0,a/e,1,a/e),c>0){let T=(c-1)*2;r.push(T,T+2,T+1,T+1,T+2,T+3)}}let l=new Zt;l.setAttribute("position",new Nt(o,3)),l.setAttribute("uv",new Nt(i,2)),l.setIndex(r),this.mesh.geometry.dispose(),this.mesh.geometry=l,this.mesh.visible=!0}hide(){this.mesh.visible=!1}tick(t){this.tex.offset.y-=t*1.4}};me();De();var H1={trunk:0,primary:14,secondary:11,secondary_link:7,tertiary:9,residential:6,service:3.6,footway:2,path:1.6,steps:2,cycleway:2.4,busway:3.4,trunk_link:0};function ln(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}function ti(n,t,e){let s=!1;for(let o=0,i=e.length-1;o<e.length;i=o++){let[r,a]=e[o],[l,c]=e[i];a>t!=c>t&&n<(l-r)*(t-a)/(c-a)+r&&(s=!s)}return s}var q0=class{constructor(t){Object.assign(this,t),this.h=Float32Array.from(t.h),this.cuts=[]}raw(t,e){let{x0:s,z0:o,step:i,nx:r,nz:a,h:l}=this,c=Math.max(0,Math.min(r-1.001,(t-s)/i)),h=Math.max(0,Math.min(a-1.001,(e-o)/i)),f=Math.floor(c),d=Math.floor(h),u=c-f,p=h-d,x=l[d*r+f],m=l[d*r+f+1],g=l[(d+1)*r+f],w=l[(d+1)*r+f+1];return x*(1-u)*(1-p)+m*u*(1-p)+g*(1-u)*p+w*u*p}heightAt(t,e){let s=this.raw(t,e);for(let o of this.cuts){let i=Math.hypot(t-o.x,e-o.z);i<o.r&&(s=o.y+(s-o.y)*Math.min(1,Math.max(0,(i-o.r*.6)/(o.r*.4))))}return s}};function Qo(n,t,e,s=.04,o=1.5){let i=[];for(let f=0;f<n.length-1;f++){let[d,u]=n[f],[p,x]=n[f+1],m=Math.hypot(p-d,x-u),g=Math.max(1,Math.ceil(m/o));for(let w=f?1:0;w<=g;w++)i.push([d+(p-d)*w/g,u+(x-u)*w/g])}let r=[],a=[],l=[],c=0;for(let f=0;f<i.length;f++){let d=i[f],u=i[Math.max(0,f-1)],p=i[Math.min(i.length-1,f+1)],x=p[0]-u[0],m=p[1]-u[1],g=Math.hypot(x,m)||1;x/=g,m/=g,f&&(c+=Math.hypot(d[0]-i[f-1][0],d[1]-i[f-1][1]));let w=-m*t/2,b=x*t/2;for(let M of[-1,1]){let T=d[0]+w*M,S=d[1]+b*M;r.push(T,e.heightAt(T,S)+s,S),a.push(M<0?0:1,c/t)}if(f){let M=(f-1)*2;l.push(M,M+1,M+2,M+1,M+3,M+2)}}let h=new Zt;return h.setAttribute("position",new Nt(r,3)),h.setAttribute("uv",new Nt(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function cy(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=ln(3);t.fillStyle="#34373c",t.fillRect(0,0,128,256);for(let i=0;i<900;i++)t.fillStyle=`rgba(${e()<.5?"255,255,255":"0,0,0"},${.03+e()*.05})`,t.fillRect(e()*128,e()*256,1+e()*2,1+e()*2);t.fillStyle="rgba(214,222,234,.22)",t.fillRect(0,0,128,256);for(let i of[36,92]){let r=t.createLinearGradient(i-11,0,i+11,0);r.addColorStop(0,"rgba(28,30,34,0)"),r.addColorStop(.3,"rgba(28,30,34,.55)"),r.addColorStop(.7,"rgba(28,30,34,.55)"),r.addColorStop(1,"rgba(28,30,34,0)"),t.fillStyle=r,t.fillRect(i-11,0,22,256)}for(let i=0;i<140;i++)t.fillStyle=`rgba(236,241,248,${.08+e()*.18})`,t.fillRect(8+e()*112,e()*256,1+e()*2,2+e()*5);let s=t.createLinearGradient(0,0,128,0);s.addColorStop(0,"rgba(236,241,248,.98)"),s.addColorStop(.06,"rgba(228,234,244,.6)"),s.addColorStop(.12,"rgba(220,228,240,0)"),s.addColorStop(.88,"rgba(220,228,240,0)"),s.addColorStop(.94,"rgba(228,234,244,.6)"),s.addColorStop(1,"rgba(236,241,248,.98)"),t.fillStyle=s,t.fillRect(0,0,128,256);let o=new ye(n);return o.wrapS=o.wrapT=Ve,o.colorSpace=oe,o.anisotropy=4,o}function hy(){let n=document.createElement("canvas");n.width=128,n.height=128;let t=n.getContext("2d"),e=ln(5);t.fillStyle="#7c7f84",t.fillRect(0,0,128,128);for(let o=0;o<128;o+=16)for(let i=o/16%2?-12:0;i<128;i+=24){let r=110+e()*30;t.fillStyle=`rgb(${r},${r+2},${r+5})`,t.fillRect(i+1,o+1,22,14)}t.fillStyle="rgba(232,238,246,.35)";for(let o=0;o<50;o++)t.fillRect(e()*128,e()*128,3+e()*9,2+e()*5);let s=new ye(n);return s.wrapS=s.wrapT=Ve,s.colorSpace=oe,s}function z1(n,t){let e=new St;e.name="\uAE38";let s=new Gt({map:cy(),roughness:.55,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new Gt({map:hy(),roughness:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),i={a:[],p:[]};for(let l of n.roads){let c=H1[l.t];if(!c||l.bridge||l.layer&&+l.layer>0)continue;let f=["footway","path","steps","cycleway"].includes(l.t),d=Qo(l.pts,c,t,f?.06:.04+(14-c)*.002),u=d.attributes.uv;for(let p=0;p<u.count;p++)u.setY(p,u.getY(p)*.5);(f?i.p:i.a).push(d)}if(i.a.length){let l=new A(jt(i.a),s);l.receiveShadow=!0,e.add(l)}if(i.p.length){let l=new A(jt(i.p),o);l.receiveShadow=!0,e.add(l)}let r=[],a=[];for(let l of n.roads){let c=H1[l.t];if(!c||!(l.bridge||l.layer&&+l.layer>0))continue;let h=Qo(l.pts,c,{heightAt:(f,d)=>Math.max(t.heightAt(f,d)+7,7)},0);r.push(h);for(let f=0;f<l.pts.length;f+=2){let[d,u]=l.pts[f],p=t.heightAt(d,u);a.push(new X(1.4,8,1.4).translate(d,p+3,u))}}if(r.length){let l=new A(jt(r),new Gt({map:s.map,roughness:.6,side:He}));e.add(l),a.length&&e.add(new A(jt(a),new Gt({color:"#8d9096",roughness:.9})))}return e}var fy=3;function P1(n){let t=0;for(let e=0;e<n.length;e++){let s=n[e],o=n[(e+1)%n.length];t+=s[0]*o[1]-o[0]*s[1]}return t/2}function uy(n,t,e){let s=n.pts.slice();P1(s)>0&&s.reverse();let o=1/0,i=-1/0;for(let[S,E]of s){let R=t.heightAt(S,E);o=Math.min(o,R),i=Math.max(i,R)}let r=n.base??o+Math.min(.6,(i-o)*.35),a=o-1.5,l=n.floors,c=n.fh||fy,h=n.para??.7,f=r+l*c+h,d=eu,u=e.bay||3.4,p=[[a,r,oo.para[0]+.01,oo.para[0]+.05],[r,r+c,0,d]];for(let S=1;S<=l-2;S+=4){let E=Math.min(4,l-1-S);p.push([r+S*c,r+(S+E)*c,oo.typ[0],oo.typ[0]+E*d])}l>=2&&p.push([r+(l-1)*c,r+l*c,oo.top[0],oo.top[1]]),h>0&&p.push([r+l*c,f,oo.para[0],oo.para[1]]);let x=[],m=[],g=[],w=0;for(let S=0;S<s.length;S++){let[E,R]=s[S],[I,z]=s[(S+1)%s.length],B=Math.hypot(I-E,z-R);if(B<.05)continue;let F=w/u/4,G=(w+B)/u/4;w+=B;let L=(z-R)/B,U=-(I-E)/B;for(let[J,W,gt,q]of p){x.push(E,J,R,I,J,z,I,W,z,E,J,R,I,W,z,E,W,R),m.push(F,gt,G,gt,G,q,F,gt,G,q,F,q);for(let K=0;K<6;K++)g.push(-L,0,-U)}}let b=new Zt;b.setAttribute("position",new Nt(x,3)),b.setAttribute("normal",new Nt(g,3)),b.setAttribute("uv",new Nt(m,2));let M=new zn(s.map(([S,E])=>new vt(S,-E))),T=new Bs(M).rotateX(-Math.PI/2).translate(0,f-h*.85,0);return{wall:b,roof:T,top:f,base:r}}var C1=["villa","villaB","villaC","houseA","houseB"];function I1(n,t,e={}){let s=new St;s.name="\uAC74\uBB3C";let o={},i=[],r=[],a=ln(11);for(let h of n){if(h.skip)continue;let f=Math.abs(P1(h.pts));h.floors||=h.lv||(f>400?4:f>120?3:2);let d=h.spec||C1[Math.floor(a()*C1.length)],u={...Cr[d],...h.specOver||{}},p=uy(h,t,u);(o[d+(h.specOver?h.id:"")]||={spec:u,list:[]}).list.push(p.wall),i.push(p.roof),r.push({b:h,top:p.top,base:p.base})}let l=21;for(let{spec:h,list:f}of Object.values(o)){let d=nu(h,l++,1),u=new Gt({map:d.map,emissiveMap:d.em,emissive:new Ft("#ffd9a0"),emissiveIntensity:e.night??1.15,roughness:h.rough??.85,metalness:.02}),p=new A(jt(f),u);p.castShadow=p.receiveShadow=!0,s.add(p)}let c=new A(jt(i),new Gt({color:"#e8edf4",roughness:.9,side:He}));return c.receiveShadow=!0,s.add(c),{group:s,info:r}}function L1(n=9e3,t={x:70,y:32,z:70}){let e=new Zt,s=ln(99),o=new Float32Array(n*3),i=new Float32Array(n);for(let l=0;l<n;l++)o[l*3]=(s()-.5)*t.x,o[l*3+1]=s()*t.y,o[l*3+2]=(s()-.5)*t.z,i[l]=s();e.setAttribute("position",new _e(o,3)),e.setAttribute("seed",new _e(i,1));let r=new ss({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uCenter:{value:new H},uBox:{value:new H(t.x,t.y,t.z)},uSize:{value:1}},vertexShader:`attribute float seed; uniform float uT; uniform vec3 uCenter; uniform vec3 uBox; uniform float uSize; varying float vA;
      void main(){ vec3 p = position; float sp = 1.1 + seed * 0.9;
        p.y = mod(p.y - uT * sp, uBox.y);
        p.x += sin(uT * (0.6 + seed) + seed * 40.0) * 0.6 + uT * 0.35; p.z += cos(uT * (0.5 + seed * 0.7) + seed * 17.0) * 0.5;
        // \uCE74\uBA54\uB77C \uB458\uB808 \uC0C1\uC790 \uC548\uC5D0\uC11C \uB418\uD480\uC774
        p.x = uCenter.x + mod(p.x - uCenter.x + uBox.x * 0.5, uBox.x) - uBox.x * 0.5;
        p.z = uCenter.z + mod(p.z - uCenter.z + uBox.z * 0.5, uBox.z) - uBox.z * 0.5;
        p.y += uCenter.y - 8.0;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        float d = -mv.z; float dia = 0.018 + seed * 0.03;
        gl_PointSize = clamp(dia * uSize / d, 1.0, 36.0); vA = (0.45 + seed * 0.5) * smoothstep(0.8, 2.5, d); }`,fragmentShader:"varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.15, length(d)) * vA; gl_FragColor = vec4(0.96, 0.97, 1.0, a); }"}),a=new wo(e,r);return a.frustumCulled=!1,a.name="\uB208",a}var Y0=null;function dy(){if(Y0)return Y0;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.55)"),e.addColorStop(.45,"rgba(255,255,255,.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Y0=new ye(n),Y0}function j0(n,t=1,e=1){let s=new Zt,o=new Float32Array(n.length*3),i=new Float32Array(n.length*3),r=new Float32Array(n.length);n.forEach((c,h)=>{o.set(c.p,h*3);let f=new Ft(c.c);i.set([f.r,f.g,f.b],h*3),r[h]=c.ph??Math.random()}),s.setAttribute("position",new _e(o,3)),s.setAttribute("color",new _e(i,3)),s.setAttribute("ph",new _e(r,1));let a=new ss({transparent:!0,depthWrite:!1,blending:to,uniforms:{map:{value:dy()},uSize:{value:t},uT:{value:0},uOp:{value:e},uTw:{value:.25}},vertexShader:`attribute vec3 color; attribute float ph; uniform float uSize; uniform float uT; uniform float uTw; varying vec3 vC;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        float tw = 1.0 - uTw + uTw * (0.5 + 0.5 * sin(uT * 3.0 + ph * 37.0));
        vC = color * tw; gl_PointSize = min(uSize * 420.0 / -mv.z, 26.0); }`,fragmentShader:"uniform sampler2D map; uniform float uOp; varying vec3 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.a * uOp, 1.0); }"}),l=new wo(s,a);return l.frustumCulled=!1,l.renderOrder=5,l}me();De();me();De();var sn=(n,t={})=>new Gt({color:n,roughness:.8,...t}),rl=sn("#eef2f8",{roughness:.95}),Ce={warm:"#ffc46b",red:"#ff3b3b",green:"#3dff7a",gold:"#ffd84a",blue:"#4aa8ff",white:"#fff4dc"},k1=[Ce.red,Ce.gold,Ce.green,Ce.blue,Ce.warm];function Ws(n,t,{n:e=24,sag:s=.6,colors:o=[Ce.warm],wire:i="#1b1d20",bulb:r=.045}={}){let a=[];for(let d=0;d<=40;d++){let u=d/40;a.push(new H().lerpVectors(n,t,u).add(new H(0,-s*4*u*(1-u),0)))}let l=new St;l.add(new A(new cs(new On(a),40,.012,4),sn(i)));let c=[],h=new de(r,6,4),f={};for(let d=0;d<e;d++){let u=(d+.5)/e,p=new H().lerpVectors(n,t,u).add(new H(0,-s*4*u*(1-u)-.05,0)),x=o[d%o.length];(f[x]||=[]).push(h.clone().translate(p.x,p.y,p.z)),c.push({p:[p.x,p.y,p.z],c:x,ph:d*.37%1})}for(let[d,u]of Object.entries(f))l.add(new A(jt(u),new pe({color:new Ft(d).multiplyScalar(1.6)})));return{group:l,glows:c}}function ei(n=2.2,{lights:t=!0,snow:e=!0,seed:s=1}={}){let o=new St,i=ln(s),r=[],a=sn("#1f5a35",{roughness:.9}),l=sn("#5a3b26");o.add(new A(new Rt(n*.05,n*.06,n*.18,8).translate(0,n*.09,0),l));let c=4;for(let p=0;p<c;p++){let x=n*(.14+p*.19),m=n*(.36-p*.04),g=n*(.38-p*.075);o.add(new A(new an(g,m,14).translate(0,x+m/2,0),a)),e&&o.add(new A(new an(g*.72,m*.32,14).translate(0,x+m*.84,0),rl))}let h={"#c62828":[],"#e0b13a":[],"#d8dde6":[]},f=Object.keys(h);for(let p=0;p<26;p++){let x=n*(.2+i()*.68),m=n*.38*(1-(x/n-.14)/.95)*.92,g=i()*Math.PI*2;h[f[p%3]].push(new de(n*.025,8,6).translate(Math.cos(g)*m,x,Math.sin(g)*m))}for(let[p,x]of Object.entries(h))o.add(new A(jt(x),sn(p,{roughness:.3,metalness:.5})));let d=new zn;for(let p=0;p<10;p++){let x=Math.PI/2+p*Math.PI/5,m=p%2?n*.035:n*.085;d[p?"lineTo":"moveTo"](Math.cos(x)*m,Math.sin(x)*m)}let u=new Ls(d,{depth:n*.02,bevelEnabled:!1}).translate(0,0,-n*.01).translate(0,n*.98,0);if(o.add(new A(u,new pe({color:"#ffe27a"}))),r.push({p:[0,n*.98,0],c:"#ffe27a",ph:.1,big:!0}),t){let p=Math.round(36*n/2.2);for(let m=0;m<p;m++){let g=m/p,w=n*(.17+g*.76),b=n*.38*(1-g*.92)*.98+.02,M=g*Math.PI*2*5.5,T=k1[m%k1.length];r.push({p:[Math.cos(M)*b,w,Math.sin(M)*b],c:T,ph:i()})}let x={};for(let m of r.slice(1))(x[m.c]||=[]).push(new de(n*.012,5,4).translate(...m.p));for(let[m,g]of Object.entries(x))o.add(new A(jt(g),new pe({color:new Ft(m).multiplyScalar(1.5)})))}return{group:o,glows:r}}function $0(n=1){let t=new St,e=sn("#f4f6fa",{roughness:.95});t.add(new A(new de(.42*n,16,12).translate(0,.36*n,0),e)),t.add(new A(new de(.3*n,16,12).translate(0,.9*n,0),e)),t.add(new A(new de(.21*n,16,12).translate(0,1.3*n,0),e));let s=sn("#151515");for(let i of[-.07,.07])t.add(new A(new de(.025*n,6,4).translate(i*n,1.36*n,.19*n),s));for(let i of[.82,.95,1.06])t.add(new A(new de(.03*n,6,4).translate(0,i*n,.29*n*Math.cos((i-.9)*2)),s));t.add(new A(new an(.035*n,.2*n,8).rotateX(Math.PI/2).translate(0,1.29*n,.29*n),sn("#ee7a22"))),t.add(new A(new $e(.2*n,.05*n,6,16).rotateX(Math.PI/2).translate(0,1.13*n,0),sn("#c62828"))),t.add(new A(new X(.08*n,.32*n,.03*n).translate(.12*n,.98*n,.2*n),sn("#c62828"))),t.add(new A(new an(.17*n,.34*n,14).rotateZ(-.25).translate(.03*n,1.6*n,0),sn("#c62828"))),t.add(new A(new $e(.17*n,.04*n,6,16).rotateX(Math.PI/2).translate(0,1.46*n,0),e)),t.add(new A(new de(.05*n,8,6).translate(.12*n,1.76*n,0),e));let o=sn("#4a3220");return t.add(new A(new Rt(.015*n,.015*n,.5*n).rotateZ(1).translate(-.42*n,1*n,0),o)),t.add(new A(new Rt(.015*n,.015*n,.5*n).rotateZ(-.6).translate(.4*n,1.08*n,0),o)),t}function Pi(n=.32){let t=new St,e=[];t.add(new A(new $e(n,n*.28,8,24),sn("#1d5230",{roughness:.95})));let s=ln(4),o=[];for(let r=0;r<14;r++){let a=s()*Math.PI*2;o.push(new de(n*.07,6,4).translate(Math.cos(a)*n,Math.sin(a)*n,n*.22))}t.add(new A(jt(o),sn("#c62828",{roughness:.4})));let i=sn("#c4202a",{roughness:.5});t.add(new A(new de(n*.22,8,6).scale(1.3,.8,.5).translate(-n*.24,-n*.95,n*.2),i)),t.add(new A(new de(n*.22,8,6).scale(1.3,.8,.5).translate(n*.24,-n*.95,n*.2),i)),t.add(new A(new X(n*.12,n*.5,n*.06).translate(-n*.1,-n*1.25,n*.2).rotateZ(.1),i)),t.add(new A(new X(n*.12,n*.5,n*.06).translate(n*.1,-n*1.25,n*.2).rotateZ(-.1),i));for(let r=0;r<12;r++){let a=r/12*Math.PI*2;e.push({p:[Math.cos(a)*n,Math.sin(a)*n,n*.3],c:Ce.warm,ph:r/12})}return{group:t,glows:e}}function K0(n=.4,t=.3,e=.4,s="#b71c1c",o="#f2c75c"){let i=new St;i.add(new A(new X(n,t,e).translate(0,t/2,0),sn(s,{roughness:.6})));let r=sn(o,{roughness:.4,metalness:.3});return i.add(new A(new X(n+.01,t+.01,e*.14).translate(0,t/2,0),r)),i.add(new A(new X(n*.14,t+.01,e+.01).translate(0,t/2,0),r)),i.add(new A(new $e(n*.12,n*.035,6,12).translate(-n*.1,t+n*.08,0).rotateY(.3),r)),i.add(new A(new $e(n*.12,n*.035,6,12).translate(n*.1,t+n*.08,0).rotateY(-.3),r)),i}function B1(n,t,e,s=0,{lamp:o=!0}={}){let i=new St,r=9.5;i.add(new A(new Rt(.14,.2,r,10).translate(0,r/2,0),sn("#9a9ea4",{roughness:.9}))),i.add(new A(new X(1.6,.1,.1).translate(0,r-.6,0),sn("#5c6066"))),i.add(new A(new X(1.2,.1,.1).translate(0,r-1.4,0),sn("#5c6066"))),i.add(new A(new Rt(.28,.28,.8,10).translate(.42,r-2.6,0),sn("#7f868c",{metalness:.3}))),i.add(new A(new Rt(.2,.2,.06,10).translate(0,r+.02,0),rl));let a=null;return o&&(i.add(new A(new Rt(.035,.035,1.4,6).rotateZ(Math.PI/2).translate(0,6.2,0).translate(.7,0,0),sn("#55595e"))),i.add(new A(new X(.5,.12,.22).translate(1.4,6.12,0),sn("#3d4146"))),i.add(new A(new X(.44,.03,.18).translate(1.4,6.05,0),new pe({color:"#fff1d0"}))),a=new H(1.4,6,0)),i.position.set(n,t,e),i.rotation.y=s,i.updateMatrixWorld(!0),{group:i,lamp:a&&a.applyMatrix4(i.matrixWorld),top:new H(0,r-.6,0).applyMatrix4(i.matrixWorld),mid:new H(0,r-1.4,0).applyMatrix4(i.matrixWorld)}}function du(n,t,e=.5){let s=[];for(let o=0;o<=24;o++){let i=o/24;s.push(new H().lerpVectors(n,t,i).add(new H(0,-e*4*i*(1-i),0)))}return new A(new cs(new On(s),24,.018,4),sn("#111215"))}function N1(n,t,e=3){let s=document.createElement("canvas");s.width=256,s.height=128;let o=s.getContext("2d");o.fillStyle="#e9ecef",o.fillRect(0,0,256,128),o.fillStyle="#2e7d4f",o.fillRect(0,96,256,14),o.fillStyle="#c8cdd2";for(let f=0;f<256;f+=64)o.fillRect(f,0,3,128);o.fillStyle="#2e7d4f",o.font="bold 26px sans-serif",o.fillText("\uC548\uC804\uC81C\uC77C",70,60);let i=new ye(s);i.wrapS=Ve,i.colorSpace=oe;let r=[],a=[],l=[],c=0;for(let f=0;f<n.length;f++){let[d,u]=n[f];f&&(c+=Math.hypot(d-n[f-1][0],u-n[f-1][1]));let p=t.heightAt(d,u)-.2;if(r.push(d,p,u,d,p+e,u),a.push(c/6,0,c/6,1),f){let x=(f-1)*2;l.push(x,x+2,x+1,x+1,x+2,x+3)}}let h=new Zt;return h.setAttribute("position",new Nt(r,3)),h.setAttribute("uv",new Nt(a,2)),h.setIndex(l),h.computeVertexNormals(),new A(h,new Gt({map:i,roughness:.8,side:He}))}function D1(n="#2b3340"){let t=new St,e=sn(n,{roughness:.45,metalness:.3});t.add(new A(new X(1.8,.62,4.3).translate(0,.58,0),e)),t.add(new A(new X(1.6,.55,2.3).translate(0,1.15,-.15),sn("#1a2028",{roughness:.2,metalness:.4}))),t.add(new A(new X(1.62,.16,2.2).translate(0,1.5,-.15),rl)),t.add(new A(new X(1.7,.08,1).translate(0,.93,1.55),rl)),t.add(new A(new X(1.7,.08,.7).translate(0,.93,-1.75),rl));let s=sn("#141414");for(let[o,i]of[[-.82,1.35],[.82,1.35],[-.82,-1.35],[.82,-1.35]])t.add(new A(new Rt(.33,.33,.24,12).rotateZ(Math.PI/2).translate(o,.33,i),s));return t}function F1(n=3.2){let t=new St,e=new pe({color:new Ft("#ff2a2a").multiplyScalar(1.6)});t.add(new A(new X(.22,n,.22).translate(0,n/2,0),e)),t.add(new A(new X(n*.55,.22,.22).translate(0,n*.7,0),e)),t.add(new A(new Rt(.06,.06,1.2,6).translate(0,-.6,0),sn("#555")));let s=[];for(let o=0;o<=8;o++)s.push({p:[0,n*o/8,0],c:"#ff3030",ph:0});for(let o=-3;o<=3;o++)s.push({p:[o*n*.55/6,n*.7,0],c:"#ff3030",ph:0});return{group:t,glows:s}}function Lr(n,t,e={}){let s=[];for(let{obj:i,glows:r}of n){i.updateMatrixWorld(!0);for(let a of r){let l=new H(...a.p).applyMatrix4(i.matrixWorld);s.push({...a,p:[l.x,l.y,l.z]})}}let o=j0(s,t,e.opacity??1);return e.twinkle!==void 0&&(o.material.uniforms.uTw.value=e.twinkle),o}var O1=(n,t={})=>new Gt({color:n,roughness:.8,...t}),py=[Ce.red,Ce.gold,Ce.green,Ce.blue,Ce.warm];function G1(n){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+Math.hypot(n[s][0]-n[s-1][0],n[s][1]-n[s-1][1]));let e=t[t.length-1];return{L:e,at(s,o=0){s=Math.min(e,Math.max(0,s));let i=1;for(;i<t.length-1&&t[i]<s;)i++;let r=n[i-1],a=n[i],l=t[i]-t[i-1]||1,c=(s-t[i-1])/l,h=[(a[0]-r[0])/l,(a[1]-r[1])/l];return{x:r[0]+(a[0]-r[0])*c+h[1]*o,z:r[1]+(a[1]-r[1])*c-h[0]*o,yaw:Math.atan2(h[0],h[1])}}}}var Ii=null;function my(n=1){if(!Ii){let s=document.createElement("canvas");s.width=64,s.height=64;let o=s.getContext("2d");o.fillStyle="#f7f3ee",o.fillRect(0,0,64,64),o.fillStyle="#d0202a";for(let i=-2;i<4;i++)o.beginPath(),o.moveTo(i*32,0),o.lineTo(i*32+16,0),o.lineTo(i*32+48,64),o.lineTo(i*32+32,64),o.fill();Ii=new ye(s),Ii.colorSpace=oe,Ii.wrapS=Ii.wrapT=Ve,Ii.repeat.set(14,1)}let t=[new H(0,0,0),new H(0,n*.75,0)];for(let s=1;s<=8;s++){let o=Math.PI*s/8;t.push(new H(-n*.14+Math.cos(o)*n*.14,n*.75+Math.sin(o)*n*.14,0))}t.push(new H(-n*.28,n*.66,0));let e=new cs(new On(t,!1,"catmullrom",.2),48,n*.035,8);return new A(e,new Gt({map:Ii,roughness:.35,emissive:"#3a0a0a",emissiveIntensity:.4}))}var gy=[[[-.55,1],[-.4,1.2],[0,1.25],[.4,1.2],[.55,1.05],[.45,.85],[0,.8],[-.45,.85],[-.55,1]],[[.45,1.15],[.62,1.5],[.9,1.48],[.95,1.4],[.7,1.38]],[[.66,1.55],[.58,1.9]],[[.61,1.75],[.45,1.84]],[[.74,1.55],[.8,1.92]],[[.78,1.76],[.94,1.86]],[[.38,.85],[.42,0]],[[.24,.82],[.2,0]],[[-.36,.85],[-.33,0]],[[-.22,.82],[-.28,0]],[[-.55,1.05],[-.68,1.16]]];function xy(n=1,t="#fff1cf"){let e=new St,s=[],o=[];for(let r of gy){let a=r.length===2&&r[1][1]===0;for(let l of a?[0]:[-.1,.1])for(let c=1;c<r.length;c++){let[h,f]=r[c-1],[d,u]=r[c],p=Math.max(2,Math.ceil(Math.hypot(d-h,u-f)/.07));o.push(h*n,f*n,l*n,d*n,u*n,l*n);for(let x=0;x<p;x++)s.push({p:[(h+(d-h)*x/p)*n,(f+(u-f)*x/p)*n,l*n],c:t,ph:x*.13%1})}}let i=new Zt;return i.setAttribute("position",new Nt(o,3)),e.add(new Mr(i,new xi({color:new Ft(t).multiplyScalar(1.3)}))),{group:e,glows:s}}function My(n,t){let e=[],s=[],o=[];for(let{x:r,z:a,yaw:l}of n){let c=t.heightAt(r,a),h=(f,d,u,p)=>new X(f,d,u).rotateY(l).translate(r,c+p,a);e.push(h(.24,.04,.24,.02),h(.26,.05,.26,.36),new an(.17,.12,4).rotateY(l+Math.PI/4).translate(r,c+.44,a)),s.push(h(.18,.3,.18,.19)),o.push({p:[r,c+.2,a],c:"#ffc46b",ph:0})}let i=new St;return i.add(new A(jt(e),O1("#1f2226",{metalness:.5,roughness:.5}))),i.add(new A(jt(s),new pe({color:new Ft("#ffcf85").multiplyScalar(1.5)}))),{group:i,glows:o}}function Ey(n=6,t=1.1){let e=document.createElement("canvas");e.width=1024,e.height=Math.round(1024*t/n);let s=e.getContext("2d");s.fillStyle="#0f3d26",s.fillRect(0,0,e.width,e.height),s.strokeStyle="#f2c75c",s.lineWidth=8,s.strokeRect(14,14,e.width-28,e.height-28),s.fillStyle="#ffe08a",s.font="700 104px Cinzel, serif",s.letterSpacing="6px",s.textAlign="center",s.textBaseline="middle",s.fillText("MERRY CHRISTMAS",e.width/2,e.height/2+6);let o=new ye(e);return o.colorSpace=oe,new A(new ue(n,t),new pe({map:o}))}function U1(n,t,{road:e,alley:s,solids:o,hoard:i,skip:r=[]}){let a=[],l=[],c=ln(77),h=(b,M,T,S,E,R=0)=>{if(b.position.set(T,S,E),b.rotation.y=R,n.add(b),M){b.updateMatrixWorld(!0);for(let I of M){let z=new H(...I.p).applyMatrix4(b.matrixWorld);a.push({...I,p:[z.x,z.y,z.z]})}}},f=(b,M,T=.4)=>o.some(S=>ti(b,M,S.pts))||r.some(([S,E,R])=>Math.hypot(b-S,M-E)<R+T),d=G1(e),u=G1(s),p=[];for(let b=3;b<d.L-2;b+=8)for(let M of[1,-1]){let T=d.at(b+(M<0?4:0),M*3.9);if(f(T.x,T.z))continue;let S=t.heightAt(T.x,T.z);n.add(new A(new Rt(.05,.06,5.8,8).translate(T.x,S+2.9,T.z),O1("#2a2d31",{metalness:.5}))),p.push(new H(T.x,S+5.7,T.z))}for(let b=0;b<p.length-1;b++){let M=Ws(p[b],p[b+1],{n:26,sag:.55,colors:py});n.add(M.group),a.push(...M.glows)}let x=[];for(let b=1.5;b<d.L-1;b+=2.4)for(let M of[1,-1]){let T=d.at(b,M*3.4);f(T.x,T.z)||x.push(T)}for(let b=1;b<u.L-1.5;b+=2)for(let M of[1,-1]){let T=u.at(b,M*1.55);f(T.x,T.z,.25)||x.push(T)}let m=My(x,t);n.add(m.group),a.push(...m.glows);let g=0;for(let b=6;b<d.L-3;b+=5,g++){let M=g%2?-1:1,T=d.at(b,M*(5.2+c()*.8));if(f(T.x,T.z,1.2))continue;let S=2+c()*.9,E=ei(S,{seed:40+g});h(E.group,E.glows,T.x,t.heightAt(T.x,T.z),T.z,c()*6);let R=new en("#ffb070",6,7,2);R.position.set(T.x,t.heightAt(T.x,T.z)+S*.6,T.z),n.add(R);for(let I=0;I<3;I++){let z=[["#b71c1c","#f2c75c"],["#1b5e20","#e8e2d0"],["#1a3d7a","#e0b13a"],["#f2efe8","#c62828"]][(g+I)%4],B=.3+c()*.25,F=K0(B,B*(.6+c()*.5),B,z[0],z[1]),G=d.at(b+(I-1)*.55,M*(4.3+c()*.3));h(F,null,G.x,t.heightAt(G.x,G.z),G.z,c()*3)}}for(let b=2.7;b<d.L-1;b+=4.8)for(let M of[1,-1]){let T=d.at(b,M*3.55);f(T.x,T.z)||h(my(.95),null,T.x,t.heightAt(T.x,T.z),T.z,T.yaw+(M>0?0:Math.PI))}for(let[b,M,T,S]of[[11,8.5,1.15,.5],[13.5,9.6,.95,-.4],[22,-7.2,1.1,2.6]]){let E=d.at(b,M);if(f(E.x,E.z,1))continue;let R=xy(T);h(R.group,null,E.x,t.heightAt(E.x,E.z),E.z,E.yaw+S),R.group.updateMatrixWorld(!0);for(let I of R.glows){let z=new H(...I.p).applyMatrix4(R.group.matrixWorld);l.push({...I,p:[z.x,z.y,z.z]})}}for(let[b,M]of[[17,6.6],[27,-5.8]]){let T=d.at(b,M);f(T.x,T.z,1)||h($0(.9+c()*.2),null,T.x,t.heightAt(T.x,T.z),T.z,T.yaw+Math.PI*.8)}{let[b,M]=i,T=Math.hypot(M[0]-b[0],M[1]-b[1]),S=[(M[0]-b[0])/T,(M[1]-b[1])/T],E=[-S[1],S[0]],R=(G,L,U=.12)=>new H(b[0]+S[0]*G+E[0]*U,t.heightAt(b[0]+S[0]*G,b[1]+S[1]*G)+L,b[1]+S[1]*G+E[1]*U),I=Math.atan2(E[0],E[1]);for(let G=0;G<T-3;G+=3){let L=Ws(R(G,3),R(G+3,3),{n:12,sag:.35,colors:[Ce.red,Ce.green,Ce.gold]});n.add(L.group),a.push(...L.glows)}for(let G=2;G<T;G+=4){let L=Pi(.42),U=R(G,1.9,.14);h(L.group,L.glows,U.x,U.y,U.z,I)}let z=Ey(6.4,1.15),B=R(T*.55,2.2,.16);h(z,null,B.x,B.y,B.z,I);let F=new en("#ffe1a0",10,9,2);F.position.copy(B).add(new H(E[0]*1.5,.8,E[1]*1.5)),n.add(F)}let w=(b,M,T)=>{for(let S=0;S<=d.L;S+=2){let E=d.at(S);if(Math.hypot(E.x-b,E.z-M)<T)return E}for(let S=0;S<=u.L;S+=1){let E=u.at(S);if(Math.hypot(E.x-b,E.z-M)<T)return E}return null};for(let b of o){let M=b.pts.reduce((T,S)=>[T[0]+S[0]/b.pts.length,T[1]+S[1]/b.pts.length],[0,0]);for(let T=0;T<b.pts.length;T++){let S=b.pts[T],E=b.pts[(T+1)%b.pts.length],R=Math.hypot(E[0]-S[0],E[1]-S[1]);if(R<2)continue;let I=[(S[0]+E[0])/2,(S[1]+E[1])/2],z=[(E[1]-S[1])/R,-(E[0]-S[0])/R];z[0]*(I[0]-M[0])+z[1]*(I[1]-M[1])<0&&(z=[-z[0],-z[1]]);let B=w(I[0],I[1],16);if(!B||z[0]*(B.x-I[0])+z[1]*(B.z-I[1])<=0)continue;let F=b.top-.02,G=c()<.5?"#eaf4ff":"#fff1d6";for(let L=.15;L<R-.1;L+=.22){let U=S[0]+(E[0]-S[0])*L/R+z[0]*.08,J=S[1]+(E[1]-S[1])*L/R+z[1]*.08;l.push({p:[U,F,J],c:G,ph:c()});let W=1+Math.floor(c()*3);for(let gt=1;gt<=W;gt++)l.push({p:[U,F-gt*.14,J],c:G,ph:c()})}}}for(let b of[3,9,15])for(let M of[1,-1]){let T=u.at(b,M*1.5);for(let S=1.5;S<4;S+=.1){let E=u.at(b,M*S);if(o.some(R=>ti(E.x,E.z,R.pts))){let R=u.at(b,M*(S-.06)),I=Pi(.3);h(I.group,I.glows,R.x,t.heightAt(R.x,R.z)+2,R.z,T.yaw+(M>0?Math.PI/2:-Math.PI/2));break}}}for(let[b,M]of[[1.2,1],[1.2,-1]]){let T=u.at(b,M*2.2);if(f(T.x,T.z,.8))continue;let S=ei(1.6,{seed:90+M});h(S.group,S.glows,T.x,t.heightAt(T.x,T.z),T.z,.4)}return{glows:a,small:l}}me();var nn=[.94,.341],pn=[.341,-.94],V1=[-12.7+pn[0]*4.2,2+pn[1]*4.2],We=(n,t)=>[V1[0]+nn[0]*n+pn[0]*t,V1[1]+nn[1]*n+pn[1]*t],Ss=(n,t,e,s)=>[We(n,e),We(t,e),We(t,s),We(n,s)],Z0=Math.atan2(nn[0],nn[1]),mu=[{id:"h19-8",name:"19-8",pts:Ss(3.6,9.3,.4,9),floors:3,spec:"villaCShop",home:!0},{id:"h19-6",name:"19-6",pts:Ss(9.4,17.4,.4,9),floors:3,spec:"villaB"},{id:"h19-4",name:"19-4",pts:Ss(18.2,26,.8,8.6),floors:3,spec:"villaB"},{id:"h19-46",name:"19-46",pts:Ss(2,9.5,12.5,19.5),floors:2,spec:"houseA"},{id:"h19-44",name:"19-44",pts:Ss(10.5,18,13,20.5),floors:2,spec:"villa"},{id:"h19-16",name:"19-16",pts:Ss(25,32,12,19),floors:2,spec:"houseB"},{id:"h19-40",name:"19-40",pts:Ss(12,20,23.5,30.5),floors:2,spec:"villaB"},{id:"h19-52",name:"19-52",pts:Ss(3,10.5,24,31),floors:2,spec:"houseA"},{id:"h16-8",name:"16-8",pts:Ss(7,14,34,41),floors:2,spec:"villa"},{id:"h16-10",name:"16-10",pts:Ss(15,21.5,34.5,41),floors:2,spec:"houseB"},{id:"h16-12",name:"16-12",pts:Ss(22.5,29,33,40),floors:2,spec:"villaC"}],gu=[We(9.2,10.2),We(14,11.2),We(20,11.5),We(26,12),We(33,22)],Ct={s0:2,s1:3.55,n0:.45,n1:4,rise:2.2,end:9.6,x:2.68},yn={s:3.6,n:7.6},kr=We(Ct.x-.6,-1.5),Xe={s0:-2.5,s1:2,n0:.45,n1:6.5};function W1(n,t,e){return n<Ct.s0-.05||n>Ct.s1+.1||t<Ct.n0||t>Ct.end?null:e+Ct.rise*Math.min(1,(t-Ct.n0)/(Ct.n1-Ct.n0))}var dn=(n,t={})=>new Gt({color:n,roughness:.75,...t}),ll=.9,pu=null;function cl(){if(pu)return pu;let n=document.createElement("canvas");n.width=128,n.height=4;let t=n.getContext("2d");t.fillStyle="#8f1022",t.fillRect(0,0,128,4),t.fillStyle="#d4ad55",t.fillRect(0,0,9,4),t.fillRect(119,0,9,4),t.fillStyle="#5a0a15",t.fillRect(9,0,2,4),t.fillRect(117,0,2,4);let e=new ye(n);return e.colorSpace=oe,e.wrapS=e.wrapT=Ve,e.anisotropy=4,pu=new Gt({map:e,roughness:.88})}function al(n,t,e,s=[1,1]){let o=document.createElement("canvas");o.width=n,o.height=t,e(o.getContext("2d"),n,t);let i=new ye(o);return i.colorSpace=oe,i.wrapS=i.wrapT=Ve,i.repeat.set(...s),i.anisotropy=4,i}var J0=n=>()=>(n=n*16807%2147483647)/2147483647,yy=(n,t,e)=>{let s=J0(7);n.fillStyle="#4d4842",n.fillRect(0,0,t,e);let o=["#a89d8a","#968b78","#b5aa95","#8c8272","#9f927c","#bfb39c","#857c6c"];for(let i=0;i<e;){let r=26+s()*18;for(let a=-s()*40;a<t;){let l=34+s()*46,c=()=>(s()-.5)*7;for(let h of[0,-t,t])n.fillStyle=o[Math.floor(s()*o.length)],n.beginPath(),n.moveTo(a+h+3+c(),i+3+c()),n.lineTo(a+h+l*.5+c(),i+2+c()),n.lineTo(a+h+l-3+c(),i+4+c()),n.lineTo(a+h+l-2+c(),i+r-3+c()),n.lineTo(a+h+l*.4+c(),i+r-2+c()),n.lineTo(a+h+3+c(),i+r-4+c()),n.closePath(),n.fill();a+=l}i+=r}},wy=(n,t,e)=>{let s=J0(11);n.fillStyle="#b9a996",n.fillRect(0,0,t,e);for(let o=0,i=0;i<e;o++,i+=16)for(let r=o%2?-24:0;r<t;r+=48)n.fillStyle=["#8e3b2b","#7d3324","#9a4a35","#843a2a"][Math.floor(s()*4)],n.fillRect(r+1.5,i+1.5,45,13)},by=(n,t,e)=>{let s=J0(5);n.fillStyle="#e6d6cf",n.fillRect(0,0,t,e);for(let o=0;o<e;o+=32)for(let i=0;i<t;i+=64){let r=.94+s()*.1;n.fillStyle=`rgb(${201*r|0},${154*r|0},${140*r|0})`,n.fillRect(i+2,o+2,60,28)}},Ty=(n,t,e)=>{n.clearRect(0,0,t,e),n.strokeStyle="#3f8f6a",n.lineWidth=3;for(let s=-e;s<t+e;s+=21)n.beginPath(),n.moveTo(s,0),n.lineTo(s+e,e),n.stroke(),n.beginPath(),n.moveTo(s+e,0),n.lineTo(s,e),n.stroke()},vy=(n,t,e)=>{n.fillStyle="#4a3c36",n.beginPath(),n.roundRect(0,0,t,e,18),n.fill(),n.strokeStyle="rgba(255,255,255,.55)",n.lineWidth=3,n.beginPath(),n.roundRect(8,8,t-16,e-16,12),n.stroke(),n.fillStyle="#ffffff",n.textBaseline="middle",n.font='700 62px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',n.fillText("\uC11C\uB300\uBB38 \uC774\uC74C\uAE38",34,66);let s=n.measureText("\uC11C\uB300\uBB38 \uC774\uC74C\uAE38").width;n.font='600 40px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',n.fillText("(\uAD81\uB3D9\uC0B0)",34+s+10,70),n.font='500 24px "Pretendard Variable", "Noto Sans", sans-serif',n.globalAlpha=.85,n.fillText("Seodaemun Ieumgil Trail",36,124),n.globalAlpha=1,n.strokeStyle="#ffffff",n.lineWidth=9,n.lineJoin="round",n.lineCap="round",n.beginPath(),n.moveTo(t-118,104),n.lineTo(t-78,58),n.lineTo(t-38,104),n.stroke()};function X1(n,t){let e=new St,s=(lt,Tt,C)=>{let[v,V]=We(lt,Tt);return new H(v,C,V)},o=Math.atan2(pn[0],pn[1]),i=n.heightAt(...We(Ct.x,Ct.n0)),r=i+Ct.rise,a=r-.15,l=(lt,Tt,C,v,V,Mt,it)=>{let k=new A(new X(Tt-lt,Mt-V,v-C).rotateY(o),it);return k.position.copy(s((lt+Tt)/2,(C+v)/2,(V+Mt)/2)),e.add(k),k},c=dn("#eef2f8",{roughness:.95}),h=dn("#857d70",{roughness:.95}),f=dn("#8f8b84",{roughness:.9}),d=dn("#c9ccd0",{roughness:.35,metalness:.8}),u=dn("#2b2e32",{roughness:.6,metalness:.4}),p=[],x=(lt,Tt,C,v,V)=>p.push({pts:Ss(lt,Tt,C,v),top:V}),m=i-.6,g=11,w=(Ct.n1-Ct.n0)/g,b=J0(3),M=[];for(let lt=0;lt<g;lt++){let Tt=Ct.n0+lt*w,C=i+Ct.rise*(lt+1)/g+(b()-.5)*.03;M.push(C),l(Ct.s0,Ct.s1,Tt,Ct.n1+.01,m,C,h),l(Ct.s0+.1,Ct.s1-.25-b()*.2,Tt+.06,Tt+w-.04,C,C+.025,c)}let T=cl(),S=ll,E=Ct.x,R=(lt,Tt,C,v,V,Mt,it=!1)=>{let k=it?new X(v-C,Mt-V,Tt-lt).rotateY(o+Math.PI/2):new X(Tt-lt,Mt-V,v-C).rotateY(o),Bt=new A(k,T);Bt.position.copy(s((lt+Tt)/2,(C+v)/2,(V+Mt)/2)),e.add(Bt)};for(let lt=0;lt<g;lt++){let Tt=Ct.n0+lt*w,C=lt?M[lt-1]+.03:i+.03;R(E-S/2,E+S/2,Tt,Tt+w+.002,M[lt]+.028,M[lt]+.042),R(E-S/2,E+S/2,Tt-.014,Tt,C-.03,M[lt]+.042)}R(E-S/2,E+S/2,Ct.n1,yn.n+S/2,r+.026,r+.04),R(E+S/2,yn.s-.04,yn.n-S/2,yn.n+S/2,r+.026,r+.04,!0),l(Ct.s0-.3,Ct.s1+.05,Ct.n1,Ct.end,m,r,f),l(Ct.s0+.05,Ct.s1-.5,Ct.n1+.1,Ct.end-.1,r,r+.02,c);let I=(lt,Tt)=>al(256,256,yy,[lt/1.6,Tt/1.6]),z=a-m,B=l(Xe.s0,Xe.s1,Xe.n0,Xe.n0+.35,m,a,dn("#ffffff",{roughness:.95,map:I(Xe.s1-Xe.s0,z)})),F=l(Xe.s1-.35,Xe.s1,Xe.n0+.35,Ct.n1+.2,m,a,dn("#ffffff",{roughness:.95,map:I(Ct.n1-Xe.n0,z)}));l(Xe.s0,Xe.s1-.35,Xe.n0+.35,Xe.n1,m,a-.05,dn("#cfd6dc",{roughness:.95})),l(Xe.s1-.35,Xe.s1,Ct.n1+.2,Xe.n1,m,a-.05,dn("#cfd6dc",{roughness:.95})),x(Xe.s0,Xe.s1,Xe.n0,Xe.n1,a+1.6);let G=dn("#2f4a30",{roughness:.9}),L=dn("#e8edf2",{roughness:.95}),U=(lt,Tt,C,v)=>{let V=s(lt,Tt,C),Mt=new A(new de(v,10,8).scale(1,.75,1),G);Mt.position.copy(V).add(new H(0,v*.55,0)),e.add(Mt);let it=new A(new de(v*.82,10,6,0,Math.PI*2,0,Math.PI*.42),L);it.position.copy(V).add(new H(0,v*.62,0)),e.add(it)};for(let lt=0;lt<9;lt++)U(Xe.s0+.5+lt*.58+b()*.2,Xe.n0+.8+b()*.5,a-.05,.3+b()*.22);for(let lt=0;lt<5;lt++)U(Xe.s1-.7-b()*.3,Xe.n0+1.6+lt*.95,a-.05,.28+b()*.2);let J=new Gt({map:al(128,128,Ty),alphaTest:.4,side:He,roughness:.6}),W=dn("#2f6e52",{roughness:.6,metalness:.3}),gt=(lt,Tt,C,v)=>{let V=s(lt,Tt,a),Mt=s(C,v,a),it=V.distanceTo(Mt),k=V.clone().add(Mt).multiplyScalar(.5),Bt=J.map.clone();Bt.repeat.set(it/.6,1.6/.6),Bt.needsUpdate=!0;let ct=new A(new ue(it,1.6),J.clone());ct.material.map=Bt,ct.position.copy(k).add(new H(0,.8,0)),ct.rotation.y=Math.atan2(Mt.x-V.x,Mt.z-V.z)-Math.PI/2,e.add(ct);for(let Dt=0;Dt<=Math.ceil(it/2.2);Dt++){let N=V.clone().lerp(Mt,Dt/Math.ceil(it/2.2)),pt=new A(new Rt(.03,.03,1.65,6),W);pt.position.copy(N).add(new H(0,.82,0)),e.add(pt)}let ht=new A(new Rt(.025,.025,it,6).rotateZ(Math.PI/2),W);ht.position.copy(k).add(new H(0,1.62,0)),ht.rotation.y=ct.rotation.y,e.add(ht)};gt(Xe.s0+.1,Xe.n0+1.5,Xe.s1-.25,Xe.n0+1.5),gt(Xe.s1-.2,Xe.n0+1.5,Xe.s1-.2,Xe.n1-.05);let q=Ct.s0+.15,K=s(q,Ct.n0-.05,i),ft=s(q,Ct.n1+.25,r),Et=[];for(let lt of[.95,.62]){let Tt=K.clone().add(new H(0,lt,0)),C=ft.clone().add(new H(0,lt,0)),v=new A(new Rt(.024,.024,Tt.distanceTo(C),10).rotateX(Math.PI/2),d);v.position.copy(Tt.clone().add(C).multiplyScalar(.5)),v.lookAt(C),e.add(v),lt>.9&&Et.push(Tt,C)}for(let lt of[0,.5,1]){let Tt=K.clone().lerp(ft,lt),C=new A(new Rt(.028,.028,.95,8),d);C.position.copy(Tt).add(new H(0,.475,0)),e.add(C)}x(q-.05,q+.05,Ct.n0-.1,Ct.n1+.3,r+1);let Wt=dn("#e9e7e2",{roughness:.5}),et=new Gt({color:"#3a3d40",roughness:.7});for(let[lt,Tt]of[[3.35,r-.32],[3.35,r+.34]]){let C=l(Ct.s1-.32,Ct.s1+.03,lt,lt+.82,Tt,Tt+.6,Wt),v=new A(new Cn(.2,20),et);v.position.copy(s(Ct.s1-.33,lt+.5,Tt+.3)),v.rotation.y=Math.atan2(-nn[0],-nn[1]),e.add(v)}l(Ct.s1-.3,Ct.s1,3.4,4.12,r+.94,r+.97,c),x(Ct.s1-.33,Ct.s1+.1,3.35,4.17,r+1);let $=l(Ct.s0-.3,Ct.s0,Xe.n1,Ct.end,m,r+2,dn("#ffffff",{roughness:.9,map:al(256,128,wy,[(Ct.end-Xe.n1)/1.6,(r+2-m)/.8])}));x(Ct.s0-.3,Ct.s0,Xe.n1,Ct.end,r+2),l(Ct.s0-.35,Ct.s0,Xe.n1,Ct.end,r+2,r+2.06,c),l(Ct.s0-.3,yn.s+.4,Ct.end,Ct.end+.2,m,r+1.2,dn("#cfc8bb",{roughness:.9})),l(Ct.s0-.3,yn.s+.4,Ct.end-.02,Ct.end+.22,r+1.2,r+1.25,c),x(Ct.s0-.3,yn.s+.4,Ct.end,Ct.end+.2,r+1.2);let ut=dn("#9a958c",{roughness:.85});for(let[lt,Tt]of[[4.3,yn.n-.75],[yn.n+.75,Ct.end]]){l(yn.s-.45,yn.s,lt,Tt,r,r+.38,ut);for(let C=lt+.3;C<Tt-.2;C+=.55)U(yn.s-.22,C,r+.36,.24+b()*.12);x(yn.s-.45,yn.s,lt,Tt,r+.45)}let wt=new A(new ue(Ct.end-4.1,3),dn("#ffffff",{roughness:.7,map:al(256,128,by,[(Ct.end-4.1)/1.6,3/.8])}));wt.position.copy(s(yn.s-.015,(4.1+Ct.end)/2,r+1.5)),wt.rotation.y=Math.atan2(-nn[0],-nn[1]),e.add(wt);let st=s(yn.s-.03,yn.n,r),rt=new St;rt.position.copy(st),rt.rotation.y=Math.atan2(-nn[0],-nn[1]),e.add(rt);let Xt=dn("#e4e0d8",{roughness:.8}),Ot=dn("#8e2a25",{roughness:.5,metalness:.4}),Qt=dn("#16181b",{roughness:.45,metalness:.6});for(let lt of[-.78,.78])rt.add(new A(new X(.24,2.35,.3).translate(lt,1.175,.05),Xt));rt.add(new A(new X(1.8,.14,.34).translate(0,2.42,.05),Xt)),rt.add(new A(new X(1.84,.04,.4).translate(0,2.51,.05),c));let ee=.63,dt=()=>{let lt=new St;lt.add(new A(new X(ee,1.35,.04).translate(ee/2,1,0),Qt));for(let[Tt,C]of[[.06,.04],[.32,.04],[1.68,.04],[2.02,.05]])lt.add(new A(new X(ee,C,.05).translate(ee/2,Tt,0),Ot));for(let Tt of[.02,ee-.02])lt.add(new A(new X(.04,2,.05).translate(Tt,1.04,0),Ot));for(let Tt=.08;Tt<ee-.04;Tt+=.075)for(let[C,v]of[[.08,.3],[1.7,2]])lt.add(new A(new Rt(.011,.011,v-C,5).translate(Tt,(C+v)/2,0),Qt));return lt},at=dt();at.position.set(-.66,0,.03),rt.add(at);let Ht=dt();Ht.position.set(.66,0,.03),Ht.rotation.y=Math.PI,rt.add(Ht),at.add(new A(new X(.05,.12,.05).translate(ee-.06,1.05,.04),dn("#c9a64a",{metalness:.8,roughness:.3})));let At=(lt,Tt,C)=>st.clone().add(new H(-pn[0]*lt-nn[0]*C,Tt,-pn[1]*lt-nn[1]*C));Et.push(At(-.9,2.58,.22),At(.9,2.58,.22));let Lt=new A(new ue(1.3,2.05),new pe({color:new Ft("#ffd9a0").multiplyScalar(1.4)}));Lt.position.set(0,1.03,-.06),rt.add(Lt);let ge=s(Ct.s0-1.5,-.3,n.heightAt(...We(Ct.s0-1.5,-.3))),Jt=new A(new Rt(.12,.17,9,12).translate(0,4.5,0),dn("#a7a49e",{roughness:.9}));Jt.position.copy(ge),e.add(Jt);for(let lt of[6.9,7.6,8.3]){let Tt=new A(new X(1.1,.08,.08),u);Tt.position.copy(ge).add(new H(0,lt,0)),Tt.rotation.y=Math.atan2(nn[0],nn[1])-Math.PI/2,e.add(Tt)}let le=s(Ct.s0-.1,-1.4,ge.y+6.55),ve=ge.clone().add(new H(0,6.2,0)),ot=ve.distanceTo(le),P=new A(new Rt(.04,.05,ot,8).rotateX(Math.PI/2),u);P.position.copy(ve.clone().add(le).multiplyScalar(.5)),P.lookAt(le),e.add(P);let Ut=new St;Ut.position.copy(le),Ut.lookAt(le.x+(le.x-ve.x),le.y,le.z+(le.z-ve.z)),e.add(Ut),Ut.add(new A(new X(.34,.13,.62),u)),Ut.add(new A(new X(.36,.03,.64).translate(0,.08,0),c));let Yt=new A(new ue(.26,.5).rotateX(Math.PI/2),new pe({color:new Ft("#ffe2b0").multiplyScalar(2.2),side:He}));Yt.position.y=-.07,Ut.add(Yt),x(Ct.s0-1.7,Ct.s0-1.3,-.5,-.1,9);let Ae=s(Ct.s0-.95,-.12,n.heightAt(...We(Ct.s0-.95,-.12))),_t=new A(new Rt(.035,.035,2.95,8).translate(0,1.475,0),dn("#8a8f94",{roughness:.4,metalness:.7}));_t.position.copy(Ae),e.add(_t);let Ne=new St;return Ne.position.copy(s(Ct.s0-.15,-.15,Ae.y+2.45)),Ne.rotation.y=Math.atan2(-pn[0],-pn[1]),e.add(Ne),Ne.add(new A(new X(1.52,.33,.03).translate(0,0,-.02),dn("#3a2f2a",{roughness:.6}))),Ne.add(new A(new ue(1.5,.31),new pe({map:al(768,160,vy),color:new Ft(.8,.8,.8)}))),x(Ct.s0-1,Ct.s0-.9,-.17,-.07,3),{group:e,door:rt,leaf:at,leafW:ee,rail:Et,H2:r,yb:i,lotY:a,doorPos:st,yaw:o,cols:p,lamp:le.clone().add(new H(0,-.25,0))}}me();me();De();me();De();var Me={skin:0,top:1,bottom:2,hair:3,shoe:4,bag:5,inner:6,fore:7,thigh:8,shin:9,eye:10,sole:11},Sy=12,xu={hipX:.095,hipY:.9,thigh:.43,armX:.262,armY:1.36};function vn(n,t){return n.setAttribute("aSlot",new _e(new Float32Array(n.attributes.position.count).fill(t),1)),n}var Jn=(n,t,e,[s,o,i],[r,a,l]=[1,1,1])=>vn(new de(n,t.w,t.h).scale(r,a,l).translate(s,o,i),e),hl=(n,t,e,s,o,i)=>vn(new Rt(n,t,e,s.c,1).translate(0,i-e/2,0),o),zo=(n,t,e,s,[o,i,r])=>vn(new X(n,t,e).translate(o,i,r),s),fl=1.655;function Ry(n,t,e,s,o,i,r,a=Me.hair){return vn(new de(t,n.w,n.h,0,Math.PI*2,0,e).scale(o,i,r).rotateX(s).translate(0,fl+.008,-.01),a)}function Br(n,t,e,s,o,i,r=1,a=1){return vn(new de(t,n.w,n.h,Math.PI/2+o,Math.PI*2-o*2,e,s-e).scale(r,1,a).rotateX(i).translate(0,fl+.008,-.01),Me.hair)}function j1(n=0){let t=n?{w:18,h:12,c:12,l:20}:{w:11,h:8,c:8,l:12},e=Math.PI,s=[[.152,.86],[.158,.98],[.171,1.08],[.187,1.18],[.197,1.27],[.195,1.33],[.172,1.39],[.125,1.435],[.06,1.462],[.001,1.47]].map(([m,g])=>new vt(m,g)),o=vn(new ks(s,t.l).scale(1.2,1,.78),Me.top),i=jt([o,Jn(.17,t,Me.bottom,[0,.9,0],[1.12,.62,.84]),Jn(.085,t,Me.top,[-.215,1.352,0],[1,.9,1]),Jn(.085,t,Me.top,[.215,1.352,0],[1,.9,1]),hl(.058,.064,.14,t,Me.skin,1.54),Jn(.185,t,Me.skin,[0,fl,0],[.94,1.06,.98]),Jn(.042,t,Me.skin,[-.172,1.645,-.005],[.45,1,.75]),Jn(.042,t,Me.skin,[.172,1.645,-.005],[.45,1,.75]),Jn(.028,t,Me.skin,[0,1.627,.178],[.85,1.1,1]),Jn(.023,t,Me.eye,[-.066,1.668,.163],[1,1.25,.6]),Jn(.023,t,Me.eye,[.066,1.668,.163],[1,1.25,.6]),zo(.052,.011,.02,Me.hair,[-.068,1.71,.162]),zo(.052,.011,.02,Me.hair,[.068,1.71,.162])]),r=(m=.2,g=.47*e,w=-.3,b=1,M=1,T=1.05)=>Ry(t,m,g,w,b,M,T),a=[jt([r(),Br(t,.197,.4*e,.6*e,.95,-.3)]),jt([r(),Br(t,.198,.4*e,.8*e,1,-.3,1.02),vn(new ls(.16,.22,4,t.w).scale(1.12,1,.5).translate(0,1.47,-.105),Me.hair)]),jt([r(),Br(t,.197,.4*e,.6*e,.95,-.3),Jn(.066,t,Me.hair,[0,1.71,-.2]),vn(new ls(.046,.16,3,t.c).rotateX(-.2).translate(0,1.585,-.235),Me.hair)]),jt([r(.21,.47*e,-.15,1.05,1,1.06),Br(t,.212,.4*e,.74*e,.85,-.15,1.08,1.05)]),jt([vn(new de(.205,t.w,t.h,0,e*2,0,.5*e).scale(1.02,.86,1.06).translate(0,fl+.03,-.008),Me.inner),vn(new Rt(.13,.13,.016,t.c*2,1,!1,-e/2,e).scale(1.35,1,1.15).rotateX(.12).translate(0,fl+.045,.1),Me.inner),Br(t,.197,.45*e,.6*e,1.1,-.3)]),jt([r(.196,.5*e,-.35,.98,1,1),Br(t,.19,.45*e,.58*e,1.1,-.35)])],l=jt([vn(new $e(.13,.05,6,t.c+4,e*1.25).rotateX(e/2).rotateY(e*1.125).translate(0,1.43,-.01),Me.top),Jn(.13,t,Me.top,[0,1.46,-.15],[1.25,.72,.8]),vn(new Rt(.008,.008,.13,4).translate(-.045,1.32,.152),Me.inner),vn(new Rt(.008,.008,.13,4).translate(.045,1.32,.152),Me.inner)]),c=jt([zo(.1,.44,.02,Me.inner,[0,1.17,.148]),vn(new $e(.088,.03,6,t.c+4).rotateX(e/2).scale(1.05,1,.92).translate(0,1.44,0),Me.top)]),h=vn(new ks([[.27,.6],[.25,.7],[.205,.84],[.175,.95]].map(([m,g])=>new vt(m,g)),t.l).scale(1,1,.86),Me.bottom),f=jt([vn(new ls(.12,.18,4,t.w).scale(1.25,1,.62).translate(0,1.15,-.215),Me.bag),zo(.17,.12,.04,Me.bag,[0,1.05,-.285]),zo(.035,.3,.02,Me.bag,[-.1,1.24,.142]),zo(.035,.3,.02,Me.bag,[.1,1.24,.142]),zo(.035,.02,.3,Me.bag,[-.11,1.4,-0]),zo(.035,.02,.3,Me.bag,[.11,1.4,-0])]),d=jt([vn(new X(.035,.62,.02).rotateZ(.62).translate(.02,1.13,.155),Me.bag),vn(new X(.035,.62,.02).rotateZ(.62).translate(.02,1.13,-.155),Me.bag),vn(new ls(.075,.12,3,t.c).rotateZ(e/2).scale(1,1,.55).translate(.2,.9,.05),Me.bag)]),u=m=>{let g=vn(new Rt(.05,.042,.25,t.c).translate(0,-.125,0).rotateX(-.3).translate(0,-.31,0),Me.fore),w=-.31-.27*Math.cos(.3),b=.27*Math.sin(.3);return jt([Jn(.068,t,Me.top,[0,0,0]),hl(.068,.062,.2,t,Me.top,0),hl(.058,.052,.12,t,Me.fore,-.2),Jn(.052,t,Me.fore,[0,-.31,0]),g,Jn(.048,t,Me.skin,[0,w,b],[.75,1.15,.95])]).rotateZ(m*.07)},p=jt([Jn(.086,t,Me.thigh,[0,0,0]),hl(.088,.072,.43,t,Me.thigh,0)]),x=jt([Jn(.07,t,Me.shin,[0,0,0]),hl(.068,.05,.4,t,Me.shin,0),vn(new ls(.058,.13,3,t.c).rotateX(e/2).scale(1.05,.72,1).translate(0,-.425,.05),Me.shoe),zo(.12,.025,.25,Me.sole,[0,-.4575,.05])]);return{core:i,hair:a,hood:l,jacket:c,skirt:h,pack:f,sling:d,armL:u(-1),armR:u(1),thigh:p,shin:x}}var _y={skin:["#f3cfae","#efc4a0","#e8b98f","#e8b98f","#dcaa80","#c68c5f","#a8704a"],hair:["#141210","#1d1a19","#1d1a19","#2e2420","#2e2420","#3a2a20","#4a3426","#6b4a33","#8a5a3c","#b08860","#5a3a4a"],top:["#1f2a44","#2b2f36","#ececec","#ececec","#8a8f98","#c9b48f","#5b6b3a","#8fb8de","#7a2e3a","#d9d2c3","#3f7fd6","#e85d5d","#f2c14e","#47b37a","#d65c9a","#5ec4c9","#9a7b5f","#6f5bd6"],bottom:["#2d3a5c","#2d3a5c","#4a6a9a","#1f1f22","#1f1f22","#5a5f66","#c9b99a","#3b3530","#e8e4da"],skirt:["#1f1f22","#3b4a6b","#c9b99a","#7a2e3a","#d9d2c3","#6b7a5a"],shoe:["#f2f2f0","#f2f2f0","#f2f2f0","#1b1b1b","#1b1b1b","#8a6a4a","#c0c6cc","#2c4a6e"],bag:["#20262e","#20262e","#2c4a6e","#6b3b2b","#e3dccf","#3b5a3b","#7d8794","#a33a3a"],inner:["#f2f2f0","#d9d9d9","#2b2f36","#c9b48f","#8fb8de","#1f2a44"],tights:["#1b1b1b","#3a3236"]};var Y1=new Set(["summer"]),Ay=new Set(["spring","autumn"]),Hy=new Set(["winter","late","early"]);function Mu(n,t="spring"){let e=h=>new Ft(h),s=n.skin||_y.skin[1],o=n.shirt||"#3f7fd6",i=n.pants||"#2d3440",r=!n.outer&&n.tee&&(Y1.has(t)||Ay.has(t)&&n.shorts),a=!n.skirt&&n.shorts&&Y1.has(t),l=n.skirt?Hy.has(t)?n.tights||"#1b1b1b":s:null,c=new Array(Sy);return c[Me.skin]=e(s),c[Me.top]=e(o),c[Me.bottom]=e(i),c[Me.hair]=e(n.hair||"#1d1a19"),c[Me.shoe]=e(n.shoe||"#f2f2f0"),c[Me.bag]=e(n.bag||"#20262e"),c[Me.inner]=e(n.inner||"#f2f2f0"),c[Me.fore]=e(r?s:o),c[Me.thigh]=e(l||i),c[Me.shin]=e(l||(a?s:i)),c[Me.eye]=e("#1a1716"),c[Me.sole]=e("#f4f2ee"),c}function Eu(n,t){let e=n.attributes.aSlot.array,s=e.length,o=new Float32Array(s*3);for(let i=0;i<s;i++){let r=t[e[i]];o[i*3]=r.r,o[i*3+1]=r.g,o[i*3+2]=r.b}return n.setAttribute("color",new _e(o,3)),n.deleteAttribute("aSlot"),n}var q1=null,Cy=new Gt({vertexColors:!0,roughness:.55,metalness:.15});function zy(){let n=[],t=(x,m)=>{let g=new Ft(m),w=x.attributes.position.count,b=new Float32Array(w*3);for(let M=0;M<w;M++)b[M*3]=g.r,b[M*3+1]=g.g,b[M*3+2]=g.b;return x.setAttribute("color",new _e(b,3)),n.push(x),x},e=new H(0,1,0),s=new Mn,o=(x,m,g,w,b=10)=>{let M=new H(...x),T=new H(...m),S=T.clone().sub(M),E=S.length();s.setFromUnitVectors(e,S.normalize());let R=new Rt(g,g,E,b,1).applyQuaternion(s).translate((M.x+T.x)/2,(M.y+T.y)/2,(M.z+T.z)/2);t(R,w),t(new de(g*1.02,b,6).translate(T.x,T.y,T.z),w)},i="#22a35a",r="#eef1f2",a="#1b1b1b",l="#9aa3a8",c=[0,.33,-.38],h=[0,.33,.68],f=[0,.29,.12];for(let[x,m,g]of[c,h]){t(new $e(.3,.034,8,30).rotateY(Math.PI/2).translate(x,m,g),a),t(new $e(.262,.014,5,26).rotateY(Math.PI/2).translate(x,m,g),l),t(new Rt(.032,.032,.11,10).rotateZ(Math.PI/2).translate(x,m,g),l);for(let w=0;w<6;w++)t(new X(.005,.52,.005).rotateX(w*Math.PI/6).translate(x,m,g),"#c9ced2")}t(new $e(.345,.03,4,16,Math.PI*.72).rotateZ(-Math.PI*.12).scale(1,1,1.6).rotateY(Math.PI/2).translate(...c),r),t(new $e(.345,.03,4,16,Math.PI*.62).rotateZ(Math.PI*.38).scale(1,1,1.6).rotateY(Math.PI/2).translate(...h),r),o([0,.64,.56],[0,.47,.44],.036,i),o([0,.47,.44],[0,.34,.27],.036,i),o([0,.34,.27],f,.036,i),o(f,[0,.8,-.03],.03,i),o([0,.6,.565],[0,.88,.52],.034,i);for(let x of[-.055,.055])o([x*.4,.29,.1],[x,.33,-.38],.016,r,8),o([x*.5,.76,-.03],[x,.33,-.38],.016,r,8),o([x*.6,.62,.565],[x,.33,.68],.019,r,8);o([0,.8,-.03],[0,.93,-.045],.018,l,8),t(new ls(.07,.12,4,10).rotateX(Math.PI/2).scale(1.2,.48,1).translate(0,.955,-.02),a),o([0,.88,.52],[0,1.05,.49],.02,l,8),o([-.29,1.08,.4],[-.12,1.06,.49],.014,l,8),o([-.12,1.06,.49],[.12,1.06,.49],.014,l,8),o([.12,1.06,.49],[.29,1.08,.4],.014,l,8);for(let x of[-1,1])t(new Rt(.021,.021,.1,8).rotateZ(Math.PI/2).rotateY(x*.5).translate(x*.27,1.08,.41),a);let d=new H(0,.31-.33,-.38-.12);t(new ls(.06,.42,3,10).scale(.5,1,1).rotateX(Math.atan2(d.z,d.y)).translate(.075,.31,-.13),r);for(let x of[-1,1])t(new X(.02,.17,.03).translate(0,-.07*x,.03*x).translate(x*.095,.29,.12),"#3a3f44"),t(new X(.09,.022,.055).translate(x*.14,.29-.15*x,.12+.06*x),a);let u=.8,p=.92;t(new X(.36,.015,.28).translate(0,p-.12,u),r);for(let x of[-1,1])t(new X(.015,.24,.28).translate(x*.175,p,u),r);t(new X(.36,.24,.015).translate(0,p,u-.135),r),t(new X(.36,.24,.015).translate(0,p,u+.135),r),t(new X(.3,.07,.01).translate(0,p+.03,u+.145),i);for(let x of[-1,1])o([x*.05,.42,.67],[x*.12,p-.12,u+.05],.009,l,6);return t(new Rt(.035,.03,.06,10).rotateX(Math.PI/2).translate(0,p-.07,u+.17),"#fff6c8"),o([.06,.28,-.04],[.13,.015,-.12],.011,l,6),t(new X(.06,.03,.015).translate(0,.5,-.71),"#d23a3a"),jt(n)}function $1(){q1||=zy();let n=new A(q1,Cy);return n.castShadow=!0,n}me();var Q0="#f1eee6",Py={\uD589\uC815\uD559\uACFC:"Public Administration",\uAD6D\uC81C\uAD00\uACC4\uD559\uACFC:"International Relations",\uACBD\uC81C\uD559\uBD80:"Economics",\uC0AC\uD68C\uBCF5\uC9C0\uD559\uACFC:"Social Welfare",\uC138\uBB34\uD559\uACFC:"Taxation",\uACBD\uC601\uD559\uBD80:"Business Administration",\uC804\uC790\uC804\uAE30\uCEF4\uD4E8\uD130\uACF5\uD559\uBD80:"Electrical & Computer Eng.",\uD654\uD559\uACF5\uD559\uACFC:"Chemical Engineering",\uAE30\uACC4\uC815\uBCF4\uACF5\uD559\uACFC:"Mechanical Engineering",\uC2E0\uC18C\uC7AC\uACF5\uD559\uACFC:"Materials Science",\uD1A0\uBAA9\uACF5\uD559\uACFC:"Civil Engineering",\uC601\uC5B4\uC601\uBB38\uD559\uACFC:"English Literature",\uAD6D\uC5B4\uAD6D\uBB38\uD559\uACFC:"Korean Literature",\uAD6D\uC0AC\uD559\uACFC:"Korean History",\uCCA0\uD559\uACFC:"Philosophy",\uC911\uAD6D\uC5B4\uBB38\uD654\uD559\uACFC:"Chinese Culture",\uC218\uD559\uACFC:"Mathematics",\uD1B5\uACC4\uD559\uACFC:"Statistics",\uBB3C\uB9AC\uD559\uACFC:"Physics",\uC0DD\uBA85\uACFC\uD559\uACFC:"Life Science",\uD658\uACBD\uC6D0\uC608\uD559\uACFC:"Environmental Horticulture",\uC735\uD569\uC751\uC6A9\uD654\uD559\uACFC:"Applied Chemistry","\uAC74\uCD95\uD559\uBD80(\uAC74\uCD95\uACF5\uD559)":"Architectural Engineering","\uAC74\uCD95\uD559\uBD80(\uAC74\uCD95\uD559)":"Architecture",\uB3C4\uC2DC\uACF5\uD559\uACFC:"Urban Planning",\uAD50\uD1B5\uACF5\uD559\uACFC:"Transportation Engineering",\uC870\uACBD\uD559\uACFC:"Landscape Architecture",\uB3C4\uC2DC\uD589\uC815\uD559\uACFC:"Urban Administration",\uB3C4\uC2DC\uC0AC\uD68C\uD559\uACFC:"Urban Sociology",\uACF5\uAC04\uC815\uBCF4\uACF5\uD559\uACFC:"Geoinformatics",\uD658\uACBD\uACF5\uD559\uBD80:"Environmental Engineering",\uC74C\uC545\uD559\uACFC:"Music",\uB514\uC790\uC778\uD559\uACFC:"Design",\uC870\uAC01\uD559\uACFC:"Sculpture",\uC2A4\uD3EC\uCE20\uACFC\uD559\uACFC:"Sport Science",\uC790\uC720\uC804\uACF5\uD559\uBD80:"Liberal Studies",\uCEF4\uD4E8\uD130\uACFC\uD559\uBD80:"Computer Science",\uC778\uACF5\uC9C0\uB2A5\uD559\uACFC:"Artificial Intelligence",\uCCA8\uB2E8\uC735\uD569\uD559\uBD80:"Convergence Studies"},dl='Georgia, "Times New Roman", "Noto Serif", serif';function Z1(n,t,e){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let o=new ye(s);return o.colorSpace=oe,o.anisotropy=4,o}var yu=new Map,J1=(n,t)=>(yu.has(n)||yu.set(n,t()),yu.get(n)),wu=(n,t,e=512,s=512)=>J1(`m:${n}`,()=>{let o=new Gt({map:Z1(e,s,t),transparent:!0,alphaTest:.35,roughness:.85,side:He});return o.userData.shared=!0,o});function Nr(n,t,e,s,o,{line:i=7,edge:r="#0d1730"}={}){n.font=`900 ${e}px ${dl}`,n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=i,n.strokeStyle=r,n.strokeText(t,s,o),n.fillStyle="#f7f5ef",n.fillText(t,s,o)}function Iy(n,t){return wu(`back:${n}:${t}`,(e,s)=>{let o="UNIVERSITY",r=s/2,a=410,l=1.2;for(let f=0;f<o.length;f++){let d=-l/2+l*f/(o.length-1);e.save(),e.translate(r+Math.sin(d)*340,a-Math.cos(d)*340),e.rotate(d),Nr(e,o[f],76,0,0,{line:8}),e.restore()}Nr(e,"OF",54,r,186),Nr(e,"SEOUL",130,r,292,{line:10});let c=Py[t]||"Since 1918",h=64;for(e.font=`italic 700 ${h}px ${dl}`;e.measureText(c).width>490&&h>30;)h-=2,e.font=`italic 700 ${h}px ${dl}`;e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=6,e.strokeStyle="#0d1730",e.strokeText(c,r,412),e.fillStyle="#f7f5ef",e.fillText(c,r,412)})}var Q1={khu:["KYUNG HEE","UNIVERSITY"],hufs:["HANKUK UNIV.","HUFS"]};function Ly(n,t){let[e,s]=Q1[t];return wu(`back:${n}:${t}`,(o,i)=>{let a=i/2,l=410,c=1.2,h=e.length,f=Math.min(76,Math.round(c*340/(h-1)*1.6));for(let u=0;u<h;u++){if(e[u]===" ")continue;let p=-c/2+c*u/(h-1);o.save(),o.translate(a+Math.sin(p)*340,l-Math.cos(p)*340),o.rotate(p),Nr(o,e[u],f,0,0,{line:8}),o.restore()}let d=150;for(o.font=`900 ${d}px ${dl}`;o.measureText(s).width>450&&d>40;)d-=4,o.font=`900 ${d}px ${dl}`;Nr(o,s,d,a,250,{line:10})})}function ky(){return wu("front",(n,t,e)=>{n.fillStyle="#f2f0ea";for(let s=0;s<5;s++)n.beginPath(),n.arc(106,40+s*98,13,0,Math.PI*2),n.fill();Nr(n,"S",205,360,190,{line:12})})}function By(n){return J1(`rib:${n}`,()=>{let t=new Gt({map:Z1(8,64,(e,s,o)=>{[n,Q0,n,Q0,n].forEach((i,r)=>{e.fillStyle=i,e.fillRect(0,r*o/5,s,o/5+1)})}),roughness:.9});return t.userData.shared=!0,t})}var ul=[[.152,.86],[.158,.98],[.171,1.08],[.187,1.18],[.197,1.27],[.195,1.33],[.172,1.39],[.125,1.435]],Ny=n=>{for(let t=1;t<ul.length;t++)if(n<=ul[t][1]){let[e,s]=ul[t-1],[o,i]=ul[t];return e+(o-e)*(n-s)/(i-s)}return ul.at(-1)[0]};function K1(n,t,e,s,o=1.03,i=.78){let r=[];for(let a=0;a<=12;a++){let l=n+(t-n)*a/12;r.push(new vt(Ny(l)*o,l))}return new ks(r,16,e,s).scale(1.2,1,i)}var Po={};function Dy(){if(Po.back)return Po;Po.back=K1(.98,1.34,Math.PI-.8,1.6,1.035),Po.front=K1(.88,1.38,-.25,1.2,1.03),Po.hem=new Rt(.166,.162,.075,20,1,!0).scale(1.2,1,.93).translate(0,.895,0),Po.collar=new $e(.09,.034,8,24).rotateX(Math.PI/2).scale(1.05,1,.92).translate(0,1.44,0);let n=t=>new Rt(.049,.047,.06,12,1,!0).translate(0,-.215,0).rotateX(-.3).translate(0,-.31,0).rotateZ(t*.07);return Po.cuffL=n(-1),Po.cuffR=n(1),Po}var Li=(n,t,e)=>{let s=new A(t,e);return s.userData.keep=!0,s.castShadow=!1,n.add(s),s};function tm(n,t,e={}){let s=Dy();if(e.uos!==!1?(Li(n.body,s.back,Iy(t,e.dept)),Li(n.body,s.front,ky())):Q1[e.school]&&Li(n.body,s.back,Ly(t,e.school)),e.lite)return;let i=By(t);Li(n.body,s.hem,i),Li(n.body,s.collar,i),Li(n.armL,s.cuffL,i),Li(n.armR,s.cuffR,i)}var Tu=new Gt({vertexColors:!0,roughness:.78});Tu.userData.shared=!0;var Fy=null;function pl(n={}){let t=Fy||=j1(1),e={...n,bag:n.bag===void 0?"#20262e":n.bag},s=e.gwajam&&(e.gwajam===!0?{}:e.gwajam);s&&(e.outer=2,e.inner=e.shirt);let o=Mu(e,n.season),i=s?Mu({...e,shirt:s.sleeve||Q0},n.season):o,r=new St,a=[t.core,t.hair[e.hairStyle??0]||t.hair[0]];e.outer===1?a.push(t.hood):e.outer===2&&a.push(t.jacket),e.skirt&&a.push(t.skirt),e.bag&&a.push(e.sling?t.sling:t.pack);let l=new A(Eu(jt(a.map(w=>w.clone())),o),Tu);r.add(l);let c=(w,b,M,T,S=o)=>{let E=new St;return E.position.set(b,M,0),E.add(new A(Eu(w.clone(),S),Tu)),T.add(E),E},h=xu,f=c(t.thigh,-h.hipX,h.hipY,r),d=c(t.thigh,h.hipX,h.hipY,r),u=c(t.shin,0,-h.thigh,f),p=c(t.shin,0,-h.thigh,d),x=c(t.armL,-h.armX,h.armY,r,i),m=c(t.armR,h.armX,h.armY,r,i);r.traverse(w=>{w.isMesh&&(w.castShadow=!!n.shadows)});let g={root:r,legL:f,legR:d,kneeL:u,kneeR:p,armL:x,armR:m,body:l,phase:0};return s&&tm(g,e.shirt,s),g}var Gy=new pe({color:"#9ad1ff",depthFunc:lr,depthWrite:!1,fog:!1});function em(n){n.root.traverse(t=>{t.isMesh&&(t.renderOrder=11)});for(let t of[n.body,n.armL.children[0],n.armR.children[0]]){let e=new A(t.geometry,Gy);e.name="\uBCBD \uB108\uBA38 \uBE44\uCE68",e.renderOrder=10,e.castShadow=!1,e.userData.noGroundCheck=!0,t.add(e)}}var nm=.2,th={walk:4.6*1.3,run:8*1.3,bike:11*1.3,bikeRun:16*1.3},bu={v:8.2,clear:1.5,drop:2.2};function ml(n,t,e,s=!1){if(s){n.phase+=e*Math.min(t,11)*1.1;let h=Math.sin(n.phase);n.legL.rotation.x=-1.05+.3*h,n.legR.rotation.x=-1.05-.3*h,n.kneeL.rotation.x=1.25-.3*h,n.kneeR.rotation.x=1.25+.3*h,n.armL.rotation.x=n.armR.rotation.x=-.6,n.body.position.y=0;return}let o=Math.min(t/4.6,1.6),i=t>6;t>.05&&(n.phase+=e*(4+t*1.3));let r=(i?.8:.5)*Math.min(o,1.2),a=(i?1.3:.7)*Math.min(o,1),l=Math.sin(n.phase),c=Math.cos(n.phase);n.legL.rotation.x=r*l,n.legR.rotation.x=-r*l,n.kneeL.rotation.x=.04+a*Math.max(0,-c),n.kneeR.rotation.x=.04+a*Math.max(0,c),n.armL.rotation.x=-r*l*.85,n.armR.rotation.x=r*l*.85,n.body.position.y=Math.abs(c)*.04*Math.min(o,1)}var eh=class{constructor(t){this.keys=new Set,this.joy={x:0,y:0,active:!1},this.look={dx:0,dy:0},this.zoom=0,this.runToggle=!1,this.pressed=new Set,this.enabled=!0,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;let e=new Map;addEventListener("keydown",f=>{if(f.target.tagName==="INPUT"||f.target.tagName==="SELECT"||f.target.tagName==="TEXTAREA")return;let d=/^Key[A-Z]$/.test(f.code),u=d?f.code.slice(3).toLowerCase():f.key.toLowerCase();e.set(f.code,u),this.keys.has(u)||this.pressed.add(u),this.keys.add(u),[" ","arrowup","arrowdown","arrowleft","arrowright","alt","tab"].includes(u)&&f.preventDefault(),f.altKey&&d&&f.preventDefault(),(u==="enter"||u===" ")&&f.target.tagName==="BUTTON"&&!f.target.closest("#title")&&f.preventDefault()}),addEventListener("keyup",f=>{this.keys.delete(e.get(f.code)??f.key.toLowerCase()),e.delete(f.code),f.key==="Alt"&&f.preventDefault()}),addEventListener("blur",()=>this.keys.clear()),this.locked=!1,this.aim=!1,this.lockOK=()=>!1,document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t}),t.addEventListener("contextmenu",f=>f.preventDefault());let s=null;t.addEventListener("pointerdown",f=>{if(f.pointerType!=="touch"){if(f.button===2){this.aim=!0;return}if(!this.locked){if(this.lockOK()){t.requestPointerLock()?.catch?.(()=>{});return}s={x:f.clientX,y:f.clientY},t.setPointerCapture(f.pointerId)}}}),t.addEventListener("pointermove",f=>{if(f.pointerType!=="touch"){if(this.locked){this.look.dx+=f.movementX*.6,this.look.dy+=f.movementY*.6;return}s&&(this.look.dx+=f.clientX-s.x,this.look.dy+=f.clientY-s.y,s={x:f.clientX,y:f.clientY})}}),t.addEventListener("pointerup",f=>{s=null,f.button===2&&(this.aim=!1)}),addEventListener("blur",()=>{this.aim=!1});let o=null;t.addEventListener("pointerdown",f=>{o=f.button===0&&(f.pointerType==="touch"?f.clientX>innerWidth/2:this.locked)?{x:f.clientX,y:f.clientY,t:performance.now()}:null}),t.addEventListener("pointerup",f=>{o&&Math.hypot(f.clientX-o.x,f.clientY-o.y)<7&&performance.now()-o.t<350&&this.pressed.add("tap"),o=null}),t.addEventListener("wheel",f=>{this.zoom+=Math.sign(f.deltaY),f.preventDefault()},{passive:!1});let i=document.getElementById("stick"),r=i.querySelector("i"),a=new Map,l=null;t.addEventListener("touchstart",f=>{for(let u of f.changedTouches)u.clientX<innerWidth*.45&&![...a.values()].some(p=>p.kind==="joy")?(a.set(u.identifier,{kind:"joy",ox:u.clientX,oy:u.clientY}),i.style.left=`${u.clientX-60}px`,i.style.top=`${u.clientY-60}px`,i.style.bottom="auto",this.joy.active=!0):a.set(u.identifier,{kind:"look",x:u.clientX,y:u.clientY});let d=[...f.touches].filter(u=>a.get(u.identifier)?.kind==="look");d.length===2&&(l=Math.hypot(d[0].clientX-d[1].clientX,d[0].clientY-d[1].clientY)),f.preventDefault()},{passive:!1}),t.addEventListener("touchmove",f=>{let d=[...f.touches].filter(u=>a.get(u.identifier)?.kind==="look");if(d.length===2&&l){let u=Math.hypot(d[0].clientX-d[1].clientX,d[0].clientY-d[1].clientY);this.zoom+=(l-u)*.03,l=u}for(let u of f.changedTouches){let p=a.get(u.identifier);if(p)if(p.kind==="joy"){let x=u.clientX-p.ox,m=u.clientY-p.oy,g=Math.hypot(x,m),w=50;g>w&&(x*=w/g,m*=w/g),this.joy.x=x/w,this.joy.y=m/w,r.style.transform=`translate(${x}px, ${m}px)`}else d.length<2&&(this.look.dx+=(u.clientX-p.x)*1.2,this.look.dy+=(u.clientY-p.y)*1.2,p.x=u.clientX,p.y=u.clientY)}f.preventDefault()},{passive:!1});let c=f=>{for(let d of f.changedTouches)a.get(d.identifier)?.kind==="joy"&&(this.joy={x:0,y:0,active:!1},r.style.transform="",i.style.left="28px",i.style.top="auto",i.style.bottom="36px"),a.delete(d.identifier);l=null};t.addEventListener("touchend",c),t.addEventListener("touchcancel",c);let h=(f,d)=>{let u=document.getElementById(f);u.addEventListener("touchstart",p=>{this.pressed.add(d),this.keys.add(d),p.preventDefault()},{passive:!1}),u.addEventListener("touchend",()=>this.keys.delete(d)),u.addEventListener("click",()=>this.pressed.add(d))};h("t-act","f"),h("t-jump"," "),document.getElementById("t-run").addEventListener("click",f=>{this.runToggle=!this.runToggle,f.currentTarget.classList.toggle("on",this.runToggle)})}move(){let t=0,e=0;(this.keys.has("w")||this.keys.has("arrowup")||this.keys.has("\u3148"))&&(e-=1),(this.keys.has("s")||this.keys.has("arrowdown")||this.keys.has("\u3134"))&&(e+=1),(this.keys.has("a")||this.keys.has("arrowleft")||this.keys.has("\u3141"))&&(t-=1),(this.keys.has("d")||this.keys.has("arrowright")||this.keys.has("\u3147"))&&(t+=1),this.joy.active&&(t+=this.joy.x,e+=this.joy.y);let s=Math.hypot(t,e);return s>1&&(t/=s,e/=s),{x:t,y:e,run:this.keys.has("shift")||this.runToggle}}consume(t){let e=this.pressed.has(t);return this.pressed.delete(t),e}endFrame(){this.pressed.clear(),this.look.dx=this.look.dy=0,this.zoom=0}},nh=class{constructor(t,e,s){this.world=t,this.ch=pl({...e,shadows:s.shadows}),em(this.ch),this.obj=this.ch.root,this.bike=$1(),this.bike.traverse(o=>{o.isMesh&&(o.renderOrder=11)}),this.bike.visible=!1,this.bike.position.y=-nm,this.obj.add(this.bike),this.pos=new H,this.vy=0,this.heading=0,this.speed=0,this.onGround=!0,this.riding=!1,this.radius=.38,this.moved=0}place(t,e,s=0){this.pos.set(t,this.world.groundAt?this.world.groundAt(t,e):this.world.terrain.heightAt(t,e),e),this.heading=s,this.resolve(),this.sync()}setLook(t){let e=this.obj.parent,s=this.obj.position.clone(),o=this.obj.rotation.y;e?.remove(this.obj),this.obj.remove(this.bike),this.obj.traverse(i=>i.geometry?.dispose?.()),this.ch=pl({...t,shadows:!0}),em(this.ch),this.obj=this.ch.root,this.obj.add(this.bike),this.obj.position.copy(s),this.obj.rotation.y=o,e?.add(this.obj)}setRiding(t){this.riding=t,this.bike.visible=t}sitDown(t){let s=t.y+.48;this.seat=t,this.speed=0,this.vy=0,this.riding&&this.setRiding(!1),this.pos.set(t.x+Math.sin(t.rot)*.08,s+.05-xu.hipY,t.z+Math.cos(t.rot)*.08),this.heading=t.rot+Math.PI,this.lift=0;let o=this.ch;o.legL.rotation.x=o.legR.rotation.x=-Math.PI/2,o.kneeL.rotation.x=o.kneeR.rotation.x=Math.PI/2,o.armL.rotation.x=o.armR.rotation.x=-.35,o.armL.rotation.z=o.armR.rotation.z=0,o.body.position.y=0,this.sync()}standUp(){let t=this.seat;if(!t)return;this.seat=null;let e=t.kind==="chair"?-.6:.75;this.pos.x=t.x-Math.sin(t.rot)*e,this.pos.z=t.z-Math.cos(t.rot)*e,this.pos.y=this.world.groundAt?this.world.groundAt(this.pos.x,this.pos.z,t.y+.5):t.y}update(t,e,s){if(this.seat){let T=e.enabled?e.move():{x:0,y:0};if(e.enabled&&(Math.hypot(T.x,T.y)>.3||e.consume(" ")))this.standUp();else{this.moved=0,this.running=!1,this.sync();return}}let o=e.enabled?e.move():{x:0,y:0,run:!1},i=s,r=-Math.sin(i),a=-Math.cos(i),l=Math.cos(i),c=-Math.sin(i),h=l*o.x-r*o.y,f=c*o.x-a*o.y,d=o.run;Math.hypot(h,f)<.05&&this.auto&&(h=this.auto[0],f=this.auto[1],d=!0);let u=Math.hypot(h,f),p=0;if(u>.05){h/=u,f/=u,p=(this.riding?d?th.bikeRun:th.bike:d?th.run:th.walk)*Math.min(u,1);let S=Math.atan2(h,f)-this.heading;S=Math.atan2(Math.sin(S),Math.cos(S)),this.heading+=S*Math.min(1,t*(this.riding?6:12))}this.speed+=(p-this.speed)*Math.min(1,t*(p>this.speed?8:10));let x=this.pos.x,m=this.pos.z;if(this.speed>.01){let T=Math.sin(this.heading),S=Math.cos(this.heading);this.pos.x+=T*this.speed*t,this.pos.z+=S*this.speed*t}let g=this.onGround&&this.world.belt?.(this.pos.x,this.pos.z,this.pos.y);g&&(this.pos.x+=g[0]*t,this.pos.z+=g[1]*t),this.resolve();let w=this.world.terrain,b=8;this.pos.x=Math.min(Math.max(this.pos.x,w.x0+b),w.x0+w.w-b),this.pos.z=Math.min(Math.max(this.pos.z,w.z0+b),w.z0+w.d-b),this.moved=Math.hypot(this.pos.x-x,this.pos.z-m),this.running=d&&this.speed>5&&!this.riding;let M=this.world.groundAt?this.world.groundAt(this.pos.x,this.pos.z,this.pos.y):w.heightAt(this.pos.x,this.pos.z);M=Math.max(M,this.standTop()),e.enabled&&e.consume(" ")&&this.onGround&&!this.riding&&(this.vy=bu.v,this.onGround=!1),this.vy-=20*t,this.pos.y+=this.vy*t,this.pos.y<=M?(this.pos.y=M,this.vy=0,this.onGround=!0):this.onGround&&this.pos.y-M<.6?(this.pos.y=M,this.vy=0):this.onGround=!1;{let T=this.world.paveLift||(()=>0),S=this.world.groundAt||((z,B)=>w.heightAt(z,B)),E=T(this.pos.x,this.pos.z),R=0;if(this.riding){let z=Math.sin(this.heading),B=Math.cos(this.heading),F=[this.pos.x+z*.68,this.pos.z+B*.68],G=[this.pos.x-z*.38,this.pos.z-B*.38],L=S(...F,this.pos.y)+T(...F),U=S(...G,this.pos.y)+T(...G);R=Math.atan2(L-U,1.06),E=Math.min(Math.max(U+(L-U)*(.38/1.06)-this.pos.y,-.05),.3)}let I=Math.min(1,t*12);this.lift=(this.lift??E)+(E-(this.lift??E))*I,this.pitch=(this.pitch??0)+(R-(this.pitch??0))*I}if(ml(this.ch,this.onGround?this.speed:0,t,this.riding),this.reachT>0){this.reachT-=t;let T=Math.sin(Math.max(0,1-this.reachT/.4)*Math.PI);this.ch.armR.rotation.x=this.ch.armR.rotation.x*(1-T)-1.55*T}if(!this.onGround){let T=this.ch;T.legL.rotation.x=.5,T.legR.rotation.x=-.4,T.kneeL.rotation.x=.3,T.kneeR.rotation.x=.7}this.sync()}reachTo(t){this.seat||(this.heading=t,this.reachT=.4)}sync(){this.obj.position.copy(this.pos),this.obj.position.y+=(this.lift||0)+(this.riding?nm:0),this.bike.rotation.x=this.riding?-(this.pitch||0):0,this.obj.rotation.y=this.heading}jumpTop(t){if(t.jumpTop!==void 0)return t.jumpTop;let e=1/0,s=-1/0,o=t.pts,i=this.world,r=(h,f)=>i.groundAt?i.groundAt(h,f):i.terrain.heightAt(h,f),a=(t.minx+t.maxx)/2,l=(t.minz+t.maxz)/2,c=i.groundAt?i.groundAt(a,l,1/0):i.terrain.heightAt(a,l);if(!t.water&&t.bottom===void 0&&!t.noJump&&o?.length>2&&t.top-c>=.1)for(let h=0;h<o.length;h++){let[f,d]=o[h],[u,p]=o[(h+1)%o.length],x=Math.hypot(u-f,p-d);if(x<1e-6)continue;let m=(p-d)/x,g=-(u-f)/x;el((f+u)/2+m*.05,(d+p)/2+g*.05,o)&&(m=-m,g=-g);let w=Math.max(1,Math.round(x/2));for(let b=0;b<=w;b++){let M=b/w,T=f+(u-f)*M,S=d+(p-d)*M,E=r(T+m*.6,S+g*.6);s=Math.max(s,E),e=Math.min(e,E,r(T+m*1.5,S+g*1.5),r(T+m*3,S+g*3))}}return t.jumpTop=e<1/0&&t.top-s<=bu.clear&&t.top-e<=bu.drop?t.top:1/0}standTop(){let{x:t,y:e,z:s}=this.pos,o=-1/0;for(let i of this.world.grid.query(t,s,.5)){if(t<i.minx||t>i.maxx||s<i.minz||s>i.maxz)continue;let r=this.jumpTop(i);r>o&&e>=r-.05&&el(t,s,i.pts)&&(o=r)}return o}resolve(){let t=this.radius;for(let e=0;e<3;e++){let s=!1;for(let o of this.world.grid.query(this.pos.x,this.pos.z,t+1)){let{x:i,z:r}=this.pos;if(i<o.minx-t||i>o.maxx+t||r<o.minz-t||r>o.maxz+t||o.bottom!==void 0&&this.pos.y+1.6<o.bottom||this.pos.y>=this.jumpTop(o)-.02||o.water&&this.world.groundAt&&this.world.groundAt(i,r)>o.level+.3)continue;let a=el(i,r,o.pts),l=_1(i,r,o.pts);if(a||l.d<t){let c=i-l.x,h=r-l.z,f=Math.hypot(c,h);a&&(c=-c,h=-h),f<1e-6&&(c=l.nx,h=l.nz,f=Math.hypot(c,h)||1),this.pos.x=l.x+c/f*(t+.01),this.pos.z=l.z+h/f*(t+.01),s=!0}}if(!s)break}}},Dr=class{constructor(t,e){this.camera=t,this.world=e,this.yaw=-Math.PI/2,this.pitch=.32,this.minPitch=-.15,this.dist=5.5,this.cur=5.5,this.target=new H,this.fp=!1,this.fpEye=new H}setFP(t){t!==this.fp&&(this.fp=t,t?(this.tpPitch=this.pitch,this.pitch=.06,this.free=null):(this.pitch=this.tpPitch??.32,this.cur=.6,this.free=null))}get moveYaw(){return this.free?this.free.yaw:this.yaw}update(t,e,s,o){let i=!!e.keys?.has("alt");i&&(this.free||={yaw:this.yaw,pitch:this.pitch}),this.yaw-=e.look.dx*.005;let r=this.fp?-1.35:this.minPitch,a=Math.min(1.25,this.pitch+e.look.dy*.004);if(this.pitch=a>=r?a:this.pitch<r?Math.max(a,this.pitch+(r-this.pitch)*Math.min(1,t*3)):r,!i&&this.free){let u=Math.atan2(Math.sin(this.free.yaw-this.yaw),Math.cos(this.free.yaw-this.yaw)),p=Math.min(1,t*12);this.yaw+=u*p,this.pitch+=(this.free.pitch-this.pitch)*p,Math.abs(u)<.01&&Math.abs(this.free.pitch-this.pitch)<.01&&(this.yaw=this.free.yaw,this.pitch=this.free.pitch,this.free=null)}if(this.dist=Math.min(40,Math.max(3,this.dist+e.zoom*1.2)),this.fp){let u=this.fpEye.set(s.x,o??s.y+1.64,s.z),p=Math.cos(this.pitch);this.target.copy(u),this.camera.position.copy(u),this.camera.lookAt(u.x-Math.sin(this.yaw)*p,u.y-Math.sin(this.pitch),u.z-Math.cos(this.yaw)*p);return}let l=.55;this.target.lerp(new H(s.x+Math.cos(this.yaw)*l,s.y+1.6,s.z-Math.sin(this.yaw)*l),Math.min(1,t*12));let c=new H(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch)),h=e.aim?Math.min(this.dist,2.4):this.dist,f=Math.min(80,Math.ceil(h/.5)),d=h;for(let u=1;u<=f;u++){let p=d*u/f,x=this.target.x+c.x*p,m=this.target.y+c.y*p,g=this.target.z+c.z*p,w=this.world.isBlocked(x,g,.3);if(w&&!w.water&&m<w.top+.5||m<this.world.terrain.heightAt(x,g)+.4){h=Math.max(1.2,p-.6);break}}this.cur+=(h-this.cur)*Math.min(1,t*(h<this.cur?18:e.aim===!1&&this.cur<2.6?10:4)),this.camera.position.copy(this.target).addScaledVector(c,this.cur),this.camera.lookAt(this.target)}};var Xs=(n,t={})=>new Gt({color:n,roughness:.85,...t}),sh=Xs("#f4f1ea",{roughness:1}),sm=Xs("#b31f2a",{roughness:.7}),Oy=Xs("#141414",{roughness:.5}),vu=Xs("#d9b24a",{roughness:.35,metalness:.7}),Uy=1.655;function Vy(n=.35){let t=new St;t.add(new A(new $e(.19,.045,8,20).rotateX(Math.PI/2),sh));let e=new A(new an(.185,.42,16,1,!0),sm);e.position.set(0,.2,0),t.add(e);let s=new St;s.position.set(0,.4,0),s.rotation.z=-n*2.2,t.add(s);let o=new A(new an(.07,.22,10),sm);o.position.set(0,.08,0),s.add(o);let i=new A(new de(.055,10,8),sh);return i.position.set(0,.2,0),s.add(i),t.position.set(0,Uy+.11,-.015),t.rotation.x=-.18,t}function oh(n={}){let t=pl({skin:n.skin,shirt:"#b31f2a",pants:"#b31f2a",inner:"#f4f1ea",outer:2,hair:n.hair||"#191614",hairStyle:n.hairStyle??0,shoe:"#151515",bag:null,season:"winter"});t.body.add(Vy(n.tilt??.35)),t.body.add(new A(new $e(.168,.035,6,24).scale(1.2,1,.82).rotateX(Math.PI/2).translate(0,.98,0),Oy)),t.body.add(new A(new X(.11,.08,.03).translate(0,.98,.15),vu)),t.body.add(new A(new $e(.17,.045,6,24).scale(1.22,1,.86).rotateX(Math.PI/2).translate(0,.84,0),sh));for(let e of[t.armL,t.armR]){let s=new A(new $e(.052,.026,6,14).rotateX(Math.PI/2).translate(0,-.5,0),sh);e.add(s)}return t}function Su(){let n=pl({shirt:"#b8915f",pants:"#2d3a5c",inner:"#2b2f36",outer:2,hair:"#1b1816",hairStyle:5,shoe:"#e9e6df",bag:null,season:"winter"});n.body.add(new A(new $e(.1,.05,8,18).scale(1.1,1,1).rotateX(Math.PI/2).translate(0,1.47,0),Xs("#c8302e"))),n.body.add(new A(new X(.08,.3,.04).translate(.06,1.3,.14),Xs("#c8302e")));let t=new St;t.add(new A(new Rt(.038,.038,.2,12).translate(0,-.1,0),Xs("#1d4d2b",{roughness:.15,metalness:.2}))),t.add(new A(new Rt(.014,.034,.1,10).translate(0,.05,0),Xs("#1d4d2b",{roughness:.15}))),t.add(new A(new Rt(.016,.016,.05,8).translate(0,.11,0),vu)),t.add(new A(new Rt(.039,.039,.07,12).translate(0,-.1,0),Xs("#efe6cf"))),t.position.set(0,-.62,.04),t.rotation.x=.25,n.armR.add(t);let e=new St;return e.add(new A(new X(.26,.28,.12).translate(0,-.2,0),Xs("#a8202b",{roughness:.6}))),e.add(new A(new X(.27,.035,.125).translate(0,-.12,0),vu)),e.add(new A(new $e(.06,.01,6,12,Math.PI).translate(0,-.06,0),Xs("#d9b24a"))),e.position.set(0,-.6,.02),n.armL.add(e),n}function ih(n,t,e){n.phase=t,ml(n,e,0)}function gl(n,t,e=0){n.legL.rotation.x=n.legR.rotation.x=0,n.kneeL.rotation.x=n.kneeR.rotation.x=.04,n.armL.rotation.x=n.armR.rotation.x=0,n.armL.rotation.z=n.armR.rotation.z=0,n.body.position.y=Math.sin(t*2.2+e)*.006}function ni(n,t,e,s=0){gl(n,t,s);let o=Math.sin(t*9+s)*.18*e;n.armL.rotation.x=-2.6*e,n.armR.rotation.x=-2.6*e,n.armL.rotation.z=-.35*e+o,n.armR.rotation.z=.35*e-o,n.body.position.y=Math.abs(Math.sin(t*7+s))*.05*e}me();De();me();var Ke=(n,t={})=>new Gt({color:n,roughness:.8,...t});function Fr(n,t,e,s=[1,1]){let o=document.createElement("canvas");o.width=n,o.height=t,e(o.getContext("2d"),n,t);let i=new ye(o);return i.colorSpace=oe,i.wrapS=i.wrapT=Ve,i.repeat.set(...s),i.anisotropy=4,i}function ki(n=1,{cross:t=!1,villa:e=!0}={}){return Fr(512,256,(s,o,i)=>{let r=ln(n),a=s.createLinearGradient(0,0,0,i);a.addColorStop(0,"#08101f"),a.addColorStop(.7,"#1a2742"),a.addColorStop(1,"#2a3550"),s.fillStyle=a,s.fillRect(0,0,o,i);for(let l=0;l<14;l++){let c=r()*o,h=26+r()*40,f=50+r()*110;s.fillStyle="#0f1729",s.fillRect(c,i-f,h,f);for(let d=i-f+6;d<i-4;d+=9)for(let u=c+4;u<c+h-4;u+=7)r()<.32&&(s.fillStyle=r()<.8?"#f5c46a":"#cfe3ff",s.fillRect(u,d,3,4))}if(t){let l=o*.68,c=i*.36;s.shadowColor="#ff2a2a",s.shadowBlur=14,s.fillStyle="#ff3b3b",s.fillRect(l-2,c-16,4,34),s.fillRect(l-9,c-8,18,4),s.shadowBlur=0}if(e){s.fillStyle="#c9c6c0",s.fillRect(0,i*.28,o*.34,i),s.fillStyle="#9d9a94",s.fillRect(o*.34,i*.32,8,i);for(let[l,c]of[[30,110],[110,110],[30,190],[110,190]])s.fillStyle="#3a3f4a",s.fillRect(l,c,34,26),s.fillStyle=r()<.5?"#f2c66d":"#3a3f4a",s.fillRect(l+3,c+3,28,20)}for(let l=0;l<60;l++)s.fillStyle="rgba(255,255,255,.7)",s.fillRect(r()*o,r()*i*.6,1.5,1.5)})}var ae={F2:2.8,RUN0:-1.3,RUN1:-5.1,N:16};function rh(n,t){return t>=0?0:t<ae.RUN1?ae.F2:n<-.05?ae.F2*Math.min(1,Math.max(0,(ae.RUN0-t+.12)/(ae.RUN0-ae.RUN1))):ae.F2}var om=(n,t)=>t>=3?9:t>=0?2.55:5.3;function im(){let n=new Eo;n.background=new Ft("#0a1120");let t=new St;n.add(t);let e=[],s=(ot,P,Ut,Yt,Ae,_t,Ne)=>{let lt=new A(new X(P-ot,Yt-Ut,_t-Ae).translate((ot+P)/2,(Ut+Yt)/2,(Ae+_t)/2),Ne);return t.add(lt),lt},o=(ot,P,Ut,Yt)=>{let Ae=new H(...ot),_t=new H(...P),Ne=Ae.distanceTo(_t),lt=new A(new Rt(Ut,Ut,Ne,8),Yt);return lt.position.copy(Ae).add(_t).multiplyScalar(.5),lt.quaternion.setFromUnitVectors(new H(0,1,0),_t.clone().sub(Ae).normalize()),t.add(lt),lt},i=Ke("#ebe8e3",{roughness:.95}),r=Ke("#d3c29c",{roughness:1}),a=Ke("#7f7d78",{roughness:1}),l=Ke("#2b2b2b",{roughness:.6}),c=Ke("#c9ccd0",{metalness:.85,roughness:.28}),h=Ke("#8f969d",{metalness:.6,roughness:.5}),f=ot=>Fr(128,128,P=>{P.fillStyle="#c9c6bf",P.fillRect(0,0,128,128);let Ut=ln(5);for(let Yt=0;Yt<500;Yt++)P.fillStyle=`rgba(${Ut()<.5?90:240},${Ut()<.5?90:236},${Ut()<.5?85:230},.25)`,P.fillRect(Ut()*128,Ut()*128,2,2);P.strokeStyle="rgba(110,105,98,.55)",P.lineWidth=2,P.strokeRect(0,0,64,64),P.strokeRect(64,64,64,64),P.strokeRect(64,0,64,64),P.strokeRect(0,64,64,64)},ot),d=Fr(128,128,ot=>{ot.fillStyle="#86837d",ot.fillRect(0,0,128,128);let P=ln(9);for(let Ut=0;Ut<700;Ut++){let Yt=100+P()*70;ot.fillStyle=`rgba(${Yt},${Yt-3},${Yt-8},.35)`,ot.fillRect(P()*128,P()*128,2+P()*3,2)}},[3,3]);t.add(new A(new ue(4.2,4.6).rotateX(-Math.PI/2).translate(.1,0,2.3),Ke("#ffffff",{map:d,roughness:1}))),s(-2,2.2,2.55,2.75,-.05,3,a),s(-2,2.2,2.75,9,0,3,Ke("#e4e0d8",{roughness:1})),s(-2.1,-2,0,2.55,-.05,3,i),s(-2.1,-2,0,2.6,3,4.7,r),s(-1.99,-1.97,0,2,3.4,4.2,Ke("#c2ad80",{roughness:.7}));for(let ot=0;ot<3;ot++)s(-2,-1.84,1.4,1.68,1.9+ot*.26,2.1+ot*.26,Ke("#bfc3c6",{roughness:.5}));o([-1.95,1.2,1.85],[-1.95,1.2,2.75],.02,Ke("#e0b32a",{roughness:.5})),s(2.2,2.3,0,2.6,-.05,4.7,i),s(-2.1,-.45,0,2.3,4.6,4.7,Ke("#b9b2a8",{roughness:1})),s(.45,2.3,0,2.3,4.6,4.7,Ke("#b9b2a8",{roughness:1}));let u=new St;u.position.set(0,0,4.63),t.add(u),u.add(new A(new X(.9,2.05,.04).translate(0,1.025,0),Ke("#141414",{roughness:.5,metalness:.3})));for(let[ot,P,Ut,Yt]of[[.96,.05,0,2.06],[.96,.05,0,.02],[.05,2.06,-.47,1.03],[.05,2.06,.47,1.03]])u.add(new A(new X(ot,P,.06).translate(Ut,Yt,0),Ke("#8e1b24",{roughness:.5})));u.add(new A(new X(.03,.14,.05).translate(.36,1.05,-.04),Ke("#bfa15a",{metalness:.8,roughness:.3})));let p=new A(new ue(16,8),new pe({map:ki(3,{villa:!1})}));p.position.set(0,3.2,9),p.rotation.y=Math.PI,t.add(p);let x=new A(new ue(12,8),new pe({map:ki(4,{villa:!1})}));x.position.set(7,3.2,3),x.rotation.y=-Math.PI/2,t.add(x);let m=12;for(let ot=0;ot<m;ot++){let P=3.9-(ot+.5)*(3.5/m),Ut=(ot+1)*(2.75/m);s(1.3,2.15,Ut-.03,Ut,P-.14,P+.14,h)}for(let ot of[1.3,2.15])o([ot,0,3.95],[ot,2.75,.4],.035,h);for(let ot=0;ot<=4;ot++){let P=ot/4,Ut=3.9-P*3.5,Yt=P*2.75;o([1.28,Yt,Ut],[1.28,Yt+.95,Ut],.015,h)}o([1.28,.95,3.9],[1.28,3.7,.4],.022,h),s(-2,-1.25,0,2.55,-.1,0,i),s(-.35,2.2,0,2.55,-.1,0,i),s(-1.25,-.35,2.12,2.55,-.1,0,i),s(-1.3,1.3,2.55,5.3,-.1,0,i),o([-2,2.3,.04],[2.2,2.3,.04],.025,Ke("#d9d6d0",{roughness:.6})),s(-1.3,-1.25,0,2.12,-.12,.02,l),s(-.35,-.3,0,2.12,-.12,.02,l),s(-1.3,-.3,2.07,2.12,-.12,.02,l);let g=Fr(128,256,ot=>{ot.fillStyle="#f1efea",ot.fillRect(0,0,128,256),ot.fillStyle="#9b978f";for(let P=14;P<250;P+=9)for(let Ut=12;Ut<120;Ut+=9)ot.beginPath(),ot.arc(Ut,P,2.2,0,7),ot.fill();ot.strokeStyle="#2b2b2b",ot.lineWidth=6,ot.strokeRect(3,3,122,250)}),w=new St;w.position.set(-1.25,0,-.05),t.add(w),w.add(new A(new X(.9,2.05,.05).translate(.45,1.025,0),Ke("#ffffff",{map:g,roughness:.6})));let b=new pe({color:"#4aa8ff"}),M=(ot,P,Ut,Yt)=>{ot.add(new A(new X(.08,.26,.03).translate(P,Ut,Yt),Ke("#1b1d22",{roughness:.35,metalness:.4})));let Ae=[];for(let _t=0;_t<4;_t++)for(let Ne=0;Ne<3;Ne++)Ae.push(new ue(.014,.014).translate(P-.02+Ne*.02,Ut+.06-_t*.028,Yt+.016));ot.add(new A(Wy(Ae),b))};M(w,.78,1.1,.03),w.add(new A(new X(.03,.18,.04).translate(.8,.95,.05),c));let T=new St;T.position.set(.62,0,.26),t.add(T);let S=Ke("#151515",{roughness:.7}),E=Ke("#f2f2f0",{roughness:.35,metalness:.2});for(let ot of[-.34,.34]){let P=new A(new $e(.31,.022,8,28),S);P.position.set(ot,.33,0),T.add(P),T.add(new A(new $e(.27,.006,4,24).translate(ot,.33,0),c))}let R=(ot,P,Ut=.018)=>{let Yt=o(ot,P,Ut,E);t.remove(Yt),T.add(Yt)};R([-.34,.33,0],[-.02,.36,0]),R([-.02,.36,0],[-.1,.86,0]),R([-.1,.86,0],[.26,.84,0]),R([.26,.84,0],[-.02,.36,0]),R([.26,.84,0],[.34,.33,0]),R([-.1,.86,0],[-.34,.33,0],.012);{let ot=o([.24,.98,-.18],[.24,.98,.18],.016,S);t.remove(ot),T.add(ot);let P=new A(new X(.2,.04,.07).translate(-.12,.92,0),S);T.add(P)}T.rotation.z=.04;let I=new A(new Rt(.16,.16,.04,20).translate(.2,2.53,1.5),new pe({color:"#fff1d6"}));t.add(I),s(-1.3,-.1,-.02,0,-1.3,0,(ot=>Ke("#ffffff",{map:f(ot),roughness:.45}))([1,1]));let B=(ae.RUN0-ae.RUN1)/ae.N,F=ae.F2/ae.N,G=Ke("#d8d4cc",{roughness:.5}),L=Ke("#5d5a55",{roughness:.6});for(let ot=0;ot<ae.N;ot++){let P=ae.RUN0-ot*B,Ut=P-B,Yt=(ot+1)*F;s(-1.3,-.1,0,Yt,Ut,P,G),s(-1.28,-.12,Yt-.006,Yt+.004,P-.05,P,L)}s(-1.3,1.3,0,ae.F2,-6.3,ae.RUN1,Ke("#ffffff",{map:f([2,1]),roughness:.45})),s(0,1.3,0,ae.F2,ae.RUN1,-.1,Ke("#ffffff",{map:f([1,4]),roughness:.45})),s(-1.4,-1.3,0,5.3,-6.4,0,i),s(-1.4,1.4,0,5.3,-6.4,-6.3,i),s(1.3,1.4,0,5.3,-6.4,-.1,i),s(-.1,0,0,ae.F2,ae.RUN1,-.1,i),t.add(new A(new ue(2.6,6.3).rotateX(Math.PI/2).translate(0,5.3,-3.15),Ke("#f4f2ee",{roughness:1})));for(let[ot,P,Ut,Yt,Ae]of[[-1.29,-1.27,-6.3,-.1,0],[-1.29,1.29,-6.29,-6.27,ae.F2],[1.27,1.29,-6.3,-.1,ae.F2],[0,.02,ae.RUN1,-.1,ae.F2]])s(ot,P,Ae,Ae+.1,Ut,Yt,l);o([-1.24,.9,ae.RUN0+.3],[-1.24,ae.F2+.9,ae.RUN1],.022,c),o([-.05,ae.F2+.95,ae.RUN1-.05],[-.05,ae.F2+.95,-.15],.025,c),o([-.05,ae.F2+.12,ae.RUN1-.05],[-.05,ae.F2+.12,-.15],.012,c);for(let ot=-.25;ot>ae.RUN1;ot-=.14)o([-.05,ae.F2+.12,ot],[-.05,ae.F2+.95,ot],.008,c);let U=Ke("#a5592a",{roughness:.55});s(.12,1.18,3.42,3.5,-.14,-.08,U),s(.12,1.18,5,5.08,-.14,-.08,U),s(.12,.2,3.42,5.08,-.14,-.08,U),s(1.1,1.18,3.42,5.08,-.14,-.08,U),s(.62,.68,3.42,5.08,-.14,-.08,U);let J=new A(new ue(.98,1.5),new pe({map:ki(7,{cross:!0})}));J.position.set(.65,4.25,-.115),J.rotation.y=Math.PI,t.add(J);let W=Ke("#222326",{metalness:.5,roughness:.4}),gt=ln(6);for(let ot of[.05,.42,.79]){s(.74,1.24,ae.F2+ot,ae.F2+ot+.02,-.62,-.16,W);for(let P=0;P<3;P++)s(.78+P*.15,.9+P*.15,ae.F2+ot+.02,ae.F2+ot+.1,-.55,-.27,Ke(["#2a2a2a","#e6e3dc","#7a4a2a","#c8302e","#3d5a8a"][Math.floor(gt()*5)]))}for(let[ot,P]of[[.74,-.62],[1.24,-.62],[.74,-.16],[1.24,-.16]])s(ot-.01,ot+.01,ae.F2,ae.F2+1,P-.01,P+.01,W);let q=Fr(128,256,ot=>{ot.fillStyle="#efece6",ot.fillRect(0,0,128,256),ot.fillStyle="#9a6a48";for(let P=20;P<236;P+=12)for(let Ut=84;Ut<118;Ut+=12)((Ut+P)%24===8||P%36===20)&&ot.fillRect(Ut,P,7,7)});s(1.25,1.3,ae.F2,ae.F2+2.12,-2.46,-2.4,Ke("#55575c",{metalness:.5,roughness:.4})),s(1.25,1.3,ae.F2,ae.F2+2.12,-1.5,-1.44,Ke("#55575c",{metalness:.5,roughness:.4})),s(1.25,1.3,ae.F2+2.06,ae.F2+2.12,-2.46,-1.44,Ke("#55575c",{metalness:.5,roughness:.4}));let K=new St;K.position.set(1.27,ae.F2,-2.4),K.rotation.y=-Math.PI/2,t.add(K),K.add(new A(new X(.9,2.05,.05).translate(.45,1.025,0),Ke("#ffffff",{map:q,roughness:.5}))),M(K,.8,1.18,.03),K.add(new A(new X(.03,.2,.05).translate(.82,.98,.05),Ke("#1b1d22",{metalness:.5,roughness:.3})));let ft=new A(new ue(.2,.08),new pe({map:Fr(64,26,ot=>{ot.fillStyle="#2b2b2b",ot.fillRect(0,0,64,26),ot.fillStyle="#e8e2d0",ot.font="bold 18px sans-serif",ot.textAlign="center",ot.fillText("201",32,20)})}));ft.position.set(1.295,ae.F2+2.3,-1.95),ft.rotation.y=-Math.PI/2,t.add(ft);let Et=Pi(.22);Et.group.position.set(1.18,ae.F2+1.55,-1.95),Et.group.rotation.y=-Math.PI/2,t.add(Et.group),e.push({obj:Et.group,glows:Et.glows});let Wt=Ws(new H(-.05,ae.F2+.97,ae.RUN1),new H(-.05,ae.F2+.97,-.2),{n:26,sag:.08,colors:[Ce.red,Ce.gold,Ce.green,Ce.warm],bulb:.02});t.add(Wt.group),e.push({obj:n,glows:Wt.glows});let et=cl(),$=ll*.95,ut={heightAt:(ot,P)=>rh(ot,P)};t.add(new A(Qo([[0,4.55],[-.35,2.2],[-.72,.6],[-.72,-1.2]],$,ut,.012,.5),et));for(let ot=0;ot<ae.N;ot++){let P=ae.RUN0-ot*B,Ut=(ot+1)*F;s(-.72-$/2,-.72+$/2,Ut+.004,Ut+.016,P-B-.002,P,et),s(-.72-$/2,-.72+$/2,Ut-F+.004,Ut+.016,P,P+.012,et)}t.add(new A(Qo([[-.72,ae.RUN1+.02],[-.72,-5.7],[.65,-5.7],[.65,-1.95],[1.25,-1.95]],$,ut,.012,.4),et)),e.push({obj:n,glows:[]});let wt=Lr(e,.12,{twinkle:.35});n.add(wt),n.add(new To("#dfe6f5","#3b3631",.6));let st=new en("#ffd9a8",7,8,2);st.position.set(.2,2.35,1.5),n.add(st);let rt=new en("#f4f1ea",4,5,2);rt.position.set(-.7,2.4,-.7),n.add(rt);let Xt=new en("#f4f1ea",9,9,2);Xt.position.set(.6,5.1,-2.6),n.add(Xt);let Ot=new en("#f4f1ea",5,6,2);Ot.position.set(0,5.1,-5.6),n.add(Ot);for(let[ot,P]of[[.6,-2.6],[0,-5.6]])t.add(new A(new X(.5,.03,.5).translate(ot,5.28,P),new pe({color:"#fbfaf6"})));let Qt=new en("#ffcf94",0,5,2);Qt.position.set(1,ae.F2+1.4,-1.95),n.add(Qt);let ee=220,dt=ln(11),at=new Float32Array(ee*3),Ht=[];for(let ot=0;ot<ee;ot++)Ht.push([-2+dt()*4.2,3+dt()*6,dt()*7,.3+dt()*.4]);let At=new Zt;At.setAttribute("position",new _e(at,3));let Lt=new wo(At,new Mi({color:"#eef3ff",size:.035,transparent:!0,opacity:.85,depthWrite:!1}));Lt.frustumCulled=!1,n.add(Lt);let ge=ot=>{wt.material.uniforms.uT.value=ot;for(let P=0;P<ee;P++){let[Ut,Yt,Ae,_t]=Ht[P];at[P*3]=Ut+Math.sin(ot*.7+P)*.15,at[P*3+1]=7-(Ae+ot*_t)%7,at[P*3+2]=Yt}At.attributes.position.needsUpdate=!0};ge(0);let Jt=[[-2.1,-2,0,4.7],[2.2,2.3,-.1,4.7],[-2.1,-.45,4.6,4.7],[.45,2.3,4.6,4.7],[-.45,.45,4.58,4.7],[-2.1,-1.25,-.1,0],[-.35,2.3,-.1,0],[1.25,2.2,.3,4],[.2,1.05,0,.42],[-2,-1.82,1.8,2.7],[-1.4,-1.3,-6.4,0],[-1.4,1.4,-6.4,-6.3],[1.3,1.4,-6.4,0],[-.1,0,ae.RUN1,0],[.72,1.3,-.66,-.1]],le=[[-1.95,2.15,.05,4.55],[-1.25,-.15,-6.25,-.05],[-1.25,1.25,-6.25,ae.RUN1-.05],[.05,1.25,ae.RUN1-.05,-.15]];return{scene:n,group:t,update:ge,cols:Jt,rects:le,where:(ot,P,Ut)=>P>=0?"19-6 \xB7 1\uCE35 \uD544\uB85C\uD2F0":Ut<ae.F2-.3?"19-6 \xB7 \uACC4\uB2E8":"19-6 \xB7 2\uCE35 \uBCF5\uB3C4",bldLeaf:w,aptLeaf:K,doorLight:Qt,bldCol:[-1.25,-.35,-.1,0],bldOpenCol:[-1.3,-1.18,-.95,0],entry:[0,3.95,Math.PI],gatePt:[0,4.2],bldPt:[-.8,.55],aptPt:[.82,-1.95],aptBack:[.7,-1.95,-Math.PI/2],pathBld:[[0,3.95],[-.35,2.2],[-.8,.6]],pathUp:[[-.8,.6],[-.72,-.4],[-.72,ae.RUN0],[-.72,ae.RUN1],[-.6,-5.7],[.55,-5.7],[.65,-5],[.65,-2.2],[.82,-1.95]]}}function Wy(n){let t=[],e=[],s=0;for(let i of n){let r=i.attributes.position.array;t.push(...r);let a=i.index.array;for(let l of a)e.push(l+s);s+=r.length/3}let o=new Zt;return o.setAttribute("position",new Nt(t,3)),o.setIndex(e),o}var mt=(n,t={})=>new Gt({color:n,roughness:.8,...t}),Xy={H:2.45};function Pn(n,t,e,s=[1,1]){let o=document.createElement("canvas");o.width=n,o.height=t,e(o.getContext("2d"),n,t);let i=new ye(o);return i.colorSpace=oe,i.wrapS=i.wrapT=Ve,i.repeat.set(...s),i.anisotropy=4,i}var Yy=()=>Pn(256,256,(n,t,e)=>{let s=ln(8);for(let o=0;o<e;o+=32)for(let i=o/32%2?-64:0;i<t;i+=128){let r=128+s()*26;n.fillStyle=`rgb(${r},${r*.5},${r*.3})`,n.fillRect(i,o,127,31),n.strokeStyle="rgba(60,25,12,.22)";for(let a=0;a<5;a++)n.beginPath(),n.moveTo(i,o+4+s()*24),n.lineTo(i+127,o+4+s()*24),n.stroke()}},[3,4]),qy=()=>Pn(128,128,(n,t,e)=>{n.fillStyle="#efe9df",n.fillRect(0,0,t,e);let s=ln(2);for(let o=0;o<400;o++)n.fillStyle=`rgba(${s()<.5?255:180},${s()<.5?250:170},${s()<.5?240:160},.12)`,n.fillRect(s()*t,s()*e,2,2)},[4,2]);function jy(n){return Pn(1024,128,(t,e,s)=>{t.clearRect(0,0,e,s);let o=[...n],i=e/o.length;o.forEach((r,a)=>{if(r===" ")return;let l=a*i+i/2;t.fillStyle=a%2?"#1f6b3a":"#b71c1c",t.beginPath(),t.moveTo(l-i*.42,10),t.lineTo(l+i*.42,10),t.lineTo(l,s-6),t.closePath(),t.fill(),t.fillStyle="#fff6dc",t.font=`700 ${Math.round(i*.5)}px Cinzel, serif`,t.textAlign="center",t.fillText(r,l,62)})})}function $y(){let n=document.createElement("canvas");n.width=256,n.height=144;let t=new ye(n);t.colorSpace=oe;let e=n.getContext("2d"),s=o=>{e.fillStyle="#1a0d08",e.fillRect(0,0,256,144),e.fillStyle="#4a2a1a",e.fillRect(40,112,176,14),e.fillRect(60,104,136,10);for(let i=0;i<26;i++){let r=60+i*53%140,a=.5+.5*Math.sin(o*9+i*1.7),l=30+a*50+i%3*8,c=e.createRadialGradient(r,110,2,r,110-l*.5,l*.7);c.addColorStop(0,"rgba(255,240,170,.9)"),c.addColorStop(.4,"rgba(255,140,40,.6)"),c.addColorStop(1,"rgba(120,20,0,0)"),e.fillStyle=c,e.beginPath(),e.ellipse(r,110-l*.4,10+a*6,l*.6,0,0,7),e.fill()}t.needsUpdate=!0};return s(0),{tex:t,draw:s}}var is=Xy.H,Bi=2.05,Gr=.1,Ky={hall:[-2.5,1.9,-2.8,0],room2:[-4.7,-.85,-6,-2.8],room1:[.2,4.7,-6.2,-2.8],kitchen:[1.9,3.95,-2.8,0],bath:[-4.2,-2.5,-1.55,-.2],front:[-1.4,-.4],door2:[-2.1,-1.3],door1:[.75,1.65],bathDoor:[-1.35,-.55]};function rm(){let n=new Eo;n.background=new Ft("#120e0c");let t=new St;n.add(t);let e=[],s=[],o=Ky,i=new A(new ue(9.4,6.2).rotateX(-Math.PI/2).translate(0,0,-3.1),mt("#ffffff",{map:Yy(),roughness:.55}));i.material.map.repeat.set(6,5),t.add(i);let r=Pn(64,64,y=>{y.fillStyle="#9a958e",y.fillRect(0,0,64,64),y.fillStyle="#b9b4ac",y.fillRect(1,1,30,30),y.fillRect(33,33,30,30),y.fillStyle="#aaa59d",y.fillRect(33,1,30,30),y.fillRect(1,33,30,30)},[4,3]);t.add(new A(new ue(1.4,1).rotateX(-Math.PI/2).translate(-.9,.005,-.5),mt("#ffffff",{map:r,roughness:.6}))),t.add(new A(new X(1.4,.04,.04).translate(-.9,.02,-1),mt("#6b4f38")));let a=Pn(64,64,y=>{y.fillStyle="#e8e4dc",y.fillRect(0,0,64,64),y.strokeStyle="#c9c3b8",y.lineWidth=2,y.strokeRect(0,0,32,32),y.strokeRect(32,32,32,32),y.strokeRect(32,0,32,32),y.strokeRect(0,32,32,32)},[4,6]);t.add(new A(new ue(2.05,2.8).rotateX(-Math.PI/2).translate(2.925,.004,-1.4),mt("#ffffff",{map:a,roughness:.5}))),t.add(new A(new ue(9.4,6.2).rotateX(Math.PI/2).translate(0,is,-3.1),mt("#f4f0ea",{roughness:1})));let l=mt("#ffffff",{map:qy(),roughness:.95}),c=(y,O,tt,yt,se=[])=>{let ze=Math.abs(yt-O)<1e-6,ke=ze?Math.min(y,tt):Math.min(O,yt),Oe=ze?Math.max(y,tt):Math.max(O,yt),re=ze?O:y,_=(Q,j,Y,Pt)=>{if(j-Q<.01)return;let te=ze?new X(j-Q,Pt-Y,Gr).translate((Q+j)/2,(Y+Pt)/2,re):new X(Gr,Pt-Y,j-Q).translate(re,(Y+Pt)/2,(Q+j)/2);t.add(new A(te,l))},D=ke;for(let[Q,j]of se.slice().sort((Y,Pt)=>Y[0]-Pt[0]))_(D,Q,0,is),_(Q,j,Bi,is),D=j;_(D,Oe,0,is)};c(-4.2,0,4.7,0,[o.front]),c(-2.5,-2.8,-2.5,0,[o.bathDoor]),c(-4.2,-1.55,-4.2,0),c(-4.2,-1.55,-2.5,-1.55),c(-4.7,-2.8,4.7,-2.8,[o.door2,o.door1]),c(-4.7,-6,-4.7,-2.8),c(-4.7,-6,-.85,-6),c(-.85,-6,-.85,-2.8),c(.2,-6.2,.2,-2.8),c(.2,-6.2,4.7,-6.2),c(4.7,-6.2,4.7,-2.8),c(3.95,-2.8,3.95,0);let h=mt("#7a5a40");for(let[y,O,tt,yt]of[[-2.44,-2.74,1.9,-2.74],[.26,-6.14,4.64,-6.14],[.26,-6.14,.26,-2.86],[4.64,-6.14,4.64,-2.86],[-2.44,-2.74,-2.44,-1.38],[-2.44,-.52,-2.44,-.06]]){let se=Math.hypot(tt-y,yt-O),ze=new X(Math.abs(tt-y)>.01?se:.02,.08,Math.abs(yt-O)>.01?se:.02).translate((y+tt)/2,.04,(O+yt)/2);t.add(new A(ze,h))}let f=mt("#b8652f",{roughness:.55}),d=mt("#99511f",{roughness:.6}),u=(y,O=f)=>{let tt=new St;return tt.add(new A(new X(y,2,.04).translate(y/2,1,0),O)),tt.add(new A(new de(.03,8,6).translate(y-.08,1,.04),mt("#c9a54a",{metalness:.8,roughness:.3}))),tt},p=u(1,mt("#d4d1cb",{roughness:.45,metalness:.2}));for(let y of[-.035,.035])p.add(new A(new X(.08,.26,.025).translate(.86,1.1,y),mt("#1b1d22",{roughness:.35,metalness:.4})));let x=u(.8);x.position.set(-1.3,0,-2.8),x.rotation.y=Math.PI/2-.3,t.add(x);let m=u(.9);m.position.set(1.65,0,-2.8),m.rotation.y=Math.PI/2-.35,t.add(m);let g=u(.8);g.position.set(-2.44,0,-.55),g.rotation.y=Math.PI/2+1.3,t.add(g);let w=new A(new ue(.2,.12),new pe({map:Pn(64,40,y=>{y.fillStyle="#2b4f7a",y.fillRect(0,0,64,40),y.fillStyle="#fff",y.font="bold 24px sans-serif",y.textAlign="center",y.fillText("WC",32,29)})}));w.position.set(-2.44,2.22,-.95),w.rotation.y=Math.PI/2,t.add(w);for(let[y,O]of[o.bathDoor]){t.add(new A(new X(Gr+.04,.06,O-y+.12).translate(-2.5,Bi+.03,(y+O)/2),d));for(let tt of[y,O])t.add(new A(new X(Gr+.04,Bi,.06).translate(-2.5,Bi/2,tt),d))}for(let[y,O,tt]of[[o.door2[0],o.door2[1],-2.8],[o.door1[0],o.door1[1],-2.8],[o.front[0],o.front[1],0]]){t.add(new A(new X(O-y+.12,.06,Gr+.04).translate((y+O)/2,Bi+.03,tt),d));for(let yt of[y,O])t.add(new A(new X(.06,Bi,Gr+.04).translate(yt,Bi/2,tt),d))}t.add(new A(new X(.9,1,.38).translate(-1.95,.5,-.24),mt("#d8cfc2",{roughness:.6})));let b=ei(.7,{snow:!1,seed:5});b.group.position.set(-1.95,1,-.24),t.add(b.group),s.push({obj:b.group,glows:b.glows});let M=ln(3);for(let y=0;y<5;y++){let O=["#222","#e9e6df","#7a4a2a","#222","#c8302e"][y];for(let tt of[-.06,.06])t.add(new A(new X(.1,.08,.26).rotateY(M()*.6-.3).translate(-1.3+y*.22+tt,.04,-.35-M()*.3),mt(O)))}let T=Pn(128,96,y=>{y.fillStyle="#c49a64",y.fillRect(0,0,128,96),y.fillStyle="#a77e4a",y.fillRect(0,40,128,14),y.fillStyle="#2a2a2a",y.font="bold 26px sans-serif",y.textAlign="center",y.fillText("\uC774\uC0BF\uC9D0",64,34)}),S=mt("#ffffff",{map:T,roughness:1});for(let[y,O,tt,yt,se,ze]of[[-.3,0,-2.45,.6,.45,.5],[-.3,.45,-2.45,.5,.38,.42],[.3,0,-2.5,.45,.4,.42]])t.add;for(let y=0;y<3;y++){let O=new St;O.position.set(.05+y*.32,1.35,-.06),O.rotation.y=Math.PI,t.add(O);let tt=y%2?"#1f6b3a":"#b71c1c";O.add(new A(new X(.12,.24,.04).translate(0,-.12,0),mt(tt))),O.add(new A(new X(.17,.09,.04).translate(.03,-.27,0),mt(tt))),O.add(new A(new X(.14,.06,.05),mt("#f4f1ea")))}let E=(y,O,tt,yt,se=.14,ze=.025)=>{let ke=Ws(y,O,{n:tt,sag:se,colors:yt,bulb:ze});t.add(ke.group),s.push({obj:n,glows:ke.glows})},R=(y,O,tt)=>new H(y,O,tt);E(R(-2.4,is-.1,-2.7),R(1.85,is-.1,-2.7),34,[Ce.red,Ce.gold,Ce.green,Ce.warm],.25),E(R(-2.4,is-.1,-.1),R(1.85,is-.1,-.1),30,[Ce.warm,Ce.gold],.2),E(R(-2.4,is-.1,-.1),R(-2.4,is-.1,-2.7),18,[Ce.warm,Ce.gold],.15);let I=new St;t.add(I),I.add(new A(new X(.62,.86,1.9).translate(3.62,.43,-1.8),mt("#f1efea",{roughness:.5}))),I.add(new A(new X(.66,.04,1.94).translate(3.6,.88,-1.8),mt("#3c3f44",{roughness:.3}))),I.add(new A(new X(.4,.02,.5).translate(3.62,.9,-2.2),mt("#b8bcc2",{metalness:.8,roughness:.3}))),I.add(new A(new X(.5,.6,1.6).translate(3.7,1.95,-1.9),mt("#f1efea",{roughness:.5}))),I.add(new A(new X(.7,1.8,.68).translate(3.58,.9,-.42),mt("#d7dadf",{metalness:.4,roughness:.35})));let z=new A(new X(.42,.05,.42).translate(3.55,.93,-1.45),mt("#ffffff",{map:Pn(64,64,y=>{y.fillStyle="#f2efe8",y.fillRect(0,0,64,64),y.fillStyle="#c62828",y.font="bold 15px sans-serif",y.textAlign="center",y.fillText("PIZZA",32,37)})}));I.add(z),["#1d4d2b","#3b1520","#8ad19a"].forEach((y,O)=>{I.add(new A(new Rt(.04,.04,.26,12).translate(3.5,1.03,-1-O*.12),mt(y,{roughness:.12}))),I.add(new A(new Rt(.015,.035,.1,10).translate(3.5,1.21,-1-O*.12),mt(y,{roughness:.12})))}),E(R(3.4,1.62,-2.7),R(3.4,1.62,-1.1),16,[Ce.red,Ce.green,Ce.gold],.08,.02);let B=Pn(64,64,y=>{y.fillStyle="#eef0f0",y.fillRect(0,0,64,64),y.strokeStyle="#c3c9cc",y.lineWidth=2;for(let[O,tt]of[[0,0],[32,0],[0,32],[32,32]])y.strokeRect(O+1,tt+1,30,30)},[5,6]),F=mt("#ffffff",{map:B,roughness:.3}),G=mt("#fbfbf9",{roughness:.15});t.add(new A(new ue(1.7,1.55).rotateX(-Math.PI/2).translate(-3.35,.006,-.775),mt("#ffffff",{map:r,roughness:.5})));for(let[y,O,tt,yt]of[[1.55,-4.145,-.775,Math.PI/2],[1.7,-3.35,-1.495,0],[1.7,-3.35,-.055,Math.PI]]){let se=new A(new ue(y,2.2),F);se.position.set(O,1.1,tt),se.rotation.y=yt,t.add(se)}t.add(new A(new Rt(.17,.13,.4,18).scale(1.25,1,1).translate(-3.84,.2,-.95),G)),t.add(new A(new Rt(.2,.2,.04,18).scale(1.25,1,1).translate(-3.84,.42,-.95),G)),t.add(new A(new X(.2,.36,.42).translate(-4.04,.62,-.95),G)),t.add(new A(new X(.5,.14,.36).translate(-2.88,.82,-1.32),G)),t.add(new A(new X(.14,.75,.14).translate(-2.88,.37,-1.4),G)),t.add(new A(new ue(.44,.56).translate(-2.88,1.45,-1.49),new pe({color:"#b6c1c9"}))),t.add(new A(new X(.7,.03,.14).translate(-3.55,1.32,-1.47),mt("#d7dadd",{metalness:.5,roughness:.3}))),["#2f7fd0","#f0e9d8","#e05a8c","#3cae8a","#ffffff"].forEach((y,O)=>t.add(new A(new Rt(.03,.03,.16+O%2*.05,10).translate(-3.82+O*.13,1.42+O%2*.025,-1.46),mt(y,{roughness:.3}))));let L=new St;L.position.set(-2.33,0,-2),L.rotation.z=.1,t.add(L),L.add(new A(new X(.04,1.5,.48).translate(0,.75,0),mt("#c9a56a",{roughness:.5}))),L.add(new A(new ue(.4,1.4).rotateY(Math.PI/2).translate(.022,.75,0),new pe({color:"#aab6bf"})));let U=Pn(128,176,y=>{y.fillStyle="#f7f5f0",y.fillRect(0,0,128,176),y.fillStyle="#333",y.font="bold 20px serif",y.textAlign="center",y.fillText("2025",64,30);let O=["#8a5a36","#e8d9b8","#f3efe6","#c58b4a","#6b3f24","#efe3c8"];for(let tt=0;tt<3;tt++)for(let yt=0;yt<4;yt++)y.fillStyle=O[(tt*4+yt)%6],y.beginPath(),y.arc(20+yt*29,52+tt*30,11,0,7),y.fill(),y.strokeStyle="#ccc",y.stroke();y.fillStyle="#999";for(let tt=0;tt<6;tt++)for(let yt=0;yt<14;yt++)y.fillRect(10+yt*8,140+tt*5,5,2)}),J=new A(new ue(.3,.42),new Gt({map:U,roughness:.9}));J.position.set(3.225,1.3,-.42),J.rotation.y=-Math.PI/2,t.add(J),[["#3b6fb5",1.58,-.6],["#d8473a",1.05,-.22],["#f2c75c",1.6,-.25],["#5c9e5a",.98,-.62],["#e889b5",1.2,-.66]].forEach(([y,O,tt])=>t.add(new A(new X(.012,.06,.045).translate(3.222,O,tt),mt(y,{roughness:.4}))));let W=new St;W.position.set(3.22,.95,-.2),t.add(W);let gt=mt("#141414",{roughness:.9});W.add(new A(new de(.07,10,8).scale(.6,1,1),gt)),W.add(new A(new de(.06,10,8).scale(.6,.9,1).translate(0,.1,0),gt));for(let y of[-.035,.035])W.add(new A(new an(.02,.05,6).translate(0,.17,y),gt));let q=new St;q.position.set(2.27,0,-2.45),t.add(q),q.add(new A(new X(.6,.85,.6).translate(0,.425,0),mt("#f3f3f1",{roughness:.35}))),q.add(new A(new $e(.17,.03,8,24).translate(0,.45,.305),mt("#c9ccd0",{metalness:.6,roughness:.3}))),q.add(new A(new Cn(.15,24).translate(0,.45,.302),mt("#2a3038",{roughness:.1}))),q.add(new A(new X(.5,.3,.38).translate(0,1,-.08),mt("#f1f0ec",{roughness:.4}))),q.add(new A(new ue(.3,.2).translate(-.05,1,.112),mt("#1c2026",{roughness:.1}))),q.add(new A(new X(.62,.03,.28).translate(0,1.45,-.16),mt("#f4f3ef",{roughness:.5})));for(let[y,O]of[[-.18,.3],[-.06,.26]])q.add(new A(new Rt(.045,.045,O,12).translate(y,1.465+O/2,-.16),mt("#a8611d",{roughness:.1,metalness:.1}))),q.add(new A(new Rt(.047,.047,.08,12).translate(y,1.465+O*.45,-.16),mt("#f3efe2",{roughness:.6}))),q.add(new A(new Rt(.016,.03,.08,10).translate(y,1.465+O+.04,-.16),mt("#1b1b1b")));q.add(new A(new X(.2,.26,.02).translate(.16,1.6,-.24),mt("#d7d4cc",{metalness:.6,roughness:.15})));let K=Pn(512,176,y=>{y.clearRect(0,0,512,176);let O=ln(31),tt=["#f6d6e2","#cfe3f6","#ffffff","#1d1d1d","#e9f3d2","#ffe6b8","#d9d2f4"];for(let yt=0;yt<7;yt++){let se=8+yt*62+O()*6,ze=8+O()*10;y.save(),y.translate(se+25,ze+78),y.rotate((O()-.5)*.12),y.translate(-25,-78),y.fillStyle=tt[yt],y.fillRect(0,0,50,156);for(let ke=0;ke<4;ke++)y.fillStyle=["#9fb7d6","#f2b6c8","#c7d9a8","#f5d48c"][(yt+ke)%4],y.fillRect(4,4+ke*36,42,32),y.fillStyle="#e8c4a2",y.beginPath(),y.arc(17,22+ke*36,6,0,7),y.arc(33,21+ke*36,6,0,7),y.fill(),y.fillStyle="#2b2b2b",y.fillRect(11,14+ke*36,12,4),y.fillRect(27,13+ke*36,12,4);y.fillStyle="rgba(90,220,90,.85)",y.fillRect(14,-4,22,9),y.restore()}y.fillStyle="#fbf6e4",y.fillRect(448,20,58,76),y.fillStyle="#c9a23a",y.beginPath(),y.arc(477,80,8,0,7),y.fill(),y.fillStyle="#888";for(let yt=0;yt<6;yt++)y.fillRect(456,34+yt*7,42,2)}),ft=new A(new ue(1.55,.53),new Gt({map:K,transparent:!0,roughness:.8}));ft.position.set(-.3,1.55,-2.745),t.add(ft);let Et=new St;Et.position.set(3.35,0,-5.82),t.add(Et);let Wt=mt("#f1f0ec",{roughness:.4}),et=mt("#18191b",{roughness:.5});Et.add(new A(new X(1.45,.04,.66).translate(0,.73,0),Wt));for(let[y,O]of[[-.68,-.28],[.68,-.28],[-.68,.28],[.68,.28]])Et.add(new A(new X(.04,.71,.04).translate(y,.355,O),Wt));Et.add(new A(new X(.34,.06,.24).translate(-.02,.78,-.12),mt("#8c9096",{metalness:.7,roughness:.3})));let $=Pn(128,80,y=>{y.fillStyle="#101624",y.fillRect(0,0,128,80);let O=ln(4);for(let tt=0;tt<9;tt++)y.fillStyle=["#5ec8ff","#ff6fa8","#9cff7a","#ffd25e"][tt%4],y.fillRect(8+O()*60,8+tt*7,20+O()*40,4);y.fillStyle="#2b3550",y.fillRect(96,6,26,68)});Et.add(new A(new X(.34,.23,.01).rotateX(-.25).translate(-.02,.95,-.25),mt("#8c9096",{metalness:.7,roughness:.3})));let ut=new A(new ue(.31,.2).rotateX(-.25).translate(-.02,.95,-.243),new pe({map:$,toneMapped:!1}));Et.add(ut),Et.add(new A(new X(.38,.02,.13).translate(-.02,.76,.12),mt("#f4f4f2",{roughness:.4}))),Et.add(new A(new ue(.34,.1).rotateX(-Math.PI/2).translate(-.02,.771,.12),new pe({color:"#7fb2ff",transparent:!0,opacity:.55,toneMapped:!1}))),Et.add(new A(new X(.3,.03,.17).translate(-.52,.765,.06),mt("#f4f4f2",{roughness:.4}))),["#ff3b6b","#ff8a3b","#ffe14a","#5cff7a","#3be0ff","#3b7bff","#a35bff","#ff5bd8"].forEach((y,O)=>Et.add(new A(new ue(.026,.026).rotateX(-Math.PI/2).translate(-.64+O*.034,.782,.02),new pe({color:y,toneMapped:!1}))));for(let y of[-.6,.6])Et.add(new A(new X(.17,.27,.19).translate(y,.885,-.18),et));Et.add(new A(new X(.19,.05,.12).translate(.3,.775,-.1),mt("#c8262c",{roughness:.4,metalness:.2}))),Et.add(new A(new Cn(.11,20).rotateX(-Math.PI/2).translate(.42,.752,.18),mt("#7d8a96",{roughness:.9}))),Et.add(new A(new de(.03,10,8).scale(.8,.5,1.2).translate(.44,.765,.2),mt("#f6f6f4",{roughness:.3})));let wt=Pn(128,128,y=>{y.fillStyle="#9a9790",y.fillRect(0,0,128,128),y.fillStyle="#f7f4ee",y.fillRect(3,3,122,122),y.fillStyle="#8e1b2a",y.fillRect(0,0,18,128),y.fillStyle="#f3d7c8";for(let O=0;O<8;O++)y.fillRect(5,10+O*14,8,2);y.strokeStyle="#e06aa0",y.lineWidth=2.5,y.beginPath(),y.moveTo(26,30),y.bezierCurveTo(36,14,46,40,56,24),y.bezierCurveTo(64,14,70,34,80,22),y.stroke(),y.fillStyle="#1d1d1d",y.beginPath(),y.ellipse(92,34,8,10,0,0,7),y.fill(),y.beginPath(),y.moveTo(84,44),y.lineTo(100,44),y.lineTo(104,84),y.lineTo(96,124),y.lineTo(88,124),y.lineTo(86,84),y.closePath(),y.fill()});Et.add(new A(new X(.02,.3,.02).translate(.12,.9,-.3),mt("#c9ccd0",{metalness:.7,roughness:.3})));let st=new A(new ue(.31,.31),mt("#ffffff",{map:wt,roughness:.7}));st.position.set(.12,1.22,-.29),st.rotation.x=-.08,Et.add(st),Et.add(new A(new X(.33,.33,.01).rotateX(-.08).translate(.12,1.22,-.297),mt("#2a2522",{roughness:.6}))),Et.add(new A(new Rt(.05,.06,.02,14).translate(-.34,.76,-.24),Wt)),Et.add(new A(new Rt(.008,.008,.36,6).translate(-.34,.94,-.24),Wt)),Et.add(new A(new Rt(.035,.07,.1,14,1,!0).translate(-.34,1.15,-.24),new pe({color:"#ffeccc",side:He,toneMapped:!1})));let rt=mt("#1c1c1e",{roughness:.4,metalness:.4});Et.add(new A(new Rt(.012,.012,.62,8).translate(-.66,1.06,-.22),rt));let Xt=new A(new Rt(.01,.01,.42,8),rt);Xt.position.set(-.56,1.42,-.1),Xt.rotation.set(.7,0,-.9),Et.add(Xt),Et.add(new A(new Rt(.025,.025,.11,10).translate(-.4,1.48,.02),rt));let Ot=new St;Ot.position.set(-.66,1.17,-.17),Et.add(Ot),Ot.add(new A(new $e(.075,.011,6,16,Math.PI),rt));for(let y of[-.075,.075])Ot.add(new A(new Rt(.04,.04,.03,12).rotateZ(Math.PI/2).translate(y,-.03,0),rt));Et.add(new A(new Rt(.02,.03,.09,8).translate(.56,1.065,-.2),mt("#ece6da",{roughness:.5}))),Et.add(new A(new de(.018,8,6).translate(.56,1.125,-.2),mt("#ece6da",{roughness:.5}))),Et.add(new A(new an(.022,.08,8).translate(.62,1.06,-.14),mt("#6fb59a",{roughness:.6}))),Et.add(new A(new de(.014,8,6).translate(.62,1.11,-.14),mt("#6fb59a",{roughness:.6}))),Et.add(new A(new X(.05,.03,.025).translate(.63,1.035,-.23),mt("#c98f5a",{roughness:.7})));let Qt=new St;Qt.position.set(-.1,0,.57),Et.add(Qt),Qt.add(new A(new Rt(.16,.16,.04,18).translate(0,.45,0),Wt));for(let y=0;y<4;y++){let O=y*Math.PI/2+.4,tt=new A(new Rt(.012,.012,.45,6),mt("#d9c3a0",{roughness:.6}));tt.position.set(Math.cos(O)*.1,.22,Math.sin(O)*.1),tt.rotation.set(Math.sin(O)*.15,0,-Math.cos(O)*.15),Qt.add(tt)}let ee=Pn(128,176,y=>{let O=y.createLinearGradient(0,0,0,176);O.addColorStop(0,"#2c6fc9"),O.addColorStop(.62,"#7fc3f0"),O.addColorStop(.63,"#f6cf3a"),O.addColorStop(1,"#f0a42a"),y.fillStyle=O,y.fillRect(0,0,128,176),y.fillStyle="#fff";for(let[tt,yt]of[[18,20],[104,32],[30,60],[96,70],[62,14]])y.beginPath(),y.arc(tt,yt,2.2,0,7),y.fill();y.save(),y.translate(64,98),y.fillStyle="#e3262b",y.beginPath(),y.arc(0,0,34,Math.PI,0),y.fill(),y.fillStyle="#fafafa",y.beginPath(),y.arc(0,0,34,0,Math.PI),y.fill(),y.fillStyle="#1b1b1b",y.fillRect(-34,-4,68,8),y.beginPath(),y.arc(0,0,11,0,7),y.fill(),y.fillStyle="#fafafa",y.beginPath(),y.arc(0,0,6.5,0,7),y.fill(),y.restore(),y.fillStyle="#1d3f8a",y.fillRect(14,146,100,10),y.fillRect(30,160,68,6)}),dt=Pn(128,176,y=>{y.fillStyle="#2f7a52",y.fillRect(0,0,128,176),y.fillStyle="#cfe8c8",y.fillRect(12,14,104,112),y.fillStyle="#5a8f6a",y.fillRect(18,20,92,100),y.fillStyle="#e8f4d8",y.beginPath(),y.arc(64,56,16,0,7),y.fill(),y.fillRect(44,74,40,46),y.fillStyle="#e9f5e0",y.fillRect(16,136,96,8);for(let O=0;O<3;O++)y.fillRect(24,150+O*7,80-O*14,3)});for(let[y,O,tt,yt,se]of[[ee,1.35,1.58,.52,.72],[dt,2.12,1.52,.46,.64]])t.add(new A(new X(yt+.04,se+.04,.015).translate(O,tt,-6.142),mt("#3a2618",{roughness:.6}))),t.add(new A(new ue(yt,se).translate(O,tt,-6.132),mt("#ffffff",{map:y,roughness:.8})));let at=new St;at.position.set(.42,0,-5.3),t.add(at);for(let y of[-.6,.6])at.add(new A(new Rt(.015,.015,1.7,8).translate(0,.85,y),mt("#2b2b2b",{metalness:.5})));at.add(new A(new Rt(.015,.015,1.24,8).rotateX(Math.PI/2).translate(0,1.66,0),mt("#2b2b2b",{metalness:.5})));let Ht=Pn(64,64,y=>{y.fillStyle="#c8202a",y.fillRect(0,0,64,64),y.fillStyle="#fff";let O=ln(2);for(let tt=0;tt<10;tt++){let yt=O()*64,se=O()*64;for(let ze=0;ze<5;ze++)y.beginPath(),y.ellipse(yt+Math.cos(ze*1.26)*4,se+Math.sin(ze*1.26)*4,3,1.6,ze*1.26,0,7),y.fill()}},[1,2]);["#1e1e1e","#3b3f47","#1f2b44","haw","#5a5f66","#151515","#7a6a58"].forEach((y,O)=>at.add(new A(new X(.42,.78,.05).translate(0,1.22,-.5+O*.16),y==="haw"?mt("#ffffff",{map:Ht,roughness:1}):mt(y,{roughness:1}))));let At=new St;At.position.set(4.38,0,-5.9),t.add(At);let Lt=mt("#c9ccd0",{metalness:.8,roughness:.3});for(let[y,O]of[[-.17,-.24],[.17,-.24],[-.17,.24],[.17,.24]])At.add(new A(new Rt(.01,.01,1.62,6).translate(y,.81,O),Lt));for(let y of[.32,.78,1.2,1.58])At.add(new A(new X(.36,.012,.5).translate(0,y,0),mt("#dfe6ea",{roughness:.15,metalness:.5})));At.add(new A(new de(.1,12,10).translate(-.04,1.31,.14),mt("#3aa0d8",{roughness:1}))),At.add(new A(new an(.025,.06,8).rotateX(Math.PI/2).translate(-.04,1.32,.25),mt("#f2b632",{roughness:.8}))),At.add(new A(new de(.085,12,10).scale(1,1.15,1).translate(.02,1.3,-.1),mt("#f2f0ea",{roughness:1}))),At.add(new A(new Rt(.03,.03,.02,10).translate(.02,1.4,-.1),new pe({color:"#ff6fd0",toneMapped:!1}))),At.add(new A(new de(.055,12,10).translate(.1,1.26,.04),mt("#1a1a1a",{roughness:.6})));let ge=Pn(64,80,y=>{y.fillStyle="#fafafa",y.fillRect(0,0,64,80),y.fillStyle="#d4202c",y.beginPath(),y.moveTo(0,0),y.lineTo(64,0),y.lineTo(64,34),y.lineTo(32,50),y.lineTo(0,34),y.fill(),y.fillStyle="#1b1b1b",y.font="bold 13px serif",y.textAlign="center",y.fillText("Bubble",32,68)});for(let y of[-.2,-.13]){let O=new A(new X(.02,.12,.07).translate(-.13,1.27,y),[mt("#fafafa"),mt("#fafafa"),mt("#fafafa"),mt("#fafafa"),mt("#ffffff",{map:ge}),mt("#ffffff",{map:ge})]);O.rotation.y=.1,At.add(O)}let Jt=new A(new ue(.31,.31),mt("#ffffff",{map:wt,roughness:.7}));Jt.position.set(0,1.74,-.05),Jt.rotation.y=-.35,At.add(Jt);let le=new A(new X(.33,.33,.01),mt("#2a2522",{roughness:.6}));le.position.set(Math.sin(-.35)*-.007,1.74,-.05-Math.cos(-.35)*.007),le.rotation.y=-.35,At.add(le);let ve=Pn(128,64,y=>{y.fillStyle="#162238",y.fillRect(0,0,60,64),y.strokeStyle="#d6b45a",y.lineWidth=2,y.strokeRect(4,4,52,56),y.fillStyle="#8c5a3a",y.beginPath(),y.arc(30,40,14,0,7),y.fill(),y.fillStyle="#4fae7c",y.fillRect(66,0,62,64),y.fillStyle="#d63b3b",y.fillRect(84,28,26,22),y.fillStyle="#f0d64a",y.beginPath(),y.moveTo(80,30),y.lineTo(97,16),y.lineTo(114,30),y.fill(),y.fillStyle="#ff9ad0",y.beginPath(),y.arc(74,52,5,0,7),y.arc(120,50,4,0,7),y.fill()}),ot=new A(new ue(.34,.17),mt("#ffffff",{map:ve,roughness:.6}));ot.position.set(0,.88,.2),ot.rotation.x=-.12,At.add(ot),At.add(new A(new X(.075,.15,.012).translate(-.05,.865,.235),mt("#f2f2f0",{roughness:.3}))),At.add(new A(new ue(.06,.08).translate(-.05,.85,.242),mt("#3c4a5e",{roughness:.5}))),At.add(new A(new X(.26,.2,.22).translate(0,.43,.08),mt("#b3462f",{roughness:.7}))),At.add(new A(new X(.27,.205,.03).translate(0,.43,.08),mt("#e21d2c",{roughness:.5}))),At.add(new A(new X(.03,.205,.225).translate(0,.43,.08),mt("#e21d2c",{roughness:.5}))),At.add(new A(new $e(.03,.008,6,12).translate(0,.545,.08),mt("#e21d2c",{roughness:.5})));for(let y=0;y<4;y++)At.add(new A(new X(.3,.3,.012).translate(0,.49,-.21+y*.03),mt(["#7a1c24","#e8e2d0","#1b1b1b","#3d5a8a"][y],{roughness:.7})));let P=new St;P.position.set(4.64,1.5,-4.95),P.rotation.y=-Math.PI/2,t.add(P),P.add(new A(new ue(.9,.9),new pe({map:ki(23,{cross:!0})})));for(let[y,O,tt,yt]of[[1,.05,0,.47],[1,.05,0,-.47],[.05,.99,-.48,0],[.05,.99,.48,0],[.04,.94,0,0]])P.add(new A(new X(y,O,.06).translate(tt,yt,.02),mt("#f2f2f2")));let Ut=mt("#2b2d33",{roughness:1});for(let y=0;y<4;y++)t.add(new A(new X(.03,2.05,.07).translate(4.6-y%2*.03,1.12,-4.38+y*.065),Ut));t.add(new A(new Rt(.012,.012,1.5,6).rotateX(Math.PI/2).translate(4.6,2.17,-4.9),mt("#bfbfbf",{metalness:.6})));let Yt=new St;Yt.position.set(.47,0,-3.1),t.add(Yt);let Ae=mt("#2a2b2e",{metalness:.5,roughness:.5});for(let[y,O]of[[-.17,-.14],[.17,-.14],[-.17,.14],[.17,.14]])Yt.add(new A(new Rt(.008,.008,.78,6).translate(y,.43,O),Ae));for(let y of[.12,.42,.78])Yt.add(new A(new X(.36,.06,.3).translate(0,y,0),mt("#3a3c40",{roughness:.6,metalness:.4,transparent:!0,opacity:.85})));[["#f2f2ee",-.08,.5,.1],["#d8473a",.08,.48,.07],["#3b6fb5",0,.84,.08],["#f2c75c",-.1,.18,.08],["#e8e2d0",.09,.2,.12]].forEach(([y,O,tt,yt])=>Yt.add(new A(new X(.11,yt,.12).translate(O,tt+yt/2-.02,0),mt(y,{roughness:.6}))));let _t=new St;_t.position.set(2.7,0,-2.92),_t.rotation.x=.22,t.add(_t),_t.add(new A(new X(.42,.62,.1).translate(0,.31,0),mt("#d6dca0",{roughness:1})));let Ne=mt("#121212",{roughness:.95});_t.add(new A(new ls(.06,.4,4,10).rotateZ(.5).translate(.02,.3,-.09),Ne)),_t.add(new A(new de(.085,12,10).translate(-.12,.56,-.1),Ne));for(let y of[-.17,-.07])_t.add(new A(new an(.025,.06,6).translate(y,.65,-.1),Ne)),_t.add(new A(new de(.022,8,6).translate(y+.005,.57,-.17),mt("#ffffff",{roughness:.4}))),_t.add(new A(new de(.011,8,6).translate(y+.005,.57,-.188),Ne));let lt=o.room2,Tt=lt[2],C=new St;C.position.set(-2.75,1.35,Tt+.06),t.add(C),C.add(new A(new ue(1.5,1.1),new pe({map:ki(21)})));for(let[y,O,tt,yt]of[[1.6,.06,0,.58],[1.6,.06,0,-.58],[.05,1.15,0,0]])C.add(new A(new X(y,O,.06).translate(tt,yt,.02),mt("#f2f2f2")));for(let y of[-1,1])C.add(new A(new X(.4,1.5,.05).translate(y*.95,-.05,.08),mt("#7a1c24",{roughness:1})));let v=[];for(let y=0;y<18;y++){let O=ln(40+y);v.push(new Cn(.012+O()*.02,6).translate(-.7+O()*1.4,-.5+O()*1,.01))}C.add(new A(jt(v),new pe({color:"#dfe8ff"})));for(let y=0;y<9;y++){let O=-3.5+y*.19;E(R(O,2,Tt+.1),R(O,.85+y%3*.1,Tt+.1),7,[Ce.white],0,.018)}let V=new A(new ue(3.2,.4),new Gt({map:jy("MERRY XMAS"),transparent:!0,roughness:.9,side:He}));V.position.set(-2.8,2.15,Tt+.08),t.add(V);let Mt=lt[0]+.55,it=Tt+.6,k=ei(1.75,{snow:!1,seed:9});k.group.position.set(Mt,0,it),t.add(k.group),s.push({obj:k.group,glows:k.glows});for(let[y,O,tt,yt,se,ze,ke]of[[.3,.22,.3,"#b71c1c","#f2c75c",.45,.25],[.36,.28,.3,"#1f6b3a","#e8e2d0",.6,-.15],[.24,.18,.24,"#2d4f9e","#f2c75c",.1,.55],[.28,.2,.28,"#f2c75c","#b71c1c",.55,.6]]){let Oe=K0(y,O,tt,yt,se);Oe.position.set(Mt+ze,0,it+ke),Oe.rotation.y=ze*3,t.add(Oe)}let Bt=Pn(128,128,y=>{y.fillStyle="#f4f6fb",y.fillRect(0,0,128,128),y.fillStyle="rgba(52,92,170,.55)";for(let O=0;O<128;O+=32)y.fillRect(O,0,14,128),y.fillRect(0,O,128,14)},[2,2]),ct=new St;ct.position.set(lt[1]-.58,0,Tt+.55),t.add(ct),ct.add(new A(new X(1,.24,1).translate(0,.12,0),mt("#ebe6dc",{roughness:1}))),ct.add(new A(new X(1.03,.1,1.03).translate(0,.29,0),mt("#ffffff",{map:Bt,roughness:1})));let ht=new St;ht.position.set(-.15,.36,.1),ct.add(ht),ht.add(new A(new de(.12,12,10).scale(1,1.1,.9),mt("#8a5a36"))),ht.add(new A(new de(.08,12,10).translate(0,.17,.02),mt("#8a5a36"))),ht.add(new A(new de(.025,8,6).translate(0,.16,.1),new pe({color:"#ff2a2a"})));for(let[y,O,tt,yt,se,ze,ke]of[[-.15,0,1.05,.6,.45,.5,.1],[-.12,.45,1.05,.5,.38,.42,-.15],[.32,0,1.25,.42,.36,.4,.3]]){let Oe=new A(new X(yt,se,ze).translate(0,se/2,0),S);Oe.position.set(y,O,tt),Oe.rotation.y=ke,ct.add(Oe)}let Dt=Pn(64,256,y=>{y.fillStyle="#b48a52",y.fillRect(0,0,64,256);for(let O=0;O<256;O+=6)y.fillStyle=O%12?"#9c7442":"#c9a066",y.fillRect(0,O,64,3);y.fillStyle="rgba(60,40,20,.5)",y.fillRect(10,0,3,256),y.fillRect(50,0,3,256)}),N=new A(new X(.03,1.75,.45).translate(0,.875,0),mt("#ffffff",{map:Dt,roughness:.9}));N.position.set(-1.08,0,-3.95),N.rotation.z=-.1,t.add(N);let pt=new A(new ue(.36,.62),mt("#a768d2",{roughness:1,side:He}));pt.position.set(-.905,1.5,-4.75),pt.rotation.y=-Math.PI/2,t.add(pt),t.add(new A(new X(.04,.04,.22).translate(-.9,1.83,-4.75),mt("#d8d4cc")));let nt=new St;nt.position.set(-1.98,0,-5.8),nt.rotation.y=.7,t.add(nt);let kt=mt("#f2f1ee",{roughness:.4});nt.add(new A(new Rt(.15,.17,.04,20).translate(0,.02,0),kt)),nt.add(new A(new Rt(.015,.015,.95,8).translate(0,.5,0),kt)),nt.add(new A(new $e(.2,.012,6,28).translate(0,1.05,.05),kt)),nt.add(new A(new de(.06,10,8).scale(1,1,1.4).translate(0,1.05,-.03),kt));for(let y=0;y<5;y++)nt.add(new A(new X(.06,.17,.006).translate(0,.09,0).rotateZ(y*Math.PI*2/5).translate(0,1.05,.05),mt("#dfe7ec",{roughness:.3})));let zt=new St;zt.position.set(lt[0]+.06,1.65,-4.5),zt.rotation.y=Math.PI/2,t.add(zt),zt.add(new A(new ue(.86,.86),new pe({map:ki(22)})));for(let[y,O,tt,yt]of[[.96,.05,0,.45],[.96,.05,0,-.45],[.05,.95,-.46,0],[.05,.95,.46,0],[.04,.9,0,0]])zt.add(new A(new X(y,O,.06).translate(tt,yt,.02),mt("#f2f2f2")));t.add(new A(new X(.62,.02,.62).translate(-2.8,is-.012,-4.4),new pe({color:"#fff8ea"})));let It=new St;It.position.set(lt[0]+.25,0,-3.65),It.rotation.y=Math.PI/2,t.add(It),It.add(new A(new X(1.2,.45,.4).translate(0,.225,0),mt("#3b2a20"))),It.add(new A(new X(1,.6,.05).translate(0,.8,0),mt("#111")));let ce=$y(),Le=new A(new ue(.94,.53),new pe({map:ce.tex,toneMapped:!1}));Le.position.set(0,.8,.03),It.add(Le);for(let y=0;y<3;y++){let O=new St;O.position.set(-.4+y*.4,.36,.22),It.add(O);let tt=y%2?"#1f6b3a":"#b71c1c";O.add(new A(new X(.11,.2,.04).translate(0,-.1,0),mt(tt))),O.add(new A(new X(.16,.08,.04).translate(.03,-.22,0),mt(tt))),O.add(new A(new X(.13,.05,.05),mt("#f4f1ea")))}let bt=new St;bt.position.set(-3,0,-4.55),t.add(bt),bt.add(new A(new X(1.3,.04,.8).translate(0,.34,0),mt("#c59a6a",{roughness:.5})));for(let[y,O]of[[-.58,-.34],[.58,-.34],[-.58,.34],[.58,.34]])bt.add(new A(new X(.05,.32,.05).translate(y,.16,O),mt("#a57a4e")));let ie=ln(12),Se=["#e53935","#fdd835","#1e88e5","#43a047","#fb8c00","#8e24aa"];for(let y=0;y<7;y++){let O=new A(new de(.11,10,8).scale(1,.45,.75),mt(Se[y%6],{roughness:.35,metalness:.2}));O.position.set(-.45+y%4*.3+ie()*.05,.4,-.2+Math.floor(y/4)*.32+ie()*.05),O.rotation.y=ie()*3,bt.add(O)}bt.add(new A(new Rt(.14,.09,.07,16).translate(.05,.39,.05),mt("#f2f2f2",{roughness:.3})));let qt=[];for(let y=0;y<18;y++)qt.push(new de(.025,6,4).scale(1,.4,1).translate(.05+(ie()-.5)*.18,.43+ie()*.02,.05+(ie()-.5)*.18));bt.add(new A(jt(qt),mt("#e3b45a"))),["#1d4d2b","#3b1520","#8ad19a","#5a3b1a"].forEach((y,O)=>{let tt=new St;tt.position.set(-.5+O*.32,.36,.3-O%2*.08),bt.add(tt),tt.add(new A(new Rt(.04,.04,.22,12).translate(0,.11,0),mt(y,{roughness:.12,metalness:.15,transparent:!0,opacity:.92}))),tt.add(new A(new Rt(.015,.035,.1,10).translate(0,.27,0),mt(y,{roughness:.12})))});for(let y=0;y<4;y++)bt.add(new A(new Rt(.035,.028,.08,10).translate(-.3+y*.22,.4,-.32),mt("#f7f4ef")));bt.add(new A(new Rt(.115,.1,.13,20).translate(.53,.425,-.08),mt("#b3261e",{roughness:.3}))),bt.add(new A(new Cn(.1,20).rotateX(-Math.PI/2).translate(.53,.48,-.08),mt("#4a0d14",{roughness:.15})));for(let y=0;y<3;y++)bt.add(new A(new Rt(.03,.03,.006,12).translate(.5+(y-1)*.045,.485,-.1+y%2*.05),mt("#f08a24",{roughness:.5})));bt.add(new A(new Rt(.008,.008,.26,6).rotateZ(.9).translate(.6,.55,-.08),mt("#d9d4c8",{metalness:.7,roughness:.3})));for(let[y,O]of[[-1,0],[0,-.72],[0,.72]])t.add(new A(new X(.48,.07,.48).translate(bt.position.x+y,.035,bt.position.z+O),mt("#c7433f",{roughness:1})));let Fe=new St;Fe.position.set(lt[0]+.75,.01,-3.25),Fe.rotation.y=.3,t.add(Fe),Fe.add(new A(new X(.7,.01,.7),mt("#e9d7a8",{roughness:1})));for(let y=0;y<4;y++){let O=new A(new Rt(.02,.02,.2,8).rotateZ(Math.PI/2),mt("#c89a62"));O.position.set(-.15+y*.1,.03,.2-y*.06),O.rotation.y=y,Fe.add(O)}let mn=[[lt[0]+.06,Tt+.06],[lt[1]-.06,Tt+.06],[lt[1]-.06,lt[3]-.06],[lt[0]+.06,lt[3]-.06]];for(let y=0;y<4;y++){let[O,tt]=mn[y],[yt,se]=mn[(y+1)%4];E(R(O,is-.08,tt),R(yt,is-.08,se),Math.round(Math.hypot(yt-O,se-tt)*6),[Ce.warm,Ce.warm,Ce.gold],.18)}s.push({obj:n,glows:e});let fs=Lr(s,.16,{twinkle:.35});n.add(fs),n.add(new To("#ffe2bf","#4a3428",.75));let ci=new en("#ffd7a8",7,7,2);ci.position.set(-.5,is-.25,-1.3),n.add(ci);let Io=new en("#ffd9a6",10.5,8,2);Io.position.set(-2.6,is-.3,-4),n.add(Io);let hi=new en("#ffb36b",5,5,2);hi.position.set(Mt+.3,1.2,it+.3),n.add(hi);let Rs=new en("#ff8a3c",2.5,4,2);Rs.position.set(lt[0]+.7,.8,-3.65),n.add(Rs);let Zs=new en("#fff0d8",3,4,2);Zs.position.set(3.3,1.5,-1.6),n.add(Zs);let as=new en("#b9a6ff",1.2,4,2);as.position.set(2.4,2,-4.4),n.add(as);let _s=new en("#ffcf8a",2.4,4,2);_s.position.set(3,1.25,-5.95),n.add(_s);let co=new en("#8fb8ff",1.3,3,2);co.position.set(3.33,1.05,-5.55),n.add(co);let Lo=new en("#f2f6ff",2.4,3.5,2);return Lo.position.set(-3.3,2.2,-.8),n.add(Lo),{scene:n,group:t,spots:{\uC548\uC900\uD638:[-1.2,-2],\uC815\uC1A1\uC724:[-3.6,-5.45],\uCC44\uBA85\uC11D:[-3,-5.5]},update:y=>{ce.draw(y),fs.material.uniforms.uT.value=y,Rs.intensity=2.2+Math.sin(y*11)*.5+Math.sin(y*17)*.3},door:[-.9,0],table:[bt.position.x,bt.position.z]}}me();De();var Un=null,xl=null,Or={};function _u(){try{Un||(Un=new(window.AudioContext||window.webkitAudioContext),xl=Un.createGain(),xl.gain.value=.9,xl.connect(Un.destination)),Un.state==="suspended"&&Un.resume();let n=Un.createBufferSource();n.buffer=Un.createBuffer(1,1,22050),n.connect(xl),n.start(0),setTimeout(cm,0)}catch{Un=null}}var Ml=n=>()=>((n=n*16807%2147483647)-1)/2147483646;function Ni(n,t,e){let s=2*Math.PI*n/e,o=Math.sin(s)/(2*t),i=1+o;return{b0:o/i,b2:-o/i,a1:-2*Math.cos(s)/i,a2:(1-o)/i,x1:0,x2:0,y1:0,y2:0}}function Di(n,t){let e=n.b0*t+n.b2*n.x2-n.a1*n.y1-n.a2*n.y2;return n.x2=n.x1,n.x1=t,n.y2=n.y1,n.y1=e,e}var am=(n,t,e,s,o,i,r="sq")=>{let a=Math.floor(e*t),l=Math.floor(o*t);for(let c=0;c<l&&a+c<n.length;c++){let h=c/t,f=s*h%1,d=r==="sq"?(f<.5?1:-1)*.55+Math.sin(2*Math.PI*s*h)*.45:Math.sin(2*Math.PI*s*h);n[a+c]+=d*i*Math.min(1,h/.004)*Math.min(1,(o-h)/.012)}};function Ru(n,t,e,s,o=1800,i=[520,1340,2210],r=.18,a=3){let l=Ml(a),c=Ni(o,1.2,t),h=Math.floor(e*t);for(let f=0;f<.05*t&&h+f<n.length;f++)n[h+f]+=Di(c,l()*2-1)*s*2.2*Math.exp(-f/t/.012);for(let f=0;f<r*t&&h+f<n.length;f++){let d=f/t,u=0;i.forEach((p,x)=>{u+=Math.sin(2*Math.PI*p*d+x)/(x+1)}),n[h+f]+=u*s*.35*Math.exp(-d/(r*.3))}}function Zy(n,t,e,s,o,i=900,r=[28,55],a=9){let l=Ml(a),c=Math.floor(e*t),h=Math.floor(s*t),f=0;for(let d=0;d<h&&c+d<n.length;d++){let u=d/t,p=u/s,x=r[0]+(r[1]-r[0])*Math.sin(Math.PI*p);if(u>=f){f=u+1/x*(.8+l()*.4);let m=c+d,g=i*(.9+.25*p+l()*.05);for(let w=0;w<.02*t&&m+w<n.length;w++)n[m+w]+=Math.sin(2*Math.PI*g*w/t)*Math.exp(-w/t/.004)*o*Math.sin(Math.PI*p)}}}function lm(n,t=4){let e=t?1.25:.62,s=new Float32Array(Math.ceil(e*n)),o=0;for(let c=0;c<t;c++)am(s,n,o,2350,.07,.16),o+=.15+c%2*.02;t&&(o+=.08),[1047,1319,1568,2093].forEach((c,h)=>am(s,n,o+h*.065,c,.07,.13,"sin")),o+=.3;let i=Ml(5),r=Ni(160,1.5,n),a=Ni(160,1.5,n),l=Math.floor(o*n);for(let c=0;c<.16*n&&l+c<s.length;c++)s[l+c]+=(Di(a,Di(r,i()*2-1))*4+Math.sin(2*Math.PI*118*c/n)*.3)*.12*Math.sin(Math.PI*c/(.16*n));return Ru(s,n,o+.17,.2,2200,[880,1990],.08,7),s}function Jy(n){let t=new Float32Array(Math.ceil(1*n));return Ru(t,n,0,.32,1500,[410,1120,1870,2630],.35,11),Zy(t,n,.12,.55,.16,760,[22,48],13),Ru(t,n,.68,.12,400,[180,470],.2,17),t}function Qy(n){let e=new Float32Array(Math.ceil(3.6*n)),s=Ml(21),o=[[800,1200],[500,1900],[320,2300],[520,900],[380,820],[650,1650]],i=(l,c,h,f=!1,d=!1,u=1)=>{let p=c;for(;p<h;){let x=d?.55+s()*.2:f?.075:.09+s()*.15,m=d?o[s()<.5?0:3]:f?o[0]:o[Math.floor(s()*o.length)],g=Ni(m[0],6,n),w=Ni(m[1],9,n),b=Ml(Math.floor(s()*1e6)+1),M=Math.floor(p*n),T=Math.floor(x*n),S=l*(.9+s()*.25),E=(s()-.45)*.5,R=0;for(let I=0;I<T&&M+I<e.length;I++){let z=I/T,B=S*(1+E*z+(d?.25*Math.sin(Math.PI*z):0));R=(R+B/n)%1;let F=(1-2*R)*.8+(b()*2-1)*(f?.5:.12),G=Math.min(1,I/(.012*n))*Math.min(1,(T-I)/(.035*n));e[M+I]+=(Di(g,F)+Di(w,F)*.6)*G*u*(d?.13:f?.12:.07)}p+=x+(d?1:f?.06:.03+s()*(s()<.2?.35:.1))}},r=(l,c)=>{let h=Math.floor(l*n),f=Ni(3200,.7,n);for(let d=0;d<.12*n;d++){let u=d/n;e[h+d]+=(Di(f,s()*2-1)*1.6*Math.exp(-u/.025)+Math.sin(2*Math.PI*85*u)*Math.exp(-u/.03)*.8)*c}};r(.02,.5),r(.2,.42);for(let l=0;l<7;l++){let c=900+s()*1400,h=Ni(c,1.6,n),f=.19+s()*.07,d=.3+s()*.15;for(;d<2.7;){let u=Math.floor(d*n),p=.22*Math.min(1,(d-.3)/.3)*Math.min(1,(2.7-d)/.9);for(let x=0;x<.03*n;x++)e[u+x]+=Di(h,s()*2-1)*p*3*Math.exp(-x/n/.006);d+=f*(.85+s()*.3)}}[118,132,104,210,236,195,145].forEach((l,c)=>i(l,.4+s()*.3,3.6-.2-s()*.3,!1,!1,.55)),i(250,.9,1.45,!0),i(270,2.1,2.55,!0),i(140,1.5,1.9,!0),[150,230,125,200].forEach((l,c)=>i(l,.25+c*.06,.35+c*.06,!1,!0));let a=Float32Array.from(e);for(let[l,c]of[[23,.35],[41,.25],[67,.18],[97,.1]]){let h=Math.floor(l/1e3*n);for(let f=h;f<e.length;f++)e[f]+=a[f-h]*c}for(let l=0;l<e.length;l++){let c=l/n;e[l]*=Math.min(1,c/.08)*Math.min(1,(3.6-c)/.6)}return e}function cm(){if(!Un||Or.party)return;let n=Un.sampleRate,t=e=>{let s=0;for(let r of e)s=Math.max(s,Math.abs(r));let o=Un.createBuffer(1,e.length,n),i=o.getChannelData(0);for(let r=0;r<e.length;r++)i[r]=e[r]/Math.max(1,s);return o};Or.keypad=t(lm(n)),Or.lock=t(lm(n,0)),Or.gate=t(Jy(n)),Or.party=t(Qy(n))}function El(n,t=.6){if(!Un)return;Un.state==="suspended"&&Un.resume(),cm();let e=Or[n];if(!e)return;let s=Un.createBufferSource(),o=Un.createGain();o.gain.value=t,s.buffer=e,s.connect(o),o.connect(xl),s.start()}var lh=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),In=(n,t,e)=>{let s=lh((e-n)/(t-n));return s*s*(3-2*s)},um=n=>({pts:n,minx:Math.min(...n.map(t=>t[0])),maxx:Math.max(...n.map(t=>t[0])),minz:Math.min(...n.map(t=>t[1])),maxz:Math.max(...n.map(t=>t[1]))}),Fi=(n,t,e,s)=>um([[n,e],[t,e],[t,s],[n,s]]),tw=[[-4.2,0,4.7,0],[-2.5,-2.8,-2.5,0,[[-1.35,-.55]]],[-4.2,-1.55,-4.2,0],[-4.2,-1.55,-2.5,-1.55],[-4.7,-2.8,4.7,-2.8,[[-2.1,-1.3],[.75,1.65]]],[-4.7,-6,-4.7,-2.8],[-4.7,-6,-.85,-6],[-.85,-6,-.85,-2.8],[.2,-6.2,.2,-2.8],[.2,-6.2,4.7,-6.2],[4.7,-6.2,4.7,-2.8],[3.95,-2.8,3.95,0]],ew=[[-2.4,-1.5,-.43,-.05],[-.6,0,-2.75,-2.2],[.075,.525,-2.75,-2.29],[3.3,3.95,-2.75,-.85],[3.23,3.95,-.76,-.05],[-4.7,-3.55,-6,-4.8],[-1.96,-.9,-6,-4.2],[-3.65,-2.35,-4.95,-4.15],[-4.7,-4.2,-4.2,-3.1],[-4.2,-3.6,-1.25,-.65],[-3.15,-2.6,-1.55,-1.22],[-2.45,-2.25,-2.25,-1.75],[1.95,2.6,-2.75,-2.13],[-1.15,-.85,-4.2,-3.7],[-2.12,-1.84,-5.95,-5.66],[2.6,4.1,-6.2,-5.45],[.2,.65,-5.95,-4.65],[4.18,4.7,-6.2,-5.62],[3.07,3.43,-5.43,-5.07],[.25,.69,-3.3,-2.8],[2.45,2.95,-3.05,-2.8],[1.6,2.02,-3.72,-2.8]],dm=ew.map(n=>Fi(...n));for(let[n,t,e,s,o=[]]of tw){let i=Math.abs(s-t)<1e-6,r=i?Math.min(n,e):Math.min(t,s),a=i?Math.max(n,e):Math.max(t,s),l=i?t:n,c=r;for(let[h,f]of[...o,[a,a]])h-c>.01&&dm.push(i?Fi(c,h,l-.05,l+.05):Fi(l-.05,l+.05,c,h)),c=f}var nw=[[-2.45,3.9,-2.75,-.05],[-4.65,-.9,-5.95,-2.85],[.25,4.65,-6.15,-2.85],[-2.1,-1.3,-2.87,-2.73],[.75,1.65,-2.87,-2.73],[-4.15,-2.55,-1.5,-.05],[-2.6,-2.4,-1.35,-.55]],sw=(n,t)=>nw.some(e=>n>=e[0]&&n<=e[1]&&t>=e[2]&&t<=e[3]),ah=(n,t)=>t<-2.95&&n<-.85&&n>-4.7,Au=[[-1.2,-2],[-1.65,-2.75],[-2.15,-3.55],[-2.15,-4.95],[-2.4,-5.45]],hm=[[-1.7,-2.2],[-1.7,-3.6]],ow=new Set(["MeshStandardMaterial","MeshBasicMaterial","MeshLambertMaterial","MeshPhongMaterial"]),iw=new Gt().onBeforeCompile,fm=n=>n?n.getHexString():"",rw=n=>n.onBeforeCompile!==iw||n.customProgramCacheKey!==ws.prototype.customProgramCacheKey?n.uuid:[n.type,fm(n.color),fm(n.emissive),n.emissiveIntensity,n.roughness,n.metalness,n.map?.uuid,n.emissiveMap?.uuid,n.normalMap?.uuid,n.roughnessMap?.uuid,n.metalnessMap?.uuid,n.alphaMap?.uuid,n.aoMap?.uuid,n.lightMap?.uuid,n.envMap?.uuid,n.side,n.flatShading,n.vertexColors,n.fog,n.toneMapped,n.opacity,n.alphaTest,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.depthWrite,n.depthTest,n.wireframe,n.blending,n.colorWrite,JSON.stringify(n.defines||{})].join(",");function Hu(n,t){n.updateMatrixWorld(!0);let e=new Map,s=new Map;n.traverse(a=>{a.isMesh&&s.set(a.geometry,(s.get(a.geometry)||0)+1)});let o=a=>{for(let l=a;l;l=l.parent)if(t.has(l)||!l.visible)return!0;return!1};n.traverse(a=>{if(!a.isMesh||a.children.length||a.isInstancedMesh||a.isSkinnedMesh||Array.isArray(a.material)||!ow.has(a.material.type)||a.material.transparent||a.geometry.morphAttributes.position||o(a)||a.matrixWorld.determinant()<=0)return;let l=a.geometry,c=[rw(a.material),Object.keys(l.attributes).sort().join(","),l.index?"i":"n",a.renderOrder,a.castShadow,a.receiveShadow].join("|");e.has(c)||e.set(c,[]),e.get(c).push(a)});let i=0,r=0;for(let a of e.values()){if(i+=a.length,a.length<2){r++;continue}let l=jt(a.map(h=>{let f=h.geometry.clone().applyMatrix4(h.matrixWorld);return f.clearGroups(),f}));if(!l){r+=a.length;continue}let c=new A(l,a[0].material);c.renderOrder=a[0].renderOrder,c.matrixAutoUpdate=!1,n.add(c),r++;for(let h of a)h.parent.remove(h),s.get(h.geometry)===1?h.geometry.dispose():s.set(h.geometry,s.get(h.geometry)-1)}return[i,r]}function pm(n){let{renderer:t,camera:e,scene:s,room:o,me:i,guestIn:r,santas:a,santaK:l,T:c,solids:h,HOARD:f,stairY:d,home:u,questLine:p,ring:x,beacon:m,walk:g,cum:w,S_RING:b,S_DOOR:M,RING:T,pointAt:S,snowPts:E,glow:R,glowSmall:I,fill:z,drawMini:B,project:F,lbl:G,sayEl:L,hud:U,intro:J,endcard:W,questEl:gt,qDist:q,whereEl:K,promptEl:ft,fade:Et,miniWrap:Wt,clockT:et,toastEl:$,setStage:ut,bgm:wt}=n,st=Z=>document.getElementById(Z);document.body.classList.add("game"),window.__gameOn=!0;let rt=n.lobby||(n.lobby=im());window.__lob=rt,!n.merged&&!window.__noMerge&&(n.merged=[Hu(s,new Set([i.root,u.leaf,x,m,p.mesh,E])),Hu(o.scene,new Set([r.root,...Object.values(a).map(Z=>Z.root)])),Hu(rt.scene,new Set([rt.bldLeaf,rt.aptLeaf]))],window.__merged=n.merged);let Xt=new WeakMap,Ot=(Z,xt,y)=>{Xt.get(Z)!==xt&&(Xt.set(Z,xt),y?Z.innerHTML=xt:Z.textContent=xt)},Qt=Z=>{Xt.get(K)!==Z&&(k.whereT=Math.max(k.t,2.4)),Ot(K,Z)},ee=()=>(innerWidth<innerHeight?60:50)+(k.zone!=="out"?12:0),dt=()=>{let Z=Math.min(1,innerWidth/470,innerHeight/720);ut(innerWidth/Z,innerHeight/Z,Z,Math.min(2,(devicePixelRatio||1)*Z))};dt(),addEventListener("resize",dt);let at=new eh(t.domElement),Ht=.8,At=at.move.bind(at);at.move=()=>{let Z=At();return{...Z,x:Z.x*Ht,y:Z.y*Ht}};let Lt=at.isTouch;st("touch").classList.toggle("hidden",!Lt),document.body.classList.toggle("touch-ui",Lt),ft.addEventListener("click",()=>at.pressed.add("f"));let ge=st("help"),Jt=st("aim"),le=st("qlist"),ve=st("hotkeys");ve.innerHTML="<span><kbd>WASD</kbd>\uC774\uB3D9</span><span><kbd>F</kbd>\uBB38 \uC5F4\uAE30\xB7\uC778\uC0AC</span><span><kbd>G</kbd>\uAE38 \uB530\uB77C\uAC00\uAE30</span><span><kbd>V</kbd>1\uC778\uCE6D</span>",le.querySelector(".q-head").textContent="\uD560 \uC77C",ge.innerHTML="\uC67C\uCABD\uC744 \uB04C\uC5B4 \uAC77\uAE30<br>\uC624\uB978\uCABD\uC744 \uB04C\uC5B4 \uB458\uB7EC\uBCF4\uAE30";let ot=h.map(Z=>({pts:Z.pts,minx:Z.box[0],minz:Z.box[1],maxx:Z.box[2],maxz:Z.box[3],top:Z.top}));{let[Z,xt]=f,y=Math.hypot(xt[0]-Z[0],xt[1]-Z[1]),O=-(xt[1]-Z[1])/y*.15,tt=(xt[0]-Z[0])/y*.15;ot.push(um([[Z[0]+O,Z[1]+tt],[xt[0]+O,xt[1]+tt],[xt[0]-O,xt[1]-tt],[Z[0]-O,Z[1]-tt]]))}let P=(Z,xt,y)=>O=>Z>O.minx-y&&Z<O.maxx+y&&xt>O.minz-y&&xt<O.maxz+y,Ut={terrain:{heightAt:(Z,xt)=>c.heightAt(Z,xt),x0:c.x0,z0:c.z0,w:(c.nx-1)*c.step,d:(c.nz-1)*c.step},groundAt:(Z,xt,y)=>{let O=c.heightAt(Z,xt),tt=d(Z,xt);return tt-O<.02?O:y===void 0||tt<=y+.45?tt:O},grid:{query:(Z,xt,y)=>ot.filter(P(Z,xt,y))},isBlocked:(Z,xt)=>ot.find(y=>y.top&&P(Z,xt,0)(y)&&ti(Z,xt,y.pts))||null},Yt=()=>Object.entries(a).filter(([Z])=>!(Z==="\uC548\uC900\uD638"&&ci())).map(([,Z])=>{let{x:xt,z:y}=Z.root.position;return Fi(xt-.22,xt+.22,y-.22,y+.22)}),Ae={terrain:{heightAt:()=>0,x0:-100,z0:-100,w:200,d:200},groundAt:()=>0,grid:{query:(Z,xt,y)=>dm.concat(Yt()).filter(P(Z,xt,y))},isBlocked:(Z,xt)=>sw(Z,xt)?null:{top:99}},_t=rt.cols.map(Z=>Fi(...Z)),Ne=Fi(...rt.bldCol),lt=Fi(...rt.bldOpenCol),Tt=(Z,xt)=>rt.rects.some(y=>Z>=y[0]&&Z<=y[1]&&xt>=y[2]&&xt<=y[3]),C={terrain:{heightAt:(Z,xt)=>rh(Z,xt),x0:-100,z0:-100,w:200,d:200},groundAt:(Z,xt)=>rh(Z,xt),grid:{query:(Z,xt,y)=>_t.concat([k.bldOpen&&k.t>k.bldT+.3?lt:Ne]).filter(P(Z,xt,y))},isBlocked:(Z,xt)=>Tt(Z,xt)?null:{top:99}},v=new nh(Ut,{},{shadows:!1}),V=new Dr(e,Ut),Mt=new Dr(e,Ae),it=new Dr(e,C);at.lockOK=()=>!k.busy&&k.card<=0&&!k.qlist;let k={t:0,zone:"out",inside:!1,stage:0,busy:null,talkT:-1,partyT:-1,card:0,toasts:[],bubble:null,auto:!1,qlist:!1,fp:!1,bldOpen:!1,bldT:-9,whereT:-9};window.__game=k,window.__player=v,window.__renderer=t,window.__camPos=()=>e.position,window.__T={at:We,probe:(Z,xt)=>{let[y,O]=We(Z,xt);return[+c.heightAt(y,O).toFixed(2),+d(y,O).toFixed(2)]},ring:T,up:Math.atan2(pn[0],pn[1]),toDoor:Math.atan2(nn[0],nn[1]),aim:Z=>{v.heading=Z,pt().yaw=Z+Math.PI}};for(let Z of $.children)Z.style.display="none";let Bt="\uC11C\uC6B8 \uC11C\uB300\uBB38\uAD6C \uC131\uC0B0\uB85C7\uAE38 19-6 (2\uCE35)",ct="https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EC%84%9C%EB%8C%80%EB%AC%B8%EA%B5%AC%20%EC%84%B1%EC%82%B0%EB%A1%9C7%EA%B8%B8%2019-6";W.querySelector(".short")||(W.innerHTML='<div class="ec-card short"><header class="ec-head"><p class="ec-kicker">CHRISTMAS PARTY</p><h1>\uBABB\uCE5C\uC18C\uC544\uB2C8\uACE0<br>\uC678\uBAA8\uC2B9\uC778\uC81C\uC5B4\uCA4C\uACE0 \uD30C\uD2F0</h1><p class="ec-date">24\uC77C (\uBAA9) 19:00</p></header><div class="ec-body"><p class="ec-addr">\uC11C\uB300\uBB38\uAD6C \uC131\uC0B0\uB85C7\uAE38 19-6 (2\uCE35)</p></div></div>'),W.querySelector(".ec-btns")||W.querySelector(".ec-body").insertAdjacentHTML("beforeend",`<div class="ec-btns"><button id="ec-copy" type="button">\uC8FC\uC18C \uBCF5\uC0AC</button><a id="ec-map" href="${ct}" target="_blank" rel="noopener noreferrer">\uB124\uC774\uBC84 \uC9C0\uB3C4</a><button id="ec-stay" class="gold">\uACC4\uC18D \uB458\uB7EC\uBCF4\uAE30</button><button id="ec-again">\uCC98\uC74C\uBD80\uD130</button></div>`),st("ec-copy").onclick=async()=>{let Z=st("ec-copy");try{await navigator.clipboard.writeText(Bt),Z.textContent="\uBCF5\uC0AC \uC644\uB8CC"}catch{let y=document.createRange();y.selectNodeContents(W.querySelector(".ec-addr")),getSelection().removeAllRanges(),getSelection().addRange(y),Z.textContent="\uC8FC\uC18C\uB97C \uAE38\uAC8C \uB20C\uB7EC \uBCF5\uC0AC"}},st("ec-stay").onclick=()=>{k.card=-1},st("ec-again").onclick=()=>ce();let ht=["\uC900\uD638\uB124 \uC9D1 \uCC3E\uAE30","2\uCE35 201\uD638\uB85C","\uBC292 \uD30C\uD2F0 \uD569\uB958"],Dt=[0,0,1,1,2,2,3],N={HOME:0,GATE:1,BLD:2,UP:3,HELLO:4,PARTY:5,DONE:6},pt=()=>k.zone==="in"?Mt:k.zone==="lobby"?it:V;function nt(Z){k.auto&&Z!==k.stage&&Se(!1,"",!0),k.stage=Z,gt.style.opacity=1;let xt=Dt[Z];st("q-title").textContent=ht[Math.min(xt,2)],gt.classList.toggle("done",Z===N.DONE),le.querySelector("ol").innerHTML=ht.map((y,O)=>`<li class="${O<xt?"ok":O===xt?"now":""}"><b>${y}</b></li>`).join("")}function kt(Z,xt,y="",O=2.4){let tt=document.createElement("div");tt.className="toast deco "+y,tt.innerHTML=`<div class="t-m">${xt}</div>`,$.appendChild(tt),k.toasts.push({el:tt,t0:k.t,d:O})}function zt(Z,xt,y){k.zone="lobby",k.inside=!1,v.world=C,v.ch=i,v.obj=i.root,v.radius=.25,rt.scene.add(i.root),v.vy=0,v.speed=0,v.onGround=!0,v.place(Z,xt,y),it.yaw=y+Math.PI,it.cur=2,it.target.set(Z,v.pos.y+1.6,xt)}function It(Z,xt,y){k.zone="out",k.inside=!1,v.world=Ut,v.ch=i,v.obj=i.root,v.radius=.38,s.add(i.root),v.vy=0,v.speed=0,v.onGround=!0,v.place(Z,xt,y),V.yaw=y+Math.PI,V.cur=V.dist,V.target.set(Z,v.pos.y+1.6,xt)}function ce(){for(let tt of k.toasts)tt.el.remove();Object.assign(k,{t:0,busy:null,talkT:-1,partyT:-1,card:0,toasts:[],bubble:null,started:!1,qlist:!1,whereT:-9}),Xt.delete(K),Se(!1,"",!0);let[Z,xt]=g[0],[y,O]=g[1];It(Z,xt,Math.atan2(y-Z,O-xt)),u.leaf.rotation.y=0,u.doorLight.intensity=0,k.bldOpen=!1,k.bldT=-9,rt.bldLeaf.rotation.y=0,rt.aptLeaf.rotation.y=-Math.PI/2,rt.doorLight.intensity=0;for(let[tt,yt]of Object.entries(a)){let[se,ze]=o.spots[tt];yt.root.position.set(se,0,ze)}k.fp&&Rs(!1),nt(0),at.enabled=!0}function Le(Z,xt,y){let O={s:0,d:1e9};for(let tt=1;tt<g.length&&w[tt-1]<y;tt++){let yt=g[tt-1],se=g[tt],ze=se[0]-yt[0],ke=se[1]-yt[1],Oe=ze*ze+ke*ke,re=lh(((Z-yt[0])*ze+(xt-yt[1])*ke)/(Oe||1)),_=Math.hypot(Z-yt[0]-ze*re,xt-yt[1]-ke*re);_<O.d&&(O={s:Math.min(y,w[tt-1]+Math.sqrt(Oe)*re),d:_})}return O}let bt=()=>{let{x:Z,z:xt}=v.pos;if(k.zone==="out"){let y=k.stage===0?b:M,O=Le(Z,xt,y),tt=[[Z,xt]];for(let yt=O.s+.5;yt<y;yt+=.5)tt.push(S(yt));return tt.push(S(y)),k.stage>=N.GATE&&tt.push([u.doorPos.x-nn[0]*.5,u.doorPos.z-nn[1]*.5]),tt}return k.zone==="lobby"?k.stage===N.BLD?ie(Z,xt,rt.pathBld):k.stage===N.UP?ie(Z,xt,rt.pathBld.concat(rt.pathUp.slice(1))):null:k.stage===N.HELLO?[[Z,xt],[a.\uC548\uC900\uD638.root.position.x,a.\uC548\uC900\uD638.root.position.z]]:k.stage===N.PARTY?[[Z,xt],...xt<-2.85?hm.slice(1):hm]:null};function ie(Z,xt,y){let O=0,tt=1e9;for(let yt=1;yt<y.length;yt++){let se=y[yt-1],ze=y[yt],ke=ze[0]-se[0],Oe=ze[1]-se[1],re=lh(((Z-se[0])*ke+(xt-se[1])*Oe)/(ke*ke+Oe*Oe||1)),_=Math.hypot(Z-se[0]-ke*re,xt-se[1]-Oe*re);_<tt&&(tt=_,O=yt)}return[[Z,xt],...y.slice(O)]}function Se(Z=!k.auto,xt="",y=!1){Z&&!bt()&&(kt("","\uB530\uB77C\uAC08 \uAE38\uC774 \uC5C6\uC5B4\uC694","mini",2.2),Z=!1),Z!==k.auto&&(k.auto=Z,v.auto=null,y||kt("",Z?"\uAE38 \uB530\uB77C\uAC00\uAE30 \uCF2C":"\uAE38 \uB530\uB77C\uAC00\uAE30 \uB054","mini",1.6))}function qt(){let Z=at.move(),xt=bt();if(at.enabled&&Math.hypot(Z.x,Z.y)>.3)return Se(!1,"\uC9C1\uC811 \uC6C0\uC9C1\uC784",!0);if(!xt)return Se(!1,"\uAE38 \uC548\uB0B4\uAC00 \uB05D\uB0A8",!0);let{x:y,z:O}=v.pos,tt=xt[xt.length-1];if(Math.hypot(tt[0]-y,tt[1]-O)<(k.inside?k.stage===N.HELLO?1.3:.9:.6))return v.auto=null,k.zone==="lobby"&&(k.turn=k.stage===N.UP?Math.PI/2:Math.PI),Se(!1,"\uB3C4\uCC29",!0);let yt=k.zone!=="out"?1:1.6,se=y,ze=O;for(let Oe=1;Oe<xt.length&&yt>0;Oe++){let re=Math.hypot(xt[Oe][0]-se,xt[Oe][1]-ze);re>=yt?(se+=(xt[Oe][0]-se)*yt/re,ze+=(xt[Oe][1]-ze)*yt/re,yt=0):(yt-=re,se=xt[Oe][0],ze=xt[Oe][1])}let ke=(Math.hypot(se-y,ze-O)||1)/Ht;v.auto=[(se-y)/ke,(ze-O)/ke]}function Fe(Z){k.busy={kind:Z,t0:k.t,swapped:!1},v.speed=0,at.enabled=!1,at.locked&&document.exitPointerLock(),Se(!1,"",!0)}function mn(){let Z=k.busy;if(!Z){Et.style.opacity=0;return}let xt=k.t-Z.t0;if(Z.kind==="gate"&&!Z.swapped&&(u.leaf.rotation.y=1.45*In(0,.5,xt),u.doorLight.intensity=30*In(0,.4,xt)),Z.kind==="apt"&&!Z.swapped&&(rt.aptLeaf.rotation.y=-Math.PI/2+1.2*In(0,.5,xt),rt.doorLight.intensity=22*In(0,.4,xt)),Et.style.opacity=In(.3,.8,xt)*(1-In(.85,1.35,xt)),xt>=.8&&!Z.swapped)if(Z.swapped=!0,Z.kind==="gate")zt(...rt.entry),k.stage<N.BLD&&(nt(N.BLD),kt("",ht[1],"quest")),k.fpOut=k.fp,k.fp||Rs(!0,!0),u.leaf.rotation.y=0,u.doorLight.intensity=0;else if(Z.kind==="apt"){k.zone="in",k.inside=!0,v.world=Ae,v.ch=r,v.obj=r.root,v.radius=.25,v.vy=0,v.speed=0,v.onGround=!0;let y=Math.atan2(-.35,-1.45);v.place(-.85,-.55,y),Mt.yaw=y+Math.PI,Mt.cur=2,Mt.target.set(-.85,1.6,-.55),k.stage<N.HELLO&&(nt(N.HELLO),kt("",ht[2],"quest")),rt.aptLeaf.rotation.y=-Math.PI/2,rt.doorLight.intensity=0}else if(Z.kind==="outApt")zt(...rt.aptBack);else{let[y,O]=We(Ct.x,yn.n);It(y,O,Math.atan2(-nn[0],-nn[1])),k.fp!==!!k.fpOut&&Rs(!!k.fpOut,!0)}xt>1.35&&(k.busy=null,at.enabled=!0)}function fs(){k.bldOpen=!0,El("keypad",.55),k.bldT=k.t+1.1,k.stage<N.UP&&nt(N.UP)}let ci=()=>k.talkT>=0&&k.t>k.talkT+2.2&&k.t<k.talkT+5;function Io(Z,xt,y,O){let tt=[0];for(let D=1;D<Z.length;D++)tt.push(tt[D-1]+Math.hypot(Z[D][0]-Z[D-1][0],Z[D][1]-Z[D-1][1]));let yt=tt[tt.length-1],se=lh((O-xt)/(y-xt)),ze=se*se*(3-2*se)*yt,ke=1;for(;ke<tt.length-1&&tt[ke]<ze;)ke++;let Oe=Z[ke-1],re=Z[ke],_=(ze-tt[ke-1])/(tt[ke]-tt[ke-1]||1);return{x:Oe[0]+(re[0]-Oe[0])*_,z:Oe[1]+(re[1]-Oe[1])*_,yaw:Math.atan2(re[0]-Oe[0],re[1]-Oe[1]),speed:6*se*(1-se)*yt/(y-xt),moving:O>xt&&O<y}}let hi=new Map;function Rs(Z,xt=!1){k.fp=Z;for(let y of[V,Mt,it])Z?(hi.set(y,y.pitch),y.pitch=.05,y.minPitch=-1.1):(y.minPitch=-.15,y.pitch=hi.get(y)??.32);Z||(i.root.visible=r.root.visible=!0),xt||kt("",Z?"1\uC778\uCE6D":"3\uC778\uCE6D","mini",1.4)}let Zs=new H;function as(Z,xt){if(k.auto&&v.auto){let y=Math.atan2(Math.sin(v.heading+Math.PI-Z.yaw),Math.cos(v.heading+Math.PI-Z.yaw));Z.yaw+=y*Math.min(1,xt*4)}Zs.set(Math.sin(Z.yaw)*Math.cos(Z.pitch),Math.sin(Z.pitch),Math.cos(Z.yaw)*Math.cos(Z.pitch)),e.position.set(v.pos.x,v.pos.y+1.55,v.pos.z),e.lookAt(e.position.x-Zs.x,e.position.y-Zs.y,e.position.z-Zs.z),v.obj.visible=!1}let _s=(Z,xt,y,O=1)=>{let yt=Math.atan2(xt-Z.root.position.x,y-Z.root.position.z)-Z.root.rotation.y;yt=Math.atan2(Math.sin(yt),Math.cos(yt)),Z.root.rotation.y+=yt*O},co=performance.now();function Lo(Z){let xt=Math.min(.05,(Z-co)/1e3);co=Z,k.t+=xt;let y=k.t;at.enabled&&k.card<=0&&((at.consume("g")||at.consume("\u314E"))&&Se(),(at.consume("q")||at.consume("\u3142"))&&(k.qlist=!k.qlist),(at.consume("m")||at.consume("\u3161"))&&Wt.classList.toggle("big"),(at.consume("v")||at.consume("\u314D"))&&Rs(!k.fp)),at.consume("escape")&&(k.qlist=!1,Wt.classList.remove("big")),k.qlist&&at.locked&&document.exitPointerLock(),le.classList.toggle("hidden",!k.qlist),k.auto&&qt();let O=pt();v.update(xt,at,O.moveYaw),mn();let{x:tt,z:yt}=v.pos,se=null;if(k.zone==="out"){let re=k.stage===0?b:M,_=Le(tt,yt,re);if(p.mesh.visible=y>2.4,p.mesh.visible){let Pt=Array.from({length:Math.ceil((re-_.s)/1.5)+1},(Vt,$t)=>S(Math.min(re,_.s+1.2+$t*1.5)));_.d>2&&Pt.unshift([tt,yt]);let te=`${_.s.toFixed(1)}|${_.d>2?`${tt.toFixed(1)},${yt.toFixed(1)}`:""}|${re}`;te!==k.lineKey&&(k.lineKey=te,p.set(Pt)),p.tex.offset.y=-y*1.4}let D=Math.sin(y*1e3/300);x.visible=k.stage===0,x.material.opacity=.62+D*.18,x.scale.setScalar(1+D*.04);let Q=Math.hypot(T[0]-tt,T[1]-yt);m.visible=k.stage===0&&Q>2.5,m.material.opacity=(.22+D*.08)*Math.min(1,Math.max(.4,(Q-2.5)/30)),k.stage===N.HOME&&Q<2&&nt(N.GATE),q.style.display="none";let j=v.pos.y>u.H2-.4;!k.busy&&j&&Math.hypot(u.doorPos.x-tt,u.doorPos.z-yt)<1.3&&(se="\uCCA0\uBB38 \uC5F4\uACE0 \uB4E4\uC5B4\uAC00\uAE30",at.consume("f")&&(Fe("gate"),El("gate",.7))),V.update(xt,at,v.pos),k.fp&&as(V,xt),e.fov!==ee()&&(e.fov=ee(),e.updateProjectionMatrix());let Y=`${tt.toFixed(1)}|${yt.toFixed(1)}|${v.heading.toFixed(2)}|${k.stage}`;Y!==k.miniKey&&(k.miniKey=Y,B(tt,yt,v.heading,k.stage===0?_.s:b)),Qt(Q<14||j?"\uC548\uC900\uD638 \uC0AC\uC800":"\uC5F0\uD76C\uB3D9 \uC131\uC0B0\uB85C7\uAE38"),E.material.uniforms.uT.value=y,E.material.uniforms.uCenter.value.copy(e.position),E.material.uniforms.uSize.value=t.domElement.height/(2*Math.tan($o.degToRad(e.fov/2))),R.material.uniforms.uT.value=y,I.material.uniforms.uT.value=y,z.position.copy(e.position).add(new H(0,1,0))}else if(k.zone==="lobby"){let re=v.pos.y;if(rt.bldLeaf.rotation.y=k.bldOpen?1.45*In(k.bldT,k.bldT+.6,y):0,k.turn!==void 0){let Q=Math.atan2(Math.sin(k.turn-v.heading),Math.cos(k.turn-v.heading));Math.abs(Q)<.02||Math.hypot(at.move().x,at.move().y)>.3?k.turn=void 0:(v.heading+=Q*Math.min(1,xt*6),it.yaw=v.heading+Math.PI)}if(!k.busy){let Q=Math.hypot(rt.bldPt[0]-tt,rt.bldPt[1]-yt),j=Math.hypot(rt.aptPt[0]-tt,rt.aptPt[1]-yt),Y=Math.hypot(rt.gatePt[0]-tt,rt.gatePt[1]-yt);!k.bldOpen&&yt>0&&Q<1.1?(se="\uD604\uAD00 \uBC88\uD638\uD0A4 \uB204\uB974\uAE30",at.consume("f")&&fs()):re>2.4&&j<1?(se="\uC900\uD638\uB124 \uC9D1 \uB4E4\uC5B4\uAC00\uAE30",at.consume("f")&&(Fe("apt"),El("lock",.55))):Y<.9&&(se="\uBC16\uC73C\uB85C \uB098\uAC00\uAE30",at.consume("f")&&Fe("outLob"))}it.update(xt,at,v.pos);let _=om(e.position.x,e.position.z)-.15;if(e.position.y>_){let Q=(_-it.target.y)/(e.position.y-it.target.y);e.position.lerpVectors(it.target,e.position,Math.max(.15,Q)),e.lookAt(it.target)}k.fp&&as(it,xt),e.fov!==ee()&&(e.fov=ee(),e.updateProjectionMatrix());let D=`lob|${v.heading.toFixed(2)}`;D!==k.miniKey&&(k.miniKey=D,B(u.doorPos.x,u.doorPos.z,v.heading,b)),q.style.display="none",Qt(rt.where(tt,yt,re)),rt.update(y)}else{let re=a.\uC548\uC900\uD638;if(k.talkT<0)re.root.position.set(Au[0][0],0,Au[0][1]),_s(re,tt,yt,Math.min(1,xt*6)),ni(re,y,Math.hypot(re.root.position.x-tt,re.root.position.z-yt)<4?.55:0,0);else{let Y=Io(Au,k.talkT+2.2,k.talkT+5,y);re.root.position.set(Y.x,0,Y.z),Y.moving?(re.root.rotation.y=Y.yaw,re.phase=y*7,ml(re,Y.speed,0)):(_s(re,tt,yt,Math.min(1,xt*5)),ni(re,y,k.partyT>=0?In(k.partyT,k.partyT+.4,y)*.9:0,0))}for(let Y of["\uC815\uC1A1\uC724","\uCC44\uBA85\uC11D"]){let Pt=a[Y];k.partyT>=0?(_s(Pt,tt,yt,Math.min(1,xt*5)),ni(Pt,y,In(k.partyT,k.partyT+.4,y)*.9,l[Y])):(gl(Pt,y,l[Y]),ah(tt,yt)&&_s(Pt,tt,yt,Math.min(1,xt*3)))}let _=Math.hypot(re.root.position.x-tt,re.root.position.z-yt);if(!k.busy&&k.stage===N.HELLO&&_<1.6&&(se="\uC548\uC900\uD638\uC5D0\uAC8C \uC778\uC0AC\uD558\uAE30",at.consume("f")&&(k.talkT=y,k.bubble={who:"\uC548\uC900\uD638",text:"\uC654\uB0D0!! \uC220 \uD55C \uBCD1\uC774\uB791 \uC560\uC7A5\uD488\uC740?",t0:y,d:2.4},nt(N.PARTY))),!k.busy&&!se&&yt>-.85&&tt>-1.5&&tt<-.3&&(se="\uBCF5\uB3C4\uB85C \uB098\uAC00\uAE30",at.consume("f")&&Fe("outApt")),k.stage===N.PARTY&&ah(tt,yt)&&k.partyT<0&&(k.partyT=y,nt(N.DONE),El("party",.6),k.bubble={who:"\uC815\uC1A1\uC724",text:"\uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \u{1F384}",t0:y+.6,d:2.2}),k.partyT>=0&&k.card===0&&y>k.partyT+3.2&&(k.card=1,at.locked&&document.exitPointerLock(),at.enabled=!1),Mt.update(xt,at,v.pos),e.position.y>2.3){let Y=(2.3-Mt.target.y)/(e.position.y-Mt.target.y);e.position.lerpVectors(Mt.target,e.position,Math.max(.15,Y)),e.lookAt(Mt.target)}k.fp&&as(Mt,xt),e.fov!==ee()&&(e.fov=ee(),e.updateProjectionMatrix());let[D,Q]=[u.doorPos.x,u.doorPos.z],j=`in|${v.heading.toFixed(2)}`;j!==k.miniKey&&(k.miniKey=j,B(D,Q,v.heading,b)),q.style.display="none",Qt(ah(tt,yt)?"\uBC292 \xB7 \uD30C\uD2F0 \uBC29":tt>.2&&yt<-2.85?"\uBC291":tt>1.9?"\uBD80\uC5CC":tt<-2.5?"\uD654\uC7A5\uC2E4":"\uC548\uC900\uD638 \uC0AC\uC800 \xB7 \uBCF5\uB3C4"),o.update(y)}e.updateMatrixWorld();for(let[re,_]of Object.entries(a)){let D=Math.hypot(_.root.position.x-tt,_.root.position.z-yt);F(_.root.position,2.25,G[re],k.inside&&k.card<=0&&(re==="\uC548\uC900\uD638"||ah(tt,yt)||D<3.5))}let ze=k.bubble&&y>=k.bubble.t0&&y<k.bubble.t0+k.bubble.d?k.bubble:null;ze&&k.inside?(L.textContent=ze.text,L.classList.add("on"),F(a[ze.who].root.position,2.62,L,!0)):(L.classList.remove("on"),L.style.opacity=0),U.style.opacity=In(1.8,2.4,y)*(k.card>0?0:1),J.classList.add("hidden"),y>2.6&&!k.started&&(k.started=!0),ge.style.opacity=Lt?In(2.4,2.9,y)*(1-In(11,12,y)):0,ve.style.opacity=In(2.4,2.9,y)*(1-In(11,12,y)),K.style.opacity=In(k.whereT,k.whereT+.3,y)*(1-In(k.whereT+2,k.whereT+2.5,y)),Jt.classList.toggle("off",k.card>0||k.qlist||!!k.busy);let ke=1138+Math.floor(y/20);Ot(et,`${String(Math.floor(ke/60)%24).padStart(2,"0")}:${String(ke%60).padStart(2,"0")}`),ft.classList.toggle("hidden",!se),se&&Ot(st("prompt-t"),se),ft.classList.toggle("press",at.keys.has("f"));for(let re of k.toasts){let _=In(re.t0,re.t0+.25,y)*(1-In(re.t0+re.d-.35,re.t0+re.d,y));re.el.style.opacity=_,re.el.style.transform=`translateY(${(1-In(re.t0,re.t0+.3,y))*14}px)`,y>re.t0+re.d&&re.el.remove()}k.toasts=k.toasts.filter(re=>y<=re.t0+re.d),k.card>0&&(k.card=Math.min(1.8,k.card+xt)),k.card<0&&!at.enabled&&!k.busy&&(at.enabled=!0);let Oe=k.card>0?In(1,1.8,k.card):0;W.classList.toggle("hidden",Oe<=.001),W.style.opacity=Oe,W.querySelector(".ec-card").style.transform=`translateY(${(1-Oe)*40}px)`,at.endFrame(),t.render(k.zone==="in"?o.scene:k.zone==="lobby"?rt.scene:s,e),requestAnimationFrame(Lo)}ce(),wt.loop=!0,wt.volume=.55,wt.currentTime=0,wt.play().catch(()=>{}),requestAnimationFrame(Z=>{co=Z,Lo(Z)})}var on=n=>document.getElementById(n),Tl=new URLSearchParams(location.search),Pu=30.4,Rl=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Je=(n,t,e)=>{let s=Rl((e-n)/(t-n));return s*s*(3-2*s)},yl=(n,t,e)=>n+(t-n)*e,aw=on("scene"),lo=new S0({canvas:aw,antialias:!0,preserveDrawingBuffer:Tl.has("noauto")}),vl=540,mh=960,Gu=()=>Math.min(innerWidth/540,innerHeight/960);function lw(n,t,e,s){vl=n,mh=t;let o=on("stage");o.style.width=`${n}px`,o.style.height=`${t}px`,document.documentElement.style.setProperty("--k",e),lo.setPixelRatio(s),lo.setSize(n,t,!1),Sn.aspect=n/t,Sn.updateProjectionMatrix()}lo.setPixelRatio(+(Tl.get("dpr")||Math.min(2.5,(devicePixelRatio||1)*Gu())));lo.setSize(vl,mh,!1);lo.outputColorSpace=oe;lo.toneMapping=Fa;lo.toneMappingExposure=1.15;var Te=new Eo,Sn=new qn(58,vl/mh,.1,2500);Te.fog=new ma("#232533",.014);var Mm=A1(),$r=Mm.material.uniforms;$r.top.value.set("#0a1022");$r.horizon.value.set("#3a3548");$r.bottom.value.set("#1b2032");$r.sunDir.value.set(.3,-.4,.2).normalize();$r.cloud.value=.92;$r.stars.value=0;Te.add(Mm);Te.add(new To("#7a84a6","#4a4048",.55));var Em=new Na("#a9b9ff",.45);Em.position.set(-40,80,-30);Te.add(Em);await Promise.all(["700 40px Cinzel","800 40px Hahmlet","600 20px Hahmlet"].map(n=>document.fonts.load(n))).catch(()=>{});var Kr=await fetch("./xmas/scene.json").then(n=>n.json()),Rn=new q0(Kr.terrain),cw=Kr.meta.church_front;{let{x0:n,z0:t,step:e,nx:s,nz:o}=Rn,i=2,r=Math.floor((s-1)*e/i)+1,a=Math.floor((o-1)*e/i)+1,l=new Float32Array(r*a*3),c=new Float32Array(r*a*3),h=[],f=ln(7),d=new Ft("#dde4ee"),u=new Ft("#7d7f7c");for(let x=0;x<a;x++)for(let m=0;m<r;m++){let g=n+m*i,w=t+x*i,b=x*r+m;l[b*3]=g,l[b*3+1]=Rn.heightAt(g,w)-.02,l[b*3+2]=w;let M=d.clone().lerp(u,.04+f()*.1);c.set([M.r,M.g,M.b],b*3)}for(let x=0;x<a-1;x++)for(let m=0;m<r-1;m++){let g=x*r+m;h.push(g,g+r,g+1,g+1,g+r,g+r+1)}let p=new Zt;p.setAttribute("position",new _e(l,3)),p.setAttribute("color",new _e(c,3)),p.setIndex(h),p.computeVertexNormals(),Te.add(new A(p,new Gt({vertexColors:!0,roughness:.95})))}var ym=z1({roads:Kr.roads},Rn);Te.add(ym);{let n=ym.children.find(t=>t.material?.roughness===.8);Te.add(new A(Qo(gu,2.8,Rn,.09),n.material))}var Wr=Kr.buildings.find(n=>n.church);Wr&&Object.assign(Wr,{floors:2,fh:3.6,spec:"stucco"});for(let n of mu)n.home&&(n.spec="villaCShop");var Ou=Kr.buildings.concat(mu),gh=I1(Ou,Rn,{night:1.25});Te.add(gh.group);var Iu=gh.info.find(n=>n.b.home),bn=X1(Rn,Iu);Te.add(bn.group);var Ys=[],ii=[0,0,0],ph=[0,0],ri=[1,0];if(Wr){let n=gh.info.find(u=>u.b===Wr),t=Wr.pts[1],e=Wr.pts[2],s=[(t[0]+e[0])/2,(t[1]+e[1])/2],o=Math.hypot(e[0]-t[0],e[1]-t[1]),i=[(e[1]-t[1])/o,-(e[0]-t[0])/o];ph=s,ri=i;let r=Math.atan2(i[0],i[1]),a=F1(3.6);a.group.position.set(s[0]-i[0]*1,n.top+.1,s[1]-i[1]*1),a.group.rotation.y=r,Te.add(a.group),Ys.push({obj:a.group,glows:a.glows});let l=new en("#ff3a3a",30,30,2);l.position.set(s[0]+i[0]*1.5,n.top+2,s[1]+i[1]*1.5),Te.add(l),ii=[s[0]-i[0]*1,n.top+2,s[1]-i[1]*1];let c=document.createElement("canvas");c.width=640,c.height=160;let h=c.getContext("2d");h.fillStyle="#16264d",h.fillRect(0,0,640,160),h.strokeStyle="#f3efe6",h.lineWidth=6,h.strokeRect(10,10,620,140),h.fillStyle="#ffffff",h.font='800 92px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',h.textAlign="center",h.textBaseline="middle",h.fillText("\u271D \uB099\uC6D0\uAD50\uD68C",320,84);let f=new ye(c);f.colorSpace=oe;let d=new A(new ue(4.4,1.1),new pe({map:f}));d.position.set(s[0]+i[0]*.08,n.base+4.9,s[1]+i[1]*.08),d.rotation.y=r,Te.add(d)}{let n=document.createElement("canvas");n.width=512,n.height=96;let t=n.getContext("2d");t.fillStyle="#f3efe6",t.fillRect(0,0,512,96),t.fillStyle="#1c1c1c",t.font='600 50px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("REFLECTION STORE",256,50);let e=new ye(n);e.colorSpace=oe;let s=new A(new X(3,.56,.12),[0,0,0,0,new pe({map:e}),new Gt({color:"#333"})].map((a,l)=>a||new Gt({color:"#2c2c2c"}))),[o,i]=We(6.45,.25);s.position.set(o,Iu.base+2.55,i),s.rotation.y=Math.atan2(-pn[0],-pn[1]),Te.add(s);let r=new en("#fff0d8",6,6,2);r.position.set(o-pn[0]*.8,Iu.base+2.2,i-pn[1]*.8),Te.add(r)}var ro=[];for(let n of[-6,9,28]){let[t,e]=We(n,.6),s=B1(t,Rn.heightAt(t,e),e,Z0+Math.PI/2);Te.add(s.group),ro.push(s)}for(let n=0;n<ro.length-1;n++)Te.add(du(ro[n].top,ro[n+1].top,.6)),Te.add(du(ro[n].mid,ro[n+1].mid,.8));for(let n of ro){let t=new en("#ffc77f",120,30,2);t.position.copy(n.lamp).add(new H(0,-.3,0)),Te.add(t),Ys.push({obj:Te,glows:[{p:[n.lamp.x,n.lamp.y-.05,n.lamp.z],c:"#ffe3b0",ph:0}]})}{let[n,t]=We(5.5,11.2),e=Rn.heightAt(n,t)+3.3,s=new en("#ffd29a",40,14,2);s.position.set(n,e,t),Te.add(s),Ys.push({obj:Te,glows:[{p:[n,e,t],c:"#ffe3b0",ph:0}]})}var Ui=(()=>{let n=[-58.4,37.9],t=[-12.7,2],e=Math.hypot(t[0]-n[0],t[1]-n[1]),s=[(t[0]-n[0])/e,(t[1]-n[1])/e],o=[s[1],-s[0]],i=([c,h])=>(c-n[0])*s[0]+(h-n[1])*s[1],r=c=>[n[0]+s[0]*c+o[0]*1.2,n[1]+s[1]*c+o[1]*1.2],a=i(cw),l=i([-18.6,3.6]);return[r(a),r(a+(l-a)/3),r(a+(l-a)*2/3),r(l)]})();Te.add(new A(Qo([...Ui,kr,We(Ct.x,Ct.n0)],ll,Rn,.1,.6),cl()));var Uu=[];{let n=[-50.5,22],t=[-17,-3.5],e=[t[0]-n[0],t[1]-n[1]],s=Math.hypot(...e),o=[-e[1]/s,e[0]/s],i=[];for(let r=0;r<=10;r++)i.push([n[0]+e[0]*r/10-o[0]*6.5,n[1]+e[1]*r/10-o[1]*6.5]);Te.add(N1(i,Rn,3.2)),Uu.push(i[0],i[10])}for(let[n,t,e]of[[-18,-1.4,"#2b3340"],[22,-1.4,"#7c8792"]]){let[s,o]=We(n,t),i=D1(e);i.position.set(s,Rn.heightAt(s,o),o),i.rotation.y=Z0,Te.add(i)}{let n=ln(31),t=[],e=[],s=[],o=(l,c)=>Ou.some(h=>ti(l,c,h.pts)),i=We(0,0),r=0;for(let l=0;l<2400&&r<260;l++){let c=-10+n()*140,h=-110+n()*110;if((c-i[0])*pn[0]+(h-i[1])*pn[1]<14||o(c,h)||c<30&&h>-20)continue;let d=Rn.heightAt(c,h),u=5+n()*6,p=1.4+n()*1.2;t.push(new Rt(.15,.22,u*.4,6).translate(c,d+u*.2,h)),e.push(new an(p,u*.75,8).translate(c,d+u*.62,h)),s.push(new an(p*.7,u*.28,8).translate(c,d+u*.86,h)),r++}let{mergeGeometries:a}=await Promise.resolve().then(()=>(De(),o1));Te.add(new A(a(t),new Gt({color:"#4b3a2c",roughness:.9}))),Te.add(new A(a(e),new Gt({color:"#23402f",roughness:.9}))),Te.add(new A(a(s),new Gt({color:"#e6ecf3",roughness:.95})))}{let n=[Ui[Ui.length-1],kr];for(let p=0;p<n.length-1;p++){let[x,m]=n[p],[g,w]=n[p+1],b=[g-x,w-m],M=Math.hypot(...b),T=[-b[1]/M,b[0]/M],S=1.9,E=new H(x+T[0]*S,Rn.heightAt(x,m)+3.4,m+T[1]*S),R=new H(g-T[0]*S,Rn.heightAt(g,w)+3.4,w-T[1]*S),I=Ws(E,R,{n:18,sag:.35,colors:[Ce.warm,Ce.warm,Ce.gold]});Te.add(I.group),Ys.push({obj:Te,glows:I.glows})}for(let p=0;p<ro.length-1;p++){let x=ro[p].mid.clone().add(new H(0,-.9,0)),m=ro[p+1].mid.clone().add(new H(0,-.9,0)),g=Ws(x,m,{n:30,sag:1,colors:[Ce.red,Ce.gold,Ce.green,Ce.blue]});Te.add(g.group),Ys.push({obj:Te,glows:g.glows})}let[t,e,s,o]=bn.rail;for(let[p,x,m]of[[t,e,26],[s,o,8]]){let g=Ws(p.clone().add(new H(0,.05,0)),x.clone().add(new H(0,.05,0)),{n:m,sag:.08,colors:[Ce.red,Ce.green,Ce.gold,Ce.warm]});Te.add(g.group),Ys.push({obj:Te,glows:g.glows})}let i=Pi(.22);i.group.position.set(bn.leafW/2,1.2,.06),bn.leaf.add(i.group),Ys.push({obj:i.group,glows:i.glows});let[r,a]=We(Ct.s0-1.7,3.4),l=ei(2.4,{seed:3});l.group.position.set(r,bn.lotY-.05,a),Te.add(l.group),Ys.push({obj:l.group,glows:l.glows});let c=new en("#ffd29a",26,16,2);c.position.copy(bn.lamp),Te.add(c),Ys.push({obj:Te,glows:[{p:[bn.lamp.x,bn.lamp.y+.16,bn.lamp.z],c:"#ffe2b0",ph:0,big:!0}]});let[h,f]=We(-4,.4),d=$0(1);d.position.set(h,Rn.heightAt(h,f),f),d.rotation.y=Z0+.6,Te.add(d);let u=new en("#ffcf94",0,7,2);u.position.copy(bn.doorPos).add(new H(-nn[0]*.8,1.6,-nn[1]*.8)),Te.add(u),bn.doorLight=u}var xh=gh.info.map(n=>({pts:n.b.pts,top:n.top,box:n.b.pts.reduce((t,e)=>[Math.min(t[0],e[0]),Math.min(t[1],e[1]),Math.max(t[2],e[0]),Math.max(t[3],e[1])],[1e9,1e9,-1e9,-1e9])}));{let n=U1(Te,Rn,{road:Ui,alley:[Ui[Ui.length-1],kr],solids:xh,hoard:Uu,skip:[[...We(-4,.4),1.2],[...kr,2.3]]});Ys.push({obj:Te,glows:n.glows}),bl=j0(n.small,.2,1),bl.material.uniforms.uTw.value=.35,Te.add(bl)}var bl;for(let n of bn.cols)xh.push({pts:n.pts,top:n.top,box:n.pts.reduce((t,e)=>[Math.min(t[0],e[0]),Math.min(t[1],e[1]),Math.max(t[2],e[0]),Math.max(t[3],e[1])],[1e9,1e9,-1e9,-1e9])});var Vu=Lr(Ys,.55,{twinkle:.3});Te.add(Vu);var qr=L1(16e3,{x:60,y:30,z:60});qr.material.uniforms.uSize.value=1;Te.add(qr);var Mh=(n,t)=>{let e=We(0,0),s=(n-e[0])*nn[0]+(t-e[1])*nn[1],o=(n-e[0])*pn[0]+(t-e[1])*pn[1];return W1(s,o,bn.yb)??Rn.heightAt(n,t)},wl=new X0(Te,{groundAt:(n,t)=>Mh(n,t)},uu.main),[ai,li]=kr,Sl=new A(new Rt(1.1,1.1,90,16,1,!0).translate(0,45,0),new pe({color:"#f0c96a",transparent:!0,opacity:.32,depthWrite:!1,side:He,blending:to,fog:!1}));Sl.position.set(ai,Rn.heightAt(ai,li),li);Te.add(Sl);var Vi=new A(new Wo(1.55,2.05,48).rotateX(-Math.PI/2),new pe({color:"#ecc56e",transparent:!0,opacity:.7,depthWrite:!1,fog:!1,toneMapped:!1}));Vi.renderOrder=2;Vi.position.set(ai,Rn.heightAt(ai,li)+.1,li);Te.add(Vi);var js=[...Ui,[ai,li],We(Ct.x,Ct.n0),We(Ct.x,Ct.n1),We(Ct.x,yn.n),We(yn.s+.3,yn.n)],rs=[0];for(let n=1;n<js.length;n++)rs.push(rs[n-1]+Math.hypot(js[n][0]-js[n-1][0],js[n][1]-js[n-1][1]));var Wu=rs[rs.length-1],$s=rs[js.length-5],mm=rs[js.length-3];function Xi(n){n=Rl(n,0,Wu);let t=1;for(;t<rs.length-1&&rs[t]<n;)t++;let e=(n-rs[t-1])/(rs[t]-rs[t-1]||1),s=js[t-1],o=js[t];return[s[0]+(o[0]-s[0])*e,s[1]+(o[1]-s[1])*e]}function Lu(n,t=1.6){let e=Xi(n-t*.5),s=Xi(n+t);return Math.atan2(s[0]-e[0],s[1]-e[1])}var uh=rs[js.length-2],io=[[0,0],[3.2,0],[3.2+12.8*rs[4]/$s,rs[4]],[16,$s],[16.4,$s],[16.4+2.8*(mm-$s)/(uh-$s),mm],[19.2,uh],[19.45,uh],[20,Wu]],qs=io[3][0],dh=io[5][0],Ks=io[6][0],Ur=Ks+.05,ao=Ks+.8,Xr=25.6;function ku(n){for(let t=1;t<io.length;t++)if(n<=io[t][0]){let[e,s]=io[t-1],[o,i]=io[t],r=(n-e)/(o-e||1),a=t===2?r<.12?r*r/.24/.94:(r-.06)/.94:r;return s+(i-s)*Rl(a)}return io[io.length-1][1]}var hw=n=>(ku(n+.05)-ku(n-.05))/.1,Oi=Su();window.__guestPos=()=>Oi.root.position;Te.add(Oi.root);var Xu=new en("#ffe6c8",7,14,2);Te.add(Xu);var Yi=rm(),oi={\uC548\uC900\uD638:oh({hairStyle:5,tilt:.45}),\uC815\uC1A1\uC724:oh({hairStyle:0,tilt:.25}),\uCC44\uBA85\uC11D:oh({hairStyle:0,tilt:.35})},wm={\uC548\uC900\uD638:0,\uC815\uC1A1\uC724:1.3,\uCC44\uBA85\uC11D:2.6};for(let[n,t]of Object.entries(oi)){let[e,s]=Yi.spots[n];t.root.position.set(e,0,s),t.root.rotation.y=Math.atan2(-2-e,-3-s),Yi.scene.add(t.root)}var Yr=Su();Yi.scene.add(Yr.root);var si=[[20,[-.75,1.95,1],[-1.35,1.1,-2.2]],[21.5,[-.45,1.9,.45],[-1.3,1.25,-2.2]],[22.6,[-.9,1.95,-.9],[-2.2,1.1,-4]],[23.6,[-1.7,1.85,-2.4],[-2.9,1,-5]],[24.3,[-1.88,1.9,-2.98],[-2.95,.95,-5.2]],[25.6,[-2,2.15,-3.2],[-3,.9,-5.35]]],fw=new On(si.map(n=>new H(...n[1]))),uw=new On(si.map(n=>new H(...n[2])));function dw(n){for(let t=1;t<si.length;t++)if(n<=si[t][0])return(t-1+(n-si[t-1][0])/(si[t][0]-si[t-1][0]))/(si.length-1);return 1}function Cu(n,t,e,s){let o=[0];for(let u=1;u<n.length;u++)o.push(o[u-1]+Math.hypot(n[u][0]-n[u-1][0],n[u][1]-n[u-1][1]));let i=o[o.length-1],r=Rl((s-t)/(e-t)),a=r*r*(3-2*r),l=a*i,c=1;for(;c<o.length-1&&o[c]<l;)c++;let h=n[c-1],f=n[c],d=(l-o[c-1])/(o[c]-o[c-1]||1);return{x:h[0]+(f[0]-h[0])*d,z:h[1]+(f[1]-h[1])*d,yaw:Math.atan2(f[0]-h[0],f[1]-h[1]),speed:6*r*(1-r)*i/(e-t),moving:s>t&&s<e}}var gm=[[-.95,-.15],[-.8,-.6],[-.6,-.95]],xm=[[-.6,-.95],[-1.5,-2.35],[-1.7,-3.2],[-1.9,-3.9]],ch=[[-1.2,-2],[-1.65,-2.75],[-2.15,-3.55],[-2.15,-4.95],[-2.4,-5.45]],hh=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),pw=on("labels"),Yu={};for(let n of Object.keys(oi)){let t=document.createElement("div");t.className="lbl npc",t.textContent=n,pw.appendChild(t),Yu[n]=t}var Vr=on("say"),qu=on("toasts"),bm=[{t:2.2,d:2.4,html:'<div class="t-k">LOCATION</div><div class="t-m">\uC5F0\uD76C\uB3D9 \xB7 \uB099\uC6D0\uAD50\uD68C \uC55E</div>'},{t:4,d:2.4,html:'<div class="t-k">NEW QUEST</div><div class="t-m">\uC900\uD638\uB124 \uC0AC\uC800 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uD30C\uD2F0</div>',cls:"quest"},{t:qs+.4,d:2.2,html:'<div class="t-k">QUEST COMPLETE</div><div class="t-m">\uC900\uD638\uB124 \uC0AC\uC800 \uB3C4\uCC29</div>',cls:"done"}];for(let n of bm)n.el=document.createElement("div"),n.el.className="toast deco "+(n.cls||""),n.el.innerHTML='<i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>'+n.html,qu.appendChild(n.el);var Tm=[{t:ao+.7,d:2.1,who:"\uC548\uC900\uD638",text:"\uC654\uB0D0!! \uC220 \uD55C \uBCD1\uC774\uB791 \uC560\uC7A5\uD488\uC740?"},{t:ao+3.3,d:2,who:"\uC815\uC1A1\uC724",text:"\uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \u{1F384}"}],vm=on("minimap"),we=vm.getContext("2d");function Sm(n,t,e,s){let o=vm.width,i=o/2,r=o/120;we.save(),we.clearRect(0,0,o,o),we.beginPath(),we.arc(i,i,i,0,7),we.clip(),we.fillStyle="#121a16",we.fillRect(0,0,o,o);let a=h=>i+(h-n)*r,l=h=>i+(h-t)*r;we.lineCap="round",we.lineJoin="round";for(let h of Kr.roads){let f={primary:14,secondary:11,tertiary:9,residential:6,service:3.6,footway:2,steps:2}[h.t];f&&(we.strokeStyle="rgba(238,230,210,.30)",we.lineWidth=f*r,we.beginPath(),h.pts.forEach(([d,u],p)=>p?we.lineTo(a(d),l(u)):we.moveTo(a(d),l(u))),we.stroke())}we.strokeStyle="rgba(238,230,210,.30)";for(let[h,f]of[[gu,2.8],[[We(Ct.x,Ct.n0),We(Ct.x,Ct.end)],1.5]])we.lineWidth=f*r,we.beginPath(),h.forEach(([d,u],p)=>p?we.lineTo(a(d),l(u)):we.moveTo(a(d),l(u))),we.stroke();we.fillStyle="#2b3a33";for(let h of Ou)we.beginPath(),h.pts.forEach(([f,d],u)=>u?we.lineTo(a(f),l(d)):we.moveTo(a(f),l(d))),we.closePath(),we.fill();we.strokeStyle="rgba(232,196,110,.95)",we.lineWidth=2.4*r,we.beginPath();let c=!0;for(let h=s;h<=$s;h+=1){let[f,d]=Xi(h);c?(we.moveTo(a(f),l(d)),c=!1):we.lineTo(a(f),l(d))}we.stroke(),we.fillStyle="#7d1526",we.strokeStyle="#ecc56e",we.lineWidth=4,we.beginPath(),we.arc(a(ai),l(li),3.6*r,0,7),we.fill(),we.stroke(),we.translate(i,i),we.rotate(-e+Math.PI),we.fillStyle="#f5ebd3",we.strokeStyle="#b88c43",we.lineWidth=3,we.beginPath(),we.moveTo(0,-16),we.lineTo(11,12),we.lineTo(0,6),we.lineTo(-11,12),we.closePath(),we.fill(),we.stroke(),we.restore()}var Rm=on("minimap-wrap"),_m=on("c-time"),Am=on("q-dist"),Hm=on("where"),Bu=on("prompt"),Nu=on("fx-fade"),jr=on("intro"),Wi=on("endcard"),Cm=on("hud"),Du=on("quest");jr.innerHTML='<div class="in-box"><p class="in-kicker">CHRISTMAS PARTY</p><div class="in-title">\uBABB\uCE5C\uC18C\uC544\uB2C8\uACE0<br>\uC678\uBAA8\uC2B9\uC778\uC81C\uC5B4\uCA4C\uACE0 \uD30C\uD2F0</div><p class="in-date">12\uC6D4 24\uC77C ~ 25\uC77C</p></div>';Wi.innerHTML=`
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
  </div>`;{let n=[jr,Wi,qu,on("hud"),on("player")].map(t=>t.textContent).join("")+Tm.map(t=>t.text).join("")+Object.keys(oi).join("")+"0123456789:";for(let t of['400 16px "Gowun Batang"','700 16px "Gowun Batang"','400 16px "Limelight"'])document.fonts.load(t,n).catch(()=>{})}var fh=new H;function Fu(n,t,e,s){if(!s){e.style.opacity=0;return}fh.set(n.x,t,n.z).project(Sn);let o=e.offsetWidth/2+10,i=Math.min(vl-o,Math.max(o,(fh.x*.5+.5)*vl)),r=Math.max(e.offsetHeight+8,(-fh.y*.5+.5)*mh);e.style.transform=`translate(${i}px, ${r}px) translate(-50%, -100%)`,e.style.opacity=fh.z<1?1:0}function mw(n,t,e,s,o,i){let r=Je(1.7,2.4,n)*(1-Je(Xr-.2,Xr+.3,n));Cm.style.opacity=r,jr.classList.toggle("hidden",n>2.4),jr.style.opacity=Je(.1,.5,n)*(1-Je(1.6,2.2,n)),jr.style.transform=`translateY(${-Je(1.4,2.2,n)*30}px)`;let a=Math.min(1140,Math.floor(yl(1138,1140,Rl(n/Ur))));_m.textContent=`${String(Math.floor(a/60)).padStart(2,"0")}:${String(a%60).padStart(2,"0")}`;let l=1-Je(ao+.3,ao+.9,n);Du.style.opacity=Je(3.8,4.2,n)*l,Rm.style.opacity=l;let c=Math.max(0,$s-t);Am.innerHTML=n<qs?`\uB0A8\uC740 \uAC70\uB9AC <b class="gold-text">${Math.round(c)}m</b> \xB7 \uC624\uB974\uB9C9`:'<span class="done">\u2726 ARRIVED</span>',Du.classList.toggle("done",n>=qs),Hm.textContent=i?"":n>qs-1?"\uC548\uC900\uD638 \uC0AC\uC800":n>2.2?"\uC5F0\uD76C\uB3D9 \uC131\uC0B0\uB85C7\uAE38":"";let h=n>Ks-.75&&n<Ks+.15;Bu.classList.toggle("hidden",!h),Bu.classList.toggle("press",n>Ks-.25);for(let d of bm){let u=Je(d.t,d.t+.25,n)*(1-Je(d.t+d.d-.35,d.t+d.d,n));d.el.style.display=u>.001?"":"none",d.el.style.opacity=u,d.el.style.transform=`translateY(${(1-Je(d.t,d.t+.3,n))*14}px) scale(${.96+.04*Je(d.t,d.t+.3,n)})`}Sm(e,s,o,t);let f=Je(Xr,Xr+.8,n);Wi.classList.toggle("hidden",f<=.001),Wi.style.opacity=f,Wi.querySelector(".ec-card").style.transform=`translateY(${(1-f)*40}px)`}var Gi=new H,zm=new H;function gw(n,t){let[e,s]=Xi(t),o=Mh(e,s),i=Lu(t+1,4),r=6.2;Gi.set(e-Math.sin(i)*r,o+3.4,s-Math.cos(i)*r),Gi.y=Math.max(Gi.y,Rn.heightAt(Gi.x,Gi.z)+1.4),zm.set(e+Math.sin(i)*4,o+1.2,s+Math.cos(i)*4)}var Pm=(n,t)=>new H(ph[0]+ri[0]*n,t,ph[1]+ri[1]*n),xw=Pm(19,9.5).add(new H(-ri[1]*4,0,ri[0]*4)),Mw=Pm(13,4.2).add(new H(-ri[1]*2.5,0,ri[0]*2.5)),Ew=new H(ii[0],ii[1]-.5,ii[2]),yw=new H(ii[0],ii[1]-3.2,ii[2]);function Im(n){return xh.some(t=>n.x>t.box[0]-.4&&n.x<t.box[2]+.4&&n.z>t.box[1]-.4&&n.z<t.box[3]+.4&&n.y<t.top+.3&&ti(n.x,n.z,t.pts))}function ww(n,t){let e=n.clone().sub(t),s=new H;for(let o=0;o<=40;o++)if(s.copy(t).addScaledVector(e,o/40),Im(s))return n.copy(t).addScaledVector(e,Math.max(.15,(o-2)/40)),n;return n}var bw=(()=>{let[n,t]=We(Ct.x-.2,-5.8);return new H(n,bn.yb+2.1,t)})(),Tw=(()=>{let[n,t]=We(Ct.x,4.6);return new H(n,bn.H2+.7,t)})(),vw=(()=>{let[n,t]=We(Ct.s0+.3,2.5);return new H(n,bn.H2+1.75,t)})(),Sw=bn.doorPos.clone().add(new H(0,1.1,0)),zu=Te;window.__film=n=>{let t=ku(n),[e,s]=Xi(t),o=Lu(t),i=hw(n),r=n>=ao,a=Mh(e,s);Oi.root.position.set(e,a,s),Oi.root.rotation.y=n>Ks-.3?yl(Lu(t),Math.atan2(nn[0],nn[1]),Je(Ks-.6,Ks,n)):o,ih(Oi,t*2.3,i),bn.leaf.rotation.y=1.45*Je(Ur,Ur+.5,n),bn.doorLight.intensity=30*Je(Ur,Ur+.4,n);let l=n<qs;wl.mesh.visible=l&&n>3.8,wl.mesh.visible&&(wl.set(Array.from({length:Math.ceil(($s-t)/1.5)+1},(u,p)=>Xi(Math.min($s,t+1.2+p*1.5)))),wl.tex.offset.y=-n*1.4);let c=Math.sin(n*1e3/300);Vi.visible=n<qs+.8,Vi.material.opacity=(.62+c*.18)*(1-Je(qs+.3,qs+.8,n)),Vi.scale.setScalar(1+c*.04);let h=Math.hypot(ai-e,li-s);if(Sl.visible=h>2.5&&n>3.8,Sl.material.opacity=(.22+c*.08)*Math.min(1,Math.max(.4,(h-2.5)/30)),r){let u=dw(n);Sn.position.copy(fw.getPoint(u)),Sn.lookAt(uw.getPoint(u)),Sn.fov!==72&&(Sn.fov=72,Sn.updateProjectionMatrix()),zu=Yi.scene;let p=Cu(gm,20,20.9,n),x=Cu(xm,21.8,23.6,n),m=n<21.8?p:x;Yr.root.position.set(m.x,0,m.z),Yr.root.rotation.y=m.moving?m.yaw:n<21.8?yl(p.yaw,hh(gm[2],ch[0]),Je(20.7,21.1,n)):yl(x.yaw,hh(xm[3],[-3,-4.55]),Je(23.4,23.9,n)),m.moving?ih(Yr,n*7,m.speed):gl(Yr,n,4);let g=oi.\uC548\uC900\uD638,w=Cu(ch,21.6,23.2,n);g.root.position.set(w.x,0,w.z),g.root.rotation.y=w.moving?w.yaw:n<21.6?hh(ch[0],[m.x,m.z]):yl(w.yaw,hh(ch[4],[-2,-3]),Je(23.1,23.5,n)),w.moving?ih(g,n*7,w.speed):n<21.6?ni(g,n,.55*Je(20.3,20.6,n)*(1-Je(21.3,21.6,n)),0):ni(g,n,Je(23.3,23.7,n)*(1-.4*Je(24.6,25.4,n)),0);for(let b of["\uC815\uC1A1\uC724","\uCC44\uBA85\uC11D"])ni(oi[b],n,Je(22.8,23.2,n)*(1-.4*Je(24.6,25.4,n)),wm[b]);Yi.update(n)}else{gw(n,t);let u=1-Je(2.3,4.4,n),p=Je(0,2.8,n),x=xw.clone().lerp(Mw,p),m=Ew.clone().lerp(yw,p),g=n>=qs?1:0,w=n>=dh?1:0,b=bw.clone().add(new H(0,Je(qs,dh,n)*.6,0)),M=new H(e,a+1.2,s).lerp(Tw,.35),T=new H(e,a+1.3,s).lerp(Sw,Je(dh,Ks-.2,n));ww(Gi,new H(e,a+1.6,s)),Sn.position.copy(Gi).lerp(x,u).lerp(b,g).lerp(vw,w);let S=zm.clone().lerp(m,u).lerp(M,g).lerp(T,w),E=Je(Ks-.2,ao,n);E>0&&(Sn.position.lerp(bn.doorPos.clone().add(new H(-nn[0]*1.3-pn[0]*.5,1.75,-nn[1]*1.3-pn[1]*.5)),E*.85),S.lerp(bn.doorPos.clone().add(new H(0,1.1,0)),E)),Sn.lookAt(S),Sn.fov!==58&&(Sn.fov=58,Sn.updateProjectionMatrix()),zu=Te}Sn.updateMatrixWorld();for(let[u,p]of Object.entries(oi))Fu(p.root.position,2.25,Yu[u],r&&n<Xr+.2&&(u==="\uC548\uC900\uD638"||n>22.7));let f=Tm.find(u=>n>=u.t&&n<u.t+u.d);f&&r?(Vr.textContent=f.text,Vr.classList.add("on"),Fu(oi[f.who].root.position,2.62,Vr,!0)):(Vr.classList.remove("on"),Vr.style.opacity=0);let d=Je(Ur+.15,ao,n)*(1-Je(ao,ao+.45,n));return Nu.style.opacity=d,qr.material.uniforms.uT.value=n,qr.material.uniforms.uCenter.value.copy(Sn.position),qr.material.uniforms.uSize.value=lo.domElement.height/(2*Math.tan($o.degToRad(Sn.fov/2))),Vu.material.uniforms.uT.value=n,bl.material.uniforms.uT.value=n,Xu.position.copy(Sn.position).add(new H(0,1,0)),mw(n,t,e,s,Oi.root.rotation.y,r),lo.render(zu,Sn),{t:n,s:t,inside:r,blocked:!r&&Im(Sn.position)}};window.__info=()=>({DUR:Pu,T_RING:qs,T_TOP:dh,T_DOOR:Ks,T_IN:ao,T_END:Xr,LEN:Wu,S_RING:$s,KEYS:io,CH_F:ph,CH_N:ri,churchTop:ii});window.__scenes={out:Te,in:Yi.scene};window.__ready=!0;document.documentElement.style.setProperty("--k",Tl.has("noauto")?1:Gu());if(!Tl.has("noauto")){let b=function(S=!0){u.hidden=!0,p.hidden=!0,d.hidden=!1,h.hidden=!1,f.hidden=!0,e.hidden=!1;let E=d.firstElementChild;E.classList.remove("arrive"),S&&(E.offsetWidth,E.classList.add("arrive"))};addEventListener("resize",()=>{window.__gameOn||document.documentElement.style.setProperty("--k",Gu())});let n=new Audio("./xmas/bgm.mp3");n.preload="auto";let t=on("player"),e=on("play"),s=0,o=!1,i=()=>{if(!o)return;let S=n.paused?(performance.now()-s)/1e3:n.currentTime;if(window.__film(Math.min(S,Pu-.05)),S>=Pu-.05){o=!1,e.querySelector("b").textContent="\uB2E4\uC2DC \uBCF4\uAE30",b(!1),t.classList.remove("hidden");return}requestAnimationFrame(i)};e.addEventListener("click",()=>{t.classList.add("hidden"),n.loop=!1,n.currentTime=0,n.play().catch(()=>{}),s=performance.now(),o=!0,requestAnimationFrame(i)});let r=()=>{o=!1,t.classList.add("hidden"),Wi.classList.add("hidden"),Nu.style.opacity=0,pm({renderer:lo,camera:Sn,scene:Te,room:Yi,me:Oi,guestIn:Yr,santas:oi,santaK:wm,T:Rn,solids:xh,HOARD:Uu,stairY:Mh,home:bn,questLine:wl,ring:Vi,beacon:Sl,walk:js,cum:rs,S_RING:$s,S_DOOR:uh,RING:[ai,li],pointAt:Xi,snowPts:qr,glow:Vu,glowSmall:bl,fill:Xu,drawMini:Sm,project:Fu,lbl:Yu,sayEl:Vr,hud:Cm,intro:jr,endcard:Wi,questEl:Du,qDist:Am,whereEl:Hm,promptEl:Bu,fade:Nu,miniWrap:Rm,clockT:_m,toastEl:qu,setStage:lw,bgm:n})},a=on("gate"),l=on("prologue"),c=on("story"),h=on("next"),f=on("skip"),d=on("title-reveal"),u=l.querySelector(".story-frame"),p=on("flight"),x=on("fly-sleigh"),m=[`12\uC6D4 24\uC77C,
\uD06C\uB9AC\uC2A4\uB9C8\uC2A4\uB97C \uD558\uB8E8 \uC55E\uB454 \uC5B4\uB290 \uB0A0 \uBC24.`,`\uC5F0\uD76C\uB3D9\uC758 \uC5B4\uB290 \uC9D1\uC5D0\uC11C
\uBD81\uC801\uBD81\uC801\u2026 \uC18C\uB9AC\uAC00 \uB09C\uB2E4.`,`\uB8E8\uB3CC\uD504\uB4E4\uC774 \uC791\uB2F9 \uBAA8\uC758\uB77C\uB3C4
\uD558\uACE0 \uC788\uB294 \uAC74\uAC00?`,`\uADF8\uACF3\uC5D0\uC11C\uB294 \uB300\uCCB4
\uBB34\uC2A8 \uC77C\uC774 \uBC8C\uC5B4\uC9C0\uACE0 \uC788\uB294 \uAC78\uAE4C?`],g=0,w=S=>{c.classList.remove("visible"),c.textContent=m[S],c.offsetWidth,c.classList.add("visible")};a.addEventListener("click",()=>{_u(),l.hidden=!1,a.classList.add("open"),g=0,w(0),h.focus({preventScroll:!0})});let M=0,T=()=>{d.hidden=!0,h.hidden=!0,e.hidden=!0,p.hidden=!1,x.classList.remove("flying"),x.offsetWidth,x.classList.add("flying"),clearTimeout(M),M=setTimeout(r,3300)};h.addEventListener("click",()=>{d.hidden?g<m.length-1?w(++g):b():T()}),f.addEventListener("click",()=>{_u(),r()}),e.hidden=!0,window.__film(+(Tl.get("t")||1.2)),t.classList.remove("hidden")}export{Pu as DUR};
