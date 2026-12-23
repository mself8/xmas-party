var lm=Object.defineProperty;var ch=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(s){throw e=[s],s}};var cm=(n,t)=>{for(var e in t)lm(n,e,{get:t[e],enumerable:!0})};function hm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $d(){let n=ia("canvas");return n.style.display="block",n}function ra(...n){let t="THREE."+n.shift();ar?ar("log",t,...n):console.log(t,...n)}function Kd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Se(...n){n=Kd(n);let t="THREE."+n.shift();if(ar)ar("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ze(...n){n=Kd(n);let t="THREE."+n.shift();if(ar)ar("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Zr(...n){let t=n.join(" ");t in Lu||(Lu[t]=!0,Se(...n))}function Zd(n,t,e){return new Promise(function(s,o){function i(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:s()}}setTimeout(i,e)})}function Po(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[e&63|128]+Zn[e>>8&255]+"-"+Zn[e>>16&255]+Zn[e>>24&255]+Zn[s&255]+Zn[s>>8&255]+Zn[s>>16&255]+Zn[s>>24&255]).toLowerCase()}function Ge(n,t,e){return Math.max(t,Math.min(e,n))}function yf(n,t){return(n%t+t)%t}function um(n,t,e,s,o){return s+(n-t)*(o-s)/(e-t)}function dm(n,t,e){return n!==t?(e-n)/(t-n):0}function Qr(n,t,e){return(1-e)*n+e*t}function pm(n,t,e,s){return Qr(n,t,1-Math.exp(-e*s))}function mm(n,t=1){return t-Math.abs(yf(n,t*2)-t)}function gm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function xm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Em(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Mm(n,t){return n+Math.random()*(t-n)}function ym(n){return n*(.5-Math.random())}function wm(n){n!==void 0&&(ku=n);let t=ku+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bm(n){return n*Jr}function vm(n){return n*lr}function Tm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Sm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function wf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Rm(n,t,e,s,o){let i=Math.cos,r=Math.sin,a=i(e/2),l=r(e/2),c=i((t+s)/2),h=r((t+s)/2),f=i((t-s)/2),d=r((t-s)/2),u=i((s-t)/2),p=r((s-t)/2);switch(o){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*u,a*h,a*c);break;default:Se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function u0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bf(n,t){if(t.constructor===Float32Array)return n;let e=u0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function vf(n,t){if(t.constructor===Float32Array)return n;let e=u0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function _m(){let n={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(o,i,r){return this.enabled===!1||i===r||!i||!r||(this.spaces[i].transfer===tn&&(o.r=vo(o.r),o.g=vo(o.g),o.b=vo(o.b)),this.spaces[i].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[i].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===tn&&(o.r=sr(o.r),o.g=sr(o.g),o.b=sr(o.b))),o},workingToColorSpace:function(o,i){return this.convert(o,this.workingColorSpace,i)},colorSpaceToWorking:function(o,i){return this.convert(o,i,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===zo?oa:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,i=this.workingColorSpace){return o.fromArray(this.spaces[i].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,i,r){return o.copy(this.spaces[r].fromXYZ).multiply(this.spaces[i].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],s=[.3127,.329];return n.define({[sa]:{primaries:t,whitePoint:s,transfer:oa,toXYZ:Nu,fromXYZ:Du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oe},outputColorSpaceConfig:{drawingBufferColorSpace:oe}},[oe]:{primaries:t,whitePoint:s,transfer:tn,toXYZ:Nu,fromXYZ:Du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oe}}}),n}function vo(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}function mh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function vh(n,t,e,s,o){for(let i=0,r=n.length-3;i<=r;i+=3){mi.fromArray(n,i);let a=o.x*Math.abs(mi.x)+o.y*Math.abs(mi.y)+o.z*Math.abs(mi.z),l=t.dot(mi),c=e.dot(mi),h=s.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function qu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Po()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Vm(n,t,e,s,o,i,r,a){let l;if(t.side===Sn?l=s.intersectTriangle(r,i,o,!0,a):l=s.intersectTriangle(o,i,r,t.side===Ko,a),l===null)return null;Pl.copy(a),Pl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Pl);return c<e.near||c>e.far?null:{distance:c,point:Pl.clone(),object:n}}function Il(n,t,e,s,o,i,r,a,l,c){n.getVertexPosition(a,Al),n.getVertexPosition(l,Hl),n.getVertexPosition(c,Cl);let h=Vm(n,t,e,s,Al,Hl,Cl,Ku);if(h){let f=new A;Uo.getBarycoord(Ku,Al,Hl,Cl,f),o&&(h.uv=Uo.getInterpolatedAttribute(o,a,l,c,f,new Mt)),i&&(h.uv1=Uo.getInterpolatedAttribute(i,a,l,c,f,new Mt)),r&&(h.normal=Uo.getInterpolatedAttribute(r,a,l,c,f,new A),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new A,materialIndex:0};Uo.getNormal(Al,Hl,Cl,d.normal),h.face=d,h.barycoord=f}return h}function Bl(n,t,e,s,o,i,r){let a=n.geometry.attributes.position;if(ic.fromBufferAttribute(a,o),rc.fromBufferAttribute(a,i),e.distanceSqToSegment(ic,rc,Hh,Qu)>s)return;Hh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Hh);if(!(c<t.near||c>t.far))return{distance:c,point:Qu.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}function sd(n,t,e,s,o,i,r){let a=Dh.distanceSqToPoint(n);if(a<e){let l=new A;Dh.closestPointToPoint(n,l),l.applyMatrix4(s);let c=o.ray.origin.distanceTo(l);if(c<o.near||c>o.far)return;i.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}function Tf(){let n=0,t=0,e=0,s=0;function o(i,r,a,l){n=i,t=a,e=-3*i+3*r-2*a-l,s=2*i-2*r+a+l}return{initCatmullRom:function(i,r,a,l,c){o(r,a,c*(a-i),c*(l-r))},initNonuniformCatmullRom:function(i,r,a,l,c,h,f){let d=(r-i)/c-(a-i)/(c+h)+(a-r)/h,u=(a-r)/h-(l-r)/(h+f)+(l-a)/f;d*=h,u*=h,o(r,a,d,u)},calc:function(i){let r=i*i,a=r*i;return n+t*i+e*r+s*a}}}function rd(n,t,e,s,o){let i=(s-t)*.5,r=(o-e)*.5,a=n*n,l=n*a;return(2*e-2*s+i+r)*l+(-3*e+3*s-2*i-r)*a+i*n+e}function Xm(n,t){let e=1-n;return e*e*t}function Ym(n,t){return 2*(1-n)*n*t}function qm(n,t){return n*n*t}function ta(n,t,e,s){return Xm(n,t)+Ym(n,e)+qm(n,s)}function jm(n,t){let e=1-n;return e*e*e*t}function $m(n,t){let e=1-n;return 3*e*e*n*t}function Km(n,t){return 3*(1-n)*n*n*t}function Zm(n,t){return n*n*n*t}function ea(n,t,e,s,o){return jm(n,t)+$m(n,e)+Km(n,s)+Zm(n,o)}function Jm(n,t,e=2){let s=t&&t.length,o=s?t[0]*e:n.length,i=tp(n,0,o,e,!0),r=[];if(!i||i.next===i.prev)return r;let a,l,c;if(s&&(i=s2(n,t,i,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let d=e;d<o;d+=e){let u=n[d],p=n[d+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Sa(i,r,e,a,l,c,0),r}function tp(n,t,e,s,o){let i;if(o===p2(n,t,e,s)>0)for(let r=t;r<e;r+=s)i=ad(r/s|0,n[r],n[r+1],i);else for(let r=e-s;r>=t;r-=s)i=ad(r/s|0,n[r],n[r+1],i);return i&&mr(i,i.next)&&(_a(i),i=i.next),i}function yi(n,t){if(!n)return n;t||(t=n);let e=n,s;do if(s=!1,!e.steiner&&(mr(e,e.next)||Mn(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;s=!0}else e=e.next;while(s||e!==t);return t}function Sa(n,t,e,s,o,i,r){if(!n)return;!r&&i&&l2(n,s,o,i);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(i?t2(n,s,o,i):Qm(n)){t.push(l.i,n.i,c.i),_a(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=e2(yi(n),t),Sa(n,t,e,s,o,i,2)):r===2&&n2(n,t,e,s,o,i):Sa(yi(n),t,e,s,o,i,1);break}}}function Qm(n){let t=n.prev,e=n,s=n.next;if(Mn(t,e,s)>=0)return!1;let o=t.x,i=e.x,r=s.x,a=t.y,l=e.y,c=s.y,h=Math.min(o,i,r),f=Math.min(a,l,c),d=Math.max(o,i,r),u=Math.max(a,l,c),p=s.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Kr(o,a,i,l,r,c,p.x,p.y)&&Mn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function t2(n,t,e,s){let o=n.prev,i=n,r=n.next;if(Mn(o,i,r)>=0)return!1;let a=o.x,l=i.x,c=r.x,h=o.y,f=i.y,d=r.y,u=Math.min(a,l,c),p=Math.min(h,f,d),x=Math.max(a,l,c),m=Math.max(h,f,d),g=Gh(u,p,t,e,s),y=Gh(x,m,t,e,s),w=n.prevZ,E=n.nextZ;for(;w&&w.z>=g&&E&&E.z<=y;){if(w.x>=u&&w.x<=x&&w.y>=p&&w.y<=m&&w!==o&&w!==r&&Kr(a,h,l,f,c,d,w.x,w.y)&&Mn(w.prev,w,w.next)>=0||(w=w.prevZ,E.x>=u&&E.x<=x&&E.y>=p&&E.y<=m&&E!==o&&E!==r&&Kr(a,h,l,f,c,d,E.x,E.y)&&Mn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;w&&w.z>=g;){if(w.x>=u&&w.x<=x&&w.y>=p&&w.y<=m&&w!==o&&w!==r&&Kr(a,h,l,f,c,d,w.x,w.y)&&Mn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;E&&E.z<=y;){if(E.x>=u&&E.x<=x&&E.y>=p&&E.y<=m&&E!==o&&E!==r&&Kr(a,h,l,f,c,d,E.x,E.y)&&Mn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function e2(n,t){let e=n;do{let s=e.prev,o=e.next.next;!mr(s,o)&&np(s,e,e.next,o)&&Ra(s,o)&&Ra(o,s)&&(t.push(s.i,e.i,o.i),_a(e),_a(e.next),e=n=o),e=e.next}while(e!==n);return yi(e)}function n2(n,t,e,s,o,i){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&f2(r,a)){let l=sp(r,a);r=yi(r,r.next),l=yi(l,l.next),Sa(r,t,e,s,o,i,0),Sa(l,t,e,s,o,i,0);return}a=a.next}r=r.next}while(r!==n)}function s2(n,t,e,s){let o=[];for(let i=0,r=t.length;i<r;i++){let a=t[i]*s,l=i<r-1?t[i+1]*s:n.length,c=tp(n,a,l,s,!1);c===c.next&&(c.steiner=!0),o.push(h2(c))}o.sort(o2);for(let i=0;i<o.length;i++)e=i2(o[i],e);return e}function o2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let s=(n.next.y-n.y)/(n.next.x-n.x),o=(t.next.y-t.y)/(t.next.x-t.x);e=s-o}return e}function i2(n,t){let e=r2(n,t);if(!e)return t;let s=sp(e,n);return yi(s,s.next),yi(e,e.next)}function r2(n,t){let e=t,s=n.x,o=n.y,i=-1/0,r;if(mr(n,e))return e;do{if(mr(n,e.next))return e.next;if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>i&&(i=f,r=e.x<e.next.x?e:e.next,f===s))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0;e=r;do{if(s>=e.x&&e.x>=l&&s!==e.x&&ep(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)){let f=Math.abs(o-e.y)/(s-e.x);Ra(e,n)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&a2(r,e)))&&(r=e,h=f)}e=e.next}while(e!==a);return r}function a2(n,t){return Mn(n.prev,n,t.prev)<0&&Mn(t.next,n,n.next)<0}function l2(n,t,e,s){let o=n;do o.z===0&&(o.z=Gh(o.x,o.y,t,e,s)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,c2(o)}function c2(n){let t,e=1;do{let s=n,o;n=null;let i=null;for(t=0;s;){t++;let r=s,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||s.z<=r.z)?(o=s,s=s.nextZ,a--):(o=r,r=r.nextZ,l--),i?i.nextZ=o:n=o,o.prevZ=i,i=o;s=r}i.nextZ=null,e*=2}while(t>1);return n}function Gh(n,t,e,s,o){return n=(n-e)*o|0,t=(t-s)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function h2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ep(n,t,e,s,o,i,r,a){return(o-r)*(t-a)>=(n-r)*(i-a)&&(n-r)*(s-a)>=(e-r)*(t-a)&&(e-r)*(i-a)>=(o-r)*(s-a)}function Kr(n,t,e,s,o,i,r,a){return!(n===r&&t===a)&&ep(n,t,e,s,o,i,r,a)}function f2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!u2(n,t)&&(Ra(n,t)&&Ra(t,n)&&d2(n,t)&&(Mn(n.prev,n,t.prev)||Mn(n,t.prev,t))||mr(n,t)&&Mn(n.prev,n,n.next)>0&&Mn(t.prev,t,t.next)>0)}function Mn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function mr(n,t){return n.x===t.x&&n.y===t.y}function np(n,t,e,s){let o=Fl(Mn(n,t,e)),i=Fl(Mn(n,t,s)),r=Fl(Mn(e,s,n)),a=Fl(Mn(e,s,t));return!!(o!==i&&r!==a||o===0&&Gl(n,e,t)||i===0&&Gl(n,s,t)||r===0&&Gl(e,n,s)||a===0&&Gl(e,t,s))}function Gl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Fl(n){return n>0?1:n<0?-1:0}function u2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&np(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ra(n,t){return Mn(n.prev,n,n.next)<0?Mn(n,t,n.next)>=0&&Mn(n,n.prev,t)>=0:Mn(n,t,n.prev)<0||Mn(n,n.next,t)<0}function d2(n,t){let e=n,s=!1,o=(n.x+t.x)/2,i=(n.y+t.y)/2;do e.y>i!=e.next.y>i&&e.next.y!==e.y&&o<(e.next.x-e.x)*(i-e.y)/(e.next.y-e.y)+e.x&&(s=!s),e=e.next;while(e!==n);return s}function sp(n,t){let e=Fh(n.i,n.x,n.y),s=Fh(t.i,t.x,t.y),o=n.next,i=t.prev;return n.next=t,t.prev=n,e.next=o,o.prev=e,s.next=e,e.prev=s,i.next=s,s.prev=i,s}function ad(n,t,e,s){let o=Fh(n,t,e);return s?(o.next=s.next,o.prev=s,s.next.prev=o,s.next=o):(o.prev=o,o.next=o),o}function _a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function p2(n,t,e,s){let o=0;for(let i=t,r=e-s;i<e;i+=s)o+=(n[r]-n[i])*(n[i+1]+n[r+1]),r=i;return o}function ld(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function cd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function g2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let s=0,o=n.length;s<o;s++){let i=n[s];e.shapes.push(i.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function x2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,s=n.length;e<s;e++){let o=n[e];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t}function Si(n){let t={};for(let e in n){t[e]={};for(let s in n[e]){let o=n[e][s];if(hd(o))o.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][s]=null):t[e][s]=o.clone();else if(Array.isArray(o))if(hd(o[0])){let i=[];for(let r=0,a=o.length;r<a;r++)i[r]=o[r].clone();t[e][s]=i}else t[e][s]=o.slice();else t[e][s]=o}}return t}function ts(n){let t={};for(let e=0;e<n.length;e++){let s=Si(n[e]);for(let o in s)t[o]=s[o]}return t}function hd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function E2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Sf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}function tr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ol(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function ip(n,t,e,s,o){let i=1-n;return i*i*i*t+3*i*i*n*e+3*i*n*n*s+n*n*n*o}function w2(n,t,e,s,o){let i=1-n;return 3*i*i*(e-t)+6*i*n*(s-e)+3*n*n*(o-s)}function b2(n,t,e,s,o){let i=(n-t)/(o-t);for(let r=0;r<8;r++){let a=ip(i,t,e,s,o)-n;if(Math.abs(a)<1e-10)break;let l=w2(i,t,e,s,o);if(Math.abs(l)<1e-10)break;i=Math.max(0,Math.min(1,i-a/l))}return i}function fd(n,t){for(let e=0,s=n.length;e!==s;e+=2)n[e]+=t}function ud(n,t){for(let e=0,s=n.length;e!==s;e+=2)n[e]*=t}function Af(n,t,e,s){let o=z2(s);switch(e){case hf:return n*t;case uf:return n*t/o.components*o.byteLength;case zc:return n*t/o.components*o.byteLength;case Zo:return n*t*2/o.components*o.byteLength;case Pc:return n*t*2/o.components*o.byteLength;case ff:return n*t*3/o.components*o.byteLength;case Xs:return n*t*4/o.components*o.byteLength;case Ic:return n*t*4/o.components*o.byteLength;case Ba:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Da:case Ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kc:case Nc:return Math.max(n,16)*Math.max(t,8)/4;case Lc:case Bc:return Math.max(n,8)*Math.max(t,8)/2;case Dc:case Gc:case Oc:case Uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fc:case Fa:case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case t0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case e0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case n0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case s0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case o0:case i0:case r0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case a0:case l0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Oa:case c0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z2(n){switch(n){case gs:case rf:return{byteLength:1,components:1};case wr:case af:case Ws:return{byteLength:2,components:1};case Hc:case Cc:return{byteLength:2,components:4};case Us:case Ac:case Vs:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var xd,Yh,Ed,Ia,Md,Er,Ko,Sn,Pe,wi,Mr,ro,qh,jh,yd,bi,wd,bd,vd,Td,Sd,Rd,_d,Ad,$h,Kh,Hd,Cd,zd,Pd,Id,Ld,kd,Bd,Nd,Yl,ql,jl,or,$l,Kl,ir,Zl,Zh,Dd,Gd,ao,Jh,Qh,tf,La,ef,nf,sf,of,vi,yr,Sc,Rc,Fe,Ms,Jl,Un,Fd,ka,as,_c,Ho,gs,rf,af,wr,Ac,Us,Vs,Ws,Hc,Cc,Ti,lf,cf,hf,ff,Xs,To,Co,uf,zc,Zo,Pc,Ic,Ba,Na,Da,Ga,Lc,kc,Bc,Nc,Dc,Gc,Fc,Oc,Uc,Fa,Vc,Wc,Xc,Yc,qc,jc,$c,Kc,Zc,Jc,Qc,t0,e0,n0,s0,o0,i0,r0,a0,l0,Oa,c0,na,Ql,Wl,Lh,kh,Bh,Nh,df,pf,h0,Od,f0,Ud,zo,oe,sa,oa,tn,Xl,Vd,Wd,Xd,Yd,mf,qd,jd,gf,xf,Ef,Mf,Rs,rr,Lu,ar,Jd,io,Zn,ku,Jr,lr,Jo,Mt,yn,A,hh,Bu,Ie,fh,Nu,Du,Ye,Wi,tc,Am,cr,Hm,dh,ls,hn,ec,ys,aa,nc,_e,Xi,Ls,Cm,zm,No,El,xs,Gu,Fu,Ds,la,Pm,Ou,Yi,Eo,Ml,Xr,Im,Lm,Uu,Vu,Wu,Xu,km,qi,ph,Ln,bt,Bm,hr,Qd,Do,yl,Nt,Jn,ca,So,ks,Mo,gh,yo,ji,$i,Yu,xh,Eh,Mh,yh,wh,bh,Uo,Vo,wo,Bs,wl,Ki,Zi,Ji,Go,Fo,pi,Yr,bl,vl,mi,In,Tl,Nm,He,ha,fa,Bt,Dm,qr,Th,Wo,Gm,Ss,Sh,Qi,Es,jr,On,te,ua,is,da,Rh,Fm,Om,Ns,Um,_s,bo,_h,Sl,Rl,fr,pe,ju,gi,_l,$u,Al,Hl,Cl,Ah,zl,Ku,Pl,H,sc,ur,xi,Wm,Ll,Xo,Zu,oc,Ei,ic,rc,Ju,$r,kl,Hh,Qu,ac,td,ed,dr,Mi,nd,Dh,Nl,Dl,Ro,pa,we,_o,ma,ga,$,As,Nn,zt,mn,ws,pr,lc,od,id,Ch,zh,Ph,Yn,xa,cc,Ea,Ma,ya,wa,ba,hc,va,Ta,kn,Oh,rs,Gs,m2,Fs,xe,Yo,Os,ye,je,ms,op,M2,y2,cs,fc,Ot,uc,dc,qo,pc,mc,gc,xc,bs,jo,Ec,Mc,yc,Aa,$o,wc,bc,rp,vc,gr,Ao,Ih,dd,pd,Ha,Ul,Vl,oo,Ca,Oo,md,gd,Qn,Uh,en,za,Vh,Pa,er,nr,xr,Tc,Rf,v2,_f,T2,S2,R2,_2,A2,H2,C2,Wh,dn,Fy,Xh,Hf=ch(()=>{xd=0,Yh=1,Ed=2,Ia=1,Md=2,Er=3,Ko=0,Sn=1,Pe=2,wi=0,Mr=1,ro=2,qh=3,jh=4,yd=5,bi=100,wd=101,bd=102,vd=103,Td=104,Sd=200,Rd=201,_d=202,Ad=203,$h=204,Kh=205,Hd=206,Cd=207,zd=208,Pd=209,Id=210,Ld=211,kd=212,Bd=213,Nd=214,Yl=0,ql=1,jl=2,or=3,$l=4,Kl=5,ir=6,Zl=7,Zh=0,Dd=1,Gd=2,ao=0,Jh=1,Qh=2,tf=3,La=4,ef=5,nf=6,sf=7,of=300,vi=301,yr=302,Sc=303,Rc=304,Fe=1e3,Ms=1001,Jl=1002,Un=1003,Fd=1004,ka=1005,as=1006,_c=1007,Ho=1008,gs=1009,rf=1010,af=1011,wr=1012,Ac=1013,Us=1014,Vs=1015,Ws=1016,Hc=1017,Cc=1018,Ti=1020,lf=35902,cf=35899,hf=1021,ff=1022,Xs=1023,To=1026,Co=1027,uf=1028,zc=1029,Zo=1030,Pc=1031,Ic=1033,Ba=33776,Na=33777,Da=33778,Ga=33779,Lc=35840,kc=35841,Bc=35842,Nc=35843,Dc=36196,Gc=37492,Fc=37496,Oc=37488,Uc=37489,Fa=37490,Vc=37491,Wc=37808,Xc=37809,Yc=37810,qc=37811,jc=37812,$c=37813,Kc=37814,Zc=37815,Jc=37816,Qc=37817,t0=37818,e0=37819,n0=37820,s0=37821,o0=36492,i0=36494,r0=36495,a0=36283,l0=36284,Oa=36285,c0=36286,na=2300,Ql=2301,Wl=2302,Lh=2303,kh=2400,Bh=2401,Nh=2402,df=0,pf=1,h0=2,Od=3200,f0=0,Ud=1,zo="",oe="srgb",sa="srgb-linear",oa="linear",tn="srgb",Xl=7680,Vd=519,Wd=512,Xd=513,Yd=514,mf=515,qd=516,jd=517,gf=518,xf=519,Ef=35044,Mf="300 es",Rs=2e3,rr=2001;Lu={},ar=null;Jd={[Yl]:Yl,[jl]:ir,[$l]:$l,[or]:Kl,[ql]:ql,[ir]:jl,[Zl]:Zl,[Kl]:or},io=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){let s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){let s=this._listeners;if(s===void 0)return;let o=s[t];if(o!==void 0){let i=o.indexOf(e);i!==-1&&o.splice(i,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let s=e[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let i=0,r=o.length;i<r;i++)o[i].call(this,t);t.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=1234567,Jr=Math.PI/180,lr=180/Math.PI;Jo={DEG2RAD:Jr,RAD2DEG:lr,generateUUID:Po,clamp:Ge,euclideanModulo:yf,mapLinear:um,inverseLerp:dm,lerp:Qr,damp:pm,pingpong:mm,smoothstep:gm,smootherstep:xm,randInt:Em,randFloat:Mm,randFloatSpread:ym,seededRandom:wm,degToRad:bm,radToDeg:vm,isPowerOfTwo:Tm,ceilPowerOfTwo:Sm,floorPowerOfTwo:wf,setQuaternionFromProperEuler:Rm,normalize:vf,denormalize:bf},Mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,s=this.y,o=t.elements;return this.x=o[0]*e+o[3]*s+o[6],this.y=o[1]*e+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Ge(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(Ge(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let s=Math.cos(e),o=Math.sin(e),i=this.x-t.x,r=this.y-t.y;return this.x=i*s-r*o+t.x,this.y=i*o+r*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(t=0,e=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=o}static slerpFlat(t,e,s,o,i,r,a){let l=s[o+0],c=s[o+1],h=s[o+2],f=s[o+3],d=i[r+0],u=i[r+1],p=i[r+2],x=i[r+3];if(f!==x||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*x;m<0&&(d=-d,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a}else{l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,s,o,i,r){let a=s[o],l=s[o+1],c=s[o+2],h=s[o+3],f=i[r],d=i[r+1],u=i[r+2],p=i[r+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,o){return this._x=t,this._y=e,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let s=t._x,o=t._y,i=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(s/2),h=a(o/2),f=a(i/2),d=l(s/2),u=l(o/2),p=l(i/2);switch(r){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let s=e/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,s=e[0],o=e[4],i=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=s+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(i-c)*u,this._z=(r-o)*u}else if(s>a&&s>f){let u=2*Math.sqrt(1+s-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(o+r)/u,this._z=(i+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-s-f);this._w=(i-c)/u,this._x=(o+r)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-s-a);this._w=(r-o)/u,this._x=(i+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,e/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let s=t._x,o=t._y,i=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=s*h+r*a+o*c-i*l,this._y=o*h+r*l+i*a-s*c,this._z=i*h+r*c+s*l-o*a,this._w=r*h-s*a-o*l-i*c,this._onChangeCallback(),this}slerp(t,e){let s=t._x,o=t._y,i=t._z,r=t._w,a=this.dot(t);a<0&&(s=-s,o=-o,i=-i,r=-r,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+s*e,this._y=this._y*l+o*e,this._z=this._z*l+i*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+s*e,this._y=this._y*l+o*e,this._z=this._z*l+i*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),i=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,s=0){this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,s=this.y,o=this.z,i=t.elements;return this.x=i[0]*e+i[3]*s+i[6]*o,this.y=i[1]*e+i[4]*s+i[7]*o,this.z=i[2]*e+i[5]*s+i[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,s=this.y,o=this.z,i=t.elements,r=1/(i[3]*e+i[7]*s+i[11]*o+i[15]);return this.x=(i[0]*e+i[4]*s+i[8]*o+i[12])*r,this.y=(i[1]*e+i[5]*s+i[9]*o+i[13])*r,this.z=(i[2]*e+i[6]*s+i[10]*o+i[14])*r,this}applyQuaternion(t){let e=this.x,s=this.y,o=this.z,i=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*o-a*s),h=2*(a*e-i*o),f=2*(i*s-r*e);return this.x=e+l*c+r*f-a*h,this.y=s+l*h+a*c-i*f,this.z=o+l*f+i*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,s=this.y,o=this.z,i=t.elements;return this.x=i[0]*e+i[4]*s+i[8]*o,this.y=i[1]*e+i[5]*s+i[9]*o,this.z=i[2]*e+i[6]*s+i[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Ge(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let s=t.x,o=t.y,i=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-i*a,this.y=i*r-s*l,this.z=s*a-o*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(Ge(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return e*e+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){let o=Math.sin(e)*t;return this.x=o*Math.sin(s),this.y=Math.cos(e)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hh=new A,Bu=new yn,Ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,s,o,i,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,o,i,r,a,l,c)}set(t,e,s,o,i,r,a,l,c){let h=this.elements;return h[0]=t,h[1]=o,h[2]=a,h[3]=e,h[4]=i,h[5]=l,h[6]=s,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,o=e.elements,i=this.elements,r=s[0],a=s[3],l=s[6],c=s[1],h=s[4],f=s[7],d=s[2],u=s[5],p=s[8],x=o[0],m=o[3],g=o[6],y=o[1],w=o[4],E=o[7],b=o[2],v=o[5],M=o[8];return i[0]=r*x+a*y+l*b,i[3]=r*m+a*w+l*v,i[6]=r*g+a*E+l*M,i[1]=c*x+h*y+f*b,i[4]=c*m+h*w+f*v,i[7]=c*g+h*E+f*M,i[2]=d*x+u*y+p*b,i[5]=d*m+u*w+p*v,i[8]=d*g+u*E+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[1],o=t[2],i=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-s*i*h+s*a*l+o*i*c-o*r*l}invert(){let t=this.elements,e=t[0],s=t[1],o=t[2],i=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*r-a*c,d=a*l-h*i,u=c*i-r*l,p=e*f+s*d+o*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(o*c-h*s)*x,t[2]=(a*s-o*r)*x,t[3]=d*x,t[4]=(h*e-o*l)*x,t[5]=(o*i-a*e)*x,t[6]=u*x,t[7]=(s*l-c*e)*x,t[8]=(r*e-s*i)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,o,i,r,a){let l=Math.cos(i),c=Math.sin(i);return this.set(s*l,s*c,-s*(l*r+c*a)+r+t,-o*c,o*l,-o*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return Zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fh.makeScale(t,e)),this}rotate(t){return Zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fh.makeRotation(-t)),this}translate(t,e){return Zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,s=t.elements;for(let o=0;o<9;o++)if(e[o]!==s[o])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fh=new Ie,Nu=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye=_m();tc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Wi===void 0&&(Wi=ia("canvas")),Wi.width=t.width,Wi.height=t.height;let o=Wi.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),s=Wi}return s.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),i=o.data;for(let r=0;r<i.length;r++)i[r]=vo(i[r]/255)*255;return s.putImageData(o,0,0),e}else if(t.data){let e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(vo(e[s]/255)*255):e[s]=vo(e[s]);return{data:e,width:t.width,height:t.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Am=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let i;if(Array.isArray(o)){i=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?i.push(uh(o[r].image)):i.push(uh(o[r]))}else i=uh(o);s.url=i}return e||(t.images[this.uuid]=s),s}};Hm=0,dh=new A,ls=class n extends io{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,s=Ms,o=Ms,i=as,r=Ho,a=Xs,l=gs,c=n.DEFAULT_ANISOTROPY,h=zo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Po(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=i,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let s=t[e];if(s===void 0){Se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){Se(`Texture.setValues(): property '${e}' does not exist.`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==of)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fe:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case Jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fe:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case Jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ls.DEFAULT_IMAGE=null;ls.DEFAULT_MAPPING=of;ls.DEFAULT_ANISOTROPY=1;hn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,s=0,o=1){this.x=t,this.y=e,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,o){return this.x=t,this.y=e,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,s=this.y,o=this.z,i=this.w,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*o+r[12]*i,this.y=r[1]*e+r[5]*s+r[9]*o+r[13]*i,this.z=r[2]*e+r[6]*s+r[10]*o+r[14]*i,this.w=r[3]*e+r[7]*s+r[11]*o+r[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,o,i,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,E=(u+1)/2,b=(g+1)/2,v=(h+d)/4,M=(f+x)/4,T=(p+m)/4;return w>E&&w>b?w<.01?(s=0,o=.707106781,i=.707106781):(s=Math.sqrt(w),o=v/s,i=M/s):E>b?E<.01?(s=.707106781,o=0,i=.707106781):(o=Math.sqrt(E),s=v/o,i=T/o):b<.01?(s=.707106781,o=.707106781,i=0):(i=Math.sqrt(b),s=M/i,o=T/i),this.set(s,o,i,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this.w=Ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this.w=Ge(this.w,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Ge(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends io{constructor(t=1,e=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:as,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=s.depth,this.scissor=new hn(0,0,t,e),this.scissorTest=!1,this.viewport=new hn(0,0,t,e),this.textures=[];let o=s.count;for(let i=0;i<o;i++)this.textures[i]=new ls({width:t,height:e,depth:s.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:as,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,s=1){if(this.width!==t||this.height!==e||this.depth!==s){this.width=t,this.height=e,this.depth=s;for(let o=0,i=this.textures.length;o<i;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=s,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,s=t.textures.length;e<s;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let o=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(o)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ys=class extends ec{constructor(t=1,e=1,s={}){super(t,e,s),this.isWebGLRenderTarget=!0}},aa=class extends ls{constructor(t=null,e=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:s,depth:o},this.magFilter=Un,this.minFilter=Un,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},nc=class extends ls{constructor(t=null,e=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:s,depth:o},this.magFilter=Un,this.minFilter=Un,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},_e=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,s,o,i,r,a,l,c,h,f,d,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,o,i,r,a,l,c,h,f,d,u,p,x,m)}set(t,e,s,o,i,r,a,l,c,h,f,d,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=s,g[12]=o,g[1]=i,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){let e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,s=t.elements,o=1/Xi.setFromMatrixColumn(t,0).length(),i=1/Xi.setFromMatrixColumn(t,1).length(),r=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=s[0]*o,e[1]=s[1]*o,e[2]=s[2]*o,e[3]=0,e[4]=s[4]*i,e[5]=s[5]*i,e[6]=s[6]*i,e[7]=0,e[8]=s[8]*r,e[9]=s[9]*r,e[10]=s[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,s=t.x,o=t.y,i=t.z,r=Math.cos(s),a=Math.sin(s),l=Math.cos(o),c=Math.sin(o),h=Math.cos(i),f=Math.sin(i);if(t.order==="XYZ"){let d=r*h,u=r*f,p=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+u*c,e[10]=r*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d+x*a,e[4]=p*a-u,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=u*a-p,e[6]=x+d*a,e[10]=r*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d-x*a,e[4]=-r*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let d=r*h,u=r*f,p=a*h,x=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,u=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=r*l,u=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=r*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,zm)}lookAt(t,e,s){let o=this.elements;return xs.subVectors(t,e),xs.lengthSq()===0&&(xs.z=1),xs.normalize(),No.crossVectors(s,xs),No.lengthSq()===0&&(Math.abs(s.z)===1?xs.x+=1e-4:xs.z+=1e-4,xs.normalize(),No.crossVectors(s,xs)),No.normalize(),El.crossVectors(xs,No),o[0]=No.x,o[4]=El.x,o[8]=xs.x,o[1]=No.y,o[5]=El.y,o[9]=xs.y,o[2]=No.z,o[6]=El.z,o[10]=xs.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,o=e.elements,i=this.elements,r=s[0],a=s[4],l=s[8],c=s[12],h=s[1],f=s[5],d=s[9],u=s[13],p=s[2],x=s[6],m=s[10],g=s[14],y=s[3],w=s[7],E=s[11],b=s[15],v=o[0],M=o[4],T=o[8],I=o[12],z=o[1],B=o[5],G=o[9],O=o[13],k=o[2],V=o[6],J=o[10],W=o[14],gt=o[3],X=o[7],K=o[11],lt=o[15];return i[0]=r*v+a*z+l*k+c*gt,i[4]=r*M+a*B+l*V+c*X,i[8]=r*T+a*G+l*J+c*K,i[12]=r*I+a*O+l*W+c*lt,i[1]=h*v+f*z+d*k+u*gt,i[5]=h*M+f*B+d*V+u*X,i[9]=h*T+f*G+d*J+u*K,i[13]=h*I+f*O+d*W+u*lt,i[2]=p*v+x*z+m*k+g*gt,i[6]=p*M+x*B+m*V+g*X,i[10]=p*T+x*G+m*J+g*K,i[14]=p*I+x*O+m*W+g*lt,i[3]=y*v+w*z+E*k+b*gt,i[7]=y*M+w*B+E*V+b*X,i[11]=y*T+w*G+E*J+b*K,i[15]=y*I+w*O+E*W+b*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[4],o=t[8],i=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*u-c*d,w=a*u-c*f,E=a*d-l*f,b=r*u-c*h,v=r*d-l*h,M=r*f-a*h;return e*(x*y-m*w+g*E)-s*(p*y-m*b+g*v)+o*(p*w-x*b+g*M)-i*(p*E-x*v+m*M)}determinantAffine(){let t=this.elements,e=t[0],s=t[4],o=t[8],i=t[1],r=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-a*c)-s*(i*h-a*l)+o*(i*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){let o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=s),this}invert(){let t=this.elements,e=t[0],s=t[1],o=t[2],i=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-s*r,w=e*l-o*r,E=e*c-i*r,b=s*l-o*a,v=s*c-i*a,M=o*c-i*l,T=h*x-f*p,I=h*m-d*p,z=h*g-u*p,B=f*m-d*x,G=f*g-u*x,O=d*g-u*m,k=y*O-w*G+E*B+b*z-v*I+M*T;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return t[0]=(a*O-l*G+c*B)*V,t[1]=(o*G-s*O-i*B)*V,t[2]=(x*M-m*v+g*b)*V,t[3]=(d*v-f*M-u*b)*V,t[4]=(l*z-r*O-c*I)*V,t[5]=(e*O-o*z+i*I)*V,t[6]=(m*E-p*M-g*w)*V,t[7]=(h*M-d*E+u*w)*V,t[8]=(r*G-a*z+c*T)*V,t[9]=(s*z-e*G-i*T)*V,t[10]=(p*v-x*E+g*y)*V,t[11]=(f*E-h*v-u*y)*V,t[12]=(a*I-r*B-l*T)*V,t[13]=(e*B-s*I+o*T)*V,t[14]=(x*w-p*b-m*y)*V,t[15]=(h*b-f*w+d*y)*V,this}scale(t){let e=this.elements,s=t.x,o=t.y,i=t.z;return e[0]*=s,e[4]*=o,e[8]*=i,e[1]*=s,e[5]*=o,e[9]*=i,e[2]*=s,e[6]*=o,e[10]*=i,e[3]*=s,e[7]*=o,e[11]*=i,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,o))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let s=Math.cos(e),o=Math.sin(e),i=1-s,r=t.x,a=t.y,l=t.z,c=i*r,h=i*a;return this.set(c*r+s,c*a-o*l,c*l+o*a,0,c*a+o*l,h*a+s,h*l-o*r,0,c*l-o*a,h*l+o*r,i*l*l+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,o,i,r){return this.set(1,s,i,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,s){let o=this.elements,i=e._x,r=e._y,a=e._z,l=e._w,c=i+i,h=r+r,f=a+a,d=i*c,u=i*h,p=i*f,x=r*h,m=r*f,g=a*f,y=l*c,w=l*h,E=l*f,b=s.x,v=s.y,M=s.z;return o[0]=(1-(x+g))*b,o[1]=(u+E)*b,o[2]=(p-w)*b,o[3]=0,o[4]=(u-E)*v,o[5]=(1-(d+g))*v,o[6]=(m+y)*v,o[7]=0,o[8]=(p+w)*M,o[9]=(m-y)*M,o[10]=(1-(d+x))*M,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,s){let o=this.elements;t.x=o[12],t.y=o[13],t.z=o[14];let i=this.determinantAffine();if(i===0)return s.set(1,1,1),e.identity(),this;let r=Xi.set(o[0],o[1],o[2]).length(),a=Xi.set(o[4],o[5],o[6]).length(),l=Xi.set(o[8],o[9],o[10]).length();i<0&&(r=-r),Ls.copy(this);let c=1/r,h=1/a,f=1/l;return Ls.elements[0]*=c,Ls.elements[1]*=c,Ls.elements[2]*=c,Ls.elements[4]*=h,Ls.elements[5]*=h,Ls.elements[6]*=h,Ls.elements[8]*=f,Ls.elements[9]*=f,Ls.elements[10]*=f,e.setFromRotationMatrix(Ls),s.x=r,s.y=a,s.z=l,this}makePerspective(t,e,s,o,i,r,a=Rs,l=!1){let c=this.elements,h=2*i/(e-t),f=2*i/(s-o),d=(e+t)/(e-t),u=(s+o)/(s-o),p,x;if(l)p=i/(r-i),x=r*i/(r-i);else if(a===Rs)p=-(r+i)/(r-i),x=-2*r*i/(r-i);else if(a===rr)p=-r/(r-i),x=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,s,o,i,r,a=Rs,l=!1){let c=this.elements,h=2/(e-t),f=2/(s-o),d=-(e+t)/(e-t),u=-(s+o)/(s-o),p,x;if(l)p=1/(r-i),x=r/(r-i);else if(a===Rs)p=-2/(r-i),x=-(r+i)/(r-i);else if(a===rr)p=-1/(r-i),x=-i/(r-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,s=t.elements;for(let o=0;o<16;o++)if(e[o]!==s[o])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}},Xi=new A,Ls=new _e,Cm=new A(0,0,0),zm=new A(1,1,1),No=new A,El=new A,xs=new A,Gu=new _e,Fu=new yn,Ds=class n{constructor(t=0,e=0,s=0,o=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,o=this._order){return this._x=t,this._y=e,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){let o=t.elements,i=o[0],r=o[4],a=o[8],l=o[1],c=o[5],h=o[9],f=o[2],d=o[6],u=o[10];switch(e){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,i),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,i));break;case"ZYX":this._y=Math.asin(-Ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,i)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,i)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,i)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return Gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gu,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ds.DEFAULT_ORDER="XYZ";la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pm=0,Ou=new A,Yi=new yn,Eo=new _e,Ml=new A,Xr=new A,Im=new A,Lm=new yn,Uu=new A(1,0,0),Vu=new A(0,1,0),Wu=new A(0,0,1),Xu={type:"added"},km={type:"removed"},qi={type:"childadded",child:null},ph={type:"childremoved",child:null},Ln=class n extends io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new A,e=new Ds,s=new yn,o=new A(1,1,1);function i(){s.setFromEuler(e,!1)}function r(){e.setFromQuaternion(s,void 0,!1)}e._onChange(i),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new _e},normalMatrix:{value:new Ie}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Vu,t)}rotateZ(t){return this.rotateOnAxis(Wu,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Vu,t)}translateZ(t){return this.translateOnAxis(Wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Eo.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?Ml.copy(t):Ml.set(t,e,s);let o=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Eo.lookAt(Xr,Ml,this.up):Eo.lookAt(Ml,Xr,this.up),this.quaternion.setFromRotationMatrix(Eo),o&&(Eo.extractRotation(o.matrixWorld),Yi.setFromRotationMatrix(Eo),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xu),qi.child=t,this.dispatchEvent(qi),qi.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(km),ph.child=t,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Eo.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Eo.multiply(t.parent.matrixWorld)),t.applyMatrix4(Eo),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xu),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,o=this.children.length;s<o;s++){let r=this.children[s].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);let o=this.children;for(let i=0,r=o.length;i<r;i++)o[i].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let s=0,o=e.length;s<o;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let s=0,o=e.length;s<o;s++)e[s].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,s=t.y,o=t.z,i=this.matrix.elements;i[12]+=e-i[0]*e-i[4]*s-i[8]*o,i[13]+=s-i[1]*e-i[5]*s-i[9]*o,i[14]+=o-i[2]*e-i[6]*s-i[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let s=0,o=e.length;s<o;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e,s=!1){let o=this.parent;if(t===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0,s)}}toJSON(t){let e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function i(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=i(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];i(t.shapes,f)}else i(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(i(t.materials,this.material[l]));o.material=a}else o.material=i(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];o.animations.push(i(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),p=r(t.nodes);a.length>0&&(s.geometries=a),l.length>0&&(s.materials=l),c.length>0&&(s.textures=c),h.length>0&&(s.images=h),f.length>0&&(s.shapes=f),d.length>0&&(s.skeletons=d),u.length>0&&(s.animations=u),p.length>0&&(s.nodes=p)}return s.object=o,s;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new A(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;bt=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let s of t.hand.values())this._getHandJoint(e,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,s){let o=null,i=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,s),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(o=e.getPose(t.targetRaySpace,s),o===null&&i!==null&&(o=i),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=i!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let s=new bt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[e.jointName]=s,t.add(s)}return t.joints[e.jointName]}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Do={h:0,s:0,l:0},yl={h:0,s:0,l:0};Nt=class{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){let o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.colorSpaceToWorking(this,e),this}setRGB(t,e,s,o=Ye.workingColorSpace){return this.r=t,this.g=e,this.b=s,Ye.colorSpaceToWorking(this,o),this}setHSL(t,e,s,o=Ye.workingColorSpace){if(t=yf(t,1),e=Ge(e,0,1),s=Ge(s,0,1),e===0)this.r=this.g=this.b=s;else{let i=s<=.5?s*(1+e):s+e-s*e,r=2*s-i;this.r=mh(r,i,t+1/3),this.g=mh(r,i,t),this.b=mh(r,i,t-1/3)}return Ye.colorSpaceToWorking(this,o),this}setStyle(t,e=oe){function s(i){i!==void 0&&parseFloat(i)<1&&Se("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let i,r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return s(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return s(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,e);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return s(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:Se("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let i=o[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(i,16),e);Se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oe){let s=Qd[t.toLowerCase()];return s!==void 0?this.setHex(s,e):Se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oe){return Ye.workingToColorSpace(Jn.copy(this),t),Math.round(Ge(Jn.r*255,0,255))*65536+Math.round(Ge(Jn.g*255,0,255))*256+Math.round(Ge(Jn.b*255,0,255))}getHexString(t=oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ye.workingColorSpace){Ye.workingToColorSpace(Jn.copy(this),e);let s=Jn.r,o=Jn.g,i=Jn.b,r=Math.max(s,o,i),a=Math.min(s,o,i),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let f=r-a;switch(c=h<=.5?f/(r+a):f/(2-r-a),r){case s:l=(o-i)/f+(o<i?6:0);break;case o:l=(i-s)/f+2;break;case i:l=(s-o)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ye.workingColorSpace){return Ye.workingToColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=oe){Ye.workingToColorSpace(Jn.copy(this),t);let e=Jn.r,s=Jn.g,o=Jn.b;return t!==oe?`color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,e,s){return this.getHSL(Do),this.setHSL(Do.h+t,Do.s+e,Do.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(Do),t.getHSL(yl);let s=Qr(Do.h,yl.h,e),o=Qr(Do.s,yl.s,e),i=Qr(Do.l,yl.l,e);return this.setHSL(s,o,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,s=this.g,o=this.b,i=t.elements;return this.r=i[0]*e+i[3]*s+i[6]*o,this.g=i[1]*e+i[4]*s+i[7]*o,this.b=i[2]*e+i[5]*s+i[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new Nt;Nt.NAMES=Qd;ca=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},So=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ds,this.environmentIntensity=1,this.environmentRotation=new Ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ks=new A,Mo=new A,gh=new A,yo=new A,ji=new A,$i=new A,Yu=new A,xh=new A,Eh=new A,Mh=new A,yh=new hn,wh=new hn,bh=new hn,Uo=class n{constructor(t=new A,e=new A,s=new A){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,o){o.subVectors(s,e),ks.subVectors(t,e),o.cross(ks);let i=o.lengthSq();return i>0?o.multiplyScalar(1/Math.sqrt(i)):o.set(0,0,0)}static getBarycoord(t,e,s,o,i){ks.subVectors(o,e),Mo.subVectors(s,e),gh.subVectors(t,e);let r=ks.dot(ks),a=ks.dot(Mo),l=ks.dot(gh),c=Mo.dot(Mo),h=Mo.dot(gh),f=r*c-a*a;if(f===0)return i.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(r*h-a*l)*d;return i.set(1-u-p,p,u)}static containsPoint(t,e,s,o){return this.getBarycoord(t,e,s,o,yo)===null?!1:yo.x>=0&&yo.y>=0&&yo.x+yo.y<=1}static getInterpolation(t,e,s,o,i,r,a,l){return this.getBarycoord(t,e,s,o,yo)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(i,yo.x),l.addScaledVector(r,yo.y),l.addScaledVector(a,yo.z),l)}static getInterpolatedAttribute(t,e,s,o,i,r){return yh.setScalar(0),wh.setScalar(0),bh.setScalar(0),yh.fromBufferAttribute(t,e),wh.fromBufferAttribute(t,s),bh.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(yh,i.x),r.addScaledVector(wh,i.y),r.addScaledVector(bh,i.z),r}static isFrontFacing(t,e,s,o){return ks.subVectors(s,e),Mo.subVectors(t,e),ks.cross(Mo).dot(o)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,o){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,s,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ks.subVectors(this.c,this.b),Mo.subVectors(this.a,this.b),ks.cross(Mo).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,o,i){return n.getInterpolation(t,this.a,this.b,this.c,e,s,o,i)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let s=this.a,o=this.b,i=this.c,r,a;ji.subVectors(o,s),$i.subVectors(i,s),xh.subVectors(t,s);let l=ji.dot(xh),c=$i.dot(xh);if(l<=0&&c<=0)return e.copy(s);Eh.subVectors(t,o);let h=ji.dot(Eh),f=$i.dot(Eh);if(h>=0&&f<=h)return e.copy(o);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(s).addScaledVector(ji,r);Mh.subVectors(t,i);let u=ji.dot(Mh),p=$i.dot(Mh);if(p>=0&&u<=p)return e.copy(i);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(s).addScaledVector($i,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return Yu.subVectors(i,o),a=(f-h)/(f-h+(u-p)),e.copy(o).addScaledVector(Yu,a);let g=1/(m+x+d);return r=x*g,a=d*g,e.copy(s).addScaledVector(ji,r).addScaledVector($i,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vo=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(Bs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(Bs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let s=Bs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let i=s.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=i.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Bs):Bs.fromBufferAttribute(i,r),Bs.applyMatrix4(t.matrixWorld),this.expandByPoint(Bs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wl.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),wl.copy(s.boundingBox)),wl.applyMatrix4(t.matrixWorld),this.union(wl)}let o=t.children;for(let i=0,r=o.length;i<r;i++)this.expandByObject(o[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bs),Bs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),bl.subVectors(this.max,Yr),Ki.subVectors(t.a,Yr),Zi.subVectors(t.b,Yr),Ji.subVectors(t.c,Yr),Go.subVectors(Zi,Ki),Fo.subVectors(Ji,Zi),pi.subVectors(Ki,Ji);let e=[0,-Go.z,Go.y,0,-Fo.z,Fo.y,0,-pi.z,pi.y,Go.z,0,-Go.x,Fo.z,0,-Fo.x,pi.z,0,-pi.x,-Go.y,Go.x,0,-Fo.y,Fo.x,0,-pi.y,pi.x,0];return!vh(e,Ki,Zi,Ji,bl)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,Ki,Zi,Ji,bl))?!1:(vl.crossVectors(Go,Fo),e=[vl.x,vl.y,vl.z],vh(e,Ki,Zi,Ji,bl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wo),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wo=[new A,new A,new A,new A,new A,new A,new A,new A],Bs=new A,wl=new Vo,Ki=new A,Zi=new A,Ji=new A,Go=new A,Fo=new A,pi=new A,Yr=new A,bl=new A,vl=new A,mi=new A;In=new A,Tl=new Mt,Nm=0,He=class extends io{constructor(t,e,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=Ef,this.updateRanges=[],this.gpuType=Vs,this.version=0,this._normalizationScale=t!==void 0?u0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let o=0,i=this.itemSize;o<i;o++)this.array[t+o]=e.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)Tl.fromBufferAttribute(this,e),Tl.applyMatrix3(t),this.setXY(e,Tl.x,Tl.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)In.fromBufferAttribute(this,e),In.applyMatrix3(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,e,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,e,s,o,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vf(t,this.array)}},ha=class extends He{constructor(t,e,s){super(new Uint16Array(t),e,s)}},fa=class extends He{constructor(t,e,s){super(new Uint32Array(t),e,s)}},Bt=class extends He{constructor(t,e,s){super(new Float32Array(t),e,s)}},Dm=new Vo,qr=new A,Th=new A,Wo=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let s=this.center;e!==void 0?s.copy(e):Dm.setFromPoints(t).getCenter(s);let o=0;for(let i=0,r=t.length;i<r;i++)o=Math.max(o,s.distanceToSquared(t[i]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qr.subVectors(t,this.center);let e=qr.lengthSq();if(e>this.radius*this.radius){let s=Math.sqrt(e),o=(s-this.radius)*.5;this.center.addScaledVector(qr,o/s),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qr.copy(t.center).add(Th)),this.expandByPoint(qr.copy(t.center).sub(Th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gm=0,Ss=new _e,Sh=new Ln,Qi=new A,Es=new Vo,jr=new Vo,On=new A,te=class n extends io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hm(t)?fa:ha)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let i=new Ie().getNormalMatrix(t);s.applyNormalMatrix(i),s.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ss.makeRotationFromQuaternion(t),this.applyMatrix4(Ss),this}rotateX(t){return Ss.makeRotationX(t),this.applyMatrix4(Ss),this}rotateY(t){return Ss.makeRotationY(t),this.applyMatrix4(Ss),this}rotateZ(t){return Ss.makeRotationZ(t),this.applyMatrix4(Ss),this}translate(t,e,s){return Ss.makeTranslation(t,e,s),this.applyMatrix4(Ss),this}scale(t,e,s){return Ss.makeScale(t,e,s),this.applyMatrix4(Ss),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let s=[];for(let o=0,i=t.length;o<i;o++){let r=t[o];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bt(s,3))}else{let s=Math.min(t.length,e.count);for(let o=0;o<s;o++){let i=t[o];e.setXYZ(o,i.x,i.y,i.z||0)}t.length>e.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vo);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let i=e[s];Es.setFromBufferAttribute(i),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,Es.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,Es.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(Es.min),this.boundingBox.expandByPoint(Es.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wo);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let s=this.boundingSphere.center;if(Es.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let a=e[i];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(On.addVectors(Es.min,jr.min),Es.expandByPoint(On),On.addVectors(Es.max,jr.max),Es.expandByPoint(On)):(Es.expandByPoint(jr.min),Es.expandByPoint(jr.max))}Es.getCenter(s);let o=0;for(let i=0,r=t.count;i<r;i++)On.fromBufferAttribute(t,i),o=Math.max(o,s.distanceToSquared(On));if(e)for(let i=0,r=e.length;i<r;i++){let a=e[i],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)On.fromBufferAttribute(a,c),l&&(Qi.fromBufferAttribute(t,c),On.add(Qi)),o=Math.max(o,s.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=e.position,o=e.normal,i=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==s.count)&&(r=new He(new Float32Array(4*s.count),4),this.setAttribute("tangent",r));let a=[],l=[],c=new Uint8Array(s.count);for(let I=0;I<s.count;I++)a[I]=new A,l[I]=new A;let h=new A,f=new A,d=new A,u=new Mt,p=new Mt,x=new Mt,m=new A,g=new A;function y(I,z,B){c[I]=c[z]=c[B]=1,h.fromBufferAttribute(s,I),f.fromBufferAttribute(s,z),d.fromBufferAttribute(s,B),u.fromBufferAttribute(i,I),p.fromBufferAttribute(i,z),x.fromBufferAttribute(i,B),f.sub(h),d.sub(h),p.sub(u),x.sub(u);let G=1/(p.x*x.y-x.x*p.y);isFinite(G)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(G),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(G),a[I].add(m),a[z].add(m),a[B].add(m),l[I].add(g),l[z].add(g),l[B].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,z=w.length;I<z;++I){let B=w[I],G=B.start,O=B.count;for(let k=G,V=G+O;k<V;k+=3)y(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let E=new A,b=new A,v=new A,M=new A;function T(I){v.fromBufferAttribute(o,I),M.copy(v);let z=a[I];E.copy(z),E.sub(v.multiplyScalar(v.dot(z))).normalize(),b.crossVectors(M,z);let G=b.dot(l[I])<0?-1:1;r.setXYZW(I,E.x,E.y,E.z,G)}for(let I=0,z=s.count;I<z;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==e.count)s=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let d=0,u=s.count;d<u;d++)s.setXYZ(d,0,0,0);let o=new A,i=new A,r=new A,a=new A,l=new A,c=new A,h=new A,f=new A;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);o.fromBufferAttribute(e,p),i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,i),f.subVectors(o,i),h.cross(f),a.fromBufferAttribute(s,p),l.fromBufferAttribute(s,x),c.fromBufferAttribute(s,m),a.add(h),l.add(h),c.add(h),s.setXYZ(p,a.x,a.y,a.z),s.setXYZ(x,l.x,l.y,l.z),s.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)o.fromBufferAttribute(e,d+0),i.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,i),f.subVectors(o,i),h.cross(f),s.setXYZ(d+0,h.x,h.y,h.z),s.setXYZ(d+1,h.x,h.y,h.z),s.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[u++]}return new He(d,h,f)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,s=this.index.array,o=this.attributes;for(let a in o){let l=o[a],c=t(l,s);e.setAttribute(a,c)}let i=this.morphAttributes;for(let a in i){let l=[],c=i[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,s);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let s=this.attributes;for(let l in s){let c=s[l];t.data.attributes[l]=c.toJSON(t.data)}let o={},i=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(o[l]=h,i=!0)}i&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let s=t.index;s!==null&&this.setIndex(s.clone());let o=t.attributes;for(let c in o){let h=o[c];this.setAttribute(c,h.clone(e))}let i=t.morphAttributes;for(let c in i){let h=[],f=i[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ua=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ef,this.updateRanges=[],this.version=0,this.uuid=Po()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,s){t*=this.stride,s*=e.stride;for(let o=0,i=this.stride;o<i;o++)this.array[t+o]=e.array[s+o];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let s=new this.array.constructor(t.arrayBuffers[e]),o=new this.constructor(s,this.stride);return o.setUsage(this.usage),o}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let s={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}};is=new A,da=class n{constructor(t,e,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=s,this.normalized=o,this._normalizationScale=t!==void 0?u0(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,s=this.data.count;e<s;e++)is.fromBufferAttribute(this,e),is.applyMatrix4(t),this.setXYZ(e,is.x,is.y,is.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)is.fromBufferAttribute(this,e),is.applyNormalMatrix(t),this.setXYZ(e,is.x,is.y,is.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)is.fromBufferAttribute(this,e),is.transformDirection(t),this.setXYZ(e,is.x,is.y,is.z);return this}getComponent(t,e){let s=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,e,s){return this.normalized&&(s=this._normalize(s)),this.data.array[t*this.data.stride+this.offset+e]=s,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=s,this}setXYZ(t,e,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,e,s,o,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=i,this}clone(t){if(t===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[o+i])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[o+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vf(t,this.data.array)}},Rh=new A,Fm=new A,Om=new Ie,Ns=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,s,o){return this.normal.set(t,e,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,s){let o=Rh.subVectors(s,e).cross(Fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,s=!0){let o=t.delta(Rh),i=this.normal.dot(o);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return s===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(o,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return e<0&&s>0||s<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let s=e||Om.getNormalMatrix(t),o=this.coplanarPoint(Rh).applyMatrix4(t),i=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Um=0,_s=class extends io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Po(),this.name="",this.type="Material",this.blending=Mr,this.side=Ko,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=Kh,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xl,this.stencilZFail=Xl,this.stencilZPass=Xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let s=t[e];if(s===void 0){Se(`Material: parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){Se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector2&&s&&s.isVector2||o&&o.isEuler&&s&&s.isEuler||o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(i){let r=[];for(let a in i){let l=i[a];delete l.metadata,r.push(l)}return r}if(e){let i=o(t.textures),r=o(t.images);i.length>0&&(s.textures=i),r.length>0&&(s.images=r)}return s}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new Ns().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Mt().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,s=null;if(e!==null){let o=e.length;s=new Array(o);for(let i=0;i!==o;++i)s[i]=e[i].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},bo=new A,_h=new A,Sl=new A,Rl=new A,fr=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bo)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bo.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bo.copy(this.origin).addScaledVector(this.direction,e),bo.distanceToSquared(t))}distanceSqToSegment(t,e,s,o){_h.copy(t).add(e).multiplyScalar(.5),Sl.copy(e).sub(t).normalize(),Rl.copy(this.origin).sub(_h);let i=t.distanceTo(e)*.5,r=-this.direction.dot(Sl),a=Rl.dot(this.direction),l=-Rl.dot(Sl),c=Rl.lengthSq(),h=Math.abs(1-r*r),f,d,u,p;if(h>0)if(f=r*l-a,d=r*a-l,p=i*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+r*d+2*a)+d*(r*f+d+2*l)+c}else d=i,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*l)+c;else d=-i,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-r*i+a)),d=f>0?-i:Math.min(Math.max(-i,-l),i),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-i,-l),i),u=d*(d+2*l)+c):(f=Math.max(0,-(r*i+a)),d=f>0?i:Math.min(Math.max(-i,-l),i),u=-f*f+d*(d+2*l)+c);else d=r>0?-i:i,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*l)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,f),o&&o.copy(_h).addScaledVector(Sl,d),u}intersectSphere(t,e){if(t.radius<0)return null;bo.subVectors(t.center,this.origin);let s=bo.dot(this.direction),o=bo.dot(bo)-s*s,i=t.radius*t.radius;if(o>i)return null;let r=Math.sqrt(i-o),a=s-r,l=s+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){let s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,o,i,r,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(s=(t.min.x-d.x)*c,o=(t.max.x-d.x)*c):(s=(t.max.x-d.x)*c,o=(t.min.x-d.x)*c),h>=0?(i=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(i=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),s>r||i>o||((i>s||isNaN(s))&&(s=i),(r<o||isNaN(o))&&(o=r),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),s>l||a>o)||((a>s||s!==s)&&(s=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(s>=0?s:o,e)}intersectsBox(t){return this.intersectBox(t,bo)!==null}intersectTriangle(t,e,s,o,i){let r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-r.x,d=t.y-r.y,u=t.z-r.z,p=e.x-r.x,x=e.y-r.y,m=e.z-r.z,g=s.x-r.x,y=s.y-r.y,w=s.z-r.z,E=Math.abs(l),b=Math.abs(c),v=Math.abs(h),M,T,I,z,B,G,O,k,V,J,W,gt;if(E>=b&&E>=v?(I=l,G=f,V=p,gt=g,l>=0?(M=c,T=h,z=d,B=u,O=x,k=m,J=y,W=w):(M=h,T=c,z=u,B=d,O=m,k=x,J=w,W=y)):b>=v?(I=c,G=d,V=x,gt=y,c>=0?(M=h,T=l,z=u,B=f,O=m,k=p,J=w,W=g):(M=l,T=h,z=f,B=u,O=p,k=m,J=g,W=w)):(I=h,G=u,V=m,gt=w,h>=0?(M=l,T=c,z=f,B=d,O=p,k=x,J=g,W=y):(M=c,T=l,z=d,B=f,O=x,k=p,J=y,W=g)),I===0)return null;let X=M/I,K=T/I,lt=1/I,yt=z-X*G,Yt=B-K*G,nt=O-X*V,j=k-K*V,ct=J-X*gt,xt=W-K*gt,rt=ct*j-xt*nt,ot=yt*xt-Yt*ct,Xt=nt*Yt-j*yt;if(o){if(rt<0||ot<0||Xt<0)return null}else if((rt<0||ot<0||Xt<0)&&(rt>0||ot>0||Xt>0))return null;let Rt=rt+ot+Xt;if(Rt===0)return null;let jt=lt*(rt*G+ot*V+Xt*gt);return(Rt>0?jt<0:jt>0)?null:this.at(jt/Rt,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class extends _s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ju=new _e,gi=new fr,_l=new Wo,$u=new A,Al=new A,Hl=new A,Cl=new A,Ah=new A,zl=new A,Ku=new A,Pl=new A,H=class extends Ln{constructor(t=new te,e=new pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let o=e[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=o.length;i<r;i++){let a=o[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(t,e){let s=this.geometry,o=s.attributes.position,i=s.morphAttributes.position,r=s.morphTargetsRelative;e.fromBufferAttribute(o,t);let a=this.morphTargetInfluences;if(i&&a){zl.set(0,0,0);for(let l=0,c=i.length;l<c;l++){let h=a[l],f=i[l];h!==0&&(Ah.fromBufferAttribute(f,t),r?zl.addScaledVector(Ah,h):zl.addScaledVector(Ah.sub(e),h))}e.add(zl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,o=this.material,i=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),_l.copy(s.boundingSphere),_l.applyMatrix4(i),gi.copy(t.ray).recast(t.near),!(_l.containsPoint(gi.origin)===!1&&(gi.intersectSphere(_l,$u)===null||gi.origin.distanceToSquared($u)>(t.far-t.near)**2))&&(ju.copy(i).invert(),gi.copy(t.ray).applyMatrix4(ju),!(s.boundingBox!==null&&gi.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,s){let o,i=this.geometry,r=this.material,a=i.index,l=i.attributes.position,c=i.attributes.uv,h=i.attributes.uv1,f=i.attributes.normal,d=i.groups,u=i.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let E=y,b=w;E<b;E+=3){let v=a.getX(E),M=a.getX(E+1),T=a.getX(E+2);o=Il(this,g,t,s,c,h,f,v,M,T),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),w=a.getX(m+1),E=a.getX(m+2);o=Il(this,r,t,s,c,h,f,y,w,E),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let E=y,b=w;E<b;E+=3){let v=E,M=E+1,T=E+2;o=Il(this,g,t,s,c,h,f,v,M,T),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=m,w=m+1,E=m+2;o=Il(this,r,t,s,c,h,f,y,w,E),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}}};sc=class extends ls{constructor(t=null,e=1,s=1,o,i,r,a,l,c=Un,h=Un,f,d){super(null,r,a,l,c,h,o,i,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ur=class extends He{constructor(t,e,s,o=1){super(t,e,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xi=new Wo,Wm=new Mt(.5,.5),Ll=new A,Xo=class{constructor(t=new Ns,e=new Ns,s=new Ns,o=new Ns,i=new Ns,r=new Ns){this.planes=[t,e,s,o,i,r]}set(t,e,s,o,i,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(s),a[3].copy(o),a[4].copy(i),a[5].copy(r),this}copy(t){let e=this.planes;for(let s=0;s<6;s++)e[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,e=Rs,s=!1){let o=this.planes,i=t.elements,r=i[0],a=i[1],l=i[2],c=i[3],h=i[4],f=i[5],d=i[6],u=i[7],p=i[8],x=i[9],m=i[10],g=i[11],y=i[12],w=i[13],E=i[14],b=i[15];if(o[0].setComponents(c-r,u-h,g-p,b-y).normalize(),o[1].setComponents(c+r,u+h,g+p,b+y).normalize(),o[2].setComponents(c+a,u+f,g+x,b+w).normalize(),o[3].setComponents(c-a,u-f,g-x,b-w).normalize(),s)o[4].setComponents(l,d,m,E).normalize(),o[5].setComponents(c-l,u-d,g-m,b-E).normalize();else if(o[4].setComponents(c-l,u-d,g-m,b-E).normalize(),e===Rs)o[5].setComponents(c+l,u+d,g+m,b+E).normalize();else if(e===rr)o[5].setComponents(l,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){xi.center.set(0,0,0);let e=Wm.distanceTo(t.center);return xi.radius=.7071067811865476+e,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){let e=this.planes,s=t.center,o=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let e=this.planes;for(let s=0;s<6;s++){let o=e[s];if(Ll.x=o.normal.x>0?t.max.x:t.min.x,Ll.y=o.normal.y>0?t.max.y:t.min.y,Ll.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new _e,oc=class n{constructor(){this.coordinateSystem=Rs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,s=this._frustums;for(let o=0;o<e.length;o++){let i=e[o];Zu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),s[o]===void 0&&(s[o]=new Xo),s[o].setFromProjectionMatrix(Zu,i.coordinateSystem,i.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,s=t._frustums;for(let o=0;o<t._count;o++)e[o]===void 0&&(e[o]=new Xo),e[o].copy(s[o]);return this._count=t._count,this}clone(){return new n().copy(this)}},Ei=class extends _s{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ic=new A,rc=new A,Ju=new _e,$r=new fr,kl=new Wo,Hh=new A,Qu=new A,ac=class extends Ln{constructor(t=new te,e=new Ei){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,s=[0];for(let o=1,i=e.count;o<i;o++)ic.fromBufferAttribute(e,o-1),rc.fromBufferAttribute(e,o),s[o]=s[o-1],s[o]+=ic.distanceTo(rc);t.setAttribute("lineDistance",new Bt(s,1))}else Se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,o=this.matrixWorld,i=t.params.Line.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),kl.copy(s.boundingSphere),kl.applyMatrix4(o),kl.radius+=i,t.ray.intersectsSphere(kl)===!1)return;Ju.copy(o).invert(),$r.copy(t.ray).applyMatrix4(Ju);let a=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=s.index,d=s.attributes.position;if(h!==null){let u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let x=u,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),w=Bl(this,t,$r,l,g,y,x);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(u),g=Bl(this,t,$r,l,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let x=u,m=p-1;x<m;x+=c){let g=Bl(this,t,$r,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Bl(this,t,$r,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let o=e[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=o.length;i<r;i++){let a=o[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};td=new A,ed=new A,dr=class extends ac{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,s=[];for(let o=0,i=e.count;o<i;o+=2)td.fromBufferAttribute(e,o),ed.fromBufferAttribute(e,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+td.distanceTo(ed);t.setAttribute("lineDistance",new Bt(s,1))}else Se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mi=class extends _s{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nd=new _e,Dh=new fr,Nl=new Wo,Dl=new A,Ro=class extends Ln{constructor(t=new te,e=new Mi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,o=this.matrixWorld,i=t.params.Points.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Nl.copy(s.boundingSphere),Nl.applyMatrix4(o),Nl.radius+=i,t.ray.intersectsSphere(Nl)===!1)return;nd.copy(o).invert(),Dh.copy(t.ray).applyMatrix4(nd);let a=i/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=s.index,f=s.attributes.position;if(c!==null){let d=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let p=d,x=u;p<x;p++){let m=c.getX(p);Dl.fromBufferAttribute(f,m),sd(Dl,m,l,o,t,e,this)}}else{let d=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let p=d,x=u;p<x;p++)Dl.fromBufferAttribute(f,p),sd(Dl,p,l,o,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let o=e[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=o.length;i<r;i++){let a=o[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};pa=class extends ls{constructor(t=[],e=vi,s,o,i,r,a,l,c,h){super(t,e,s,o,i,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},we=class extends ls{constructor(t,e,s,o,i,r,a,l,c){super(t,e,s,o,i,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_o=class extends ls{constructor(t,e,s=Us,o,i,r,a=Un,l=Un,c,h=To,f=1){if(h!==To&&h!==Co)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,o,i,r,a,l,h,s,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ma=class extends _o{constructor(t,e=Us,s=vi,o,i,r=Un,a=Un,l,c=To){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,s,o,i,r,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends ls{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$=class n extends te{constructor(t=1,e=1,s=1,o=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:o,heightSegments:i,depthSegments:r};let a=this;o=Math.floor(o),i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,s,e,t,r,i,0),p("z","y","x",1,-1,s,e,-t,r,i,1),p("x","z","y",1,1,t,s,e,o,r,2),p("x","z","y",1,-1,t,s,-e,o,r,3),p("x","y","z",1,-1,t,e,s,o,i,4),p("x","y","z",-1,-1,t,e,-s,o,i,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2));function p(x,m,g,y,w,E,b,v,M,T,I){let z=E/M,B=b/T,G=E/2,O=b/2,k=v/2,V=M+1,J=T+1,W=0,gt=0,X=new A;for(let K=0;K<J;K++){let lt=K*B-O;for(let yt=0;yt<V;yt++){let Yt=yt*z-G;X[x]=Yt*y,X[m]=lt*w,X[g]=k,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=v>0?1:-1,h.push(X.x,X.y,X.z),f.push(yt/M),f.push(1-K/T),W+=1}}for(let K=0;K<T;K++)for(let lt=0;lt<M;lt++){let yt=d+lt+V*K,Yt=d+lt+V*(K+1),nt=d+(lt+1)+V*(K+1),j=d+(lt+1)+V*K;l.push(yt,Yt,j),l.push(Yt,nt,j),gt+=6}a.addGroup(u,gt,I),u+=gt,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},As=class n extends te{constructor(t=1,e=1,s=4,o=8,i=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:s,radialSegments:o,heightSegments:i},e=Math.max(0,e),s=Math.max(1,Math.floor(s)),o=Math.max(3,Math.floor(o)),i=Math.max(1,Math.floor(i));let r=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,d=e,u=2*f+d,p=s*2+i,x=o+1,m=new A,g=new A;for(let y=0;y<=p;y++){let w=0,E=0,b=0,v=0;if(y<=s){let I=y/s,z=I*Math.PI/2;E=-h-t*Math.cos(z),b=t*Math.sin(z),v=-t*Math.cos(z),w=I*f}else if(y<=s+i){let I=(y-s)/i;E=-h+I*e,b=t,v=0,w=f+I*d}else{let I=(y-s-i)/s,z=I*Math.PI/2;E=h+t*Math.sin(z),b=t*Math.cos(z),v=t*Math.sin(z),w=f+d+I*f}let M=Math.max(0,Math.min(1,w/u)),T=0;y===0?T=.5/o:y===p&&(T=-.5/o);for(let I=0;I<=o;I++){let z=I/o,B=z*Math.PI*2,G=Math.sin(B),O=Math.cos(B);g.x=-b*O,g.y=E,g.z=b*G,a.push(g.x,g.y,g.z),m.set(-b*O,v,b*G),m.normalize(),l.push(m.x,m.y,m.z),c.push(z+T,M)}if(y>0){let I=(y-1)*x;for(let z=0;z<o;z++){let B=I+z,G=I+z+1,O=y*x+z,k=y*x+z+1;r.push(B,G,O),r.push(G,k,O)}}}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Nn=class n extends te{constructor(t=1,e=32,s=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:s,thetaLength:o},e=Math.max(3,e);let i=[],r=[],a=[],l=[],c=new A,h=new Mt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=s+f/e*o;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)i.push(f,f+1,0);this.setIndex(i),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zt=class n extends te{constructor(t=1,e=1,s=1,o=32,i=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:o,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:l};let c=this;o=Math.floor(o),i=Math.floor(i);let h=[],f=[],d=[],u=[],p=0,x=[],m=s/2,g=0;y(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(u,2));function y(){let E=new A,b=new A,v=0,M=(e-t)/s;for(let T=0;T<=i;T++){let I=[],z=T/i,B=z*(e-t)+t;for(let G=0;G<=o;G++){let O=G/o,k=O*l+a,V=Math.sin(k),J=Math.cos(k);b.x=B*V,b.y=-z*s+m,b.z=B*J,f.push(b.x,b.y,b.z),E.set(V,M,J).normalize(),d.push(E.x,E.y,E.z),u.push(O,1-z),I.push(p++)}x.push(I)}for(let T=0;T<o;T++)for(let I=0;I<i;I++){let z=x[I][T],B=x[I+1][T],G=x[I+1][T+1],O=x[I][T+1];(t>0||I!==0)&&(h.push(z,B,O),v+=3),(e>0||I!==i-1)&&(h.push(B,G,O),v+=3)}c.addGroup(g,v,0),g+=v}function w(E){let b=p,v=new Mt,M=new A,T=0,I=E===!0?t:e,z=E===!0?1:-1;for(let G=1;G<=o;G++)f.push(0,m*z,0),d.push(0,z,0),u.push(.5,.5),p++;let B=p;for(let G=0;G<=o;G++){let k=G/o*l+a,V=Math.cos(k),J=Math.sin(k);M.x=I*J,M.y=m*z,M.z=I*V,f.push(M.x,M.y,M.z),d.push(0,z,0),v.x=V*.5+.5,v.y=J*.5*z+.5,u.push(v.x,v.y),p++}for(let G=0;G<o;G++){let O=b+G,k=B+G;E===!0?h.push(k,k+1,O):h.push(k+1,k,O),T+=3}c.addGroup(g,T,E===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mn=class n extends zt{constructor(t=1,e=1,s=32,o=1,i=!1,r=0,a=Math.PI*2){super(0,t,e,s,o,i,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:s,heightSegments:o,openEnded:i,thetaStart:r,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ws=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let s=this.getUtoTmapping(t);return this.getPoint(s,e)}getPoints(t=5){let e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return e}getSpacedPoints(t=5){let e=[];for(let s=0;s<=t;s++)e.push(this.getPointAt(s/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],s,o=this.getPoint(0),i=0;e.push(0);for(let r=1;r<=t;r++)s=this.getPoint(r/t),i+=s.distanceTo(o),e.push(i),o=s;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let s=this.getLengths(),o=0,i=s.length,r;e?r=e:r=t*s[i-1];let a=0,l=i-1,c;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),c=s[o]-r,c<0)a=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,s[o]===r)return o/(i-1);let h=s[o],d=s[o+1]-h,u=(r-h)/d;return(o+u)/(i-1)}getTangent(t,e){let o=t-1e-4,i=t+1e-4;o<0&&(o=0),i>1&&(i=1);let r=this.getPoint(o),a=this.getPoint(i),l=e||(r.isVector2?new Mt:new A);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let s=this.getUtoTmapping(t);return this.getTangent(s,e)}computeFrenetFrames(t,e=!1){let s=new A,o=[],i=[],r=[],a=new A,l=new _e;for(let u=0;u<=t;u++){let p=u/t;o[u]=this.getTangentAt(p,new A)}i[0]=new A,r[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(o[0].x),f=Math.abs(o[0].y),d=Math.abs(o[0].z);h<=c&&(c=h,s.set(1,0,0)),f<=c&&(c=f,s.set(0,1,0)),d<=c&&s.set(0,0,1),a.crossVectors(o[0],s).normalize(),i[0].crossVectors(o[0],a),r[0].crossVectors(o[0],i[0]);for(let u=1;u<=t;u++){if(i[u]=i[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(o[u-1],o[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ge(o[u-1].dot(o[u]),-1,1));i[u].applyMatrix4(l.makeRotationAxis(a,p))}r[u].crossVectors(o[u],i[u])}if(e===!0){let u=Math.acos(Ge(i[0].dot(i[t]),-1,1));u/=t,o[0].dot(a.crossVectors(i[0],i[t]))>0&&(u=-u);for(let p=1;p<=t;p++)i[p].applyMatrix4(l.makeRotationAxis(o[p],u*p)),r[p].crossVectors(o[p],i[p])}return{tangents:o,normals:i,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends ws{constructor(t=0,e=0,s=1,o=1,i=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=s,this.yRadius=o,this.aStartAngle=i,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){let s=e,o=Math.PI*2,i=this.aEndAngle-this.aStartAngle,r=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=o;for(;i>o;)i-=o;i<Number.EPSILON&&(r?i=0:i=o),this.aClockwise===!0&&!r&&(i===o?i=-o:i=i-o);let a=this.aStartAngle+t*i,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return s.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lc=class extends pr{constructor(t,e,s,o,i,r){super(t,e,s,s,o,i,r),this.isArcCurve=!0,this.type="ArcCurve"}};od=new A,id=new A,Ch=new Tf,zh=new Tf,Ph=new Tf,Yn=class extends ws{constructor(t=[],e=!1,s="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=s,this.tension=o}getPoint(t,e=new A){let s=e,o=this.points,i=o.length,r=(i-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/i)+1)*i:l===0&&a===i-1&&(a=i-2,l=1);let c,h;this.closed||a>0?c=o[(a-1)%i]:(id.subVectors(o[0],o[1]).add(o[0]),c=id);let f=o[a%i],d=o[(a+1)%i];if(this.closed||a+2<i?h=o[(a+2)%i]:(od.subVectors(o[i-1],o[i-2]).add(o[i-1]),h=od),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ch.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,x,m),zh.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,x,m),Ph.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),zh.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Ph.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return s.set(Ch.calc(l),zh.calc(l),Ph.calc(l)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){let o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let o=t.points[e];this.points.push(new A().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};xa=class extends ws{constructor(t=new Mt,e=new Mt,s=new Mt,o=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=s,this.v3=o}getPoint(t,e=new Mt){let s=e,o=this.v0,i=this.v1,r=this.v2,a=this.v3;return s.set(ea(t,o.x,i.x,r.x,a.x),ea(t,o.y,i.y,r.y,a.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cc=class extends ws{constructor(t=new A,e=new A,s=new A,o=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=s,this.v3=o}getPoint(t,e=new A){let s=e,o=this.v0,i=this.v1,r=this.v2,a=this.v3;return s.set(ea(t,o.x,i.x,r.x,a.x),ea(t,o.y,i.y,r.y,a.y),ea(t,o.z,i.z,r.z,a.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends ws{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends ws{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends ws{constructor(t=new Mt,e=new Mt,s=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new Mt){let s=e,o=this.v0,i=this.v1,r=this.v2;return s.set(ta(t,o.x,i.x,r.x),ta(t,o.y,i.y,r.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends ws{constructor(t=new A,e=new A,s=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new A){let s=e,o=this.v0,i=this.v1,r=this.v2;return s.set(ta(t,o.x,i.x,r.x),ta(t,o.y,i.y,r.y),ta(t,o.z,i.z,r.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends ws{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let s=e,o=this.points,i=(o.length-1)*t,r=Math.floor(i),a=i-r,l=o[r===0?r:r-1],c=o[r],h=o[r>o.length-2?o.length-1:r+1],f=o[r>o.length-3?o.length-1:r+2];return s.set(rd(a,l.x,c.x,h.x,f.x),rd(a,l.y,c.y,h.y,f.y)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let o=t.points[e];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){let o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let o=t.points[e];this.points.push(new Mt().fromArray(o))}return this}},hc=Object.freeze({__proto__:null,ArcCurve:lc,CatmullRomCurve3:Yn,CubicBezierCurve:xa,CubicBezierCurve3:cc,EllipseCurve:pr,LineCurve:Ea,LineCurve3:Ma,QuadraticBezierCurve:ya,QuadraticBezierCurve3:wa,SplineCurve:ba}),va=class extends ws{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[s](e,t))}return this}getPoint(t,e){let s=t*this.getLength(),o=this.getCurveLengths(),i=0;for(;i<o.length;){if(o[i]>=s){let r=o[i]-s,a=this.curves[i],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}i++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let s=0,o=this.curves.length;s<o;s++)e+=this.curves[s].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],s;for(let o=0,i=this.curves;o<i.length;o++){let r=i[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];s&&s.equals(h)||(e.push(h),s=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){let o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,s=this.curves.length;e<s;e++){let o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){let o=t.curves[e];this.curves.push(new hc[o.type]().fromJSON(o))}return this.cacheLengths=null,this}},Ta=class extends va{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,s=t.length;e<s;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let s=new Ea(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(s),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,s,o){let i=new ya(this.currentPoint.clone(),new Mt(t,e),new Mt(s,o));return this.curves.push(i),this.currentPoint.set(s,o),this}bezierCurveTo(t,e,s,o,i,r){let a=new xa(this.currentPoint.clone(),new Mt(t,e),new Mt(s,o),new Mt(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),s=new ba(e);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,s,o,i,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,s,o,i,r),this}absarc(t,e,s,o,i,r){return this.absellipse(t,e,s,s,o,i,r),this}ellipse(t,e,s,o,i,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,s,o,i,r,a,l),this}absellipse(t,e,s,o,i,r,a,l){let c=new pr(t,e,s,o,i,r,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kn=class extends Ta{constructor(t){super(t),this.uuid=Po(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let s=0,o=this.holes.length;s<o;s++)e[s]=this.holes[s].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){let o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,s=this.holes.length;e<s;e++){let o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){let o=t.holes[e];this.holes.push(new Ta().fromJSON(o))}return this}};Oh=class{static triangulate(t,e,s=2){return Jm(t,e,s)}},rs=class n{static area(t){let e=t.length,s=0;for(let o=e-1,i=0;i<e;o=i++)s+=t[o].x*t[i].y-t[i].x*t[o].y;return s*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let s=[],o=[],i=[];ld(t),cd(s,t);let r=t.length;e.forEach(ld);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,cd(s,e[l]);let a=Oh.triangulate(s,o);for(let l=0;l<a.length;l+=3)i.push(a.slice(l,l+3));return i}};Gs=class n extends te{constructor(t=new kn([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let s=this,o=[],i=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];r(c)}this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(i,2)),this.computeVertexNormals();function r(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:m2,w,E=!1,b,v,M,T;if(g){w=g.getSpacedPoints(h),E=!0,d=!1;let Z=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,Z),v=new A,M=new A,T=new A}d||(m=0,u=0,p=0,x=0);let I=a.extractPoints(c),z=I.shape,B=I.holes;if(!rs.isClockWise(z)){z=z.reverse();for(let Z=0,Tt=B.length;Z<Tt;Z++){let St=B[Z];rs.isClockWise(St)&&(B[Z]=St.reverse())}}function O(Z){let St=10000000000000001e-36,Ut=Z[0];for(let Pt=1;Pt<=Z.length;Pt++){let ge=Pt%Z.length,Zt=Z[ge],se=Zt.x-Ut.x,ve=Zt.y-Ut.y,it=se*se+ve*ve,P=Math.max(Math.abs(Zt.x),Math.abs(Zt.y),Math.abs(Ut.x),Math.abs(Ut.y)),Dt=St*P*P;if(it<=Dt){Z.splice(ge,1),Pt--;continue}Ut=Zt}}O(z),B.forEach(O);let k=B.length,V=z;for(let Z=0;Z<k;Z++){let Tt=B[Z];z=z.concat(Tt)}function J(Z,Tt,St){return Tt||ze("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(Tt,St)}let W=z.length;function gt(Z,Tt,St){let Ut,Pt,ge,Zt=Z.x-Tt.x,se=Z.y-Tt.y,ve=St.x-Z.x,it=St.y-Z.y,P=Zt*Zt+se*se,Dt=Zt*it-se*ve;if(Math.abs(Dt)>Number.EPSILON){let qt=Math.sqrt(P),Te=Math.sqrt(ve*ve+it*it),wt=Tt.x-se/qt,Be=Tt.y+Zt/qt,dt=St.x-it/Te,Y=St.y+ve/Te,_=((dt-wt)*it-(Y-Be)*ve)/(Zt*it-se*ve);Ut=wt+Zt*_-Z.x,Pt=Be+se*_-Z.y;let S=Ut*Ut+Pt*Pt;if(S<=2)return new Mt(Ut,Pt);ge=Math.sqrt(S/2)}else{let qt=!1;Zt>Number.EPSILON?ve>Number.EPSILON&&(qt=!0):Zt<-Number.EPSILON?ve<-Number.EPSILON&&(qt=!0):Math.sign(se)===Math.sign(it)&&(qt=!0),qt?(Ut=-se,Pt=Zt,ge=Math.sqrt(P)):(Ut=Zt,Pt=se,ge=Math.sqrt(P/2))}return new Mt(Ut/ge,Pt/ge)}let X=[];for(let Z=0,Tt=V.length,St=Tt-1,Ut=Z+1;Z<Tt;Z++,St++,Ut++)St===Tt&&(St=0),Ut===Tt&&(Ut=0),X[Z]=gt(V[Z],V[St],V[Ut]);let K=[],lt,yt=X.concat();for(let Z=0,Tt=k;Z<Tt;Z++){let St=B[Z];lt=[];for(let Ut=0,Pt=St.length,ge=Pt-1,Zt=Ut+1;Ut<Pt;Ut++,ge++,Zt++)ge===Pt&&(ge=0),Zt===Pt&&(Zt=0),lt[Ut]=gt(St[Ut],St[ge],St[Zt]);K.push(lt),yt=yt.concat(lt)}let Yt;if(m===0)Yt=rs.triangulateShape(V,B);else{let Z=[],Tt=[];for(let St=0;St<m;St++){let Ut=St/m,Pt=u*Math.cos(Ut*Math.PI/2),ge=p*Math.sin(Ut*Math.PI/2)+x;for(let Zt=0,se=V.length;Zt<se;Zt++){let ve=J(V[Zt],X[Zt],ge);ot(ve.x,ve.y,-Pt),Ut===0&&Z.push(ve)}for(let Zt=0,se=k;Zt<se;Zt++){let ve=B[Zt];lt=K[Zt];let it=[];for(let P=0,Dt=ve.length;P<Dt;P++){let qt=J(ve[P],lt[P],ge);ot(qt.x,qt.y,-Pt),Ut===0&&it.push(qt)}Ut===0&&Tt.push(it)}}Yt=rs.triangulateShape(Z,Tt)}let nt=Yt.length,j=p+x;for(let Z=0;Z<W;Z++){let Tt=d?J(z[Z],yt[Z],j):z[Z];E?(M.copy(b.normals[0]).multiplyScalar(Tt.x),v.copy(b.binormals[0]).multiplyScalar(Tt.y),T.copy(w[0]).add(M).add(v),ot(T.x,T.y,T.z)):ot(Tt.x,Tt.y,0)}for(let Z=1;Z<=h;Z++)for(let Tt=0;Tt<W;Tt++){let St=d?J(z[Tt],yt[Tt],j):z[Tt];E?(M.copy(b.normals[Z]).multiplyScalar(St.x),v.copy(b.binormals[Z]).multiplyScalar(St.y),T.copy(w[Z]).add(M).add(v),ot(T.x,T.y,T.z)):ot(St.x,St.y,f/h*Z)}for(let Z=m-1;Z>=0;Z--){let Tt=Z/m,St=u*Math.cos(Tt*Math.PI/2),Ut=p*Math.sin(Tt*Math.PI/2)+x;for(let Pt=0,ge=V.length;Pt<ge;Pt++){let Zt=J(V[Pt],X[Pt],Ut);ot(Zt.x,Zt.y,f+St)}for(let Pt=0,ge=B.length;Pt<ge;Pt++){let Zt=B[Pt];lt=K[Pt];for(let se=0,ve=Zt.length;se<ve;se++){let it=J(Zt[se],lt[se],Ut);E?ot(it.x,it.y+w[h-1].y,w[h-1].x+St):ot(it.x,it.y,f+St)}}}ct(),xt();function ct(){let Z=o.length/3;if(d){let Tt=0,St=W*Tt;for(let Ut=0;Ut<nt;Ut++){let Pt=Yt[Ut];Xt(Pt[2]+St,Pt[1]+St,Pt[0]+St)}Tt=h+m*2,St=W*Tt;for(let Ut=0;Ut<nt;Ut++){let Pt=Yt[Ut];Xt(Pt[0]+St,Pt[1]+St,Pt[2]+St)}}else{for(let Tt=0;Tt<nt;Tt++){let St=Yt[Tt];Xt(St[2],St[1],St[0])}for(let Tt=0;Tt<nt;Tt++){let St=Yt[Tt];Xt(St[0]+W*h,St[1]+W*h,St[2]+W*h)}}s.addGroup(Z,o.length/3-Z,0)}function xt(){let Z=o.length/3,Tt=0;rt(V,Tt),Tt+=V.length;for(let St=0,Ut=B.length;St<Ut;St++){let Pt=B[St];rt(Pt,Tt),Tt+=Pt.length}s.addGroup(Z,o.length/3-Z,1)}function rt(Z,Tt){let St=Z.length;for(;--St>=0;){let Ut=St,Pt=St-1;Pt<0&&(Pt=Z.length-1);for(let ge=0,Zt=h+m*2;ge<Zt;ge++){let se=W*ge,ve=W*(ge+1),it=Tt+Ut+se,P=Tt+Pt+se,Dt=Tt+Pt+ve,qt=Tt+Ut+ve;Rt(it,P,Dt,qt)}}}function ot(Z,Tt,St){l.push(Z),l.push(Tt),l.push(St)}function Xt(Z,Tt,St){jt(Z),jt(Tt),jt(St);let Ut=o.length/3,Pt=y.generateTopUV(s,o,Ut-3,Ut-2,Ut-1);ee(Pt[0]),ee(Pt[1]),ee(Pt[2])}function Rt(Z,Tt,St,Ut){jt(Z),jt(Tt),jt(Ut),jt(Tt),jt(St),jt(Ut);let Pt=o.length/3,ge=y.generateSideWallUV(s,o,Pt-6,Pt-3,Pt-2,Pt-1);ee(ge[0]),ee(ge[1]),ee(ge[3]),ee(ge[1]),ee(ge[2]),ee(ge[3])}function jt(Z){o.push(l[Z*3+0]),o.push(l[Z*3+1]),o.push(l[Z*3+2])}function ee(Z){i.push(Z.x),i.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,s=this.parameters.options;return g2(e,s,t)}static fromJSON(t,e){let s=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];s.push(a)}let o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new hc[o.type]().fromJSON(o)),new n(s,t.options)}},m2={generateTopUV:function(n,t,e,s,o){let i=t[e*3],r=t[e*3+1],a=t[s*3],l=t[s*3+1],c=t[o*3],h=t[o*3+1];return[new Mt(i,r),new Mt(a,l),new Mt(c,h)]},generateSideWallUV:function(n,t,e,s,o,i){let r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[s*3],h=t[s*3+1],f=t[s*3+2],d=t[o*3],u=t[o*3+1],p=t[o*3+2],x=t[i*3],m=t[i*3+1],g=t[i*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new Mt(r,1-l),new Mt(c,1-f),new Mt(d,1-p),new Mt(x,1-g)]:[new Mt(a,1-l),new Mt(h,1-f),new Mt(u,1-p),new Mt(m,1-g)]}};Fs=class n extends te{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,s=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:s,phiLength:o},e=Math.floor(e),o=Ge(o,0,Math.PI*2);let i=[],r=[],a=[],l=[],c=[],h=1/e,f=new A,d=new Mt,u=new A,p=new A,x=new A,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let y=0;y<=e;y++){let w=s+y*h*o,E=Math.sin(w),b=Math.cos(w);for(let v=0;v<=t.length-1;v++){f.x=t[v].x*E,f.y=t[v].y,f.z=t[v].x*b,r.push(f.x,f.y,f.z),d.x=y/e,d.y=v/(t.length-1),a.push(d.x,d.y);let M=l[3*v+0]*E,T=l[3*v+1],I=l[3*v+0]*b;c.push(M,T,I)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let E=w+y*t.length,b=E,v=E+t.length,M=E+t.length+1,T=E+1;i.push(b,v,T),i.push(M,T,v)}this.setIndex(i),this.setAttribute("position",new Bt(r,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},xe=class n extends te{constructor(t=1,e=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:o};let i=t/2,r=e/2,a=Math.floor(s),l=Math.floor(o),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-r;for(let w=0;w<c;w++){let E=w*f-i;p.push(E,-y,0),x.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let w=y+c*g,E=y+c*(g+1),b=y+1+c*(g+1),v=y+1+c*g;u.push(w,E,v),u.push(E,b,v)}this.setIndex(u),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Yo=class n extends te{constructor(t=.5,e=1,s=32,o=1,i=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:s,phiSegments:o,thetaStart:i,thetaLength:r},s=Math.max(3,s),o=Math.max(1,o);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/o,u=new A,p=new Mt;for(let x=0;x<=o;x++){for(let m=0;m<=s;m++){let g=i+m/s*r;u.x=f*Math.cos(g),u.y=f*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let x=0;x<o;x++){let m=x*(s+1);for(let g=0;g<s;g++){let y=g+m,w=y,E=y+s+1,b=y+s+2,v=y+1;a.push(w,E,v),a.push(E,b,v)}}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Os=class n extends te{constructor(t=new kn([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let s=[],o=[],i=[],r=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(s),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(i,3)),this.setAttribute("uv",new Bt(r,2));function c(h){let f=o.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;rs.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];rs.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=rs.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];u=u.concat(y)}for(let m=0,g=u.length;m<g;m++){let y=u[m];o.push(y.x,y.y,0),i.push(0,0,1),r.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],w=y[0]+f,E=y[1]+f,b=y[2]+f;s.push(w,E,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return x2(e,t)}static fromJSON(t,e){let s=[];for(let o=0,i=t.shapes.length;o<i;o++){let r=e[t.shapes[o]];s.push(r)}return new n(s,t.curveSegments)}};ye=class n extends te{constructor(t=1,e=32,s=16,o=0,i=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:o,phiLength:i,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));let l=Math.min(r+a,Math.PI),c=0,h=[],f=new A,d=new A,u=[],p=[],x=[],m=[];for(let g=0;g<=s;g++){let y=[],w=g/s,E=r+w*a,b=t*Math.cos(E),v=Math.sqrt(t*t-b*b),M=0;g===0&&r===0?M=.5/e:g===s&&l===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let I=T/e,z=o+I*i;f.x=-v*Math.cos(z),f.y=b,f.z=v*Math.sin(z),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(I+M,1-w),y.push(c++)}h.push(y)}for(let g=0;g<s;g++)for(let y=0;y<e;y++){let w=h[g][y+1],E=h[g][y],b=h[g+1][y],v=h[g+1][y+1];(g!==0||r>0)&&u.push(w,E,v),(g!==s-1||l<Math.PI)&&u.push(E,b,v)}this.setIndex(u),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},je=class n extends te{constructor(t=1,e=.4,s=12,o=48,i=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:s,tubularSegments:o,arc:i,thetaStart:r,thetaLength:a},s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=new A,u=new A,p=new A;for(let x=0;x<=s;x++){let m=r+x/s*a;for(let g=0;g<=o;g++){let y=g/o*i;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(g/o),f.push(x/s)}}for(let x=1;x<=s;x++)for(let m=1;m<=o;m++){let g=(o+1)*x+m-1,y=(o+1)*(x-1)+m-1,w=(o+1)*(x-1)+m,E=(o+1)*x+m;l.push(g,y,E),l.push(y,w,E)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ms=class n extends te{constructor(t=new wa(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,s=1,o=8,i=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:s,radialSegments:o,closed:i};let r=t.computeFrenetFrames(e,i);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new A,l=new A,c=new Mt,h=new A,f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(u,2));function x(){for(let w=0;w<e;w++)m(w);m(i===!1?e:0),y(),g()}function m(w){h=t.getPointAt(w/e,h);let E=r.normals[w],b=r.binormals[w];for(let v=0;v<=o;v++){let M=v/o*Math.PI*2,T=Math.sin(M),I=-Math.cos(M);l.x=I*E.x+T*b.x,l.y=I*E.y+T*b.y,l.z=I*E.z+T*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+s*l.x,a.y=h.y+s*l.y,a.z=h.z+s*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=e;w++)for(let E=1;E<=o;E++){let b=(o+1)*(w-1)+(E-1),v=(o+1)*w+(E-1),M=(o+1)*w+E,T=(o+1)*(w-1)+E;p.push(b,v,T),p.push(v,M,T)}}function y(){for(let w=0;w<=e;w++)for(let E=0;E<=o;E++)c.x=w/e,c.y=E/o,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new hc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};op={clone:Si,merge:ts},M2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cs=class extends _s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M2,this.fragmentShader=y2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=E2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let o in this.uniforms){let r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let s={};for(let o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(e.extensions=s),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let s in t.uniforms){let o=t.uniforms[s];switch(this.uniforms[s]={},o.type){case"t":this.uniforms[s].value=e[o.value]||null;break;case"c":this.uniforms[s].value=new Nt().setHex(o.value);break;case"v2":this.uniforms[s].value=new Mt().fromArray(o.value);break;case"v3":this.uniforms[s].value=new A().fromArray(o.value);break;case"v4":this.uniforms[s].value=new hn().fromArray(o.value);break;case"m3":this.uniforms[s].value=new Ie().fromArray(o.value);break;case"m4":this.uniforms[s].value=new _e().fromArray(o.value);break;default:this.uniforms[s].value=o.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fc=class extends cs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends _s{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=f0,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uc=class extends _s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dc=class extends _s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};qo=class{constructor(t,e,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new e.constructor(s),this.sampleValues=e,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,s=this._cachedIndex,o=e[s],i=e[s-1];n:{t:{let r;e:{s:if(!(t<o)){for(let a=s+2;;){if(o===void 0){if(t<i)break s;return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===a)break;if(i=o,o=e[++s],t<o)break t}r=e.length;break e}if(!(t>=i)){let a=e[1];t<a&&(s=2,i=a);for(let l=s-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===l)break;if(o=i,i=e[--s-1],t>=i)break t}r=s,s=0;break e}break n}for(;s<r;){let a=s+r>>>1;t<e[a]?r=a:s=a+1}if(o=e[s],i=e[s-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,i,o)}return this.interpolate_(s,i,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,s=this.sampleValues,o=this.valueSize,i=t*o;for(let r=0;r!==o;++r)e[r]=s[i+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends qo{constructor(t,e,s,o){super(t,e,s,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,s){let o=this.parameterPositions,i=t-2,r=t+1,a=o[i],l=o[r];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:i=t,a=2*e-s;break;case Nh:i=o.length-2,a=e+o[i]-o[i+1];break;default:i=t,a=s}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:r=t,l=2*s-e;break;case Nh:r=1,l=s+o[1]-o[0];break;default:r=t-1,l=e}let c=(s-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-s),this._offsetPrev=i*h,this._offsetNext=r*h}interpolate_(t,e,s,o){let i=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(s-e)/(o-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-u)*m+(1.5+u)*x+.5*p,E=u*m-u*x;for(let b=0;b!==a;++b)i[b]=g*r[h+b]+y*r[c+b]+w*r[l+b]+E*r[f+b];return i}},mc=class extends qo{constructor(t,e,s,o){super(t,e,s,o)}interpolate_(t,e,s,o){let i=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(s-e)/(o-e),f=1-h;for(let d=0;d!==a;++d)i[d]=r[c+d]*f+r[l+d]*h;return i}},gc=class extends qo{constructor(t,e,s,o){super(t,e,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}},xc=class extends qo{interpolate_(t,e,s,o){let i=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(s-e)/(o-e),x=1-p;for(let m=0;m!==a;++m)i[m]=r[c+m]*x+r[l+m]*p;return i}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let x=r[c+p],m=r[l+p],g=u*d+p*2,y=f[g],w=f[g+1],E=t*d+p*2,b=h[E],v=h[E+1],M=b2(s,e,y,b,o);i[p]=ip(M,x,w,v,m)}return i}};bs=class{constructor(t,e,s,o){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,s;if(e.toJSON!==this.toJSON)s=e.toJSON(t);else{s={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let o=t.getInterpolation();o!==t.DefaultInterpolation&&(s.interpolation=o),Ol(t.settings)&&(s.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case na:e=this.InterpolantFactoryMethodDiscrete;break;case Ql:e=this.InterpolantFactoryMethodLinear;break;case Wl:e=this.InterpolantFactoryMethodSmooth;break;case Lh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return Se("KeyframeTrack:",s),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return Wl;case this.InterpolantFactoryMethodBezier:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let s=0,o=e.length;s!==o;++s)e[s]+=t;Ol(this.settings)&&(fd(this.settings.inTangents,t),fd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let s=0,o=e.length;s!==o;++s)e[s]*=t;Ol(this.settings)&&(ud(this.settings.inTangents,t),ud(this.settings.outTangents,t))}return this}trim(t,e){let s=this.times,o=s.length,i=0,r=o-1;for(;i!==o&&s[i]<t;)++i;for(;r!==-1&&s[r]>e;)--r;if(++r,i!==0||r!==o){i>=r&&(r=Math.max(r,1),i=r-1);let a=this.getValueSize();this.times=s.slice(i,r),this.values=this.values.slice(i*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),t=!1);let s=this.times,o=this.values,i=s.length;i===0&&(ze("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==i;a++){let l=s[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){ze("KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(o!==void 0&&fm(o))for(let a=0,l=o.length;a!==l;++a){let c=o[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===Wl,i=t.length-1,r=1;for(let a=1;a<i;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(o)l=!0;else{let f=a*s,d=f-s,u=f+s;for(let p=0;p!==s;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let f=a*s,d=r*s;for(let u=0;u!==s;++u)e[d+u]=e[f+u]}++r}}if(i>0){t[r]=t[i];for(let a=i*s,l=r*s,c=0;c!==s;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*s)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),s=this.constructor,o=new s(this.name,t,e);return o.createInterpolant=this.createInterpolant,Ol(this.settings)&&(o.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),o}};bs.prototype.ValueTypeName="";bs.prototype.TimeBufferType=Float32Array;bs.prototype.ValueBufferType=Float32Array;bs.prototype.DefaultInterpolation=Ql;jo=class extends bs{constructor(t,e,s){super(t,e,s)}};jo.prototype.ValueTypeName="bool";jo.prototype.ValueBufferType=Array;jo.prototype.DefaultInterpolation=na;jo.prototype.InterpolantFactoryMethodLinear=void 0;jo.prototype.InterpolantFactoryMethodSmooth=void 0;Ec=class extends bs{constructor(t,e,s,o){super(t,e,s,o)}};Ec.prototype.ValueTypeName="color";Mc=class extends bs{constructor(t,e,s,o){super(t,e,s,o)}};Mc.prototype.ValueTypeName="number";yc=class extends qo{constructor(t,e,s,o){super(t,e,s,o)}interpolate_(t,e,s,o){let i=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(s-e)/(o-e),c=t*a;for(let h=c+a;c!==h;c+=4)yn.slerpFlat(i,0,r,c-a,r,c,l);return i}},Aa=class extends bs{constructor(t,e,s,o){super(t,e,s,o)}InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;$o=class extends bs{constructor(t,e,s){super(t,e,s)}};$o.prototype.ValueTypeName="string";$o.prototype.ValueBufferType=Array;$o.prototype.DefaultInterpolation=na;$o.prototype.InterpolantFactoryMethodLinear=void 0;$o.prototype.InterpolantFactoryMethodSmooth=void 0;wc=class extends bs{constructor(t,e,s,o){super(t,e,s,o)}};wc.prototype.ValueTypeName="vector";bc=class{constructor(t,e,s){let o=this,i=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=s,this._abortController=null,this.itemStart=function(h){a++,i===!1&&o.onStart!==void 0&&o.onStart(h,r,a),i=!0},this.itemEnd=function(h){r++,o.onProgress!==void 0&&o.onProgress(h,r,a),r===a&&(i=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(h){o.onError!==void 0&&o.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rp=new bc,vc=class{constructor(t){this.manager=t!==void 0?t:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let s=this;return new Promise(function(o,i){s.load(t,o,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";gr=class extends Ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ao=class extends gr{constructor(t,e,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ih=new _e,dd=new A,pd=new A,Ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=gs,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xo,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(dd),pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,s,o){Ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(Ih,t.coordinateSystem,t.reversedDepth);let i=this._frameExtents,r=o?o.z/i.x:1,a=o?o.w/i.y:1,l=o?o.x/i.x:0,c=o?o.y/i.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ul=new A,Vl=new yn,oo=new A,Ca=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Rs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ul,Vl,oo),oo.x===1&&oo.y===1&&oo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Vl,oo.set(1,1,1)).invert()}updateWorldMatrix(t,e,s=!1){super.updateWorldMatrix(t,e,s),this.matrixWorld.decompose(Ul,Vl,oo),oo.x===1&&oo.y===1&&oo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Vl,oo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Oo=new A,md=new Mt,gd=new Mt,Qn=class extends Ca{constructor(t=50,e=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,s){Oo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oo.x,Oo.y).multiplyScalar(-t/Oo.z),Oo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Oo.x,Oo.y).multiplyScalar(-t/Oo.z)}getViewSize(t,e){return this.getViewBounds(t,md,gd),e.subVectors(gd,md)}setViewOffset(t,e,s,o,i,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=o,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,s=2*e,o=this.aspect*s,i=-.5*o,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;i+=r.offsetX*o/l,e-=r.offsetY*s/c,o*=r.width/l,s*=r.height/c}let a=this.filmOffset;a!==0&&(i+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+o,e,e-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Uh=class extends Ha{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}},en=class extends gr{constructor(t,e,s=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},za=class extends Ca{constructor(t=-1,e=1,s=1,o=-1,i=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=s,this.bottom=o,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,s,o,i,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=o,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,i=s-t,r=s+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=c*this.view.offsetX,r=i+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(i,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vh=class extends Ha{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pa=class extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},er=-90,nr=1,xr=class extends Ln{constructor(t,e,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new Qn(er,nr,t,e);o.layers=this.layers,this.add(o);let i=new Qn(er,nr,t,e);i.layers=this.layers,this.add(i);let r=new Qn(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new Qn(er,nr,t,e);a.layers=this.layers,this.add(a);let l=new Qn(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new Qn(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[s,o,i,r,a,l]=e;for(let c of e)this.remove(c);if(t===Rs)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[i,r,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(s,0,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,i),t.setRenderTarget(s,1,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(s,2,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(s,3,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(s,4,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),s.texture.mipmapsAutoUpdate=x,t.setRenderTarget(s,5,o),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,s.texture.needsPMREMUpdate=!0}},Tc=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Rf="\\[\\]\\.:\\/",v2=new RegExp("["+Rf+"]","g"),_f="[^"+Rf+"]",T2="[^"+Rf.replace("\\.","")+"]",S2=/((?:WC+[\/:])*)/.source.replace("WC",_f),R2=/(WCOD+)?/.source.replace("WCOD",T2),_2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_f),A2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_f),H2=new RegExp("^"+S2+R2+_2+A2+"$"),C2=["material","materials","bones","map"],Wh=class{constructor(t,e,s){let o=s||dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,o)}getValue(t,e){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];o!==void 0&&o.getValue(t,e)}setValue(t,e){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,i=s.length;o!==i;++o)s[o].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].unbind()}},dn=class n{constructor(t,e,s){this.path=e,this.parsedPath=s||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,s){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,s):new n(t,e,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v2,"")}static parseTrackName(t){let e=H2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let i=s.nodeName.substring(o+1);C2.indexOf(i)!==-1&&(s.nodeName=s.nodeName.substring(0,o),s.objectName=i)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(e);if(s!==void 0)return s}if(t.children){let s=function(i){for(let r=0;r<i.length;r++){let a=i[r];if(a.name===e||a.uuid===e)return a;let l=s(a.children);if(l)return l}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let s=this.resolvedProperty;for(let o=0,i=s.length;o!==i;++o)t[e++]=s[o]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let s=this.resolvedProperty;for(let o=0,i=s.length;o!==i;++o)s[o]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let s=this.resolvedProperty;for(let o=0,i=s.length;o!==i;++o)s[o]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let s=this.resolvedProperty;for(let o=0,i=s.length;o!==i;++o)s[o]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,s=e.objectName,o=e.propertyName,i=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let c=e.objectIndex;switch(s){case"materials":if(!t.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(c!==void 0){if(t[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[o];if(r===void 0){let c=e.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+o+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(i!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[i]!==void 0&&(i=t.morphTargetDictionary[i])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=i}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=o;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=Wh;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Fy=new Float32Array(1),Xh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,s,o){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,s,o)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let s=0;s<4;s++)this.elements[s]=t[s+e];return this}set(t,e,s,o){let i=this.elements;return i[0]=t,i[2]=e,i[1]=s,i[3]=o,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Cp(){let n=null,t=!1,e=null,s=null;function o(i,r){s=n.requestAnimationFrame(o),e(i,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(s=n.requestAnimationFrame(o),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){n=i}}}function B2(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function s(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function i(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,a,l),c.version=a.version}}return{get:o,remove:i,update:r}}function x3(n,t,e,s,o,i){let r=new Nt(0),a=o===!0?0:1,l,c,h=null,f=0,d=null;function u(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let E=y.backgroundBlurriness>0;w=t.get(w,E)}return w}function p(y){let w=!1,E=u(y);E===null?m(r,a):E&&E.isColor&&(m(E,1),w=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,i):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,i),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,w){let E=u(w);E&&E.isCubeTexture?(c===void 0&&(c=new H(new $(1,1,1),new cs({name:"BackgroundCubeMaterial",uniforms:Si(co.backgroundCube.uniforms),vertexShader:co.backgroundCube.vertexShader,fragmentShader:co.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,v,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g3.makeRotationFromEuler(w.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zp),c.material.toneMapped=Ye.getTransfer(E.colorSpace)!==tn,(h!==E||f!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new H(new xe(2,2),new cs({name:"BackgroundMaterial",uniforms:Si(co.background.uniforms),vertexShader:co.background.vertexShader,fragmentShader:co.background.fragmentShader,side:Ko,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(E.colorSpace)!==tn,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(d0,Sf(n)),e.buffers.color.setClear(d0.r,d0.g,d0.b,w,i)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,w=1){r.set(y),a=w,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(r,a)},render:p,addToRenderList:x,dispose:g}}function E3(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),s={},o=d(null),i=o,r=!1;function a(B,G,O,k,V){let J=!1,W=f(B,k,O,G);i!==W&&(i=W,c(i.object)),J=u(B,k,O,V),J&&p(B,k,O,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,E(B,G,O,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function f(B,G,O,k){let V=k.wireframe===!0,J=s[G.id];J===void 0&&(J={},s[G.id]=J);let W=B.isInstancedMesh===!0?B.id:0,gt=J[W];gt===void 0&&(gt={},J[W]=gt);let X=gt[O.id];X===void 0&&(X={},gt[O.id]=X);let K=X[V];return K===void 0&&(K=d(l()),X[V]=K),K}function d(B){let G=[],O=[],k=[];for(let V=0;V<e;V++)G[V]=0,O[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:O,attributeDivisors:k,object:B,attributes:{},index:null}}function u(B,G,O,k){let V=i.attributes,J=G.attributes,W=0,gt=O.getAttributes();for(let X in gt)if(gt[X].location>=0){let lt=V[X],yt=J[X];if(yt===void 0&&(X==="instanceMatrix"&&B.instanceMatrix&&(yt=B.instanceMatrix),X==="instanceColor"&&B.instanceColor&&(yt=B.instanceColor)),lt===void 0||lt.attribute!==yt||yt&&lt.data!==yt.data)return!0;W++}return i.attributesNum!==W||i.index!==k}function p(B,G,O,k){let V={},J=G.attributes,W=0,gt=O.getAttributes();for(let X in gt)if(gt[X].location>=0){let lt=J[X];lt===void 0&&(X==="instanceMatrix"&&B.instanceMatrix&&(lt=B.instanceMatrix),X==="instanceColor"&&B.instanceColor&&(lt=B.instanceColor));let yt={};yt.attribute=lt,lt&&lt.data&&(yt.data=lt.data),V[X]=yt,W++}i.attributes=V,i.attributesNum=W,i.index=k}function x(){let B=i.newAttributes;for(let G=0,O=B.length;G<O;G++)B[G]=0}function m(B){g(B,0)}function g(B,G){let O=i.newAttributes,k=i.enabledAttributes,V=i.attributeDivisors;O[B]=1,k[B]===0&&(n.enableVertexAttribArray(B),k[B]=1),V[B]!==G&&(n.vertexAttribDivisor(B,G),V[B]=G)}function y(){let B=i.newAttributes,G=i.enabledAttributes;for(let O=0,k=G.length;O<k;O++)G[O]!==B[O]&&(n.disableVertexAttribArray(O),G[O]=0)}function w(B,G,O,k,V,J,W){W===!0?n.vertexAttribIPointer(B,G,O,V,J):n.vertexAttribPointer(B,G,O,k,V,J)}function E(B,G,O,k){x();let V=k.attributes,J=O.getAttributes(),W=G.defaultAttributeValues;for(let gt in J){let X=J[gt];if(X.location>=0){let K=V[gt];if(K===void 0&&(gt==="instanceMatrix"&&B.instanceMatrix&&(K=B.instanceMatrix),gt==="instanceColor"&&B.instanceColor&&(K=B.instanceColor)),K!==void 0){let lt=K.normalized,yt=K.itemSize,Yt=t.get(K);if(Yt===void 0)continue;let nt=Yt.buffer,j=Yt.type,ct=Yt.bytesPerElement,xt=j===n.INT||j===n.UNSIGNED_INT||K.gpuType===Ac;if(K.isInterleavedBufferAttribute){let rt=K.data,ot=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Xt=K.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Rt=0;Rt<X.locationSize;Rt++)g(X.location+Rt,rt.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<X.locationSize;Rt++)m(X.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Rt=0;Rt<X.locationSize;Rt++)w(X.location+Rt,yt/X.locationSize,j,lt,ot*ct,(Xt+yt/X.locationSize*Rt)*ct,xt)}else{if(K.isInstancedBufferAttribute){for(let rt=0;rt<X.locationSize;rt++)g(X.location+rt,K.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let rt=0;rt<X.locationSize;rt++)m(X.location+rt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let rt=0;rt<X.locationSize;rt++)w(X.location+rt,yt/X.locationSize,j,lt,yt*ct,yt/X.locationSize*rt*ct,xt)}}else if(W!==void 0){let lt=W[gt];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(X.location,lt);break;case 3:n.vertexAttrib3fv(X.location,lt);break;case 4:n.vertexAttrib4fv(X.location,lt);break;default:n.vertexAttrib1fv(X.location,lt)}}}}y()}function b(){I();for(let B in s){let G=s[B];for(let O in G){let k=G[O];for(let V in k){let J=k[V];for(let W in J)h(J[W].object),delete J[W];delete k[V]}}delete s[B]}}function v(B){if(s[B.id]===void 0)return;let G=s[B.id];for(let O in G){let k=G[O];for(let V in k){let J=k[V];for(let W in J)h(J[W].object),delete J[W];delete k[V]}}delete s[B.id]}function M(B){for(let G in s){let O=s[G];for(let k in O){let V=O[k];if(V[B.id]===void 0)continue;let J=V[B.id];for(let W in J)h(J[W].object),delete J[W];delete V[B.id]}}}function T(B){for(let G in s){let O=s[G],k=B.isInstancedMesh===!0?B.id:0,V=O[k];if(V!==void 0){for(let J in V){let W=V[J];for(let gt in W)h(W[gt].object),delete W[gt];delete V[J]}delete O[k],Object.keys(O).length===0&&delete s[G]}}}function I(){z(),r=!0,i!==o&&(i=o,c(i.object))}function z(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:I,resetDefaultState:z,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:T,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function M3(n,t,e){let s;function o(l){s=l}function i(l,c){n.drawArrays(s,l,c),e.update(c,s,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(s,l,c,h),e.update(c,s,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,s,1)}this.setMode=o,this.render=i,this.renderInstances=r,this.renderMultiDraw=a}function y3(n,t,e,s){let o;function i(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(M){return!(M!==Xs&&s.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let T=M===Ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==gs&&M!==Vs&&!T&&s.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:E,maxSamples:b,samples:v}}function w3(n){let t=this,e=null,s=0,o=!1,i=!1,r=new Ns,a=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||s!==0||o;return o=d,s=f.length,u},this.beginShadows=function(){i=!0,h(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!o||p===null||p.length===0||i&&!m)i?h(null):c();else{let y=i?0:s,w=y*4,E=g.clippingState||null;l.value=E,E=h(p,d,w,u);for(let b=0;b!==w;++b)E[b]=e[b];g.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,E=u;w!==x;++w,E+=4)r.copy(f[w]).applyMatrix4(y,a),r.normal.toArray(m,E),m[E+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function lp(n,t,e){return new Wa(n,{minFilter:Ho,generateMipmaps:t,type:Ws,colorSpace:sa,depthBuffer:e})}function Xa(n,t,e){return new cs({name:n,uniforms:t,vertexShader:De.cube_vert,fragmentShader:e,side:Sn,blending:wi,depthTest:!1,depthWrite:!1})}function _3(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pp}u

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
	`)}function A3(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ip}},`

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
	`)}function H3(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v3}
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
	`)}function cp(){return Xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hp(){return Xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function C3(n){let t=new WeakMap,e=new WeakMap,s=null;function o(d,u=!1){return d==null?null:u?r(d):i(d)}function i(d){if(d&&d.isTexture){let u=d.mapping;if(u===Sc||u===Rc)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Wa(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===Sc||u===Rc,x=u===vi||u===yr;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return s===null&&(s=new m0(n)),m=p?s.fromEquirectangular(d,m):s.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(s===null&&(s=new m0(n)),m=p?s.fromEquirectangular(d):s.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===Sc?d.mapping=vi:u===Rc&&(d.mapping=yr),d}function l(d){let u=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:o,dispose:f}}function z3(n){let t={};function e(s){if(t[s]!==void 0)return t[s];let o=n.getExtension(s);return t[s]=o,o}return{has:function(s){return e(s)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(s){let o=e(s);return o===null&&Zr("WebGLRenderer: "+s+" extension not supported."),o}}}function P3(n,t,e,s){let o={},i=new WeakMap,r=new FinalizationRegistry(p=>delete o[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete o[p.id],r.unregister(p);let x=i.get(p);x&&(t.remove(x),i.delete(p)),s.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return o[x.id]!==void 0||(x.addEventListener("dispose",a),o[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,w=m.count>=65535?fa:ha,E=new w(Math.ceil(y/3)*6,1),b=E.array;if(x!==null){let M=x.array;g=x.version;for(let T=0,I=0;T<y;T+=3){let z=M[T+0],B=M[T+1],G=M[T+2];b[I++]=z,b[I++]=B,b[I++]=B,b[I++]=G,b[I++]=G,b[I++]=z}}else{g=m.version;for(let M=0,T=0;M<y;M+=3){let I=M+0,z=M+1,B=M+2;b[T++]=I,b[T++]=z,b[T++]=z,b[T++]=B,b[T++]=B,b[T++]=I}}E.version=g;let v=i.get(p);v&&t.remove(v),i.set(p,E)}function d(p){let x=i.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return i.get(p)}function u(){for(let p in o){let x=o[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function I3(n,t,e){let s;function o(f){s=f}let i,r;function a(f){i=f.type,r=f.bytesPerElement}function l(f,d){n.drawElements(s,d,i,f*r),e.update(d,s,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(s,d,i,f*r,u),e.update(d,s,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,d,0,i,f,0,u);let x=0;for(let m=0;m<u;m++)x+=d[m];e.update(x,s,1)}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function L3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function s(i,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(i/3);break;case n.LINES:e.lines+=a*(i/2);break;case n.LINE_STRIP:e.lines+=a*(i-1);break;case n.LINE_LOOP:e.lines+=a*i;break;case n.POINTS:e.points+=a*i;break;default:ze("WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:s}}function k3(n,t,e){let s=new WeakMap,o=new hn;function i(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=s.get(a);if(d===void 0||d.count!==f){let I=function(){M.dispose(),s.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;u===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let E=a.attributes.position.count*w,b=1;E>t.maxTextureSize&&(b=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let v=new Float32Array(E*b*4*f),M=new aa(v,E,b,f);M.type=Vs,M.needsUpdate=!0;let T=w*4;for(let z=0;z<f;z++){let B=m[z],G=g[z],O=y[z],k=E*b*4*z;for(let V=0;V<B.count;V++){let J=V*T;u===!0&&(o.fromBufferAttribute(B,V),v[k+J+0]=o.x,v[k+J+1]=o.y,v[k+J+2]=o.z,v[k+J+3]=0),p===!0&&(o.fromBufferAttribute(G,V),v[k+J+4]=o.x,v[k+J+5]=o.y,v[k+J+6]=o.z,v[k+J+7]=0),x===!0&&(o.fromBufferAttribute(O,V),v[k+J+8]=o.x,v[k+J+9]=o.y,v[k+J+10]=o.z,v[k+J+11]=O.itemSize===4?o.w:1)}}d={count:f,texture:M,size:new Mt(E,b)},s.set(a,d),a.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:i}}function B3(n,t,e,s,o){let i=new WeakMap;function r(c){let h=o.render.frame,f=c.geometry,d=t.get(c,f);if(i.get(d)!==h&&(t.update(d),i.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),i.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),i.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==h&&(u.update(),i.set(u,h))}return d}function a(){i=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),s.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}function D3(n,t,e,s,o,i){let r=new ys(t,e,{type:n,depthBuffer:o,stencilBuffer:i,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new te;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let f=new fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new H(h,f),u=new za(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,w=[],E=!1;this.setSize=function(b,v){r.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let M=0;M<w.length;M++){let T=w[M];T.setSize&&T.setSize(b,v)}},this.setEffects=function(b){w=b,E=w.length>0&&w[0].isRenderPass===!0;let v=r.width,M=r.height;w.length>0&&a===null&&(a=new ys(v,M,{type:Ws,depthBuffer:!1,stencilBuffer:!1}),l=new ys(v,M,{type:Ws,depthBuffer:!1,stencilBuffer:!1}));let T=o===!0&&w.some(I=>I.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&c===null&&(c=new _o(v,M),i===!0&&(c.format=Co,c.type=Ti)),r.dispose(),r.depthTexture=T?c:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let I=0;I<w.length;I++){let z=w[I];z.setSize&&z.setSize(v,M),T&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(b,v){if(m||b.toneMapping===ao&&w.length===0)return!1;if(y=v,v!==null){let M=v.width,T=v.height;(r.width!==M||r.height!==T)&&this.setSize(M,T)}return E===!1&&b.setRenderTarget(r),g=b.toneMapping,b.toneMapping=ao,!0},this.hasRenderPass=function(){return E},this.end=function(b,v){b.toneMapping=g,m=!0;let M=r,T=a;for(let I=0;I<w.length;I++){let z=w[I];z.enabled!==!1&&(z.render(b,T,M,v),z.needsSwap!==!1&&(M=T,T=T===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},Ye.getTransfer(p)===tn&&(f.defines.SRGB_TRANSFER="");let I=N3[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(y),b.render(d,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function vr(n,t,e){let s=n[0];if(s<=0||s>0)return n;let o=t*e,i=fp[o];if(i===void 0&&(i=new Float32Array(o),fp[o]=i),t!==0){s.toArray(i,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(i,a)}return i}function Dn(n,t){if(n.length!==t.length)return!1;for(let e=0,s=n.length;e<s;e++)if(n[e]!==t[e])return!1;return!0}function Gn(n,t){for(let e=0,s=t.length;e<s;e++)n[e]=t[e]}function x0(n,t){let e=up[t];e===void 0&&(e=new Int32Array(t),up[t]=e);for(let s=0;s!==t;++s)e[s]=n.allocateTextureUnit();return e}function G3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function F3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;n.uniform2fv(this.addr,t),Gn(e,t)}}function O3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Dn(e,t))return;n.uniform3fv(this.addr,t),Gn(e,t)}}function U3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;n.uniform4fv(this.addr,t),Gn(e,t)}}function V3(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(Dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Gn(e,t)}else{if(Dn(e,s))return;mp.set(s),n.uniformMatrix2fv(this.addr,!1,mp),Gn(e,s)}}function W3(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(Dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Gn(e,t)}else{if(Dn(e,s))return;pp.set(s),n.uniformMatrix3fv(this.addr,!1,pp),Gn(e,s)}}function X3(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(Dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Gn(e,t)}else{if(Dn(e,s))return;dp.set(s),n.uniformMatrix4fv(this.addr,!1,dp),Gn(e,s)}}function Y3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function q3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;n.uniform2iv(this.addr,t),Gn(e,t)}}function j3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;n.uniform3iv(this.addr,t),Gn(e,t)}}function $3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;n.uniform4iv(this.addr,t),Gn(e,t)}}function K3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Z3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;n.uniform2uiv(this.addr,t),Gn(e,t)}}function J3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;n.uniform3uiv(this.addr,t),Gn(e,t)}}function Q3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;n.uniform4uiv(this.addr,t),Gn(e,t)}}function E0(n){return n.version===0&&(n.compareFunction=xf,n.needsUpdate=!0),n}function t5(n,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o);let i;this.type===n.SAMPLER_2D_SHADOW?i=E0(kp):i=Lp,e.setTexture2D(t||i,o)}function e5(n,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o),e.setTexture3D(t||Dp,o)}function n5(n,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o);let i;this.type===n.SAMPLER_CUBE_SHADOW?i=E0(Bp):i=Gp,e.setTextureCube(t||i,o)}function s5(n,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o),e.setTexture2DArray(t||Np,o)}function o5(n){switch(n){case 5126:return G3;case 35664:return F3;case 35665:return O3;case 35666:return U3;case 35674:return V3;case 35675:return W3;case 35676:return X3;case 5124:case 35670:return Y3;case 35667:case 35671:return q3;case 35668:case 35672:return j3;case 35669:case 35673:return $3;case 5125:return K3;case 36294:return Z3;case 36295:return J3;case 36296:return Q3;case 35678:case 36198:case 36298:case 36306:case 35682:return t5;case 35679:case 36299:case 36307:return e5;case 35680:case 36300:case 36308:case 36293:return n5;case 36289:case 36303:case 36311:case 36292:return s5}}function i5(n,t){n.uniform1fv(this.addr,t)}function r5(n,t){let e=vr(t,this.size,2);n.uniform2fv(this.addr,e)}function a5(n,t){let e=vr(t,this.size,3);n.uniform3fv(this.addr,e)}function l5(n,t){let e=vr(t,this.size,4);n.uniform4fv(this.addr,e)}function c5(n,t){let e=vr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function h5(n,t){let e=vr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function f5(n,t){let e=vr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function u5(n,t){n.uniform1iv(this.addr,t)}function d5(n,t){n.uniform2iv(this.addr,t)}function p5(n,t){n.uniform3iv(this.addr,t)}function m5(n,t){n.uniform4iv(this.addr,t)}function g5(n,t){n.uniform1uiv(this.addr,t)}function x5(n,t){n.uniform2uiv(this.addr,t)}function E5(n,t){n.uniform3uiv(this.addr,t)}function M5(n,t){n.uniform4uiv(this.addr,t)}function y5(n,t,e){let s=this.cache,o=t.length,i=x0(e,o);Dn(s,i)||(n.uniform1iv(this.addr,i),Gn(s,i));let r;this.type===n.SAMPLER_2D_SHADOW?r=E0(kp):r=Lp;for(let a=0;a!==o;++a)e.setTexture2D(t[a]||r,i[a])}function w5(n,t,e){let s=this.cache,o=t.length,i=x0(e,o);Dn(s,i)||(n.uniform1iv(this.addr,i),Gn(s,i));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||Dp,i[r])}function b5(n,t,e){let s=this.cache,o=t.length,i=x0(e,o);Dn(s,i)||(n.uniform1iv(this.addr,i),Gn(s,i));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=E0(Bp):r=Gp;for(let a=0;a!==o;++a)e.setTextureCube(t[a]||r,i[a])}function v5(n,t,e){let s=this.cache,o=t.length,i=x0(e,o);Dn(s,i)||(n.uniform1iv(this.addr,i),Gn(s,i));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||Np,i[r])}function T5(n){switch(n){case 5126:return i5;case 35664:return r5;case 35665:return a5;case 35666:return l5;case 35674:return c5;case 35675:return h5;case 35676:return f5;case 5124:case 35670:return u5;case 35667:case 35671:return d5;case 35668:case 35672:return p5;case 35669:case 35673:return m5;case 5125:return g5;case 36294:return x5;case 36295:return E5;case 36296:return M5;case 35678:case 36198:case 36298:case 36306:case 35682:return y5;case 35679:case 36299:case 36307:return w5;case 35680:case 36300:case 36308:case 36293:return b5;case 36289:case 36303:case 36311:case 36292:return v5}}function gp(n,t){n.seq.push(t),n.map[t.id]=t}function S5(n,t,e){let s=n.name,o=s.length;for(Cf.lastIndex=0;;){let i=Cf.exec(s),r=Cf.lastIndex,a=i[1],l=i[2]==="]",c=i[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){gp(e,c===void 0?new Pf(a,n,t):new If(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Lf(a),gp(e,f)),e=f}}}function xp(n,t,e){let s=n.createShader(t);return n.shaderSource(s,e),n.compileShader(s),s}function A5(n,t){let e=n.split(`
`),s=[],o=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let r=o;r<i;r++){let a=r+1;s.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return s.join(`
`)}function H5(n){Ye._getMatrix(Ep,Ye.workingColorSpace,n);let t=`mat3( ${Ep.elements.map(e=>e.toFixed(4))} )`;switch(Ye.getTransfer(n)){case oa:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Mp(n,t,e){let s=n.getShaderParameter(t,n.COMPILE_STATUS),i=(n.getShaderInfoLog(t)||"").trim();if(s&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+A5(n.getShaderSource(t),a)}else return i}function C5(n,t){let e=H5(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function P5(n,t){let e=z5[t];return e===void 0?(Se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function I5(){Ye.getLuminanceCoefficients(p0);let n=p0.x.toFixed(4),t=p0.y.toFixed(4),e=p0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L5(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function k5(n){let t=[];for(let e in n){let s=n[e];s!==!1&&t.push("#define "+e+" "+s)}return t.join(`
`)}function B5(n,t){let e={},s=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){let i=n.getActiveAttrib(t,o),r=i.name,a=1;i.type===n.FLOAT_MAT2&&(a=2),i.type===n.FLOAT_MAT3&&(a=3),i.type===n.FLOAT_MAT4&&(a=4),e[r]={type:i.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Va(n){return n!==""}function yp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function kf(n){return n.replace(N5,D5)}function D5(n,t){let e=De[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kf(e)}function bp(n){return n.replace(G5,F5)}function F5(n,t,e,s){let o="";for(let i=parseInt(t);i<parseInt(e);i++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return o}function vp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function U5(n){return O5[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function W5(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":V5[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Y5(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":X5[n.combine]||"ENVMAP_BLENDING_NONE"}function q5(n,t,e,s){let o=n.getContext(),i=e.defines,r=e.vertexShader,a=e.fragmentShader,l=U5(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=W5(e),f=Y5(e),d=L5(e),u=k5(i),p=o.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Va).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Va).join(`
`),m.length>0&&(m+=`
`)):(x=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),m=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ao?"#define TONE_MAPPING":"",e.toneMapping!==ao?De.tonemapping_pars_fragment:"",e.toneMapping!==ao?P5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,C5("linearToOutputTexel",e.outputColorSpace),I5(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),r=kf(r),r=yp(r,e),r=wp(r,e),a=kf(a),a=yp(a,e),a=wp(a,e),r=bp(r),a=bp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+r,w=g+m+a,E=xp(o,o.VERTEX_SHADER,y),b=xp(o,o.FRAGMENT_SHADER,w);o.attachShader(p,E),o.attachShader(p,b),e.index0AttributeName!==void 0?o.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&o.bindAttribLocation(p,0,"position"),o.linkProgram(p);function v(z){if(n.debug.checkShaderErrors){let B=o.getProgramInfoLog(p)||"",G=o.getShaderInfoLog(E)||"",O=o.getShaderInfoLog(b)||"",k=B.trim(),V=G.trim(),J=O.trim(),W=!0,gt=!0;if(o.getProgramParameter(p,o.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,p,E,b);else{let X=Mp(o,E,"vertex"),K=Mp(o,b,"fragment");ze("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(p,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+k+`
`+X+`
`+K)}else k!==""?Se("WebGLProgram: Program Info Log:",k):(V===""||J==="")&&(gt=!1);gt&&(z.diagnostics={runnable:W,programLog:k,vertexShader:{log:V,prefix:x},fragmentShader:{log:J,prefix:m}})}o.deleteShader(E),o.deleteShader(b),M=new br(o,p),T=B5(o,p)}let M;this.getUniforms=function(){return M===void 0&&v(this),M};let T;this.getAttributes=function(){return T===void 0&&v(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=o.getProgramParameter(p,R5)),I},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_5++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=b,this}function $5(n){return n===Zo||n===Fa||n===Oa}function K5(n,t,e,s,o,i){let r=new la,a=new Bf,l=new Set,c=[],h=new Map,f=s.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,T,I,z,B,G){let O=z.fog,k=B.geometry,V=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,J=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,W=t.get(M.envMap||V,J),gt=d[M.type],X=s.precision;M.precision!==null&&(X=s.getMaxPrecision(M.precision),X!==M.precision&&Se("WebGLProgram.getParameters:",M.precision,"not supported, using",X,"instead."));let K=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,lt=K!==void 0?K.length:0,yt=0;k.morphAttributes.position!==void 0&&(yt=1),k.morphAttributes.normal!==void 0&&(yt=2),k.morphAttributes.color!==void 0&&(yt=3);let Yt,nt,j,ct;if(gt){let vt=co[gt];Yt=vt.vertexShader,nt=vt.fragmentShader}else{Yt=M.vertexShader,nt=M.fragmentShader;let vt=a.getVertexShaderStage(M),Me=a.getFragmentShaderStage(M);a.update(M,vt,Me),j=vt.id,ct=Me.id}let xt=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),ot=B.isInstancedMesh===!0,Xt=B.isBatchedMesh===!0,Rt=!!M.map,jt=!!M.matcap,ee=!!W,Z=ee&&W.isPMREMTexture===!0,Tt=!!M.aoMap,St=!!M.lightMap,Ut=!!M.bumpMap&&M.wireframe===!1,Pt=!!M.normalMap,ge=!!M.displacementMap,Zt=!!M.emissiveMap,se=!!M.metalnessMap,ve=!!M.roughnessMap,it=M.anisotropy>0,P=M.clearcoat>0,Dt=M.diffuseRoughness>0,qt=M.dispersion>0,Te=M.retroreflectivity>0,wt=M.iridescence>0,Be=M.sheen>0,dt=M.transmission>0,Y=it&&!!M.anisotropyMap,_=P&&!!M.clearcoatMap,S=P&&!!M.clearcoatNormalMap,U=P&&!!M.clearcoatRoughnessMap,L=Dt&&!!M.diffuseRoughnessMap,ht=wt&&!!M.iridescenceMap,Ct=wt&&!!M.iridescenceThicknessMap,_t=Be&&!!M.sheenColorMap,tt=Be&&!!M.sheenRoughnessMap,ut=!!M.specularMap,At=!!M.specularColorMap,N=!!M.specularIntensityMap,mt=dt&&!!M.transmissionMap,at=dt&&!!M.thicknessMap,Gt=!!M.gradientMap,It=!!M.alphaMap,Ft=M.alphaTest>0,he=!!M.alphaHash,C=!!M.extensions,F=ao;M.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(F=n.toneMapping);let pt=Z?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Lt={shaderID:gt,shaderType:M.type,shaderName:M.name,vertexShader:Yt,fragmentShader:nt,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:ct,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:X,batching:Xt,batchingColor:Xt&&B._colorsTexture!==null,instancing:ot,instancingColor:ot&&B.instanceColor!==null,instancingMorph:ot&&B.morphTexture!==null,outputColorSpace:xt===null?n.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Rt,matcap:jt,envMap:ee,envMapMode:ee&&W.mapping,envMapPMREM:Z,envMapMaxLod:Z?pt.length-1:null,envMapSize:Z?pt[0].width:null,aoMap:Tt,lightMap:St,bumpMap:Ut,normalMap:Pt,displacementMap:ge,emissiveMap:Zt,normalMapObjectSpace:Pt&&M.normalMapType===Ud,normalMapTangentSpace:Pt&&M.normalMapType===f0,packedNormalMap:Pt&&M.normalMapType===f0&&$5(M.normalMap.format),metalnessMap:se,roughnessMap:ve,anisotropy:it,anisotropyMap:Y,clearcoat:P,clearcoatMap:_,clearcoatNormalMap:S,clearcoatRoughnessMap:U,diffuseRoughness:Dt,diffuseRoughnessMap:L,dispersion:qt,retroreflection:Te,iridescence:wt,iridescenceMap:ht,iridescenceThicknessMap:Ct,sheen:Be,sheenColorMap:_t,sheenRoughnessMap:tt,specularMap:ut,specularColorMap:At,specularIntensityMap:N,transmission:dt,transmissionMap:mt,thicknessMap:at,gradientMap:Gt,opaque:M.transparent===!1&&M.blending===Mr&&M.alphaToCoverage===!1,alphaMap:It,alphaTest:Ft,alphaHash:he,combine:M.combine,mapUv:Rt&&u(M.map.channel),aoMapUv:Tt&&u(M.aoMap.channel),lightMapUv:St&&u(M.lightMap.channel),bumpMapUv:Ut&&u(M.bumpMap.channel),normalMapUv:Pt&&u(M.normalMap.channel),displacementMapUv:ge&&u(M.displacementMap.channel),emissiveMapUv:Zt&&u(M.emissiveMap.channel),metalnessMapUv:se&&u(M.metalnessMap.channel),roughnessMapUv:ve&&u(M.roughnessMap.channel),anisotropyMapUv:Y&&u(M.anisotropyMap.channel),clearcoatMapUv:_&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:tt&&u(M.sheenRoughnessMap.channel),specularMapUv:ut&&u(M.specularMap.channel),specularColorMapUv:At&&u(M.specularColorMap.channel),specularIntensityMapUv:N&&u(M.specularIntensityMap.channel),transmissionMapUv:mt&&u(M.transmissionMap.channel),thicknessMapUv:at&&u(M.thicknessMap.channel),alphaMapUv:It&&u(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Pt||it),vertexNormals:!!k.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(Rt||It),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||k.attributes.normal===void 0&&Pt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:yt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:G.filter(vt=>vt.texture!==null).length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:F,decodeVideoTexture:Rt&&M.map.isVideoTexture===!0&&Ye.getTransfer(M.map.colorSpace)===tn,decodeVideoTextureEmissive:Zt&&M.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(M.emissiveMap.colorSpace)===tn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pe,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:C&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(C&&M.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function x(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)T.push(I),T.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(m(T,M),g(T,M),T.push(n.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function m(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapPMREM),M.push(T.envMapMaxLod),M.push(T.envMapSize),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.diffuseRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.numSunLights),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numSunLightShadows),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.numLightProbeGrids),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function g(M,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function y(M){let T=d[M.type],I;if(T){let z=co[T];I=op.clone(z.uniforms)}else I=M.uniforms;return I}function w(M,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new q5(n,T,M,o),c.push(I),h.set(T,I)),I}function E(M){if(--M.usedTimes===0){let T=c.indexOf(M);c[T]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function b(M){a.remove(M)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:b,programs:c,dispose:v}}function Z5(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function s(r){n.delete(r)}function o(r,a,l){n.get(r)[a]=l}function i(){n=new WeakMap}return{has:t,get:e,remove:s,update:o,dispose:i}}function J5(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Tp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Sp(){let n=[],t=0,e=[],s=[],o=[];function i(){t=0,e.length=0,s.length=0,o.length=0}function r(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,x,m,g){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=p,y.materialVariant=r(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,u,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let w=a(d,u,p,x,m,g);p.transmission>0?s.push(w):p.transparent===!0?o.push(w):e.push(w)}function c(d,u,p,x,m,g){let y=a(d,u,p,x,m,g);p.transmission>0?s.unshift(y):p.transparent===!0?o.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||J5),s.length>1&&s.sort(u||Tp),o.length>1&&o.sort(u||Tp)}function f(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:s,transparent:o,init:i,push:l,unshift:c,finish:f,sort:h}}function Q5(){let n=new WeakMap;function t(s,o){let i=n.get(s),r;return i===void 0?(r=new Sp,n.set(s,[r])):o>=i.length?(r=new Sp,i.push(r)):r=i[o],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function tE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new Nt};break;case"SpotLight":e={position:new A,direction:new A,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new A,halfWidth:new A,halfHeight:new A};break}return n[t.id]=e,e}}}function eE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function sE(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function oE(n){let t=new tE,e=eE(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new A);let o=new A,i=new _e,r=new _e;function a(c){let h=0,f=0,d=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,y=0,w=0,E=0,b=0,v=0,M=0,T=0,I=0,z=0;c.sort(sE);for(let G=0,O=c.length;G<O;G++){let k=c[G],V=k.color,J=k.intensity,W=k.distance,gt=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Zo?gt=k.shadow.map.texture:gt=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=V.r*J,f+=V.g*J,d+=V.b*J;else if(k.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(k.sh.coefficients[X],J);z++}else if(k.isSunLight){let X=t.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let K=k.shadow,lt=e.get(k);lt.shadowIntensity=K.intensity,lt.shadowBias=K.bias,lt.shadowNormalBias=K.normalBias,lt.shadowRadius=K.radius,lt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),s.sunShadow[p]=lt,s.sunShadowMap[p]=gt;let yt=K.getViewportCount();for(let Yt=0;Yt<yt;Yt++)s.sunShadowMatrix[x+Yt]=K.getMatrix(Yt),s.sunShadowCascade[x+Yt]=K._cascadeData[Yt];x+=yt,p++}s.sun[u]=X,u++}else if(k.isDirectionalLight){let X=t.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let K=k.shadow,lt=e.get(k);lt.shadowIntensity=K.intensity,lt.shadowBias=K.bias,lt.shadowNormalBias=K.normalBias,lt.shadowRadius=K.radius,lt.shadowMapSize=K.mapSize,s.directionalShadow[m]=lt,s.directionalShadowMap[m]=gt,s.directionalShadowMatrix[m]=k.shadow.matrix,b++}s.directional[m]=X,m++}else if(k.isSpotLight){let X=t.get(k);X.position.setFromMatrixPosition(k.matrixWorld),X.color.copy(V).multiplyScalar(J),X.distance=W,X.coneCos=Math.cos(k.angle),X.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),X.decay=k.decay,s.spot[y]=X;let K=k.shadow;if(k.map&&(s.spotLightMap[T]=k.map,T++,K.updateMatrices(k),k.castShadow&&I++),s.spotLightMatrix[y]=K.matrix,k.castShadow){let lt=e.get(k);lt.shadowIntensity=K.intensity,lt.shadowBias=K.bias,lt.shadowNormalBias=K.normalBias,lt.shadowRadius=K.radius,lt.shadowMapSize=K.mapSize,s.spotShadow[y]=lt,s.spotShadowMap[y]=gt,M++}y++}else if(k.isRectAreaLight){let X=t.get(k);X.color.copy(V).multiplyScalar(J),X.halfWidth.set(k.width*.5,0,0),X.halfHeight.set(0,k.height*.5,0),s.rectArea[w]=X,w++}else if(k.isPointLight){let X=t.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),X.distance=k.distance,X.decay=k.decay,k.castShadow){let K=k.shadow,lt=e.get(k);lt.shadowIntensity=K.intensity,lt.shadowBias=K.bias,lt.shadowNormalBias=K.normalBias,lt.shadowRadius=K.radius,lt.shadowMapSize=K.mapSize,lt.shadowCameraNear=K.camera.near,lt.shadowCameraFar=K.camera.far,s.pointShadow[g]=lt,s.pointShadowMap[g]=gt,s.pointShadowMatrix[g]=k.shadow.matrix,v++}s.point[g]=X,g++}else if(k.isHemisphereLight){let X=t.get(k);X.skyColor.copy(k.color).multiplyScalar(J),X.groundColor.copy(k.groundColor).multiplyScalar(J),s.hemi[E]=X,E++}}w>0&&(n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Jt.LTC_FLOAT_1,s.rectAreaLTC2=Jt.LTC_FLOAT_2):(s.rectAreaLTC1=Jt.LTC_HALF_1,s.rectAreaLTC2=Jt.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=f,s.ambient[2]=d;let B=s.hash;(B.sunLength!==u||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==y||B.rectAreaLength!==w||B.hemiLength!==E||B.numSunShadows!==p||B.numDirectionalShadows!==b||B.numPointShadows!==v||B.numSpotShadows!==M||B.numSpotMaps!==T||B.numLightProbes!==z)&&(s.sun.length=u,s.directional.length=m,s.spot.length=y,s.rectArea.length=w,s.point.length=g,s.hemi.length=E,s.sunShadow.length=p,s.sunShadowMap.length=p,s.sunShadowMatrix.length=x,s.sunShadowCascade.length=x,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.directionalShadowMatrix.length=b,s.pointShadow.length=v,s.pointShadowMap.length=v,s.pointShadowMatrix.length=v,s.spotShadow.length=M,s.spotShadowMap.length=M,s.spotLightMatrix.length=M+T-I,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=z,B.sunLength=u,B.directionalLength=m,B.pointLength=g,B.spotLength=y,B.rectAreaLength=w,B.hemiLength=E,B.numSunShadows=p,B.numDirectionalShadows=b,B.numPointShadows=v,B.numSpotShadows=M,B.numSpotMaps=T,B.numLightProbes=z,s.version=nE++)}function l(c,h){let f=0,d=0,u=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let E=c[y];if(E.isSunLight){let b=s.sun[f];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(g),f++}else if(E.isDirectionalLight){let b=s.directional[d];b.direction.setFromMatrixPosition(E.matrixWorld),o.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(g),d++}else if(E.isSpotLight){let b=s.spot[p];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(E.matrixWorld),o.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let b=s.rectArea[x];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(g),r.identity(),i.copy(E.matrixWorld),i.premultiply(g),r.extractRotation(i),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),x++}else if(E.isPointLight){let b=s.point[u];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(g),u++}else if(E.isHemisphereLight){let b=s.hemi[m];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:s}}function Rp(n){let t=new oE(n),e=[],s=[],o=[];function i(f){h.camera=f,e.length=0,s.length=0,o.length=0}function r(f){f.isLightProbeGrid?o.push(f):e.push(f)}function a(f){s.push(f)}function l(){t.setup(e),o.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:s,lightProbeGridArray:o,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function iE(n){let t=new WeakMap;function e(o,i=0){let r=t.get(o),a;return r===void 0?(a=new Rp(n),t.set(o,[a])):i>=r.length?(a=new Rp(n),r.push(a)):a=r[i],a}function s(){t=new WeakMap}return{get:e,dispose:s}}function hE(n,t,e){let s=new Xo,o=new Mt,i=new Mt,r=new hn,a=new uc,l=new dc,c={},h=e.maxTextureSize,f={[Ko]:Sn,[Sn]:Ko,[Pe]:Pe},d=new cs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:rE,fragmentShader:aE}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new te;p.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new H(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let g=this.type;this.render=function(v,M,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Md&&(Se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ia);let I=n.getRenderTarget(),z=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),G=n.state;G.setBlending(wi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=g!==this.type;O&&M.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=v.length;k<V;k++){let J=v[k],W=J.shadow;if(W===void 0){Se("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);let gt=W.getFrameExtents();o.multiply(gt),i.copy(W.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(i.x=Math.floor(h/gt.x),o.x=i.x*gt.x,W.mapSize.x=i.x),o.y>h&&(i.y=Math.floor(h/gt.y),o.y=i.y*gt.y,W.mapSize.y=i.y));let X=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Er){if(J.isPointLight){Se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new ys(o.x,o.y,{format:Zo,type:Ws,minFilter:as,magFilter:as,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new _o(o.x,o.y,Vs),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=To,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Un,W.map.depthTexture.magFilter=Un}else J.isPointLight?(W.map=new Wa(o.x),W.map.depthTexture=new ma(o.x,Us)):(W.map=new ys(o.x,o.y),W.map.depthTexture=new _o(o.x,o.y,Us)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=To,this.type===Ia?(W.map.depthTexture.compareFunction=X?gf:mf,W.map.depthTexture.minFilter=as,W.map.depthTexture.magFilter=as):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Un,W.map.depthTexture.magFilter=Un);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==o.x||W.map.height!==o.y)&&W.map.setSize(o.x,o.y);let K=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,T);let lt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let yt=0;yt<K;yt++){let Yt=W.getCamera(yt);if(J.isPointLight){let nt=W.camera,j=W.matrix,ct=J.distance||nt.far;ct!==nt.far&&(nt.far=ct,nt.updateProjectionMatrix()),Ua.setFromMatrixPosition(J.matrixWorld),nt.position.copy(Ua),zf.copy(nt.position),zf.add(lE[yt]),nt.up.copy(cE[yt]),nt.lookAt(zf),nt.updateMatrixWorld(),j.makeTranslation(-Ua.x,-Ua.y,-Ua.z),_p.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(_p,nt.coordinateSystem,nt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,yt),n.clear();else{yt===0&&(n.setRenderTarget(W.map),n.clear());let nt=W.getViewport(yt);r.set(i.x*nt.x,i.y*nt.y,i.x*nt.z,i.y*nt.w),G.viewport(r)}s=W.getFrustum(yt),E(M,T,Yt,J,lt,this.type)}W.isPointLightShadow!==!0&&this.type===Er&&y(W,T),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(I,z,B)};function y(v,M){let T=t.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null?v.mapPass=new ys(o.x,o.y,{format:Zo,type:Ws}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(M,null,T,d,x,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(M,null,T,u,x,null)}function w(v,M,T,I){let z=null,B=T.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(B!==void 0)z=B;else if(z=T.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let G=z.uuid,O=M.uuid,k=c[G];k===void 0&&(k={},c[G]=k);let V=k[O];V===void 0&&(V=z.clone(),k[O]=V,M.addEventListener("dispose",b)),z=V}if(z.visible=M.visible,z.wireframe=M.wireframe,I===Er?z.side=M.shadowSide!==null?M.shadowSide:M.side:z.side=M.shadowSide!==null?M.shadowSide:f[M.side],z.alphaMap=M.alphaMap,z.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,z.map=M.map,z.clipShadows=M.clipShadows,z.clippingPlanes=M.clippingPlanes,z.clipIntersection=M.clipIntersection,z.displacementMap=M.displacementMap,z.displacementScale=M.displacementScale,z.displacementBias=M.displacementBias,z.wireframeLinewidth=M.wireframeLinewidth,z.linewidth=M.linewidth,T.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let G=n.properties.get(z);G.light=T}return z}function E(v,M,T,I,z,B){if(v.visible===!1)return;if(v.layers.test(z)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&B===Er)&&(!v.frustumCulled||v.intersectsFrustum(s))){v.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,v.matrixWorld);let k=t.update(v),V=v.material;if(Array.isArray(V)){let J=k.groups;for(let W=0,gt=J.length;W<gt;W++){let X=J[W],K=V[X.materialIndex];if(K&&K.visible){let lt=w(v,K,I,B);v.onBeforeShadow(n,v,M,T,k,lt,X),n.renderBufferDirect(T,null,k,lt,v,X),v.onAfterShadow(n,v,M,T,k,lt,X)}}}else if(V.visible){let J=w(v,V,I,B);v.onBeforeShadow(n,v,M,T,k,J,null),n.renderBufferDirect(T,null,k,J,v,null),v.onAfterShadow(n,v,M,T,k,J,null)}}let O=v.children;for(let k=0,V=O.length;k<V;k++)E(O[k],M,T,I,z,B)}function b(v){v.target.removeEventListener("dispose",b);for(let T in c){let I=c[T],z=v.target.uuid;z in I&&(I[z].dispose(),delete I[z])}}}function fE(n,t){function e(){let N=!1,mt=new hn,at=null,Gt=new hn(0,0,0,0);return{setMask:function(It){at!==It&&!N&&(n.colorMask(It,It,It,It),at=It)},setLocked:function(It){N=It},setClear:function(It,Ft,he,C,F){F===!0&&(It*=C,Ft*=C,he*=C),mt.set(It,Ft,he,C),Gt.equals(mt)===!1&&(n.clearColor(It,Ft,he,C),Gt.copy(mt))},reset:function(){N=!1,at=null,Gt.set(-1,0,0,0)}}}function s(){let N=!1,mt=!1,at=null,Gt=null,It=null;return{setReversed:function(Ft){if(mt!==Ft){let he=t.get("EXT_clip_control");Ft?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),mt=Ft;let C=It;It=null,this.setClear(C)}},getReversed:function(){return mt},setTest:function(Ft){Ft?rt(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(Ft){at!==Ft&&!N&&(n.depthMask(Ft),at=Ft)},setFunc:function(Ft){if(mt&&(Ft=Jd[Ft]),Gt!==Ft){switch(Ft){case Yl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case jl:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case $l:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case ir:n.depthFunc(n.GREATER);break;case Zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Gt=Ft}},setLocked:function(Ft){N=Ft},setClear:function(Ft){It!==Ft&&(It=Ft,mt&&(Ft=1-Ft),n.clearDepth(Ft))},reset:function(){N=!1,at=null,Gt=null,It=null,mt=!1}}}function o(){let N=!1,mt=null,at=null,Gt=null,It=null,Ft=null,he=null,C=null,F=null;return{setTest:function(pt){N||(pt?rt(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(pt){mt!==pt&&!N&&(n.stencilMask(pt),mt=pt)},setFunc:function(pt,Lt,vt){(at!==pt||Gt!==Lt||It!==vt)&&(n.stencilFunc(pt,Lt,vt),at=pt,Gt=Lt,It=vt)},setOp:function(pt,Lt,vt){(Ft!==pt||he!==Lt||C!==vt)&&(n.stencilOp(pt,Lt,vt),Ft=pt,he=Lt,C=vt)},setLocked:function(pt){N=pt},setClear:function(pt){F!==pt&&(n.clearStencil(pt),F=pt)},reset:function(){N=!1,mt=null,at=null,Gt=null,It=null,Ft=null,he=null,C=null,F=null}}}let i=new e,r=new s,a=new o,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,w=null,E=null,b=null,v=null,M=null,T=new Nt(0,0,0),I=0,z=!1,B=null,G=null,O=null,k=null,V=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,gt=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=gt>=1):X.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=gt>=2);let K=null,lt={},yt=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),nt=new hn().fromArray(yt),j=new hn().fromArray(Yt);function ct(N,mt,at,Gt){let It=new Uint8Array(4),Ft=n.createTexture();n.bindTexture(N,Ft),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let he=0;he<at;he++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,Gt,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(mt+he,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return Ft}let xt={};xt[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),xt[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xt[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),r.setFunc(or),Ut(!1),Pt(Yh),rt(n.CULL_FACE),Tt(wi);function rt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function ot(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Xt(N,mt){return d[N]!==mt?(n.bindFramebuffer(N,mt),d[N]=mt,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=mt),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function Rt(N,mt){let at=p,Gt=!1;if(N){at=u.get(mt),at===void 0&&(at=[],u.set(mt,at));let It=N.textures;if(at.length!==It.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Ft=0,he=It.length;Ft<he;Ft++)at[Ft]=n.COLOR_ATTACHMENT0+Ft;at.length=It.length,Gt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,Gt=!0);Gt&&n.drawBuffers(at)}function jt(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let ee={[bi]:n.FUNC_ADD,[wd]:n.FUNC_SUBTRACT,[bd]:n.FUNC_REVERSE_SUBTRACT};ee[vd]=n.MIN,ee[Td]=n.MAX;let Z={[Sd]:n.ZERO,[Rd]:n.ONE,[_d]:n.SRC_COLOR,[$h]:n.SRC_ALPHA,[Id]:n.SRC_ALPHA_SATURATE,[zd]:n.DST_COLOR,[Hd]:n.DST_ALPHA,[Ad]:n.ONE_MINUS_SRC_COLOR,[Kh]:n.ONE_MINUS_SRC_ALPHA,[Pd]:n.ONE_MINUS_DST_COLOR,[Cd]:n.ONE_MINUS_DST_ALPHA,[Ld]:n.CONSTANT_COLOR,[kd]:n.ONE_MINUS_CONSTANT_COLOR,[Bd]:n.CONSTANT_ALPHA,[Nd]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(N,mt,at,Gt,It,Ft,he,C,F,pt){if(N===wi){m===!0&&(ot(n.BLEND),m=!1);return}if(m===!1&&(rt(n.BLEND),m=!0),N!==yd){if(N!==g||pt!==z){if((y!==bi||b!==bi)&&(n.blendEquation(n.FUNC_ADD),y=bi,b=bi),pt)switch(N){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ro:n.blendFunc(n.ONE,n.ONE);break;case qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",N);break}else switch(N){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ro:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",N);break}w=null,E=null,v=null,M=null,T.set(0,0,0),I=0,g=N,z=pt}return}It=It||mt,Ft=Ft||at,he=he||Gt,(mt!==y||It!==b)&&(n.blendEquationSeparate(ee[mt],ee[It]),y=mt,b=It),(at!==w||Gt!==E||Ft!==v||he!==M)&&(n.blendFuncSeparate(Z[at],Z[Gt],Z[Ft],Z[he]),w=at,E=Gt,v=Ft,M=he),(C.equals(T)===!1||F!==I)&&(n.blendColor(C.r,C.g,C.b,F),T.copy(C),I=F),g=N,z=!1}function St(N,mt){N.side===Pe?ot(n.CULL_FACE):rt(n.CULL_FACE);let at=N.side===Sn;mt&&(at=!at),Ut(at),N.blending===Mr&&N.transparent===!1?Tt(wi):Tt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),i.setMask(N.colorWrite);let Gt=N.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Zt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(N){B!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),B=N)}function Pt(N){N!==xd?(rt(n.CULL_FACE),N!==G&&(N===Yh?n.cullFace(n.BACK):N===Ed?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),G=N}function ge(N){N!==O&&(W&&n.lineWidth(N),O=N)}function Zt(N,mt,at){N?(rt(n.POLYGON_OFFSET_FILL),(k!==mt||V!==at)&&(k=mt,V=at,r.getReversed()&&(mt=-mt,at=-at),n.polygonOffset(mt,at))):ot(n.POLYGON_OFFSET_FILL)}function se(N){N?rt(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function ve(N){N===void 0&&(N=n.TEXTURE0+J-1),K!==N&&(n.activeTexture(N),K=N)}function it(N,mt,at){at===void 0&&(K===null?at=n.TEXTURE0+J-1:at=K);let Gt=lt[at];Gt===void 0&&(Gt={type:void 0,texture:void 0},lt[at]=Gt),(Gt.type!==N||Gt.texture!==mt)&&(K!==at&&(n.activeTexture(at),K=at),n.bindTexture(N,mt||xt[N]),Gt.type=N,Gt.texture=mt)}function P(){let N=lt[K];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function qt(){try{n.compressedTexImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function Te(){try{n.texSubImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function wt(){try{n.texSubImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function Be(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function dt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function Y(){try{n.texStorage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function _(){try{n.texStorage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function S(){try{n.texImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function U(){try{n.texImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function L(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function ht(N,mt){f[N]!==mt&&(n.pixelStorei(N,mt),f[N]=mt)}function Ct(N){nt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),nt.copy(N))}function _t(N){j.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),j.copy(N))}function tt(N,mt){let at=c.get(mt);at===void 0&&(at=new WeakMap,c.set(mt,at));let Gt=at.get(N);Gt===void 0&&(Gt=n.getUniformBlockIndex(mt,N.name),n.uniformBlockBinding(mt,Gt,Gt),at.set(N,Gt))}function ut(N,mt,at){let It=c.get(mt).get(N);l[It]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,It,at),l[It]=at)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,lt={},d={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,w=null,E=null,b=null,v=null,M=null,T=new Nt(0,0,0),I=0,z=!1,B=null,G=null,O=null,k=null,V=null,nt.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:rt,disable:ot,bindFramebuffer:Xt,drawBuffers:Rt,useProgram:jt,setBlending:Tt,setMaterial:St,setFlipSided:Ut,setCullFace:Pt,setLineWidth:ge,setPolygonOffset:Zt,setScissorTest:se,activeTexture:ve,bindTexture:it,unbindTexture:P,compressedTexImage2D:Dt,compressedTexImage3D:qt,texImage2D:S,texImage3D:U,pixelStorei:ht,getParameter:L,updateUBOMapping:tt,uniformBlockBinding:ut,texStorage2D:Y,texStorage3D:_,texSubImage2D:Te,texSubImage3D:wt,compressedTexSubImage2D:Be,compressedTexSubImage3D:dt,scissor:Ct,viewport:_t,reset:At}}function uE(n,t,e,s,o,i,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,x=new FinalizationRegistry(_=>p.delete(_)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(_,S){return m?new OffscreenCanvas(_,S):ia("canvas")}function y(_,S,U){let L=1,ht=Y(_);if((ht.width>U||ht.height>U)&&(L=U/Math.max(ht.width,ht.height)),L<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let Ct=Math.floor(L*ht.width),_t=Math.floor(L*ht.height);d===void 0&&(d=g(Ct,_t));let tt=S?g(Ct,_t):d;return tt.width=Ct,tt.height=_t,tt.getContext("2d").drawImage(_,0,0,Ct,_t),Se("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Ct+"x"+_t+")."),tt}else return"data"in _&&Se("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),_;return _}function w(_){return _.generateMipmaps}function E(_){n.generateMipmap(_)}function b(_){return _.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?n.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(_,S,U,L,ht,Ct=!1){if(_!==null){if(n[_]!==void 0)return n[_];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let _t;L&&(_t=t.get("EXT_texture_norm16"),_t||Se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=S;if(S===n.RED&&(U===n.FLOAT&&(tt=n.R32F),U===n.HALF_FLOAT&&(tt=n.R16F),U===n.UNSIGNED_BYTE&&(tt=n.R8),U===n.UNSIGNED_SHORT&&_t&&(tt=_t.R16_EXT),U===n.SHORT&&_t&&(tt=_t.R16_SNORM_EXT)),S===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(tt=n.R8UI),U===n.UNSIGNED_SHORT&&(tt=n.R16UI),U===n.UNSIGNED_INT&&(tt=n.R32UI),U===n.BYTE&&(tt=n.R8I),U===n.SHORT&&(tt=n.R16I),U===n.INT&&(tt=n.R32I)),S===n.RG&&(U===n.FLOAT&&(tt=n.RG32F),U===n.HALF_FLOAT&&(tt=n.RG16F),U===n.UNSIGNED_BYTE&&(tt=n.RG8),U===n.UNSIGNED_SHORT&&_t&&(tt=_t.RG16_EXT),U===n.SHORT&&_t&&(tt=_t.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(tt=n.RG8UI),U===n.UNSIGNED_SHORT&&(tt=n.RG16UI),U===n.UNSIGNED_INT&&(tt=n.RG32UI),U===n.BYTE&&(tt=n.RG8I),U===n.SHORT&&(tt=n.RG16I),U===n.INT&&(tt=n.RG32I)),S===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),U===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),U===n.UNSIGNED_INT&&(tt=n.RGB32UI),U===n.BYTE&&(tt=n.RGB8I),U===n.SHORT&&(tt=n.RGB16I),U===n.INT&&(tt=n.RGB32I)),S===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),U===n.UNSIGNED_INT&&(tt=n.RGBA32UI),U===n.BYTE&&(tt=n.RGBA8I),U===n.SHORT&&(tt=n.RGBA16I),U===n.INT&&(tt=n.RGBA32I)),S===n.RGB&&(U===n.UNSIGNED_SHORT&&_t&&(tt=_t.RGB16_EXT),U===n.SHORT&&_t&&(tt=_t.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),S===n.RGBA){let ut=Ct?oa:Ye.getTransfer(ht);U===n.FLOAT&&(tt=n.RGBA32F),U===n.HALF_FLOAT&&(tt=n.RGBA16F),U===n.UNSIGNED_BYTE&&(tt=ut===tn?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&_t&&(tt=_t.RGBA16_EXT),U===n.SHORT&&_t&&(tt=_t.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function M(_,S){let U;return _?S===null||S===Us||S===Ti?U=n.DEPTH24_STENCIL8:S===Vs?U=n.DEPTH32F_STENCIL8:S===wr&&(U=n.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Us||S===Ti?U=n.DEPTH_COMPONENT24:S===Vs?U=n.DEPTH_COMPONENT32F:S===wr&&(U=n.DEPTH_COMPONENT16),U}function T(_,S){return w(_)===!0||_.isFramebufferTexture&&_.minFilter!==Un&&_.minFilter!==as?Math.log2(Math.max(S.width,S.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?S.mipmaps.length:1}function I(_){let S=new WeakRef(_);s.get(_).__ref=S,p.add(S),x.register(_,S,S)}function z(_){let S=s.get(_).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function B(_){O(_.target)}function G(_){k(_.target)}function O(_){_.removeEventListener("dispose",B),z(_),J(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&f.delete(_)}function k(_){_.removeEventListener("dispose",G),z(_),gt(_)}function V(){for(let _ of p){let S=_.deref();S!==void 0&&(S.isRenderTarget===!0?k(S):O(S))}p.clear(),f.clear()}function J(_){let S=s.get(_);if(S.__webglInit===void 0)return;let U=_.source,L=u.get(U);if(L){let ht=L[S.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&W(_),Object.keys(L).length===0&&u.delete(U)}s.remove(_)}function W(_){let S=s.get(_);n.deleteTexture(S.__webglTexture);let U=_.source,L=u.get(U);delete L[S.__cacheKey],r.memory.textures--}function gt(_){let S=s.get(_);S.__depthDisposeCallback&&S.__depthDisposeCallback();let U=_.depthTexture;if(U&&U.renderTarget===_&&O(U),_.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(S.__webglFramebuffer[ht]))for(let Ct=0;Ct<S.__webglFramebuffer[ht].length;Ct++)n.deleteFramebuffer(S.__webglFramebuffer[ht][Ct]);else n.deleteFramebuffer(S.__webglFramebuffer[ht]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ht])}else{if(Array.isArray(S.__webglFramebuffer))for(let ht=0;ht<S.__webglFramebuffer.length;ht++)n.deleteFramebuffer(S.__webglFramebuffer[ht]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ht=0;ht<S.__webglColorRenderbuffer.length;ht++)S.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ht]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let L=_.textures;for(let ht=0,Ct=L.length;ht<Ct;ht++){let _t=s.get(L[ht]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),r.memory.textures--),s.remove(L[ht])}s.remove(_)}let X=0;function K(){X=0}function lt(){return X}function yt(_){X=_}function Yt(){let _=X;return _>=o.maxTextures&&Se("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+o.maxTextures),X+=1,_}function nt(_){let S=[];return S.push(_.wrapS),S.push(_.wrapT),S.push(_.wrapR||0),S.push(_.magFilter),S.push(_.minFilter),S.push(_.anisotropy),S.push(_.internalFormat),S.push(_.format),S.push(_.type),S.push(_.generateMipmaps),S.push(_.mipmapsAutoUpdate),S.push(_.premultiplyAlpha),S.push(_.flipY),S.push(_.unpackAlignment),S.push(_.colorSpace),S.join()}function j(_,S){let U=s.get(_);if(_.isVideoTexture&&Be(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&U.__version!==_.version){let L=_.image;if(L===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{St(U,_,S);return}}else _.isExternalTexture&&(U.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+S)}function ct(_,S){let U=s.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&U.__version!==_.version){St(U,_,S);return}else _.isExternalTexture&&(U.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+S)}function xt(_,S){let U=s.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&U.__version!==_.version){St(U,_,S);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+S)}function rt(_,S){let U=s.get(_);if(_.version>0&&U.__version!==_.version){Ut(U,_,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+S)}let ot={[Fe]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[Jl]:n.MIRRORED_REPEAT},Xt={[Un]:n.NEAREST,[Fd]:n.NEAREST_MIPMAP_NEAREST,[ka]:n.NEAREST_MIPMAP_LINEAR,[as]:n.LINEAR,[_c]:n.LINEAR_MIPMAP_NEAREST,[Ho]:n.LINEAR_MIPMAP_LINEAR},Rt={[Wd]:n.NEVER,[xf]:n.ALWAYS,[Xd]:n.LESS,[mf]:n.LEQUAL,[Yd]:n.EQUAL,[gf]:n.GEQUAL,[qd]:n.GREATER,[jd]:n.NOTEQUAL};function jt(_,S){if(S.type===Vs&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===as||S.magFilter===_c||S.magFilter===ka||S.magFilter===Ho||S.minFilter===as||S.minFilter===_c||S.minFilter===ka||S.minFilter===Ho)&&Se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(_,n.TEXTURE_WRAP_S,ot[S.wrapS]),n.texParameteri(_,n.TEXTURE_WRAP_T,ot[S.wrapT]),(_===n.TEXTURE_3D||_===n.TEXTURE_2D_ARRAY)&&n.texParameteri(_,n.TEXTURE_WRAP_R,ot[S.wrapR]),n.texParameteri(_,n.TEXTURE_MAG_FILTER,Xt[S.magFilter]),n.texParameteri(_,n.TEXTURE_MIN_FILTER,Xt[S.minFilter]),S.compareFunction&&(n.texParameteri(_,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(_,n.TEXTURE_COMPARE_FUNC,Rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Un||S.minFilter!==ka&&S.minFilter!==Ho||S.type===Vs&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||s.get(S).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");n.texParameterf(_,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,o.getMaxAnisotropy())),s.get(S).__currentAnisotropy=S.anisotropy}}}function ee(_,S){let U=!1;_.__webglInit===void 0&&(_.__webglInit=!0,S.addEventListener("dispose",B),I(S));let L=S.source,ht=u.get(L);ht===void 0&&(ht={},u.set(L,ht));let Ct=nt(S);if(Ct!==_.__cacheKey){ht[Ct]===void 0&&(ht[Ct]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,U=!0),ht[Ct].usedTimes++;let _t=ht[_.__cacheKey];_t!==void 0&&(ht[_.__cacheKey].usedTimes--,_t.usedTimes===0&&W(S)),_.__cacheKey=Ct,_.__webglTexture=ht[Ct].texture}return U}function Z(_,S,U){return Math.floor(Math.floor(_/U)/S)}function Tt(_,S,U,L){let Ct=_.updateRanges;if(Ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,U,L,S.data);else{Ct.sort((N,mt)=>N.start-mt.start);let _t=0;for(let N=1;N<Ct.length;N++){let mt=Ct[_t],at=Ct[N],Gt=mt.start+mt.count,It=Z(at.start,S.width,4),Ft=Z(mt.start,S.width,4);at.start<=Gt+1&&It===Ft&&Z(at.start+at.count-1,S.width,4)===It?mt.count=Math.max(mt.count,at.start+at.count-mt.start):(++_t,Ct[_t]=at)}Ct.length=_t+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),ut=e.getParameter(n.UNPACK_SKIP_PIXELS),At=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let N=0,mt=Ct.length;N<mt;N++){let at=Ct[N],Gt=Math.floor(at.start/4),It=Math.ceil(at.count/4),Ft=Gt%S.width,he=Math.floor(Gt/S.width),C=It,F=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,he),e.texSubImage2D(n.TEXTURE_2D,0,Ft,he,C,F,U,L,S.data)}_.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function St(_,S,U){let L=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(L=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(L=n.TEXTURE_3D);let ht=ee(_,S),Ct=S.source;e.bindTexture(L,_.__webglTexture,n.TEXTURE0+U);let _t=s.get(Ct);if(Ct.version!==_t.__version||ht===!0){if(e.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let F=Ye.getPrimaries(Ye.workingColorSpace),pt=S.colorSpace===zo?null:Ye.getPrimaries(S.colorSpace),Lt=S.colorSpace===zo||F===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let ut=y(S.image,!1,o.maxTextureSize);ut=dt(S,ut);let At=i.convert(S.format,S.colorSpace),N=i.convert(S.type),mt=v(S.internalFormat,At,N,S.normalized,S.colorSpace,S.isVideoTexture);jt(L,S);let at,Gt=S.mipmaps,It=S.isVideoTexture!==!0,Ft=_t.__version===void 0||ht===!0,he=Ct.dataReady,C=T(S,ut);if(S.isDepthTexture)mt=M(S.format===Co,S.type),Ft&&(It?e.texStorage2D(n.TEXTURE_2D,1,mt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,mt,ut.width,ut.height,0,At,N,null));else if(S.isDataTexture)if(Gt.length>0){It&&Ft&&e.texStorage2D(n.TEXTURE_2D,C,mt,Gt[0].width,Gt[0].height);for(let F=0,pt=Gt.length;F<pt;F++)at=Gt[F],It?he&&e.texSubImage2D(n.TEXTURE_2D,F,0,0,at.width,at.height,At,N,at.data):e.texImage2D(n.TEXTURE_2D,F,mt,at.width,at.height,0,At,N,at.data);S.generateMipmaps=!1}else It?(Ft&&e.texStorage2D(n.TEXTURE_2D,C,mt,ut.width,ut.height),he&&Tt(S,ut,At,N)):e.texImage2D(n.TEXTURE_2D,0,mt,ut.width,ut.height,0,At,N,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){It&&Ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,C,mt,Gt[0].width,Gt[0].height,ut.depth);for(let F=0,pt=Gt.length;F<pt;F++)if(at=Gt[F],S.format!==Xs)if(At!==null)if(It){if(he)if(S.layerUpdates.size>0){let Lt=Af(at.width,at.height,S.format,S.type);for(let vt of S.layerUpdates){let Me=at.data.subarray(vt*Lt/at.data.BYTES_PER_ELEMENT,(vt+1)*Lt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,vt,at.width,at.height,1,At,Me)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,0,at.width,at.height,ut.depth,At,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,F,mt,at.width,at.height,ut.depth,0,at.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?he&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,0,at.width,at.height,ut.depth,At,N,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,F,mt,at.width,at.height,ut.depth,0,At,N,at.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{It&&Ft&&e.texStorage2D(n.TEXTURE_2D,C,mt,Gt[0].width,Gt[0].height);for(let F=0,pt=Gt.length;F<pt;F++)at=Gt[F],S.format!==Xs?At!==null?It?he&&e.compressedTexSubImage2D(n.TEXTURE_2D,F,0,0,at.width,at.height,At,at.data):e.compressedTexImage2D(n.TEXTURE_2D,F,mt,at.width,at.height,0,at.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?he&&e.texSubImage2D(n.TEXTURE_2D,F,0,0,at.width,at.height,At,N,at.data):e.texImage2D(n.TEXTURE_2D,F,mt,at.width,at.height,0,At,N,at.data)}else if(S.isDataArrayTexture)if(It){if(Ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,C,mt,ut.width,ut.height,ut.depth),he)if(S.layerUpdates.size>0){let F=Af(ut.width,ut.height,S.format,S.type);for(let pt of S.layerUpdates){let Lt=ut.data.subarray(pt*F/ut.data.BYTES_PER_ELEMENT,(pt+1)*F/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,ut.width,ut.height,1,At,N,Lt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,At,N,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,mt,ut.width,ut.height,ut.depth,0,At,N,ut.data);else if(S.isData3DTexture)It?(Ft&&e.texStorage3D(n.TEXTURE_3D,C,mt,ut.width,ut.height,ut.depth),he&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,At,N,ut.data)):e.texImage3D(n.TEXTURE_3D,0,mt,ut.width,ut.height,ut.depth,0,At,N,ut.data);else if(S.isFramebufferTexture){if(Ft)if(It)e.texStorage2D(n.TEXTURE_2D,C,mt,ut.width,ut.height);else{let F=ut.width,pt=ut.height;for(let Lt=0;Lt<C;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,mt,F,pt,0,At,N,null),F>>=1,pt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let F=n.canvas;if(F.hasAttribute("layoutsubtree")||F.setAttribute("layoutsubtree","true"),ut.parentNode!==F){F.appendChild(ut),f.add(S),F.onpaint=pt=>{let Lt=pt.changedElements;for(let vt of f)Lt.includes(vt.image)&&(vt.needsUpdate=!0)},F.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ut);else{let Lt=n.RGBA,vt=n.RGBA,Me=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Lt,vt,Me,ut)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Gt.length>0){if(It&&Ft){let F=Y(Gt[0]);e.texStorage2D(n.TEXTURE_2D,C,mt,F.width,F.height)}for(let F=0,pt=Gt.length;F<pt;F++)at=Gt[F],It?he&&e.texSubImage2D(n.TEXTURE_2D,F,0,0,At,N,at):e.texImage2D(n.TEXTURE_2D,F,mt,At,N,at);S.generateMipmaps=!1}else if(It){if(Ft){let F=Y(ut);e.texStorage2D(n.TEXTURE_2D,C,mt,F.width,F.height)}he&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,N,ut)}else e.texImage2D(n.TEXTURE_2D,0,mt,At,N,ut);w(S)&&S.mipmapsAutoUpdate===!0&&E(L),_t.__version=Ct.version,S.onUpdate&&S.onUpdate(S)}_.__version=S.version}function Ut(_,S,U){if(S.image.length!==6)return;let L=ee(_,S),ht=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,_.__webglTexture,n.TEXTURE0+U);let Ct=s.get(ht);if(ht.version!==Ct.__version||L===!0){e.activeTexture(n.TEXTURE0+U);let _t=Ye.getPrimaries(Ye.workingColorSpace),tt=S.colorSpace===zo?null:Ye.getPrimaries(S.colorSpace),ut=S.colorSpace===zo||_t===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let At=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,mt=[];for(let vt=0;vt<6;vt++)!At&&!N?mt[vt]=y(S.image[vt],!0,o.maxCubemapSize):mt[vt]=N?S.image[vt].image:S.image[vt],mt[vt]=dt(S,mt[vt]);let at=mt[0],Gt=i.convert(S.format,S.colorSpace),It=i.convert(S.type),Ft=v(S.internalFormat,Gt,It,S.normalized,S.colorSpace),he=S.isVideoTexture!==!0,C=Ct.__version===void 0||L===!0,F=ht.dataReady,pt=T(S,at);jt(n.TEXTURE_CUBE_MAP,S);let Lt;if(S.isDepthTexture){if(Ft=M(S.format===Co,S.type),C)if(he)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ft,at.width,at.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Ft,at.width,at.height,0,Gt,It,null)}else if(At){he&&C&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Ft,at.width,at.height);for(let vt=0;vt<6;vt++){Lt=mt[vt].mipmaps;for(let Me=0;Me<Lt.length;Me++){let Oe=Lt[Me];S.format!==Xs?Gt!==null?he?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Me,0,0,Oe.width,Oe.height,Gt,Oe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Me,Ft,Oe.width,Oe.height,0,Oe.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Me,0,0,Oe.width,Oe.height,Gt,It,Oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Me,Ft,Oe.width,Oe.height,0,Gt,It,Oe.data)}}}else{if(Lt=S.mipmaps,he&&C){Lt.length>0&&pt++;let vt=Y(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Ft,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(N){he?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,mt[vt].width,mt[vt].height,Gt,It,mt[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Ft,mt[vt].width,mt[vt].height,0,Gt,It,mt[vt].data);for(let Me=0;Me<Lt.length;Me++){let Tn=Lt[Me].image[vt].image;he?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Me+1,0,0,Tn.width,Tn.height,Gt,It,Tn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Me+1,Ft,Tn.width,Tn.height,0,Gt,It,Tn.data)}}else{he?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Gt,It,mt[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Ft,Gt,It,mt[vt]);for(let Me=0;Me<Lt.length;Me++){let Oe=Lt[Me];he?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Me+1,0,0,Gt,It,Oe.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Me+1,Ft,Gt,It,Oe.image[vt])}}}w(S)&&S.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),Ct.__version=ht.version,S.onUpdate&&S.onUpdate(S)}_.__version=S.version}function Pt(_,S,U,L,ht,Ct){let _t=i.convert(U.format,U.colorSpace),tt=i.convert(U.type),ut=v(U.internalFormat,_t,tt,U.normalized,U.colorSpace),At=s.get(S),N=s.get(U);if(N.__renderTarget=S,!At.__hasExternalTextures){let mt=Math.max(1,S.width>>Ct),at=Math.max(1,S.height>>Ct);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,Ct,ut,mt,at,S.depth,0,_t,tt,null):e.texImage2D(ht,Ct,ut,mt,at,0,_t,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,_),wt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,L,ht,N.__webglTexture,0,Te(S)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,L,ht,N.__webglTexture,Ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(_,S,U){if(n.bindRenderbuffer(n.RENDERBUFFER,_),S.depthBuffer){let L=S.depthTexture,ht=L&&L.isDepthTexture?L.type:null,Ct=M(S.stencilBuffer,ht),_t=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;wt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(S),Ct,S.width,S.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(S),Ct,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,_)}else{let L=S.textures;for(let ht=0;ht<L.length;ht++){let Ct=L[ht],_t=i.convert(Ct.format,Ct.colorSpace),tt=i.convert(Ct.type),ut=v(Ct.internalFormat,_t,tt,Ct.normalized,Ct.colorSpace);wt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(S),ut,S.width,S.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(S),ut,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ut,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(_,S,U){let L=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,_),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=s.get(S.depthTexture);ht.__renderTarget=S;let Ct=L?S.depthTexture.image[0]:S.depthTexture.image;(!ht.__webglTexture||Ct.width!==S.width||Ct.height!==S.height)&&(Ct.width=S.width,Ct.height=S.height,S.depthTexture.needsUpdate=!0),L?rt(S.depthTexture,0):j(S.depthTexture,0);let _t=ht.__webglTexture,tt=Te(S),ut=L?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,At=S.depthTexture.format===Co?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===To)wt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,ut,_t,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,At,ut,_t,0);else if(S.depthTexture.format===Co)wt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,ut,_t,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,At,ut,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(_){let S=s.get(_),U=_.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==_.depthTexture){let L=_.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),L){let ht=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,L.removeEventListener("dispose",ht)};L.addEventListener("dispose",ht),S.__depthDisposeCallback=ht}S.__boundDepthTexture=L}if(_.depthTexture&&!S.__autoAllocateDepthBuffer)if(U)for(let L=0;L<6;L++)Zt(S.__webglFramebuffer[L],_,L);else _.texture.mipmaps.length>0?Zt(S.__webglFramebuffer[0],_,0):Zt(S.__webglFramebuffer,_,0);else if(U){S.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[L]),S.__webglDepthbuffer[L]===void 0)S.__webglDepthbuffer[L]=n.createRenderbuffer(),ge(S.__webglDepthbuffer[L],_,!1);else{let ht=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer[L];n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Ct)}}else if(_.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ge(S.__webglDepthbuffer,_,!1);else{let ht=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(_,S,U){let L=s.get(_);S!==void 0&&Pt(L.__webglFramebuffer,_,_.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&se(_)}function it(_){let S=_.texture,U=s.get(_),L=s.get(S);_.addEventListener("dispose",G),I(_);let ht=_.textures,Ct=_.isWebGLCubeRenderTarget===!0,_t=ht.length>1;if(_t||(L.__webglTexture===void 0&&(L.__webglTexture=n.createTexture()),L.__version=S.version,r.memory.textures++),Ct){U.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0){U.__webglFramebuffer[tt]=[];for(let ut=0;ut<S.mipmaps.length;ut++)U.__webglFramebuffer[tt][ut]=n.createFramebuffer()}else U.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(S.mipmaps.length>0){U.__webglFramebuffer=[];for(let tt=0;tt<S.mipmaps.length;tt++)U.__webglFramebuffer[tt]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(_t)for(let tt=0,ut=ht.length;tt<ut;tt++){let At=s.get(ht[tt]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),r.memory.textures++)}if(_.samples>0&&wt(_)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let tt=0;tt<ht.length;tt++){let ut=ht[tt];U.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[tt]);let At=i.convert(ut.format,ut.colorSpace),N=i.convert(ut.type),mt=v(ut.internalFormat,At,N,ut.normalized,ut.colorSpace,_.isXRRenderTarget===!0),at=Te(_);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,mt,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,U.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),_.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(U.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture),jt(n.TEXTURE_CUBE_MAP,S);for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)Pt(U.__webglFramebuffer[tt][ut],_,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut);else Pt(U.__webglFramebuffer[tt],_,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);w(S)?E(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let tt=0,ut=ht.length;tt<ut;tt++){let At=ht[tt],N=s.get(At),mt=n.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(mt=_.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,N.__webglTexture),jt(mt,At),Pt(U.__webglFramebuffer,_,At,n.COLOR_ATTACHMENT0+tt,mt,0),w(At)&&E(mt)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(tt=_.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,L.__webglTexture),jt(tt,S),S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)Pt(U.__webglFramebuffer[ut],_,S,n.COLOR_ATTACHMENT0,tt,ut);else Pt(U.__webglFramebuffer,_,S,n.COLOR_ATTACHMENT0,tt,0);w(S)?E(tt):S.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}_.depthBuffer&&se(_)}function P(_){let S=_.textures;for(let U=0,L=S.length;U<L;U++){let ht=S[U];if(w(ht)&&ht.mipmapsAutoUpdate===!0){let Ct=b(_),_t=s.get(ht).__webglTexture;e.bindTexture(Ct,_t),E(Ct),e.unbindTexture()}}}let Dt=[];function qt(_){if(_.samples>0){if(wt(_)===!1){let S=_.textures,U=_.width,L=_.height,ht=n.COLOR_BUFFER_BIT,Ct=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=s.get(_),tt=S.length>1;if(tt)for(let At=0;At<S.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let At=0;At<S.length;At++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[At]);let N=s.get(S[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,U,L,0,0,U,L,ht,n.NEAREST),l===!0&&(Dt.length=0,Dt.push(n.COLOR_ATTACHMENT0+At),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Dt.push(Ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let At=0;At<S.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,_t.__webglColorRenderbuffer[At]);let N=s.get(S[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&l){let S=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Te(_){return Math.min(o.maxSamples,_.samples)}function wt(_){let S=s.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Be(_){let S=r.render.frame;h.get(_)!==S&&(h.set(_,S),_.update())}function dt(_,S){let U=_.colorSpace,L=_.format,ht=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||U!==sa&&U!==zo&&(Ye.getTransfer(U)===tn?(L!==Xs||ht!==gs)&&Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",U)),S}function Y(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=K,this.getTextureUnits=lt,this.setTextureUnits=yt,this.setTexture2D=j,this.setTexture2DArray=ct,this.setTexture3D=xt,this.setTextureCube=rt,this.rebindTextures=ve,this.setupRenderTarget=it,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=wt,this.dispose=V}function dE(n,t){function e(s,o=zo){let i,r=Ye.getTransfer(o);if(s===gs)return n.UNSIGNED_BYTE;if(s===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Cc)return n.UNSIGNED_SHORT_5_5_5_1;if(s===lf)return n.UNSIGNED_INT_5_9_9_9_REV;if(s===cf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(s===rf)return n.BYTE;if(s===af)return n.SHORT;if(s===wr)return n.UNSIGNED_SHORT;if(s===Ac)return n.INT;if(s===Us)return n.UNSIGNED_INT;if(s===Vs)return n.FLOAT;if(s===Ws)return n.HALF_FLOAT;if(s===hf)return n.ALPHA;if(s===ff)return n.RGB;if(s===Xs)return n.RGBA;if(s===To)return n.DEPTH_COMPONENT;if(s===Co)return n.DEPTH_STENCIL;if(s===uf)return n.RED;if(s===zc)return n.RED_INTEGER;if(s===Zo)return n.RG;if(s===Pc)return n.RG_INTEGER;if(s===Ic)return n.RGBA_INTEGER;if(s===Ba||s===Na||s===Da||s===Ga)if(r===tn)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(s===Ba)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Na)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Da)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ga)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(s===Ba)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Na)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Da)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ga)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Lc||s===kc||s===Bc||s===Nc)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(s===Lc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===kc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Bc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Nc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Dc||s===Gc||s===Fc||s===Oc||s===Uc||s===Fa||s===Vc)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(s===Dc||s===Gc)return r===tn?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(s===Fc)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(s===Oc)return i.COMPRESSED_R11_EAC;if(s===Uc)return i.COMPRESSED_SIGNED_R11_EAC;if(s===Fa)return i.COMPRESSED_RG11_EAC;if(s===Vc)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Wc||s===Xc||s===Yc||s===qc||s===jc||s===$c||s===Kc||s===Zc||s===Jc||s===Qc||s===t0||s===e0||s===n0||s===s0)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(s===Wc)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Xc)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Yc)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===qc)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===jc)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===$c)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Kc)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Zc)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Jc)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Qc)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===t0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===e0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===n0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===s0)return r===tn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===o0||s===i0||s===r0)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(s===o0)return r===tn?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===i0)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===r0)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===a0||s===l0||s===Oa||s===c0)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(s===a0)return i.COMPRESSED_RED_RGTC1_EXT;if(s===l0)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Oa)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===c0)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ti?n.UNSIGNED_INT_24_8:n[s]!==void 0?n[s]:null}return{convert:e}}function xE(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function s(m,g){g.color.getRGB(m.fogColor.value,Sf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function o(m,g,y,w,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?i(m,g):g.isMeshLambertMaterial?(i(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(i(m,g),f(m,g)):g.isMeshPhongMaterial?(i(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(i(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,E)):g.isMeshMatcapMaterial?(i(m,g),p(m,g)):g.isMeshDepthMaterial?i(m,g):g.isMeshDistanceMaterial?(i(m,g),x(m,g)):g.isMeshNormalMaterial?i(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function i(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,E=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(gE.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function EE(n,t,e,s){let o={},i={};function r(y,w){let E=w.program;s.uniformBlockBinding(y,E,o[y.id])}function a(y,w){let E=o[y.id];E===void 0&&(p(y),E=l(y),o[y.id]=E,y.addEventListener("dispose",m));let b=w.program;s.updateUBOMapping(y,b);let v=t.render.frame;i[y.id]!==v&&(c(y),i[y.id]=v)}function l(y){let w=n.createBuffer(),E=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=o[y.id],E=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let v=0,M=E.length;v<M;v++){let T=E[v];if(Array.isArray(T))for(let I=0,z=T.length;I<z;I++)h(T[I],v,I,b);else h(T,v,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,w,E,b){if(d(y,w,E,b)===!0){let v=y.__offset,M=y.value;if(Array.isArray(M)){let T=0;for(let I=0;I<M.length;I++){let z=M[I],B=x(z,!0);f(z,y.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function f(y,w,E){typeof y=="number"||typeof y=="boolean"?w[E]=y:y.isMatrix3?(w[E]=y.elements[0],w[E+1]=y.elements[1],w[E+2]=y.elements[2],w[E+3]=0,w[E+4]=y.elements[3],w[E+5]=y.elements[4],w[E+6]=y.elements[5],w[E+7]=0,w[E+8]=y.elements[6],w[E+9]=y.elements[7],w[E+10]=y.elements[8],w[E+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-E),E):y.toArray(w,E)}function d(y,w,E,b){let v=y.value,M=w+"_"+E;if(Array.isArray(v)){b[M]===void 0&&(b[M]=[]);let T=b[M],I=!1;for(let z=0;z<v.length;z++)u(v[z],T,z)===!0&&(I=!0);return I}return u(v,b,M)}function u(y,w,E){if(w[E]===void 0)return typeof y=="number"||typeof y=="boolean"?w[E]=y:ArrayBuffer.isView(y)?w[E]=y.slice():w[E]=y.clone(),!0;{let b=w[E];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return w[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let w=y.uniforms,E=0,b=16;for(let M=0,T=w.length;M<T;M++){let I=Array.isArray(w[M])?w[M]:[w[M]];for(let z=0,B=I.length;z<B;z++){let G=I[z],O=Array.isArray(G.value)?G.value:[G.value],k=Array.isArray(w[M])||Array.isArray(G.value),V=E;for(let W=0,gt=O.length;W<gt;W++){let X=O[W],K=x(X,k),lt=E%b,yt=lt%K.boundary,Yt=lt+yt;E+=yt,Yt!==0&&b-Yt<K.storage&&(E+=b-Yt),W===0&&(V=E),E+=K.storage}let J=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new J((E-V)/Float32Array.BYTES_PER_ELEMENT),G.__offset=V}}let v=E%b;return v>0&&(E+=b-v),y.__size=E,y.__cache={},this}function x(y,w){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?Se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):Se("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(y){let w=y.target;w.removeEventListener("dispose",m),n.deleteBuffer(o[w.id]),delete o[w.id],delete i[w.id]}function g(){for(let y in o)n.deleteBuffer(o[y]);o={},i={}}return{bind:r,update:a,dispose:g}}function yE(){return lo===null&&(lo=new sc(ME,16,16,Zo,Ws),lo.name="DFG_LUT",lo.minFilter=as,lo.magFilter=as,lo.wrapS=Ms,lo.wrapT=Ms,lo.generateMipmaps=!1,lo.needsUpdate=!0),lo}var N2,D2,G2,F2,O2,U2,V2,W2,X2,Y2,q2,j2,$2,K2,Z2,J2,Q2,tg,eg,ng,sg,og,ig,rg,ag,lg,cg,hg,fg,ug,dg,pg,mg,gg,xg,Eg,Mg,yg,wg,bg,vg,Tg,Sg,Rg,_g,Ag,Hg,Cg,zg,Pg,Ig,Lg,kg,Bg,Ng,Dg,Gg,Fg,Og,Ug,Vg,Wg,Xg,Yg,qg,jg,$g,Kg,Zg,Jg,Qg,tx,ex,nx,sx,ox,ix,rx,ax,lx,cx,hx,fx,ux,dx,px,mx,gx,xx,Ex,Mx,yx,wx,bx,vx,Tx,Sx,Rx,_x,Ax,Hx,Cx,zx,Px,Ix,Lx,kx,Bx,Nx,Dx,Gx,Fx,Ox,Ux,Vx,Wx,Xx,Yx,qx,jx,$x,Kx,Zx,Jx,Qx,t3,e3,n3,s3,o3,i3,r3,a3,l3,c3,h3,f3,u3,d3,p3,m3,De,Jt,co,d0,g3,zp,Wa,ap,b3,v3,Pp,Ip,T3,S3,R3,m0,N3,Lp,kp,Bp,Np,Dp,Gp,fp,up,dp,pp,mp,Pf,If,Lf,Cf,br,R5,_5,Ep,z5,p0,N5,G5,O5,V5,X5,j5,Bf,Nf,nE,rE,aE,lE,cE,_p,Ua,zf,pE,mE,Df,Gf,gE,Fp,ME,lo,g0,me=ch(()=>{Hf();Hf();N2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D2=`#ifdef USE_ALPHAHASH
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
#endif`,G2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V2=`#ifdef USE_AOMAP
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
#endif`,W2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X2=`#ifdef USE_BATCHING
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
#endif`,Y2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K2=`#ifdef USE_IRIDESCENCE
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
#endif`,Z2=`#ifdef USE_BUMPMAP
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
#endif`,J2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rg=`#define PI 3.141592653589793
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
} // validated`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Lg=`uniform sampler2D dfgLUT;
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
}`,kg=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wx=`float getShadowMask() {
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
}`,bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform float backgroundBlurriness;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,Xx=`#define DISTANCE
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,Qx=`#define LAMBERT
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
}`,t3=`#define MATCAP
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
}`,e3=`#define MATCAP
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
}`,n3=`#define NORMAL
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
}`,s3=`#define NORMAL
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
}`,o3=`#define PHONG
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
}`,i3=`#define PHONG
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
}`,r3=`#define STANDARD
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
}`,a3=`#define STANDARD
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
}`,l3=`#define TOON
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
}`,c3=`#define TOON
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
}`,h3=`uniform float size;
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
}`,f3=`uniform vec3 diffuse;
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
}`,u3=`#include <common>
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
}`,d3=`uniform vec3 color;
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
}`,p3=`uniform float rotation;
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
}`,m3=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:N2,alphahash_pars_fragment:D2,alphamap_fragment:G2,alphamap_pars_fragment:F2,alphatest_fragment:O2,alphatest_pars_fragment:U2,aomap_fragment:V2,aomap_pars_fragment:W2,batching_pars_vertex:X2,batching_vertex:Y2,begin_vertex:q2,beginnormal_vertex:j2,bsdfs:$2,iridescence_fragment:K2,bumpmap_pars_fragment:Z2,clipping_planes_fragment:J2,clipping_planes_pars_fragment:Q2,clipping_planes_pars_vertex:tg,clipping_planes_vertex:eg,color_fragment:ng,color_pars_fragment:sg,color_pars_vertex:og,color_vertex:ig,common:rg,defaultnormal_vertex:ag,displacementmap_pars_vertex:lg,displacementmap_vertex:cg,emissivemap_fragment:hg,emissivemap_pars_fragment:fg,colorspace_fragment:ug,colorspace_pars_fragment:dg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Ag,envmap_vertex:Eg,fog_vertex:Mg,fog_pars_vertex:yg,fog_fragment:wg,fog_pars_fragment:bg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:Rg,lights_pars_begin:_g,lights_toon_fragment:Hg,lights_toon_pars_fragment:Cg,lights_phong_fragment:zg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Lg,lights_fragment_begin:kg,lights_fragment_maps:Bg,lights_fragment_end:Ng,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Ug,map_fragment:Vg,map_pars_fragment:Wg,map_particle_fragment:Xg,map_particle_pars_fragment:Yg,metalnessmap_fragment:qg,metalnessmap_pars_fragment:jg,morphinstance_vertex:$g,morphcolor_vertex:Kg,morphnormal_vertex:Zg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Qg,normal_fragment_begin:tx,normal_fragment_maps:ex,normal_pars_fragment:nx,normal_pars_vertex:sx,normal_vertex:ox,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:rx,clearcoat_normal_fragment_maps:ax,clearcoat_pars_fragment:lx,iridescence_pars_fragment:cx,opaque_fragment:hx,packing:fx,premultiplied_alpha_fragment:ux,project_vertex:dx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:Ex,shadowmap_pars_vertex:Mx,shadowmap_vertex:yx,shadowmask_pars_fragment:wx,skinbase_vertex:bx,skinning_pars_vertex:vx,skinning_vertex:Tx,skinnormal_vertex:Sx,specularmap_fragment:Rx,specularmap_pars_fragment:_x,tonemapping_fragment:Ax,tonemapping_pars_fragment:Hx,transmission_fragment:Cx,transmission_pars_fragment:zx,uv_pars_fragment:Px,uv_pars_vertex:Ix,uv_vertex:Lx,worldpos_vertex:kx,background_vert:Bx,background_frag:Nx,backgroundCube_vert:Dx,backgroundCube_frag:Gx,cube_vert:Fx,cube_frag:Ox,depth_vert:Ux,depth_frag:Vx,distance_vert:Wx,distance_frag:Xx,equirect_vert:Yx,equirect_frag:qx,linedashed_vert:jx,linedashed_frag:$x,meshbasic_vert:Kx,meshbasic_frag:Zx,meshlambert_vert:Jx,meshlambert_frag:Qx,meshmatcap_vert:t3,meshmatcap_frag:e3,meshnormal_vert:n3,meshnormal_frag:s3,meshphong_vert:o3,meshphong_frag:i3,meshphysical_vert:r3,meshphysical_frag:a3,meshtoon_vert:l3,meshtoon_frag:c3,points_vert:h3,points_frag:f3,shadow_vert:u3,shadow_frag:d3,sprite_vert:p3,sprite_frag:m3},Jt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},co={basic:{uniforms:ts([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:ts([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:ts([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:ts([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:ts([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:ts([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:ts([Jt.points,Jt.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:ts([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:ts([Jt.common,Jt.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:ts([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:ts([Jt.sprite,Jt.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:ts([Jt.common,Jt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:ts([Jt.lights,Jt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};co.physical={uniforms:ts([co.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};d0={r:0,b:0,g:0},g3=new _e,zp=new Ie;zp.set(-1,0,0,0,1,0,0,0,1);Wa=class extends ys{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new pa(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new $(5,5,5),i=new cs({name:"CubemapFromEquirect",uniforms:Si(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Sn,blending:wi});i.uniforms.tEquirect.value=e;let r=new H(o,i),a=e.minFilter;return e.minFilter===Ho&&(e.minFilter=as),new xr(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,s=!0,o=!0){let i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,s,o);t.setRenderTarget(i)}},ap=256,b3=3,v3=20,Pp=256,Ip=16,T3=3,S3=new A,R3=new Nt,m0=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xr(1,10,null),this._boxMesh=new H(new $(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,s=.1,o=100,i={}){let{size:r=256,position:a=S3}=i,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(R3));let m=new xr(s,o,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ap,wf(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===yr?this._setSize(t.image.length===0?ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let s=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){let t=this._cubeSize,e=lp(t,!1,!1),s=Math.log2(t)-b3;for(let o=0;o<=s;o++)e.texture.mipmaps.push({width:t>>o,height:t>>o});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==e||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=lp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,s){let o=this._boxMesh,i=this._cubeCamera;o.material=s,i.renderTarget=t,i.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),i.update(this._renderer,o),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===vi||t.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=hp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_3(),this._integrationMaterial=A3());let e=this._cubeSize,s=t.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;let i=this._integrationMaterial.uniforms;i.envMap.value=this._sourceTarget.texture,i.sourceLod.value=Math.log2(e/Ip);for(let r=0;r<=s;r++){let a=n.lodToRoughness(r,s);if(r>s-T3)i.roughness.value=a,this._renderCube(t,r,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Pp*Math.pow(a,4)))+.5:0;o.roughness.value=a,o.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=H3());let s=this._blurMaterial,o=s.uniforms,i=this._sourceTarget;o.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,o.envMap.value=i.texture,this._renderCube(t,0,s),o.envMap.value=t.texture,this._renderCube(i,0,s)}};N3={[Jh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[tf]:"CINEON_TONE_MAPPING",[La]:"ACES_FILMIC_TONE_MAPPING",[nf]:"AGX_TONE_MAPPING",[sf]:"NEUTRAL_TONE_MAPPING",[ef]:"CUSTOM_TONE_MAPPING"};Lp=new ls,kp=new _o(1,1),Bp=new ma(1),Np=new aa,Dp=new nc,Gp=new pa,fp=[],up=[],dp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);Pf=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.setValue=o5(e.type)}},If=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T5(e.type)}},Lf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,s){let o=this.seq;for(let i=0,r=o.length;i!==r;++i){let a=o[i];a.setValue(t,e[a.id],s)}}},Cf=/(\w+)(\])?(\[|\.)?/g;br=class{constructor(t,e){this.seq=[],this.map={};let s=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<s;++r){let a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);S5(a,l,this)}let o=[],i=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?o.push(r):i.push(r);o.length>0&&(this.seq=o.concat(i))}setValue(t,e,s,o){let i=this.map[e];i!==void 0&&i.setValue(t,s,o)}setOptional(t,e,s){let o=e[s];o!==void 0&&this.setValue(t,s,o)}static upload(t,e,s,o){for(let i=0,r=e.length;i!==r;++i){let a=e[i],l=s[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){let s=[];for(let o=0,i=t.length;o!==i;++o){let r=t[o];r.id in e&&s.push(r)}return s}};R5=37297,_5=0;Ep=new Ie;z5={[Jh]:"Linear",[Qh]:"Reinhard",[tf]:"Cineon",[La]:"ACESFilmic",[nf]:"AgX",[sf]:"Neutral",[ef]:"Custom"};p0=new A;N5=/^[ \t]*#include +<([\w\d./]+)>/gm;G5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;O5={[Ia]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};V5={[yr]:"ENVMAP_MODE_REFRACTION"};X5={[Zh]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};j5=0,Bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,s){let o=this._getShaderCacheForMaterial(t);return o.has(e)===!1&&(o.add(e),e.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let s of e)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,s=e.get(t);return s===void 0&&(s=new Set,e.set(t,s)),s}_getShaderStage(t){let e=this.shaderCache,s=e.get(t);return s===void 0&&(s=new Nf(t),e.set(t,s)),s}},Nf=class{constructor(t){this.id=j5++,this.code=t,this.usedTimes=0}};nE=0;rE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aE=`uniform sampler2D shadow_pass;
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
}`,lE=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],cE=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],_p=new _e,Ua=new A,zf=new A;pE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mE=`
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

}`,Df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let s=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,s=new cs({vertexShader:pE,fragmentShader:mE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new H(new xe(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gf=class extends io{constructor(t,e){super();let s=this,o=null,i=1,r=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new Df,g={},y=e.getContextAttributes(),w=null,E=null,b=[],v=[],M=new Mt,T=null,I=null,z=new Qn;z.viewport=new hn;let B=new Qn;B.viewport=new hn;let G=[z,B],O=new Tc,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let j=b[nt];return j===void 0&&(j=new hr,b[nt]=j),j.getTargetRaySpace()},this.getControllerGrip=function(nt){let j=b[nt];return j===void 0&&(j=new hr,b[nt]=j),j.getGripSpace()},this.getHand=function(nt){let j=b[nt];return j===void 0&&(j=new hr,b[nt]=j),j.getHandSpace()};function J(nt){let j=v.indexOf(nt.inputSource);if(j===-1)return;let ct=b[j];ct!==void 0&&(ct.update(nt.inputSource,nt.frame,c||r),ct.dispatchEvent({type:nt.type,data:nt.inputSource}))}function W(){o.removeEventListener("select",J),o.removeEventListener("selectstart",J),o.removeEventListener("selectend",J),o.removeEventListener("squeeze",J),o.removeEventListener("squeezestart",J),o.removeEventListener("squeezeend",J),o.removeEventListener("end",W),o.removeEventListener("inputsourceschange",gt);for(let nt=0;nt<b.length;nt++){let j=v[nt];j!==null&&(v[nt]=null,b[nt].disconnect(j))}k=null,V=null,m.reset();for(let nt in g)delete g[nt];if(t.setRenderTarget(w),u=null,d=null,f=null,o=null,E=null,Yt.stop(),s.isPresenting=!1,t.setPixelRatio(T),t.setSize(M.width,M.height,!1),I!==null){let nt=I.camera;nt.fov=I.fov,nt.zoom=I.zoom,nt.updateProjectionMatrix(),I=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){i=nt,s.isPresenting===!0&&Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,s.isPresenting===!0&&Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(o,e)),f},this.getFrame=function(){return p},this.getSession=function(){return o},this.setSession=async function(nt){if(o=nt,o!==null){if(w=t.getRenderTarget(),o.addEventListener("select",J),o.addEventListener("selectstart",J),o.addEventListener("selectend",J),o.addEventListener("squeeze",J),o.addEventListener("squeezestart",J),o.addEventListener("squeezeend",J),o.addEventListener("end",W),o.addEventListener("inputsourceschange",gt),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,xt=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=y.stencil?Co:To,xt=y.stencil?Ti:Us);let ot={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:i};f=this.getBinding(),d=f.createProjectionLayer(ot),o.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new ys(d.textureWidth,d.textureHeight,{format:Xs,type:gs,depthTexture:new _o(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};u=new XRWebGLLayer(o,e,ct),o.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new ys(u.framebufferWidth,u.framebufferHeight,{format:Xs,type:gs,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),Yt.setContext(o),Yt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function gt(nt){for(let j=0;j<nt.removed.length;j++){let ct=nt.removed[j],xt=v.indexOf(ct);xt>=0&&(v[xt]=null,b[xt].disconnect(ct))}for(let j=0;j<nt.added.length;j++){let ct=nt.added[j],xt=v.indexOf(ct);if(xt===-1){for(let ot=0;ot<b.length;ot++)if(ot>=v.length){v.push(ct),xt=ot;break}else if(v[ot]===null){v[ot]=ct,xt=ot;break}if(xt===-1)break}let rt=b[xt];rt&&rt.connect(ct)}}function X(nt,j){j===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(j.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(o===null)return;let j=nt.near,ct=nt.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),O.near=B.near=z.near=j,O.far=B.far=z.far=ct,(k!==O.near||V!==O.far)&&(o.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,V=O.far),O.layers.mask=nt.layers.mask|6,z.layers.mask=O.layers.mask&-5,B.layers.mask=O.layers.mask&-3;let xt=nt.parent,rt=O.cameras;X(O,xt);for(let ot=0;ot<rt.length;ot++)X(rt[ot],xt);O.projectionMatrix.copy(z.projectionMatrix),O.projectionMatrixInverse.copy(z.projectionMatrixInverse),I===null&&nt.isPerspectiveCamera&&(I={camera:nt,fov:nt.fov,zoom:nt.zoom}),K(nt,O,xt)};function K(nt,j,ct){ct===null?nt.matrix.copy(j.matrixWorld):(nt.matrix.copy(ct.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(j.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(j.projectionMatrix),nt.projectionMatrixInverse.copy(j.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=lr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(nt){l=nt,d!==null&&(d.fixedFoveation=nt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(nt){return g[nt]};let lt=null;function yt(nt,j){if(h=j.getViewerPose(c||r),p=j,h!==null){let ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(E,u.framebuffer),t.setRenderTarget(E));let xt=!1;ct.length!==O.cameras.length&&(O.cameras.length=0,xt=!0);for(let Rt=0;Rt<ct.length;Rt++){let jt=ct[Rt],ee=null;if(u!==null)ee=u.getViewport(jt);else{let Tt=f.getViewSubImage(d,jt);ee=Tt.viewport,Rt===0&&(t.setRenderTargetTextures(E,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(E))}let Z=G[Rt];Z===void 0&&(Z=new Qn,Z.layers.enable(Rt),Z.viewport=new hn,G[Rt]=Z),Z.matrix.fromArray(jt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(jt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(ee.x,ee.y,ee.width,ee.height),Rt===0&&(O.matrix.copy(Z.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),xt===!0&&O.cameras.push(Z)}let rt=o.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&x){f=s.getBinding();let Rt=f.getDepthInformation(ct[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,o.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),f=s.getBinding();for(let Rt=0;Rt<ct.length;Rt++){let jt=ct[Rt].camera;if(jt){let ee=g[jt];ee||(ee=new ga,g[jt]=ee);let Z=f.getCameraImage(jt);ee.sourceTexture=Z}}}}for(let ct=0;ct<b.length;ct++){let xt=v[ct],rt=b[ct];xt!==null&&rt!==void 0&&rt.update(xt,j,c||r)}lt&&lt(nt,j),j.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:j}),p=null}let Yt=new Cp;Yt.setAnimationLoop(yt),this.setAnimationLoop=function(nt){lt=nt},this.dispose=function(){}}},gE=new _e,Fp=new Ie;Fp.set(-1,0,0,0,1,0,0,0,1);ME=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),lo=null;g0=class{constructor(t={}){let{canvas:e=$d(),context:s=null,depth:o=!0,stencil:i=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=gs}=t;this.isWebGLRenderer=!0;let p;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=s.getContextAttributes().alpha}else p=r;let x=u,m=new Set([Ic,Pc,zc]),g=new Set([gs,Us,wr,Ti,Hc,Cc]),y=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},b=null,v=null,M=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ao,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,B=!1,G=null,O=null,k=null,V=null;this._outputColorSpace=oe;let J=0,W=0,gt=null,X=-1,K=null,lt=new hn,yt=new hn,Yt=null,nt=new Nt(0),j=0,ct=e.width,xt=e.height,rt=1,ot=null,Xt=null,Rt=new hn(0,0,ct,xt),jt=new hn(0,0,ct,xt),ee=!1,Z=new Xo,Tt=new oc,St=!1,Ut=!1,Pt=new _e,ge=new A,Zt=new hn,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function it(){return gt===null?rt:1}let P=s;function Dt(R,D){return e.getContext(R,D)}let qt,Te,wt,Be,dt,Y,_,S,U,L,ht,Ct,_t,tt,ut,At,N,mt,at,Gt,It,Ft,he;try{let R={alpha:!0,depth:o,stencil:i,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),P===null){let D="webgl2";if(P=Dt(D,R),P===null)throw Dt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}C()}catch(R){throw e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),ze("WebGLRenderer: "+R.message),R}function C(){qt=new z3(P),qt.init(),It=new dE(P,qt),Te=new y3(P,qt,t,It),wt=new fE(P,qt),Te.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),V=P.createFramebuffer(),Be=new L3(P),dt=new Z5,Y=new uE(P,qt,wt,dt,Te,It,Be),_=new C3(z),S=new B2(P),Ft=new E3(P,S),U=new P3(P,S,Be,Ft),L=new B3(P,U,S,Ft,Be),mt=new k3(P,Te,Y),ut=new w3(dt),ht=new K5(z,_,qt,Te,Ft,ut),Ct=new xE(z,dt),_t=new Q5,tt=new iE(qt),N=new x3(z,_,wt,L,p,l),At=new hE(z,L,Te),he=new EE(P,Be,Te,wt),at=new M3(P,qt,Be),Gt=new I3(P,qt,Be),Be.programs=ht.programs,z.capabilities=Te,z.extensions=qt,z.properties=dt,z.renderLists=_t,z.shadowMap=At,z.state=wt,z.info=Be}x!==gs&&(I=new D3(x,e.width,e.height,a,o,i));let F=new Gf(z,P);this.xr=F,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=qt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=qt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(R){R!==void 0&&(rt=R,this.setSize(ct,xt,!1))},this.getSize=function(R){return R.set(ct,xt)},this.setSize=function(R,D,st=!0){if(F.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=R,xt=D,e.width=Math.floor(R*rt),e.height=Math.floor(D*rt),st===!0&&(e.style.width=R+"px",e.style.height=D+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,D)},this.getDrawingBufferSize=function(R){return R.set(ct*rt,xt*rt).floor()},this.setDrawingBufferSize=function(R,D,st){ct=R,xt=D,rt=st,e.width=Math.floor(R*st),e.height=Math.floor(D*st),this.setViewport(0,0,R,D)},this.setEffects=function(R){if(x===gs){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let D=0;D<R.length;D++)if(R[D].isOutputPass===!0){Se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(lt)},this.getViewport=function(R){return R.copy(Rt)},this.setViewport=function(R,D,st,Q){R.isVector4?Rt.set(R.x,R.y,R.z,R.w):Rt.set(R,D,st,Q),wt.viewport(lt.copy(Rt).multiplyScalar(it()).round())},this.getScissor=function(R){return R.copy(jt)},this.setScissor=function(R,D,st,Q){R.isVector4?jt.set(R.x,R.y,R.z,R.w):jt.set(R,D,st,Q),wt.scissor(yt.copy(jt).multiplyScalar(it()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(R){wt.setScissorTest(ee=R)},this.setOpaqueSort=function(R){ot=R},this.setTransparentSort=function(R){Xt=R},this.getClearColor=function(R){return R.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(R=!0,D=!0,st=!0){let Q=0;if(R){let et=!1;if(gt!==null){let Vt=gt.texture.format;et=m.has(Vt)}if(et){let Vt=gt.texture.type,ie=g.has(Vt),Wt=N.getClearColor(),Qt=N.getClearAlpha(),ue=Wt.r,Le=Wt.g,We=Wt.b;ie?(y[0]=ue,y[1]=Le,y[2]=We,y[3]=Qt,P.clearBufferuiv(P.COLOR,0,y)):(w[0]=ue,w[1]=Le,w[2]=We,w[3]=Qt,P.clearBufferiv(P.COLOR,0,w))}else Q|=P.COLOR_BUFFER_BIT}D&&(Q|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(Q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&P.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),G=R},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),N.dispose(),_t.dispose(),tt.dispose(),Y.dispose(),dt.dispose(),_.dispose(),L.dispose(),U.dispose(),Ft.dispose(),he.dispose(),ht.dispose(),F.dispose(),F.removeEventListener("sessionstart",qn),F.removeEventListener("sessionend",ss),Wn.stop()};function pt(R){R.preventDefault(),ra("WebGLRenderer: Context Lost."),B=!0}function Lt(){ra("WebGLRenderer: Context Restored."),B=!1;let R=Be.autoReset,D=At.enabled,st=At.autoUpdate,Q=At.needsUpdate,et=At.type;C(),Be.autoReset=R,At.enabled=D,At.autoUpdate=st,At.needsUpdate=Q,At.type=et}function vt(R){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Me(R){let D=R.target;D.removeEventListener("dispose",Me),Oe(D)}function Oe(R){Tn(R),dt.remove(R)}function Tn(R){let D=dt.get(R).programs;D!==void 0&&(D.forEach(function(st){ht.releaseProgram(st)}),R.isShaderMaterial&&ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,D,st,Q,et,Vt){D===null&&(D=se);let ie=et.isMesh&&et.matrixWorld.determinantAffine()<0,Wt=fe(R,D,st,Q,et);wt.setMaterial(Q,ie);let Qt=st.index,ue=1;if(Q.wireframe===!0){if(Qt=U.getWireframeAttribute(st),Qt===void 0)return;ue=2}let Le=st.drawRange,We=st.attributes.position,ae=Le.start*ue,Xe=(Le.start+Le.count)*ue;Vt!==null&&(ae=Math.max(ae,Vt.start*ue),Xe=Math.min(Xe,(Vt.start+Vt.count)*ue)),Qt!==null?(ae=Math.max(ae,0),Xe=Math.min(Xe,Qt.count)):We!=null&&(ae=Math.max(ae,0),Xe=Math.min(Xe,We.count));let Pn=Xe-ae;if(Pn<0||Pn===1/0)return;Ft.setup(et,Q,Wt,st,Qt);let cn,an=at;if(Qt!==null&&(cn=S.get(Qt),an=Gt,an.setIndex(cn)),et.isMesh)Q.wireframe===!0?(wt.setLineWidth(Q.wireframeLinewidth*it()),an.setMode(P.LINES)):an.setMode(P.TRIANGLES);else if(et.isLine){let $n=Q.linewidth;$n===void 0&&($n=1),wt.setLineWidth($n*it()),et.isLineSegments?an.setMode(P.LINES):et.isLineLoop?an.setMode(P.LINE_LOOP):an.setMode(P.LINE_STRIP)}else et.isPoints?an.setMode(P.POINTS):et.isSprite&&an.setMode(P.TRIANGLES);if(et.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))an.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let $n=et._multiDrawStarts,le=et._multiDrawCounts,os=et._multiDrawCount,Ze=Qt?S.get(Qt).bytesPerElement:1,ui=dt.get(Q).currentProgram.getUniforms();for(let Kn=0;Kn<os;Kn++)ui.setValue(P,"_gl_DrawID",Kn),an.render($n[Kn]/Ze,le[Kn])}else if(et.isInstancedMesh)an.renderInstances(ae,Pn,et.count);else if(st.isInstancedBufferGeometry){let $n=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,le=Math.min(st.instanceCount,$n);an.renderInstances(ae,Pn,le)}else an.render(ae,Pn)};function so(R,D,st,Q){G!==null&&R.isNodeMaterial&&G.setObject(Q,R),St===!0&&ut.setState(R,st,!1),R.transparent===!0&&R.side===Pe&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,Ne(R,D,Q),R.side=Ko,R.needsUpdate=!0,Ne(R,D,Q),R.side=Pe):Ne(R,D,Q)}this.compile=function(R,D,st=null){st===null&&(st=R),G!==null&&G.renderStart(R,D,st),v=tt.get(st),v.init(D),T.push(v),st.traverseVisible(function(et){et.isLight&&et.layers.test(D.layers)&&(v.pushLight(et),et.castShadow&&v.pushShadow(et))}),R!==st&&R.traverseVisible(function(et){et.isLight&&et.layers.test(D.layers)&&(v.pushLight(et),et.castShadow&&v.pushShadow(et))}),v.setupLights(),G!==null&&G.updateLights(v.state.lightsArray),Ut=this.localClippingEnabled,St=ut.init(this.clippingPlanes,Ut),St===!0&&ut.setGlobalState(this.clippingPlanes,D),G!==null&&At.render(v.state.shadowsArray,st,D);let Q=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Vt=et.material;if(Vt)if(Array.isArray(Vt))for(let ie=0;ie<Vt.length;ie++){let Wt=Vt[ie];so(Wt,st,D,et),Q.add(Wt)}else so(Vt,st,D,et),Q.add(Vt)}),v=T.pop(),G!==null&&G.renderEnd(),Q},this.compileAsync=function(R,D,st=null){let Q=this.compile(R,D,st);return new Promise(et=>{function Vt(){if(Q.forEach(function(ie){let Qt=dt.get(ie).currentProgram;(Qt===void 0||Qt.isReady())&&Q.delete(ie)}),Q.size===0){et(R);return}setTimeout(Vt,10)}qt.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let Ts=null;function go(R){Ts&&Ts(R)}function qn(){Wn.stop()}function ss(){Wn.start()}let Wn=new Cp;Wn.setAnimationLoop(go),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(R){Ts=R,F.setAnimationLoop(R),R===null?Wn.stop():Wn.start()},F.addEventListener("sessionstart",qn),F.addEventListener("sessionend",ss),this.render=function(R,D){if(D!==void 0&&D.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;G!==null&&G.renderStart(R,D);let st=F.enabled===!0&&F.isPresenting===!0,Q=I!==null&&(gt===null||st)&&I.begin(z,gt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(F.cameraAutoUpdate===!0&&F.updateCamera(D),D=F.getCamera()),R.isScene===!0&&R.onBeforeRender(z,R,D,gt),v=tt.get(R,T.length),v.init(D),v.state.textureUnits=Y.getTextureUnits(),T.push(v),Pt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Tt.setFromArrayCamera(D):Z.setFromProjectionMatrix(Pt,Rs,D.reversedDepth),Ut=this.localClippingEnabled,St=ut.init(this.clippingPlanes,Ut),b=_t.get(R,M.length),b.init(),M.push(b),this.info.render.frame++,F.enabled===!0&&F.isPresenting===!0){let ie=z.xr.getDepthSensingMesh();ie!==null&&q(ie,D,-1/0,z.sortObjects)}q(R,D,0,z.sortObjects),b.finish(),G!==null&&G.updateLights(v.state.lightsArray),z.sortObjects===!0&&b.sort(ot,Xt),ve=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,ve&&N.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),St===!0&&ut.beginShadows();let et=v.state.shadowsArray;if(At.render(et,R,D),St===!0&&ut.endShadows(),(Q&&I.hasRenderPass())===!1){let ie=b.opaque,Wt=b.transmissive;if(v.setupLights(),D.isArrayCamera){let Qt=D.cameras;if(Wt.length>0)for(let ue=0,Le=Qt.length;ue<Le;ue++){let We=Qt[ue];Et(ie,Wt,R,We)}ve&&N.render(R);for(let ue=0,Le=Qt.length;ue<Le;ue++){let We=Qt[ue];ft(b,R,We,We.viewport)}}else Wt.length>0&&Et(ie,Wt,R,D),ve&&N.render(R),ft(b,R,D)}gt!==null&&W===0&&(Y.updateMultisampleRenderTarget(gt),Y.updateRenderTargetMipmap(gt)),Q&&I.end(z),R.isScene===!0&&R.onAfterRender(z,R,D),Ft.resetDefaultState(),X=-1,K=null,T.pop(),T.length>0?(v=T[T.length-1],Y.setTextureUnits(v.state.textureUnits),St===!0&&ut.setGlobalState(z.clippingPlanes,v.state.camera)):v=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,G!==null&&G.renderEnd()};function q(R,D,st,Q){if(R.visible===!1)return;if(R.layers.test(D.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(D);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){let ie=D.isArrayCamera?Tt:Z;if(!R.frustumCulled||R.intersectsFrustum(ie)){Q&&Zt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Pt);let Wt=L.update(R),Qt=R.material;Qt.visible&&b.push(R,Wt,Qt,st,Zt.z,null,D)}}else if(R.isMesh||R.isLine||R.isPoints){let ie=D.isArrayCamera?Tt:Z;if(!R.frustumCulled||R.intersectsFrustum(ie)){let Wt=L.update(R),Qt=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Zt.copy(R.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Zt.copy(Wt.boundingSphere.center)),Zt.applyMatrix4(R.matrixWorld).applyMatrix4(Pt)),Array.isArray(Qt)){let ue=Wt.groups;for(let Le=0,We=ue.length;Le<We;Le++){let ae=ue[Le],Xe=Qt[ae.materialIndex];Xe&&Xe.visible&&b.push(R,Wt,Xe,st,Zt.z,ae,D)}}else Qt.visible&&b.push(R,Wt,Qt,st,Zt.z,null,D)}}}let Vt=R.children;for(let ie=0,Wt=Vt.length;ie<Wt;ie++)q(Vt[ie],D,st,Q)}function ft(R,D,st,Q){let{opaque:et,transmissive:Vt,transparent:ie}=R;v.setupLightsView(st),St===!0&&ut.setGlobalState(z.clippingPlanes,st),Q&&wt.viewport(lt.copy(Q)),et.length>0&&Re(et,D,st),Vt.length>0&&Re(Vt,D,st),ie.length>0&&Re(ie,D,st),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Et(R,D,st,Q){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Q.id]===void 0){let ae=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Q.id]=new ys(1,1,{generateMipmaps:!0,type:ae?Ws:gs,minFilter:Ho,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let Vt=v.state.transmissionRenderTarget[Q.id],ie=Q.viewport||lt;Vt.setSize(ie.z*z.transmissionResolutionScale,ie.w*z.transmissionResolutionScale);let Wt=z.getRenderTarget(),Qt=z.getActiveCubeFace(),ue=z.getActiveMipmapLevel();z.setRenderTarget(Vt),z.getClearColor(nt),j=z.getClearAlpha(),j<1&&z.setClearColor(16777215,.5),z.clear(),ve&&N.render(st);let Le=z.toneMapping;z.toneMapping=ao;let We=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),St===!0&&ut.setGlobalState(z.clippingPlanes,Q),Re(R,st,Q),Y.updateMultisampleRenderTarget(Vt),Y.updateRenderTargetMipmap(Vt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Xe=0,Pn=D.length;Xe<Pn;Xe++){let cn=D[Xe],{object:an,geometry:$n,material:le,group:os}=cn;if(le.side===Pe&&an.layers.test(Q.layers)){let Ze=le.side;le.side=Sn,le.needsUpdate=!0,$t(an,st,Q,$n,le,os),le.side=Ze,le.needsUpdate=!0,ae=!0}}ae===!0&&(Y.updateMultisampleRenderTarget(Vt),Y.updateRenderTargetMipmap(Vt))}z.setRenderTarget(Wt,Qt,ue),z.setClearColor(nt,j),We!==void 0&&(Q.viewport=We),z.toneMapping=Le}function Re(R,D,st){let Q=D.isScene===!0?D.overrideMaterial:null;for(let et=0,Vt=R.length;et<Vt;et++){let ie=R[et],{object:Wt,geometry:Qt,group:ue}=ie,Le=ie.material;Le.allowOverride===!0&&Q!==null&&(Le=Q),Wt.layers.test(st.layers)&&$t(Wt,D,st,Qt,Le,ue)}}function $t(R,D,st,Q,et,Vt){G!==null&&et.isNodeMaterial&&G.setObject(R,et),R.onBeforeRender(z,D,st,Q,et,Vt),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(z,D,st,Q,R,Vt),et.transparent===!0&&et.side===Pe&&et.forceSinglePass===!1?(et.side=Sn,et.needsUpdate=!0,z.renderBufferDirect(st,D,Q,et,R,Vt),et.side=Ko,et.needsUpdate=!0,z.renderBufferDirect(st,D,Q,et,R,Vt),et.side=Pe):z.renderBufferDirect(st,D,Q,et,R,Vt),R.onAfterRender(z,D,st,Q,et,Vt)}function ce(R){let D=0;for(let st of R)st.texture!==null&&D++;return D}function Ne(R,D,st){D.isScene!==!0&&(D=se);let Q=dt.get(R),et=v.state.lights,Vt=v.state.shadowsArray,ie=et.state.version,Wt=ht.getParameters(R,et.state,Vt,D,st,v.state.lightProbeGridArray),Qt=ht.getProgramCacheKey(Wt),ue=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?D.environment:null,Q.fog=D.fog;let Le=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=_.get(R.envMap||Q.environment,Le),Q.envMapRotation=Q.environment!==null&&R.envMap===null?D.environmentRotation:R.envMapRotation,ue===void 0&&(R.addEventListener("dispose",Me),ue=new Map,Q.programs=ue,Q.programVariants=new Map);let We=ue.get(Qt);if(We!==void 0){if(Q.currentProgram===We&&Q.lightsStateVersion===ie)return Je(R,Wt),We}else Wt.uniforms=ht.getUniforms(R),G!==null&&R.isNodeMaterial&&G.build(R,st,Wt),R.onBeforeCompile(Wt,z),We=ht.acquireProgram(Wt,Qt),ue.set(Qt,We),Q.uniforms=Wt.uniforms;let ae=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ae.clippingPlanes=ut.uniform),Je(R,Wt),Q.needsLights=zn(R),Q.lightsStateVersion=ie,Q.needsLights&&(ae.ambientLightColor.value=et.state.ambient,ae.lightProbe.value=et.state.probe,ae.sunLights.value=et.state.sun,ae.sunLightShadows.value=et.state.sunShadow,ae.directionalLights.value=et.state.directional,ae.directionalLightShadows.value=et.state.directionalShadow,ae.spotLights.value=et.state.spot,ae.spotLightShadows.value=et.state.spotShadow,ae.rectAreaLights.value=et.state.rectArea,ae.ltc_1.value=et.state.rectAreaLTC1,ae.ltc_2.value=et.state.rectAreaLTC2,ae.pointLights.value=et.state.point,ae.pointLightShadows.value=et.state.pointShadow,ae.hemisphereLights.value=et.state.hemi,ae.sunShadowMatrix.value=et.state.sunShadowMatrix,ae.sunShadowCascade.value=et.state.sunShadowCascade,ae.directionalShadowMatrix.value=et.state.directionalShadowMatrix,ae.spotLightMatrix.value=et.state.spotLightMatrix,ae.spotLightMap.value=et.state.spotLightMap,ae.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=ce(v.state.lightProbeGridArray),Q.currentProgram=We,Q.uniformsList=null,We}function un(R,D,st,Q,et){let Vt=dt.get(R),ie=Vt.currentProgram.id+","+Q+","+et,Wt=Vt.programVariants.get(ie);return Wt===void 0?(Wt=Ne(R,D,st),Vt.programVariants.set(ie,Wt)):(Vt.currentProgram=Wt,Vt.uniformsList=null,Vt.outputColorSpace=Q,Vt.toneMapping=et),Wt}function rn(R){if(R.uniformsList===null){let D=R.currentProgram.getUniforms();R.uniformsList=br.seqWithValue(D.seq,R.uniforms)}return R.uniformsList}function Je(R,D){let st=dt.get(R);st.outputColorSpace=D.outputColorSpace,st.batching=D.batching,st.batchingColor=D.batchingColor,st.instancing=D.instancing,st.instancingColor=D.instancingColor,st.instancingMorph=D.instancingMorph,st.skinning=D.skinning,st.morphTargets=D.morphTargets,st.morphNormals=D.morphNormals,st.morphColors=D.morphColors,st.morphTargetsCount=D.morphTargetsCount,st.numClippingPlanes=D.numClippingPlanes,st.numIntersection=D.numClipIntersection,st.vertexAlphas=D.vertexAlphas,st.vertexTangents=D.vertexTangents,st.toneMapping=D.toneMapping}function fe(R,D,st,Q,et){D.isScene!==!0&&(D=se),Y.resetTextureUnits();let Vt=D.fog,ie=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?D.environment:null,Wt=gt===null?z.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ye.workingColorSpace,Qt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ue=_.get(Q.envMap||ie,Qt),Le=Q.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,We=!!st.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ae=!!st.morphAttributes.position,Xe=!!st.morphAttributes.normal,Pn=!!st.morphAttributes.color,cn=ao;Q.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(cn=z.toneMapping);let an=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,$n=an!==void 0?an.length:0,le=dt.get(Q),os=v.state.lights;if(St===!0&&(Ut===!0||R!==K)){let En=R===K&&Q.id===X;ut.setState(Q,R,En)}let Ze=!1,ui=!1;Q.version===le.__version?le.needsLights&&le.lightsStateVersion!==os.state.version||et.isBatchedMesh&&le.batching===!1||!et.isBatchedMesh&&le.batching===!0||et.isBatchedMesh&&le.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&le.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&le.instancing===!1||!et.isInstancedMesh&&le.instancing===!0||et.isSkinnedMesh&&le.skinning===!1||!et.isSkinnedMesh&&le.skinning===!0||et.isInstancedMesh&&le.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&le.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&le.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&le.instancingMorph===!1&&et.morphTexture!==null||le.envMap!==ue||Q.fog===!0&&le.fog!==Vt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==ut.numPlanes||le.numIntersection!==ut.numIntersection)||le.vertexAlphas!==Le||le.vertexTangents!==We||le.morphTargets!==ae||le.morphNormals!==Xe||le.morphColors!==Pn||le.morphTargetsCount!==$n||le.numLightProbeGrids!==ce(v.state.lightProbeGridArray)?Ze=!0:(le.outputColorSpace!==Wt||le.toneMapping!==cn)&&(ui=!0):(Ze=!0,le.__version=Q.version);let Kn=le.currentProgram;(Ze===!0||ui===!0)&&(Kn=ui===!0?un(Q,D,et,Wt,cn):Ne(Q,D,et),G&&Q.isNodeMaterial&&G.onUpdateProgram(Q,Kn,le));let xl=!1,Bo=!1,di=!1,$e=Kn.getUniforms(),Xn=le.uniforms;if(wt.useProgram(Kn.program)&&(xl=!0,Bo=!0,di=!0),Q.id!==X&&(X=Q.id,Bo=!0),xl||K!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),$e.setValue(P,"projectionMatrix",R.projectionMatrix),$e.setValue(P,"viewMatrix",R.matrixWorldInverse);let Fn=$e.map.cameraPosition;Fn!==void 0&&Fn.setValue(P,ge.setFromMatrixPosition(R.matrixWorld)),Te.logarithmicDepthBuffer&&$e.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&$e.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,Bo=!0,di=!0)}if(le.needsLights&&(os.state.sunShadowMap.length>0&&$e.setValue(P,"sunShadowMap",os.state.sunShadowMap,Y),os.state.directionalShadowMap.length>0&&$e.setValue(P,"directionalShadowMap",os.state.directionalShadowMap,Y),os.state.spotShadowMap.length>0&&$e.setValue(P,"spotShadowMap",os.state.spotShadowMap,Y),os.state.pointShadowMap.length>0&&$e.setValue(P,"pointShadowMap",os.state.pointShadowMap,Y)),et.isSkinnedMesh){$e.setOptional(P,et,"bindMatrix"),$e.setOptional(P,et,"bindMatrixInverse");let En=et.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),$e.setValue(P,"boneTexture",En.boneTexture,Y))}et.isBatchedMesh&&($e.setOptional(P,et,"batchingTexture"),$e.setValue(P,"batchingTexture",et._matricesTexture,Y),$e.setOptional(P,et,"batchingIdTexture"),$e.setValue(P,"batchingIdTexture",et._indirectTexture,Y),$e.setOptional(P,et,"batchingColorTexture"),et._colorsTexture!==null&&$e.setValue(P,"batchingColorTexture",et._colorsTexture,Y));let Is=st.morphAttributes;if((Is.position!==void 0||Is.normal!==void 0||Is.color!==void 0)&&mt.update(et,st,Kn),(Bo||le.receiveShadow!==et.receiveShadow)&&(le.receiveShadow=et.receiveShadow,$e.setValue(P,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&D.environment!==null&&(Xn.envMapIntensity.value=D.environmentIntensity),Xn.dfgLUT!==void 0&&(Xn.dfgLUT.value=yE()),Bo){if($e.setValue(P,"toneMappingExposure",z.toneMappingExposure),le.needsLights&&Qe(Xn,di),Vt&&Q.fog===!0&&Ct.refreshFogUniforms(Xn,Vt),Ct.refreshMaterialUniforms(Xn,Q,rt,xt,v.state.transmissionRenderTarget[R.id]),le.needsLights&&le.numLightProbeGrids>0){let En=E,Fn=0;for(let xo of v.state.lightProbeGridArray)xo.texture!==null&&(En.textures[Fn]=xo.texture,En.min[Fn]=xo.boundingBox.min,En.max[Fn]=xo.boundingBox.max,En.resolution[Fn]=xo.resolution,Fn++);for(let xo in En)En[xo].length=Fn;Xn.probesSH.value=En.textures,Xn.probesMin.value=En.min,Xn.probesMax.value=En.max,Xn.probesResolution.value=En.resolution}br.upload(P,rn(le),Xn,Y)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(br.upload(P,rn(le),Xn,Y),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&$e.setValue(P,"center",et.center),$e.setValue(P,"modelViewMatrix",et.modelViewMatrix),$e.setValue(P,"normalMatrix",et.normalMatrix),$e.setValue(P,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let En=Q.uniformsGroups;for(let Fn=0,xo=En.length;Fn<xo;Fn++){let Iu=En[Fn];he.update(Iu,Kn),he.bind(Iu,Kn)}}return Kn}function Qe(R,D){R.ambientLightColor.needsUpdate=D,R.lightProbe.needsUpdate=D,R.sunLights.needsUpdate=D,R.sunLightShadows.needsUpdate=D,R.directionalLights.needsUpdate=D,R.directionalLightShadows.needsUpdate=D,R.pointLights.needsUpdate=D,R.pointLightShadows.needsUpdate=D,R.spotLights.needsUpdate=D,R.spotLightShadows.needsUpdate=D,R.rectAreaLights.needsUpdate=D,R.hemisphereLights.needsUpdate=D}function zn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(R,D,st){let Q=dt.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),dt.get(R.texture).__webglTexture=D,dt.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:st,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,D){let st=dt.get(R);st.__webglFramebuffer=D,st.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(R,D=0,st=0){gt=R,J=D,W=st;let Q=null,et=!1,Vt=!1;if(R){let Wt=dt.get(R);if(Wt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(P.FRAMEBUFFER,Wt.__webglFramebuffer),lt.copy(R.viewport),yt.copy(R.scissor),Yt=R.scissorTest,wt.viewport(lt),wt.scissor(yt),wt.setScissorTest(Yt),X=-1;return}else if(Wt.__webglFramebuffer===void 0)Y.setupRenderTarget(R);else if(Wt.__hasExternalTextures)Y.rebindTextures(R,dt.get(R.texture).__webglTexture,dt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Le=R.depthTexture;if(Wt.__boundDepthTexture!==Le){if(Le!==null&&dt.has(Le)&&(R.width!==Le.image.width||R.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(R)}}let Qt=R.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Vt=!0);let ue=dt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ue[D])?Q=ue[D][st]:Q=ue[D],et=!0):R.samples>0&&Y.useMultisampledRTT(R)===!1?Q=dt.get(R).__webglMultisampledFramebuffer:Array.isArray(ue)?Q=ue[st]:Q=ue,lt.copy(R.viewport),yt.copy(R.scissor),Yt=R.scissorTest}else lt.copy(Rt).multiplyScalar(rt).floor(),yt.copy(jt).multiplyScalar(rt).floor(),Yt=ee;if(st!==0&&(Q=O),wt.bindFramebuffer(P.FRAMEBUFFER,Q)&&wt.drawBuffers(R,Q),wt.viewport(lt),wt.scissor(yt),wt.setScissorTest(Yt),et){let Wt=dt.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,Wt.__webglTexture,st)}else if(Vt){let Wt=D;for(let Qt=0;Qt<R.textures.length;Qt++){let ue=dt.get(R.textures[Qt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Qt,ue.__webglTexture,st,Wt)}}else if(R!==null&&st!==0){let Wt=dt.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Wt.__webglTexture,st)}X=-1};function jn(R){let D=dt.get(R);return(D.__readFormat!==R.format||D.__readType!==R.type)&&(D.__readFormat=R.format,D.__readType=R.type,D.__formatReadable=Te.textureFormatReadable(R.format),D.__typeReadable=Te.textureTypeReadable(R.type)),D}this.readRenderTargetPixels=function(R,D,st,Q,et,Vt,ie,Wt=0){if(!(R&&R.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ie!==void 0&&(Qt=Qt[ie],Array.isArray(Qt)&&(Qt=Qt[0])),Qt){wt.bindFramebuffer(P.FRAMEBUFFER,Qt);try{let ue=R.textures[Wt],Le=ue.format,We=ue.type;R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Wt);let ae=jn(ue);if(ae.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=R.width-Q&&st>=0&&st<=R.height-et&&P.readPixels(D,st,Q,et,It.convert(Le),It.convert(We),Vt)}finally{let ue=gt!==null?dt.get(gt).__webglFramebuffer:null;wt.bindFramebuffer(P.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(R,D,st,Q,et,Vt,ie,Wt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ie!==void 0&&(Qt=Qt[ie],Array.isArray(Qt)&&(Qt=Qt[0])),Qt)if(D>=0&&D<=R.width-Q&&st>=0&&st<=R.height-et){wt.bindFramebuffer(P.FRAMEBUFFER,Qt);let ue=R.textures[Wt],Le=ue.format,We=ue.type;R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Wt);let ae=jn(ue);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Xe),P.bufferData(P.PIXEL_PACK_BUFFER,Vt.byteLength,P.STREAM_READ),P.readPixels(D,st,Q,et,It.convert(Le),It.convert(We),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let Pn=gt!==null?dt.get(gt).__webglFramebuffer:null;wt.bindFramebuffer(P.FRAMEBUFFER,Pn);let cn=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Zd(P,cn,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Xe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Vt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Xe),P.deleteSync(cn),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,D=null,st=0){let Q=Math.pow(2,-st),et=Math.floor(R.image.width*Q),Vt=Math.floor(R.image.height*Q),ie=D!==null?D.x:0,Wt=D!==null?D.y:0;Y.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,st,0,0,ie,Wt,et,Vt),wt.unbindTexture()},this.copyTextureToTexture=function(R,D,st=null,Q=null,et=0,Vt=0){let ie,Wt,Qt,ue,Le,We,ae,Xe,Pn,cn=R.isCompressedTexture?R.mipmaps[Vt]:R.image;if(st!==null)ie=st.max.x-st.min.x,Wt=st.max.y-st.min.y,Qt=st.isBox3?st.max.z-st.min.z:1,ue=st.min.x,Le=st.min.y,We=st.isBox3?st.min.z:0;else{let $e=Math.pow(2,-et);ie=Math.floor(cn.width*$e),Wt=Math.floor(cn.height*$e),R.isDataArrayTexture?Qt=cn.depth:R.isData3DTexture?Qt=Math.floor(cn.depth*$e):Qt=1,ue=0,Le=0,We=0}Q!==null?(ae=Q.x,Xe=Q.y,Pn=Q.z):(ae=0,Xe=0,Pn=0);let an=It.convert(D.format),$n=It.convert(D.type),le;D.isData3DTexture?(Y.setTexture3D(D,0),le=P.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Y.setTexture2DArray(D,0),le=P.TEXTURE_2D_ARRAY):(Y.setTexture2D(D,0),le=P.TEXTURE_2D),wt.activeTexture(P.TEXTURE0),wt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),wt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),wt.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);let os=wt.getParameter(P.UNPACK_ROW_LENGTH),Ze=wt.getParameter(P.UNPACK_IMAGE_HEIGHT),ui=wt.getParameter(P.UNPACK_SKIP_PIXELS),Kn=wt.getParameter(P.UNPACK_SKIP_ROWS),xl=wt.getParameter(P.UNPACK_SKIP_IMAGES);wt.pixelStorei(P.UNPACK_ROW_LENGTH,cn.width),wt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,cn.height),wt.pixelStorei(P.UNPACK_SKIP_PIXELS,ue),wt.pixelStorei(P.UNPACK_SKIP_ROWS,Le),wt.pixelStorei(P.UNPACK_SKIP_IMAGES,We);let Bo=R.isDataArrayTexture||R.isData3DTexture,di=D.isDataArrayTexture||D.isData3DTexture;if(R.isDepthTexture){let $e=dt.get(R),Xn=dt.get(D),Is=dt.get($e.__renderTarget),En=dt.get(Xn.__renderTarget);wt.bindFramebuffer(P.READ_FRAMEBUFFER,Is.__webglFramebuffer),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,En.__webglFramebuffer);for(let Fn=0;Fn<Qt;Fn++)Bo&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.get(R).__webglTexture,et,We+Fn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.get(D).__webglTexture,Vt,Pn+Fn)),P.blitFramebuffer(ue,Le,ue+ie,Le+Wt,ae,Xe,ae+ie,Xe+Wt,P.DEPTH_BUFFER_BIT,P.NEAREST);wt.bindFramebuffer(P.READ_FRAMEBUFFER,null),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||dt.has(R)){let $e=dt.get(R),Xn=dt.get(D);wt.bindFramebuffer(P.READ_FRAMEBUFFER,k),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,V);for(let Is=0;Is<Qt;Is++)Bo?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$e.__webglTexture,et,We+Is):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$e.__webglTexture,et),di?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xn.__webglTexture,Vt,Pn+Is):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xn.__webglTexture,Vt),et!==0?P.blitFramebuffer(ue,Le,ue+ie,Le+Wt,ae,Xe,ae+ie,Xe+Wt,P.COLOR_BUFFER_BIT,P.NEAREST):di?P.copyTexSubImage3D(le,Vt,ae,Xe,Pn+Is,ue,Le,ie,Wt):P.copyTexSubImage2D(le,Vt,ae,Xe,ue,Le,ie,Wt);wt.bindFramebuffer(P.READ_FRAMEBUFFER,null),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else di?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(le,Vt,ae,Xe,Pn,ie,Wt,Qt,an,$n,cn.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(le,Vt,ae,Xe,Pn,ie,Wt,Qt,an,cn.data):P.texSubImage3D(le,Vt,ae,Xe,Pn,ie,Wt,Qt,an,$n,cn):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Vt,ae,Xe,ie,Wt,an,$n,cn.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Vt,ae,Xe,cn.width,cn.height,an,cn.data):P.texSubImage2D(P.TEXTURE_2D,Vt,ae,Xe,ie,Wt,an,$n,cn);wt.pixelStorei(P.UNPACK_ROW_LENGTH,os),wt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ze),wt.pixelStorei(P.UNPACK_SKIP_PIXELS,ui),wt.pixelStorei(P.UNPACK_SKIP_ROWS,Kn),wt.pixelStorei(P.UNPACK_SKIP_IMAGES,xl),Vt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&P.generateMipmap(le),wt.unbindTexture()},this.initRenderTarget=function(R){dt.get(R).__webglFramebuffer===void 0&&Y.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Y.setTextureCube(R,0):R.isData3DTexture?Y.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Y.setTexture2DArray(R,0):Y.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){J=0,W=0,gt=null,wt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ye._getUnpackColorSpace()}}});var Up={};cm(Up,{computeMikkTSpaceTangents:()=>wE,computeMorphedAttributes:()=>_E,deepCloneAttribute:()=>bE,deinterleaveAttribute:()=>M0,deinterleaveGeometry:()=>TE,estimateBytesUsed:()=>SE,interleaveAttributes:()=>vE,mergeAttributes:()=>Ff,mergeGeometries:()=>Kt,mergeGroups:()=>AE,mergeVertices:()=>Op,remapAttribute:()=>Of,toCreasedNormals:()=>HE,toTrianglesDrawMode:()=>RE});function wE(n,t,e=!0){if(!t||!t.isReady)throw new Error("THREE.BufferGeometryUtils: Initialized MikkTSpace library required.");if(!n.hasAttribute("position")||!n.hasAttribute("normal")||!n.hasAttribute("uv"))throw new Error('THREE.BufferGeometryUtils: Tangents require "position", "normal", and "uv" attributes.');function s(l){if(l.normalized||l.isInterleavedBufferAttribute){let c=new Float32Array(l.count*l.itemSize);for(let h=0,f=0;h<l.count;h++)c[f++]=l.getX(h),c[f++]=l.getY(h),l.itemSize>2&&(c[f++]=l.getZ(h));return c}return l.array instanceof Float32Array?l.array:new Float32Array(l.array)}let o=n.index?n.toNonIndexed():n,i=t.generateTangents(s(o.attributes.position),s(o.attributes.normal),s(o.attributes.uv));if(e)for(let l=3;l<i.length;l+=4)i[l]*=-1;let r=o.attributes.normal,a=r.array;if(r.normalized&&(a instanceof Int8Array||a instanceof Int16Array)){let l=new a.constructor(i.length);for(let c=0;c<i.length;c++)l[c]=Jo.normalize(i[c],l);o.setAttribute("tangent",new He(l,4,!0))}else o.setAttribute("tangent",new He(i,4));return n!==o&&n.copy(o),n}function Kt(n,t=!1){let e=n[0].index!==null,s=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),i={},r={},a=n[0].morphTargetsRelative,l=new te;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;i[p]===void 0&&(i[p]=[]),i[p].push(f.attributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.morphAttributes[p]),u++}if(u!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in i){let f=Ff(i[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<r[h].length;++x)u.push(r[h][x][d]);let p=Ff(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Ff(n){let t,e,s,o=-1,i=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=h.normalized),s!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=h.gpuType),o!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=h.count*e}let r=new t(i),a=new He(r,e,s),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+f,p,x)}}else r.set(h.array,l);l+=h.count*e}return o!==void 0&&(a.gpuType=o),a}function bE(n){return n.isInstancedInterleavedBufferAttribute||n.isInterleavedBufferAttribute?M0(n):n.isInstancedBufferAttribute?new ur().copy(n):new He().copy(n)}function vE(n){let t,e=0,s=0;for(let c=0,h=n.length;c<h;++c){let f=n[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("AttributeBuffers of different types cannot be interleaved"),null;e+=f.array.length,s+=f.itemSize}let o=new ua(new t(e),s),i=0,r=[],a=["getX","getY","getZ","getW"],l=["setX","setY","setZ","setW"];for(let c=0,h=n.length;c<h;c++){let f=n[c],d=f.itemSize,u=f.count,p=new da(o,d,i,f.normalized);r.push(p),i+=d;for(let x=0;x<u;x++)for(let m=0;m<d;m++)p[l[m]](x,f[a[m]](x))}return r}function M0(n){let t=n.data.array.constructor,e=n.count,s=n.itemSize,o=n.normalized,i=new t(e*s),r;n.isInstancedInterleavedBufferAttribute?r=new ur(i,s,o,n.meshPerAttribute):r=new He(i,s,o);for(let a=0;a<e;a++)r.setX(a,n.getX(a)),s>=2&&r.setY(a,n.getY(a)),s>=3&&r.setZ(a,n.getZ(a)),s>=4&&r.setW(a,n.getW(a));return r}function TE(n){let t=n.attributes,e=n.morphAttributes,s=new Map;for(let o in t){let i=t[o];i.isInterleavedBufferAttribute&&(s.has(i)||s.set(i,M0(i)),t[o]=s.get(i))}for(let o in e){let i=e[o];for(let r=0,a=i.length;r<a;r++){let l=i[r];l.isInterleavedBufferAttribute&&(s.has(l)||s.set(l,M0(l)),i[r]=s.get(l))}}}function SE(n){let t=0;for(let s in n.attributes){let o=n.getAttribute(s);t+=o.count*o.itemSize*o.array.BYTES_PER_ELEMENT}let e=n.getIndex();return t+=e?e.count*e.itemSize*e.array.BYTES_PER_ELEMENT:0,t}function Op(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},s=n.getIndex(),o=n.getAttribute("position"),i=s?s.count:o.count,r=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],f=["getX","getY","getZ","getW"],d=t*.5,u=Math.log10(1/t),p=Math.pow(10,u),x=d*p;for(let g=0;g<i;g++){let y=s?s.getX(g):g,w="";for(let E=0,b=a.length;E<b;E++){let v=a[E],M=n.getAttribute(v),T=M.itemSize;for(let I=0;I<T;I++)w+=`${Math.trunc(M[f[I]](y)*p+x)},`}w in e?h.push(e[w]):(l.push(y),e[w]=r,h.push(r),r++)}let m=n.clone();for(let g in n.attributes)m.setAttribute(g,Of(n.attributes[g],l,c));for(let g in n.morphAttributes)m.morphAttributes[g]=n.morphAttributes[g].map(y=>Of(y,l,c));return m.setIndex(h),m}function RE(n,t){if(t===df)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(t===h0||t===pf){let e=n.getIndex();if(e===null){let i=[],r=n.getAttribute("position");if(r!==void 0){for(let a=0;a<r.count;a++)i.push(a);n.setIndex(i),e=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let s=e.count-2,o=[];if(t===h0)for(let i=1;i<=s;i++)o.push(e.getX(0)),o.push(e.getX(i)),o.push(e.getX(i+1));else for(let i=0;i<s;i++)i%2===0?(o.push(e.getX(i)),o.push(e.getX(i+1)),o.push(e.getX(i+2))):(o.push(e.getX(i+2)),o.push(e.getX(i+1)),o.push(e.getX(i)));return o.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(o),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),n}function _E(n){let t=new A,e=new A,s=new A,o=new A,i=new A,r=new A,a=new A,l=new A,c=new A;function h(X,K,lt,yt,Yt,nt,j,ct){t.fromBufferAttribute(K,Yt),e.fromBufferAttribute(K,nt),s.fromBufferAttribute(K,j);let xt=X.morphTargetInfluences;if(lt&&xt){a.set(0,0,0),l.set(0,0,0),c.set(0,0,0);for(let rt=0,ot=lt.length;rt<ot;rt++){let Xt=xt[rt],Rt=lt[rt];Xt!==0&&(o.fromBufferAttribute(Rt,Yt),i.fromBufferAttribute(Rt,nt),r.fromBufferAttribute(Rt,j),yt?(a.addScaledVector(o,Xt),l.addScaledVector(i,Xt),c.addScaledVector(r,Xt)):(a.addScaledVector(o.sub(t),Xt),l.addScaledVector(i.sub(e),Xt),c.addScaledVector(r.sub(s),Xt)))}t.add(a),e.add(l),s.add(c)}X.isSkinnedMesh&&(X.applyBoneTransform(Yt,t),X.applyBoneTransform(nt,e),X.applyBoneTransform(j,s)),ct[Yt*3+0]=t.x,ct[Yt*3+1]=t.y,ct[Yt*3+2]=t.z,ct[nt*3+0]=e.x,ct[nt*3+1]=e.y,ct[nt*3+2]=e.z,ct[j*3+0]=s.x,ct[j*3+1]=s.y,ct[j*3+2]=s.z}let f=n.geometry,d=n.material,u,p,x,m=f.index,g=f.attributes.position,y=f.morphAttributes.position,w=f.morphTargetsRelative,E=f.attributes.normal,b=f.morphAttributes.normal,v=f.groups,M=f.drawRange,T,I,z,B,G,O,k,V=new Float32Array(g.count*g.itemSize),J=new Float32Array(E.count*E.itemSize);if(m!==null)if(Array.isArray(d))for(T=0,z=v.length;T<z;T++)for(G=v[T],O=Math.max(G.start,M.start),k=Math.min(G.start+G.count,M.start+M.count),I=O,B=k;I<B;I+=3)u=m.getX(I),p=m.getX(I+1),x=m.getX(I+2),h(n,g,y,w,u,p,x,V),h(n,E,b,w,u,p,x,J);else for(O=Math.max(0,M.start),k=Math.min(m.count,M.start+M.count),T=O,z=k;T<z;T+=3)u=m.getX(T),p=m.getX(T+1),x=m.getX(T+2),h(n,g,y,w,u,p,x,V),h(n,E,b,w,u,p,x,J);else if(Array.isArray(d))for(T=0,z=v.length;T<z;T++)for(G=v[T],O=Math.max(G.start,M.start),k=Math.min(G.start+G.count,M.start+M.count),I=O,B=k;I<B;I+=3)u=I,p=I+1,x=I+2,h(n,g,y,w,u,p,x,V),h(n,E,b,w,u,p,x,J);else for(O=Math.max(0,M.start),k=Math.min(g.count,M.start+M.count),T=O,z=k;T<z;T+=3)u=T,p=T+1,x=T+2,h(n,g,y,w,u,p,x,V),h(n,E,b,w,u,p,x,J);let W=new Bt(V,3),gt=new Bt(J,3);return{positionAttribute:g,normalAttribute:E,morphedPositionAttribute:W,morphedNormalAttribute:gt}}function AE(n){if(n.groups.length===0)return console.warn("THREE.BufferGeometryUtils.mergeGroups(): No groups are defined. Nothing to merge."),n;let t=n.groups;if(t=t.sort((r,a)=>r.materialIndex!==a.materialIndex?r.materialIndex-a.materialIndex:r.start-a.start),n.getIndex()===null){let r=n.getAttribute("position"),a=[];for(let l=0;l<r.count;l+=3)a.push(l,l+1,l+2);n.setIndex(a)}let e=n.getIndex(),s=[];for(let r=0;r<t.length;r++){let a=t[r];a.count===1/0&&(a.count=e.count-a.start);let l=a.start,c=l+a.count;for(let h=l;h<c;h++)s.push(e.getX(h))}n.dispose(),n.setIndex(s);let o=0;for(let r=0;r<t.length;r++){let a=t[r];a.start=o,o+=a.count}let i=t[0];n.groups=[i];for(let r=1;r<t.length;r++){let a=t[r];i.materialIndex===a.materialIndex?i.count+=a.count:(i=a,n.groups.push(i))}return n}function HE(n,t=Math.PI/3){let e=n.index?n.toNonIndexed():n,s=e.attributes.position,o=s.count,i;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)i=s.array;else{i=new Float64Array(o*3);for(let E=0;E<o;E++)i[3*E+0]=s.getX(E),i[3*E+1]=s.getY(E),i[3*E+2]=s.getZ(E)}let r=Math.cos(t),a=(1+1e-10)*100,l=o/3,c=new Float64Array(l*3);for(let E=0;E<l;E++){let b=9*E,v=i[b+0],M=i[b+1],T=i[b+2],I=i[b+3],z=i[b+4],B=i[b+5],G=i[b+6],O=i[b+7],k=i[b+8],V=G-I,J=O-z,W=k-B,gt=v-I,X=M-z,K=T-B,lt=J*K-W*X,yt=W*gt-V*K,Yt=V*X-J*gt,nt=1/(Math.sqrt(lt*lt+yt*yt+Yt*Yt)||1);c[3*E+0]=lt*nt,c[3*E+1]=yt*nt,c[3*E+2]=Yt*nt}let h=new Int32Array(o),f=new Float64Array(o*3),d=1;for(;d<o*2;)d<<=1;let u=d-1,p=new Int32Array(d),x=0;for(let E=0;E<o;E++){let b=3*E,v=Math.trunc(i[b+0]*a),M=Math.trunc(i[b+1]*a),T=Math.trunc(i[b+2]*a),I=(Math.imul(v,73856093)^Math.imul(M,19349663)^Math.imul(T,83492791))&u;for(;;){let z=p[I];if(z===0){let G=3*x;f[G+0]=v,f[G+1]=M,f[G+2]=T,p[I]=x+1,h[E]=x++;break}let B=3*(z-1);if(f[B+0]===v&&f[B+1]===M&&f[B+2]===T){h[E]=z-1;break}I=I+1&u}}let m=new Int32Array(x+1);for(let E=0;E<o;E++)m[h[E]+1]++;for(let E=0;E<x;E++)m[E+1]+=m[E];let g=new Int32Array(o),y=m.slice(0,x);for(let E=0;E<l;E++){let b=3*E;g[y[h[b+0]]++]=E,g[y[h[b+1]]++]=E,g[y[h[b+2]]++]=E}let w=new Float32Array(o*3);for(let E=0;E<l;E++){let b=3*E,v=c[b+0],M=c[b+1],T=c[b+2];for(let I=0;I<3;I++){let z=b+I,B=h[z],G=0,O=0,k=0;for(let J=m[B],W=m[B+1];J<W;J++){let gt=3*g[J],X=c[gt+0],K=c[gt+1],lt=c[gt+2];v*X+M*K+T*lt>r&&(G+=X,O+=K,k+=lt)}let V=1/(Math.sqrt(G*G+O*O+k*k)||1);w[3*z+0]=G*V,w[3*z+1]=O*V,w[3*z+2]=k*V}}return e.setAttribute("normal",new He(w,3,!1)),e}function Of(n,t,e=new Map){let s=n.isInterleavedBufferAttribute,o=s?n.data:n,i=s?o.stride:n.itemSize,r=s?e.get(o):void 0;if(r===void 0){let l=new o.array.constructor(t.length*i);for(let c=0;c<t.length;c++)for(let h=0;h<i;h++)l[c*i+h]=o.array[t[c]*i+h];r=s?new o.constructor(l,i,o.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),r.setUsage(o.usage),s&&e.set(o,r)}let a=s?new n.constructor(r,n.itemSize,n.offset,n.normalized):r;return a.name=n.name,s||(a.gpuType=n.gpuType),a}var ke=ch(()=>{me()});me();me();ke();me();var sn=128,Rn=128,_i=32,Bn=sn*4,qs=_i+Rn*6,Vf=Rn/qs,ho={ground:[0,Rn/qs],typ:[Rn/qs,Rn*5/qs],top:[Rn*5/qs,Rn*6/qs],para:[Rn*6/qs,1]},Tr={para:0,top:_i,typ:_i+Rn,ground:_i+Rn*5},Sr={redbrick:{wall:"#8c4434",mat:"brick",joint:"#b9a99a",win:"ribbon",winW:1,winH:.46,split:3,glass:["#3c4f60","#8597a6"],frame:"#d9d6cf",sill:"#e4dfd4",lintel:"#d6d0c4",spandrel:null,ground:"same",parapet:"#7d3c2f",roof:"#7a7c78",ac:.12,tint:.05},redbrickPunched:{wall:"#7e3d31",mat:"brick",joint:"#a8968a",win:"punched",winW:.62,winH:.46,split:3,glass:["#344757","#7d909f"],frame:"#eceae4",sill:"#ddd6c9",ground:"same",parapet:"#71372c",roof:"#80807a",ac:.12,tint:.04},redbrickSci:{wall:"#9a4f3b",mat:"brick",joint:"#c2ab98",win:"punched",winW:.42,winH:.42,split:2,glass:["#2f4b4a","#7aa39a"],frame:"#f0ede6",sill:"#e6e0d4",ground:"glass",groundFrame:"#d8d2c4",lintel:"#ece7dc",vents:"rgba(48,30,24,.78)",parapet:"#e2dccf",roof:"#6f8a5c",tint:.03},redbrickArch:{wall:"#7c3a2f",mat:"brick",joint:"#a89485",win:"punched",winW:.5,winH:.5,split:2,glass:["#3a4e60","#90a5b6"],frame:"#f0ede6",sill:"#e8e3da",ground:"same",top:"arch",parapet:"#6f342a",roof:"#7c6a55",ac:.35,tint:.03,bay:3},redbrickGlass:{wall:"#96503f",mat:"brick",joint:"#bba898",win:"punched",winW:.66,winH:.56,split:3,glass:["#3f5a58","#86a39c"],frame:"#3d4744",sill:"#8a4a3c",ground:"same",parapet:"#7a4034",roof:"#7d6550",tint:.03},redbrickHQ:{wall:"#ab573d",mat:"brick",joint:"#c9a896",win:"punched",winW:.62,winH:.54,split:2,glass:["#35597a","#a9c3d8"],frame:"#4d5a66",surround:"#93492f",sill:null,ground:"same",groundWinH:.8,groundFrame:"#55585a",top:"glass",topFloors:2,topFloor:{glass:["#7f98ab","#d3e0ea"],frame:"#8a98a3"},fins:0,parapet:"#93abbb",parapetMat:"plain",coping:"#7d8a94",roof:"#8e7a5c",ac:0,tint:.02},redbrickBlock:{wall:"#a24f3a",mat:"brick",joint:"#c9ae98",win:"punched",winW:.2,winH:.36,split:1,glass:["#262e36","#5d6a76"],frame:"#4a2e24",ground:"glass",groundFrame:"#3c4146",parapet:"#a24f3a",roof:"#8a5a48",tint:.01,bay:4.5},darkCurtain:{wall:"#2f3337",mat:"plain",win:"pv",split:4,bay:2.7,top:"pv",blinds:0,glass:["#1f2a33","#5d7182"],frame:"#3a3f44",band:"#8f9498",pvFrame:"#8f9498",ground:"glass",groundFrame:"#25282b",parapet:"#3a3e42",roof:"#55595c",tint:.01},greyPunched:{wall:"#b9bbbb",mat:"panel",joint:"#a3a5a5",tileW:40,tileH:32,win:"punched",winW:.3,winH:.3,split:1,glass:["#22282e","#525d68"],frame:"#2f3337",ground:"glass",groundFrame:"#3e4246",parapet:"#c0c2c2",roof:"#6d8a5c",tint:.01,bay:3},greyStone:{wall:"#9a9996",mat:"stone",joint:"#8a8986",tileW:44,tileH:30,win:"none",ground:"same",glass:["#4f5d60","#aebdb8"],frame:"#2b2e30",parapet:"#9a9996",parapetMat:"stone",roof:"#8d8f90",tint:.01,bay:3.4},oldbrick:{wall:"#6e4234",mat:"brick",joint:"#9a8a7c",win:"punched",winW:.3,winH:.62,split:1,glass:["#2c3640","#6a7a86"],frame:"#e6e1d6",sill:"#cfc6b6",ground:"same",parapet:"#6e4234",roof:"#5a5f64",roofType:"gable",floor:4.6,tint:.04,bay:3},stucco:{wall:"#ece6d8",mat:"stucco",win:"arch",winW:.4,winH:.58,split:1,glass:["#3b4650","#7b8a95"],frame:"#8a7f70",ground:"same",parapet:"#e4ddcd",roof:"#5a5f63",roofType:"gable",floor:5.5,tint:.02},redbrickLib:{wall:"#9b513f",mat:"brick",joint:"#c2a493",win:"punched",winW:.72,winH:.44,split:3,glass:["#34516c","#98b6cf"],frame:"#3b4147",sill:null,piers:"#a45946",pierW:12,ground:"same",parapet:"#954e3d",roof:"#c9c6be",tint:.02},tileBeige:{wall:"#cbbfa8",mat:"tile",joint:"#ada08a",tileW:60,tileH:30,win:"punched",winW:.5,winH:.52,split:2,glass:["#2f6a70","#93c9c8"],frame:"#a3a7a4",sill:null,piers:"#d6cbb5",pierW:14,ground:"same",groundFrame:"#5b4b48",parapet:"#c4b8a1",roof:"#86705c",tint:.03},beigeFins:{wall:"#dccdab",mat:"tile",joint:"#cbbb98",tileW:32,tileH:32,win:"punched",winW:.56,winH:.5,split:2,glass:["#2c4f5c","#7fb0bb"],frame:"#53616b",surround:"#cfbf9c",piers:"#6f8ea6",pierW:12,ground:"glass",groundFrame:"#7d7568",parapet:"#d5c6a4",roof:"#5f6266",tint:.02},whiteFrame:{wall:"#e6e3dc",mat:"concrete",win:"grid",winW:.82,winH:.62,split:2,gridPier:14,glass:["#4f6f8f","#b4cadb"],frame:"#2d62a3",spandrel:"#bdb5a8",ground:"arcade",parapet:"#ebe6de",roof:"#d9d6d0",tint:.02},concreteGrid:{wall:"#b3b1a9",mat:"concrete",win:"grid",winW:.5,winH:.5,split:2,gridPier:22,glass:["#2e3a46","#66788a"],frame:"#6d6f6c",spandrel:"#aaa8a0",ground:"same",parapet:"#b0aea6",roof:"#c9c7c0",ac:.4,tint:.03},concreteBoard:{wall:"#8e8c85",mat:"concrete",boards:!0,win:"slit",winW:.3,winH:.6,split:1,glass:["#26303a","#5d7080"],frame:"#4d4b46",ground:"glass",groundFrame:"#55534e",parapet:"#6f6d67",roof:"#5f7356",tint:.02},metalSilver:{wall:"#c3c9d0",mat:"panel",joint:"#a9b0b9",tileW:64,tileH:42,win:"stagger",winH:.44,ribs:"#dfe3e8",glass:["#4a8189","#a9d3d6"],frame:"#6a7682",ground:"glass",groundFrame:"#55606b",parapet:"#cdd2d8",roof:"#8d939a",tint:.02},panelGrey:{wall:"#e3e1db",mat:"tile",joint:"#d2d0ca",tileW:32,tileH:32,win:"punched",winW:.6,winH:.46,split:2,glass:["#34495c","#8399ac"],frame:"#4d5258",apron:"#a5a7a8",apronH:.5,ground:"solid",groundWall:"#cbb68c",groundMat:"panel",parapet:"#d8d6d0",roof:"#9a9c9c",tint:.02},finsWhite:{wall:"#e9e9e4",mat:"plain",win:"fins",fins:6,finW:10,fin:"#f8f8f4",glass:["#5d9cbc","#c2e3f0"],frame:"#a9b3b8",band:"#e4e6e5",ground:"arcade",groundFrame:"#4e5759",parapet:"#efefea",roof:"#6c7074",tint:.01,bay:3.6},darkStone:{wall:"#6b6e71",mat:"stone",joint:"#5c5f62",tileW:40,tileH:32,win:"punched",winW:.3,winH:.32,split:1,glass:["#22303b","#52687a"],frame:"#3a3d40",ground:"glass",groundFrame:"#3a3d40",top:"glass",fin:"#d8dcdc",fins:5,parapet:"#4a4d50",roof:"#4f5356",tint:.01},sidaeBrick:{wall:"#8a4537",mat:"brick",joint:"#b39d8e",win:"pair",winW:.36,winH:.5,split:2,glass:["#33444d","#a3b5bc"],frame:"#2c2d2f",sill:null,ground:"same",topFloor:{wall:"#d6c7ab",mat:"stucco",win:"punched",winW:.74,winH:.6,split:4,ledge:"#c9bba1"},piers:"#ebe8e1",pierW:12,piersTop:!0,parapet:"#d6c7ab",parapetMat:"stucco",coping:"#3f9a76",roof:"#cfd1ce",tint:.02,bay:6.4},boardRed:{wall:"#a3624b",mat:"panel",joint:"#7d4636",tileW:7,tileH:128,win:"punched",winW:.6,winH:.56,split:2,glass:["#3b4d55","#b7c8ce"],frame:"#aab4b8",ground:"same",parapet:"#93563f",roof:"#9a9c98",tint:.02,bay:4},sidaeMid:{wall:"#8a4537",mat:"brick",joint:"#b39d8e",win:"none",ground:"same",topFloor:{wall:"#d6c7ab",mat:"stucco",win:"none"},parapet:"#d6c7ab",parapetMat:"stucco",coping:"#3f9a76",roof:"#cfd1ce",tint:.02,bay:6.4},sidaeEnd:{wall:"#d8c9ae",mat:"stucco",win:"punched",winW:.3,winH:.46,split:2,glass:["#33444d","#a3b5bc"],frame:"#2c2d2f",ground:"same",parapet:"#d8c9ae",parapetMat:"stucco",roof:"#c9cbc8",tint:.02,bay:4.2},sidaeTower:{wall:"#d4bf8c",mat:"stucco",win:"punched",winW:.86,winH:.66,split:3,glass:["#33444d","#a3b5bc"],frame:"#2c2d2f",ground:"blank",top:"none",parapet:"#d4bf8c",parapetMat:"stucco",coping:"#3f9a76",roof:"#7fa891",tint:.01,bay:2.2},concreteGlass:{wall:"#8e908f",mat:"concrete",win:"curtain",split:3,glass:["#4a5c74","#a6b8cc"],frame:"#6b737a",band:"#7e8285",ground:"solid",groundWall:"#9a9b99",parapet:"#8a8c8b",roof:"#8c8e8d",tint:.02},stoneGrid:{wall:"#dcdad4",mat:"stone",joint:"#c9c6bf",tileW:32,tileH:32,win:"pair",winW:.22,winH:.16,split:1,glass:["#2b4f55","#7aa9ab"],frame:"#8f8c86",ground:"same",parapet:"#e2e0da",roof:"#cfccc4",tint:.01},curtain:{wall:"#e6e8e6",mat:"panel",joint:"#cfd2d0",tileW:64,tileH:64,win:"curtain",split:3,glass:["#4d6b78","#a9c4cc"],frame:"#c9cfd1",band:"#e3e6e4",ground:"glass",groundFrame:"#b5bcbf",parapet:"#e9ebe9",roof:"#6d8a5c",tint:.01},shed:{wall:"#c3c6c4",mat:"metal",win:"punched",winW:.3,winH:.25,split:1,glass:["#3b4650","#7b8a95"],frame:"#8a8f92",ground:"solid",groundWall:"#a9acaa",parapet:"#b9bcba",roof:"#5f7d9c",tint:.03,floor:4.5},dorm:{wall:"#b8694b",mat:"brick",joint:"#d8c2b0",win:"round",winW:.42,winH:.42,split:1,glass:["#3f6a72","#8fc0c4"],frame:"#f2f0ea",surround:"#f2f0ea",ground:"solid",groundWall:"#dcdedb",groundMat:"stone",ground2:"round",parapet:"#e6e6e2",roof:"#8d8a84",tint:.02,bay:2.8},dormRect:{wall:"#b8694b",mat:"brick",joint:"#d8c2b0",win:"punched",winW:.46,winH:.42,split:2,glass:["#3f6a72","#8fc0c4"],frame:"#f2f0ea",apron:"#ecebe6",apronH:.22,ground:"solid",groundWall:"#dcdedb",groundMat:"stone",ground2:"round",parapet:"#e6e6e2",roof:"#8d8a84",tint:.02,bay:3},dormWhite:{wall:"#dfe0dc",mat:"stone",joint:"#c9cbc6",tileW:48,tileH:30,win:"punched",winW:.56,winH:.5,split:2,glass:["#3f6a72","#8fc0c4"],frame:"#5d6563",sill:"#eceeea",ground:"same",parapet:"#e9eae6",roof:"#c9c9c4",tint:.02,bay:3.2},dormSlit:{wall:"#dfe0dc",mat:"stone",joint:"#c9cbc6",tileW:48,tileH:30,win:"slit",winW:.17,winH:.6,split:1,glass:["#3f6a72","#8fc0c4"],frame:"#c3c6c2",apron:"#a3a6a4",apronH:.15,ground:"same",parapet:"#e9eae6",roof:"#c9c9c4",tint:.02,bay:2.7},dormPanel:{wall:"#e6dcc4",mat:"panel",joint:"#d4c9b0",tileW:64,tileH:64,win:"punched",winW:.5,winH:.5,split:2,glass:["#3a4c5c","#8698a8"],frame:"#8e8070",accentBay:2,accent:"#8a4c38",sill:"#cfc4ad",ground:"same",parapet:"#d9cfb6",roof:"#7d8288",roofType:"gable",tint:.02},stone:{wall:"#c9b796",mat:"stone",joint:"#b8a684",tileW:42,tileH:32,win:"punched",winW:.56,winH:.52,split:2,glass:["#334c62","#7d98ad"],frame:"#6a5b48",sill:"#ddd0b6",ground:"same",parapet:"#c0ad8b",roof:"#8a857c",tint:.04},modern:{wall:"#d6d3cc",mat:"panel",joint:"#c2bfb8",tileW:64,tileH:64,win:"punched",winW:.74,winH:.56,split:3,glass:["#3b5e7d","#9dbad1"],frame:"#4a525c",band:"#c4c1ba",ground:"glass",groundFrame:"#4a525c",parapet:"#dcd9d2",roof:"#8f918f",tint:.04},villa:{wall:"#d8cdb8",mat:"stucco",win:"punched",winW:.42,winH:.46,split:2,glass:["#3a4a58","#7d8b96"],frame:"#8a8a88",sill:"#c9bfa9",ground:"pilotis",parapet:"#cfc3ad",roof:"#8c8f8a",floor:3,ac:.25,tint:.08},villaB:{wall:"#a96a52",mat:"brick",joint:"#c8b8a6",win:"punched",winW:.4,winH:.46,split:2,glass:["#34434f","#76858f"],frame:"#d9d4c8",sill:"#d4ccbd",ground:"pilotis",parapet:"#9a5f49",roof:"#868a86",floor:3,ac:.25,tint:.08},villaC:{wall:"#e6e2da",mat:"tile",joint:"#d6d1c8",tileW:32,tileH:16,win:"punched",winW:.46,winH:.46,split:2,glass:["#3a4a58","#7d8b96"],frame:"#6f7377",ground:"same",parapet:"#dcd7cd",roof:"#7f8c86",floor:3,ac:.3,tint:.06},houseA:{wall:"#9c5c47",mat:"brick",joint:"#c2b2a0",win:"punched",winW:.36,winH:.44,split:2,glass:["#34434f","#76858f"],frame:"#d3cec3",sill:"#cfc6b6",ground:"same",parapet:"#8e5341",roof:"#7f837e",floor:3,ac:.2,tint:.09},houseB:{wall:"#cbbda4",mat:"stucco",win:"punched",winW:.38,winH:.44,split:2,glass:["#3a4a58","#7d8b96"],frame:"#76716a",sill:"#bfb29a",ground:"same",parapet:"#c0b298",roof:"#878985",floor:3,ac:.2,tint:.09},apt:{wall:"#ece9e2",mat:"plain",win:"ribbon",winW:1,winH:.5,split:3,glass:["#40566a","#8ea3b4"],frame:"#b5b2aa",sill:"#d7d3ca",ground:"same",parapet:"#e2dfd8",roof:"#8a8d8a",floor:3,tint:.04},comm:{wall:"#b8bcc0",mat:"panel",joint:"#a6aaae",tileW:64,tileH:48,win:"punched",winW:.8,winH:.58,split:2,glass:["#30475c","#88a5bb"],frame:"#5d646b",ground:"shop",parapet:"#aeb2b6",roof:"#7f8285",floor:3.2,tint:.06}};for(let n of["villa","villaB","villaC","houseA","houseB"])Sr[n].roofMix=!0;for(let n of["villa","villaB","villaC","houseA","houseB","apt"])Sr[n+"Shop"]={...Sr[n],ground:"shop"};function CE(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}function Ai(n,t){let e=new Nt(n);return t>=0?e.lerp(new Nt(1,1,1),t):e.multiplyScalar(1+t),"#"+e.getHexString()}function Qo(n,t,e,s,o,i,r,a,l){n.fillStyle=o,n.fillRect(i,r,a,l);let c=h=>`rgba(${t()<.5?"0,0,0":"255,255,255"},${t()*h})`;if(s==="brick"){n.fillStyle=e.joint||"rgba(220,210,200,.5)",n.globalAlpha=.55,n.fillRect(i,r,a,l),n.globalAlpha=1;for(let d=r,u=0;d<r+l;d+=5,u++)for(let p=i-(u%2?12/2:0);p<i+a;p+=12){let x=(t()-.5)*.16;n.fillStyle=Ai(o,x),n.fillRect(Math.max(i,p),d,Math.min(11,i+a-p,p+12-1-i),4)}}else if(s==="tile"||s==="panel"||s==="stone"){let h=e.tileW||32,f=e.tileH||24,d=s==="stone"?.1:s==="tile"?.06:.035;for(let u=r,p=0;u<r+l;u+=f,p++){let x=s==="stone"&&p%2?h/2:0;for(let m=i-x;m<i+a;m+=h)n.fillStyle=Ai(o,(t()-.5)*d),n.fillRect(Math.max(i,m),u,Math.min(h,i+a-m),Math.min(f,r+l-u))}n.fillStyle=e.joint||Ai(o,-.12);for(let u=r;u<r+l;u+=f)n.fillRect(i,u,a,1);for(let u=r,p=0;u<r+l;u+=f,p++){let x=s==="stone"&&p%2?h/2:0;for(let m=i-x;m<i+a;m+=h)m>=i&&n.fillRect(m,u,1,Math.min(f,r+l-u))}}else if(s==="concrete"){for(let h=0;h<a*l/60;h++)n.fillStyle=c(.07),n.fillRect(i+t()*a,r+t()*l,2+t()*6,1+t()*3);n.fillStyle="rgba(0,0,0,.06)";for(let h=r;h<r+l;h+=32)n.fillRect(i,h,a,1);for(let h=i;h<i+a;h+=64)n.fillRect(h,r,1,l);n.fillStyle="rgba(0,0,0,.12)";for(let h=r+8;h<r+l;h+=16)for(let f=i+10;f<i+a;f+=21)n.fillRect(f,h,1.5,1.5);if(e.boards)for(let h=i;h<i+a;h+=5)n.fillStyle=`rgba(${t()<.5?"0,0,0":"255,255,255"},${.03+t()*.06})`,n.fillRect(h,r,2+t()*3,l);if(e.grooves){n.fillStyle="rgba(0,0,0,.2)";for(let h=i+e.grooves/2;h<i+a;h+=e.grooves)n.fillRect(h,r,1.5,l)}}else if(s==="stucco")for(let h=0;h<a*l/40;h++)n.fillStyle=c(.05),n.fillRect(i+t()*a,r+t()*l,1+t()*3,1+t()*2);else if(s==="metal")for(let h=i;h<i+a;h+=6)n.fillStyle="rgba(255,255,255,.18)",n.fillRect(h,r,2,l),n.fillStyle="rgba(0,0,0,.12)",n.fillRect(h+3,r,1,l);if(s!=="plain")for(let h=0;h<a/40;h++){let f=i+t()*a,d=n.createLinearGradient(0,r,0,r+l);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,.05)"),n.fillStyle=d,n.fillRect(f,r,3+t()*8,l)}}function Ys(n,t,e,s,o,i,r,a,l,c=1,h=s.frame){let f=n.createLinearGradient(o,i,o+r*.3,i+a);f.addColorStop(0,s.glass[1]),f.addColorStop(.55,s.glass[0]),f.addColorStop(1,Ai(s.glass[0],-.15)),n.fillStyle=f,n.fillRect(o,i,r,a),n.fillStyle="rgba(255,255,255,.07)",n.beginPath(),n.moveTo(o+r*.15,i),n.lineTo(o+r*.45,i),n.lineTo(o+r*.2,i+a),n.lineTo(o,i+a),n.lineTo(o,i+a*.6),n.fill();let d=r/c;for(let u=0;u<c;u++){let p=o+u*d;e()<(s.blinds??.3)&&(n.fillStyle=e()<.5?"rgba(230,226,214,.55)":"rgba(200,205,210,.45)",n.fillRect(p+1,i+1,d-2,a*(.2+e()*.5))),e()<l&&(t.fillStyle=e()<.75?"#ffd9a0":"#d6ebff",t.fillRect(p+1,i+1,d-2,a-2))}n.fillStyle=h;for(let u=1;u<c;u++)n.fillRect(o+u*d-1.5,i,3,a);if(s.panes){let u=s.panes,p=a*(u.top||0),x=(m,g,y,w)=>{for(let E=1;E<y;E++)n.fillRect(o+E*r/y-1,m,2,g);for(let E=1;E<w;E++)n.fillRect(o,m+E*g/w-1,r,2)};p&&(x(i,p,u.topCols||2,u.topRows||2),n.fillRect(o,i+p-3,r,6)),x(i+p,a-p,u.cols||4,u.rows||4)}n.strokeStyle=h,n.lineWidth=3,n.strokeRect(o+1.5,i+1.5,r-3,a-3),n.fillStyle="rgba(0,0,0,.22)",n.fillRect(o+3,i+3,r-6,3),n.fillRect(o+3,i+3,3,a-6)}function Vp(n,t,e,s,o){let i=s/2;n.beginPath(),n.moveTo(t,e+o),n.lineTo(t,e+i),n.arc(t+i,e+i,i,Math.PI,0),n.lineTo(t+s,e+o),n.closePath()}function Uf(n,t,e){n.fillStyle="#d5d6d2",n.fillRect(t,e,18,12),n.fillStyle="#9a9c98",n.beginPath(),n.arc(t+11,e+6,4,0,Math.PI*2),n.fill(),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(t,e+12,18,2)}function Ya(n,t,e,s,o,i){let r=Bn,a=Rn,l=i==="top"&&s.top&&s.top!=="same"?s.top:s.win;if(i==="top"&&l==="glass")return Wp(n,t,e,s,o,(s.fins??5)>0);if(l==="none")return;let c=.17,h=a*(s.winH??.5),f=o+(a-h)*.42;if(l==="punched"||l==="pair"||l==="arch"||l==="round"||l==="slit"){let d=l==="pair"?2:l==="slit"?s.split||4:1;for(let u=0;u<4;u++){let p=u*sn,x=sn/d;s.accentBay===u&&s.accent&&Qo(n,e,s,"panel",s.accent,p,o,sn,a);for(let m=0;m<d;m++){let g=l==="slit"?x*.42*(s.winW??1)*2:x*(s.winW??.5)*(l==="pair"?1.6:1),y=p+m*x+(x-Math.min(g,x-4))/2,w=Math.min(g,x-4);if(l==="round"){let E=Math.min(w,h)/2,b=y+w/2,v=f+h/2;if(s.surround){let M=E+11;n.fillStyle=s.surround,n.fillRect(b-M,v-M,M*2,M*2+12)}n.fillStyle="rgba(70,72,74,.7)",n.fillRect(b-E*.7,v+E+8,E*1.4,6),n.fillStyle=s.frame,n.beginPath(),n.arc(b,v,E+3,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(b,v,E,0,Math.PI*2),n.clip(),Ys(n,t,e,s,b-E,v-E,E*2,E*2,c,1,"rgba(0,0,0,0)"),n.restore();continue}if(s.surround&&(n.fillStyle=s.surround,n.fillRect(y-9,f-8,w+18,h+16)),l==="arch"){let E=h*1.1;n.fillStyle=s.frame,Vp(n,y-3,f-3-h*.1,w+6,E+6),n.fill(),n.save(),Vp(n,y,f-h*.1,w,E),n.clip(),Ys(n,t,e,s,y,f-h*.1,w,E,c,s.split||1),n.restore()}else Ys(n,t,e,s,y,f,w,h,c,l==="slit"?1:s.split||1);if(s.apron&&(n.fillStyle=s.apron,n.fillRect(y,f+h,w,h*(s.apronH??.3))),s.sill&&(n.fillStyle=s.sill,n.fillRect(y-4,f+h,w+8,5)),s.lintel&&l!=="arch"&&(n.fillStyle=s.lintel,n.fillRect(y-5,f-11,w+10,8),n.fillStyle="rgba(0,0,0,.2)",n.fillRect(y-5,f-3,w+10,2)),s.vents&&m===0){n.fillStyle=s.vents;for(let E of u===0?[0,r]:[p])for(let b=f+2;b<f+h-4;b+=8)n.fillRect(E-6,b,3,5),n.fillRect(E+3,b,3,5)}if(s.awning){let E=y-8,b=w+16,v=Math.min(30,h*.48),M=f-v*.4;n.fillStyle="rgba(0,0,0,.28)",n.fillRect(y,M+v,w,7),n.fillStyle=s.awning,n.fillRect(E,M,b,v),n.fillStyle="rgba(255,255,255,.22)",n.fillRect(E,M,b,3),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(E,M+v-3,b,3),n.fillStyle="rgba(240,240,240,.8)",n.fillRect(E+b*.32,M+v*.45,b*.36,2)}s.ac&&i!=="ground"&&e()<s.ac&&Uf(n,y+w/2-9+(e()-.5)*20,f+h+7)}}}else if(l==="stagger"){let d=sn/4;if(s.ribs)for(let u=0;u<r;u+=d)n.fillStyle=s.ribs,n.fillRect(u-1,o,3,a),n.fillStyle="rgba(0,0,0,.16)",n.fillRect(u+2,o,2,a);for(let u=0;u<4;u++){let p=e()<.55?2:e()<.78?3:1,x=Math.floor(e()*(5-p)),m=u*sn+x*d+3,g=p*d-6;n.fillStyle=s.frame,n.fillRect(m-3,f-3,g+6,h+6),Ys(n,t,e,s,m,f,g,h,c,p)}}else if(l==="ribbon"){if(s.spandrel&&(n.fillStyle=s.spandrel,n.fillRect(0,o,r,a)),Ys(n,t,e,s,0,f,r,h,c,(s.split||3)*4),s.sill&&(n.fillStyle=s.sill,n.fillRect(0,f+h,r,7),n.fillStyle="rgba(0,0,0,.18)",n.fillRect(0,f+h+7,r,2)),s.lintel&&(n.fillStyle=s.lintel,n.fillRect(0,f-6,r,6)),s.ac&&i!=="ground")for(let d=0;d<4;d++)e()<s.ac&&Uf(n,d*sn+20+e()*80,f+h+12)}else if(l==="curtain"||l==="fins")Wp(n,t,e,s,o,l==="fins");else if(l==="pv"){let d=sn/2,u=s.pvFrame||"#8f9498";n.fillStyle=u,n.fillRect(0,o,r,a);let p=(g,y)=>{for(let w=0;w<8;w++){let E=w*d,b=n.createLinearGradient(E,g,E+d*.5,g+y);b.addColorStop(0,"#2e3c50"),b.addColorStop(1,"#151d28"),n.fillStyle=b,n.fillRect(E+3,g+3,d-6,y-6),n.fillStyle="rgba(150,170,195,.2)";for(let v=E+10;v<E+d-4;v+=8)n.fillRect(v,g+3,1,y-6);for(let v=g+10;v<g+y-4;v+=8)n.fillRect(E+3,v,d-6,1)}},x=Math.round(a*.33),m=Math.round(a*.36);p(o,x),Ys(n,t,e,s,0,o+x,r,m,c,(s.split||4)*4,s.frame),p(o+x+m,a-x-m)}else if(l==="grid"){let d=s.gridPier||16,u=14;n.fillStyle=s.spandrel||Ai(s.wall,-.06);for(let p=0;p<4;p++){let x=p*sn+d/2,m=sn-d;n.fillRect(x,o+u,m,a-u*2);let g=m*(s.winW??.8),y=(a-u*2)*(s.winH??.6),w=x+(m-g)/2,E=o+u+4;n.fillStyle="rgba(0,0,0,.35)",n.fillRect(w-4,E-4,g+8,y+8),Ys(n,t,e,s,w,E,g,y,c,s.split||2),s.ac&&e()<s.ac&&Uf(n,w+6+e()*(g-30),E+y+6),n.fillStyle="rgba(0,0,0,.28)",n.fillRect(x,o+u,m,6),n.fillRect(x,o+u,5,a-u*2)}}if(s.glassBay!=null){let d=s.glassBay*sn;n.fillStyle=s.frame,n.fillRect(d,o,sn,a),Ys(n,t,e,{...s,glass:s.bayGlass||s.glass},d+6,o,sn-12,a-10,.45,2)}s.band&&(n.fillStyle=s.band,n.fillRect(0,o+a-7,r,7)),s.piers&&Wf(n,s,o,a)}function Wf(n,t,e,s){let o=t.pierW||10;for(let i=0;i<4;i++){let r=i*sn+sn-o/2;n.fillStyle="rgba(0,0,0,.22)",n.fillRect(r+o,e,4,s),n.fillStyle=t.piers,n.fillRect(r,e,o,s),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(r,e,2,s)}}function Wp(n,t,e,s,o,i){let r=Bn,a=Rn,l=12;if(Ys(n,t,e,s,0,o,r,a-l,.45,(s.split||3)*4),n.fillStyle=s.band||s.frame,n.fillRect(0,o+a-l,r,l),n.fillStyle="rgba(0,0,0,.2)",n.fillRect(0,o+a-l-3,r,3),i){let c=(s.fins||6)*4,h=r/c;for(let f=0;f<c;f++){let d=f*h+h*.3,u=s.finW||6;n.fillStyle="rgba(0,0,0,.25)",n.fillRect(d+u-1,o,3,a),n.fillStyle=s.fin||"#eeeeea",n.fillRect(d,o,u,a)}}}function zE(n,t,e,s,o){if(PE(n,t,e,s,o),s.piers&&s.groundPiers&&Wf(n,s,o,Rn),s.groundCap){let i=Rn*.17;n.fillStyle=s.groundCap,n.fillRect(0,o,Bn,i),n.fillStyle="rgba(0,0,0,.38)";for(let r=2;r<Bn;r+=9)n.fillRect(r,o+5,4,i-9);n.fillStyle="rgba(0,0,0,.25)",n.fillRect(0,o+i,Bn,3)}}function PE(n,t,e,s,o){let i=Bn,r=Rn,a=s.ground||"same";if(a==="same")return Ya(n,t,e,s.groundWinH?{...s,winH:s.groundWinH,ac:0}:s,o,"ground");if(a==="blank")return Qo(n,e,s,s.groundMat||s.mat,s.groundWall||s.wall,0,o,i,r);if(a==="solid"){Qo(n,e,s,s.groundMat||s.mat,s.groundWall||s.wall,0,o,i,r);let c={...s,winW:.5,winH:.42,sill:null,ac:0};Ya(n,t,e,{...c,win:"punched"},o,"ground");return}let l=s.groundFrame||s.frame;if(a==="glass"||a==="shop"){let c=o+r*.16,h=r*.84-4;if(a==="shop")for(let d=0;d<4;d++){let u=["#c8463c","#2f6db3","#f0b429","#3d9a5b","#e0e0e0","#8a3fa0"];n.fillStyle=u[Math.floor(e()*u.length)],n.fillRect(d*sn+4,o+4,sn-8,r*.13),t.fillStyle="rgba(255,240,200,.8)",t.fillRect(d*sn+4,o+4,sn-8,r*.13)}else n.fillStyle=l,n.fillRect(0,o+r*.08,i,r*.08);Ys(n,t,e,s,0,c,i,h,a==="shop"?.9:.7,12,l);let f=sn*1+34;n.fillStyle="rgba(20,25,30,.55)",n.fillRect(f,c+h*.3,60,h*.7),n.fillStyle=l,n.fillRect(f+29,c+h*.3,2,h*.7)}else if(a==="pilotis"||a==="arcade"){let c=n.createLinearGradient(0,o,0,o+r);c.addColorStop(0,"#1f2226"),c.addColorStop(1,"#3a3d40"),n.fillStyle=c,n.fillRect(0,o,i,r),a==="arcade"?Ys(n,t,e,{...s,glass:[Ai(s.glass[0],-.3),Ai(s.glass[1],-.35)]},0,o+r*.22,i,r*.72,.6,12,l):IE(n,t,e,o,r),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(0,o,i,8);for(let h=0;h<=4;h++){let f=h*sn-9;Qo(n,e,s,s.mat==="brick"?"brick":"plain",s.wall,Math.max(0,f),o,18,r),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(f+15,o,3,r)}}}function IE(n,t,e,s,o){let i=Bn,r=sn/3.4,a=o/3;n.fillStyle="#6a6d70",n.fillRect(0,s,i,o*.13),n.fillStyle="#3c3f43",n.fillRect(0,s+o*.13,i,o*.75),n.fillStyle="rgba(255,255,255,.05)";for(let c=0;c<i;c+=32)n.fillRect(c,s+o*.13,1,o*.75);n.fillStyle="#56585b",n.fillRect(0,s+o*.88,i,o*.12);let l=Math.floor(e()*4);for(let c=0;c<4;c++){let h=c*sn;if(n.fillStyle="#eef0f0",n.fillRect(h+sn*.3,s+o*.045,sn*.4,3),t.fillStyle="rgba(235,245,255,.9)",t.fillRect(h+sn*.3,s+o*.045,sn*.4,3),n.fillStyle="rgba(240,240,230,.55)",n.fillRect(h+4,s+o*.93,3,o*.07),c===l){let y=1.6*r,w=2.2*a,E=h+(sn-y)/2,b=s+o*.88-w;n.fillStyle="#6f6a60",n.fillRect(E-4,b-4,y+8,w+4),n.fillStyle="#9fb0b8",n.fillRect(E,b,y,w),t.fillStyle="rgba(255,236,190,.7)",t.fillRect(E,b,y,w),n.fillStyle="rgba(255,255,255,.25)",n.fillRect(E+3,b+3,y*.18,w-6),n.fillStyle="#3d4246",n.fillRect(E+y/2-1,b,2,w),n.fillRect(E,b+w*.45,y,2),n.fillStyle="#b8b2a4",n.fillRect(E+y+8,b+w*.35,.5*r,.6*a),l=-1;continue}if(e()<.25)continue;let f=(1.75+e()*.1)*r,d=(1.45+e()*.25)*a,u=h+(sn-f)/2+(e()-.5)*10,p=s+o*.97,x=["#e9eaea","#e9eaea","#1d2023","#8e9398","#5d6266","#2f4a6e","#9b2c26"][Math.floor(e()*7)];n.fillStyle="#141516",n.fillRect(u+f*.06,p-.35*a,f*.2,.35*a),n.fillRect(u+f*.74,p-.35*a,f*.2,.35*a);let m=p-d,g=m+d*.42;n.fillStyle=x,n.beginPath(),n.moveTo(u,p-.25*a),n.lineTo(u,g+4),n.lineTo(u+f*.14,m+3),n.lineTo(u+f*.86,m+3),n.lineTo(u+f,g+4),n.lineTo(u+f,p-.25*a),n.closePath(),n.fill(),n.fillStyle="#1b2228",n.fillRect(u+f*.17,m+d*.1,f*.66,d*.28),n.fillStyle="rgba(255,255,255,.12)",n.fillRect(u+f*.2,m+d*.12,f*.2,d*.08),n.fillStyle="#c21f1f",n.fillRect(u+2,g+6,f*.17,d*.1),n.fillRect(u+f*.83-2,g+6,f*.17,d*.1),n.fillStyle="#f2f2ee",n.fillRect(u+f*.38,g+d*.2,f*.24,d*.09),n.fillStyle="rgba(0,0,0,.45)",n.fillRect(u,p-.3*a,f,.08*a)}}function Xf(n,t,e=1){let s=n,o=document.createElement("canvas");o.width=Bn*e,o.height=qs*e;let i=document.createElement("canvas");i.width=Bn*e/2,i.height=qs*e/2;let r=o.getContext("2d"),a=i.getContext("2d");r.setTransform(e,0,0,e,0,0),a.setTransform(e/2,0,0,e/2,0,0);let l=CE(t);a.fillStyle="#000",a.fillRect(0,0,Bn,qs),Qo(r,l,s,s.mat||"plain",s.wall,0,0,Bn,qs),s.parapet&&Qo(r,l,s,s.parapetMat||(s.mat==="brick"?"brick":"plain"),s.parapet,0,Tr.para,Bn,_i),r.fillStyle="rgba(255,255,255,.22)",r.fillRect(0,0,Bn,4),r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,_i-3,Bn,3),s.coping&&(r.fillStyle=s.coping,r.fillRect(0,0,Bn,6),r.fillStyle="rgba(0,0,0,.2)",r.fillRect(0,6,Bn,2)),s.piers&&s.piersTop&&Wf(r,s,0,_i);let c=s.topFloor?{...s,...s.topFloor}:s;if(s.topFloor?.wall&&Qo(r,l,c,c.mat||"plain",c.wall,0,Tr.top,Bn,Rn),c.ledge){let f=Tr.top+(Rn-Rn*(c.winH??.5))*.42+Rn*(c.winH??.5);r.fillStyle=c.ledge,r.fillRect(0,f,Bn,9),r.fillStyle="rgba(0,0,0,.32)",r.fillRect(0,f+9,Bn,4)}Ya(r,a,l,c,Tr.top,"top");for(let f=0;f<4;f++){let d=Tr.typ+f*Rn;if(f===3&&s.ground2){Qo(r,l,s,s.groundMat||s.mat,s.groundWall||s.wall,0,d,Bn,Rn),Ya(r,a,l,{...s,win:s.ground2,surround:null,ac:0},d,"typ");continue}Ya(r,a,l,s,d,"typ")}zE(r,a,l,s,Tr.ground);let h=f=>{let d=new we(f);return d.wrapS=Fe,d.wrapT=Ms,d.anisotropy=4,d.colorSpace=oe,d};return{map:h(o),em:h(i)}}me();ke();me();ke();me();ke();me();ke();var LE=11.2;var kE=.3,BE=1.8,NE=BE*1.99;var DE=kE+NE+.25,Db=LE-DE-.3;me();ke();var GE=[{name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uC55E \uB9C8\uB2F9",level:33.9-14.5,building:{name:"\uC815\uBCF4\uAE30\uC220\uAD00",floorUp:.15,noGrade:!0},pts:[[111,-14.5],[122.5,-14.5],[122.5,-21],[125.8,-21],[125.8,5],[127.5,5],[127.5,20],[81.6,19],[81.6,13.4],[111,13.4]],stairs:[{a:[114.05,-24.6],b:[113.95,-14.5],w:3.5,name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uBD81\uCABD \uACC4\uB2E8"},{a:[85.7,4.95],b:[85.6,13.4],w:6.9,name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uB0A8\uAD00 \uC11C\uCABD \uACC4\uB2E8"},{a:[103.5,5.6],b:[103.4,13.4],w:9.6,name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uB0A8\uAD00 \uB3D9\uCABD \uACC4\uB2E8"}]},{name:"21\uC138\uAE30\uAD00 \uC11C\uCABD \uAD11\uC7A5",level:17,building:{name:"21\uC138\uAE30\uAD00",h:26.6,floorUp:.1},pts:[[-122.5,-7.35],[-127.5,-7.8],[-125.16,-43.4],[-112.9,-43.4],[-114,-28.5],[-108.8,-28.1],[-109.68,-15.98],[-98.54,-15.98],[-99.1,-7.7],[-110.29,-7.7]],stairs:[{a:[-126.8,-18.45],b:[-128.05,-18.55],w:21.3,name:"21\uC138\uAE30\uAD00 \uC11C\uCABD \uD070 \uACC4\uB2E8"},{a:[-117.7,-44.8],b:[-117.7,-43.4],w:3.3,name:"21\uC138\uAE30\uAD00 \uAD11\uC7A5 \uBD81\uCABD \uACC4\uB2E8"}]},{name:"\uD559\uC0DD\uD68C\uAD00 \uC11C\uCABD \uBCBD\uB3CC\uAE38",level:14.35,color:"#9c7766",open:!0,pts:[[10.2,-59.8],[17.1,-59.8],[17.3,-46],[18,-40],[6.8,-40],[7.4,-46.1],[9.9,-46.2]],walk:[[13.65,-59.75],[13.2,-46],[12.4,-40]],stairs:[{a:[13.65,-59.75],b:[13.6,-63.6],w:6.8,name:"\uD559\uC0DD\uD68C\uAD00 \uC11C\uCABD \uACC4\uB2E8"}],reroute:[[[11,-61],[13.6,-66.2]]]},{name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8 \uCE35\uACC4\uCC38",level:15.7,color:"#9c7766",open:!0,grid:[[10,-105,16.6],[10,-100,15.7],[20,-100,15.7]],pts:[[11.9,-100.7],[17.4,-100.7],[18.6,-99],[11.9,-99]],stairs:[{a:[14.7,-100.7],b:[14.75,-103.7],w:5.5,steps:8,cheekH:.3,midRail:-1,name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8"},{a:[15.15,-97.4],b:[15.15,-99],w:6.6,cheeks:!1,name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8"}]},{name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8 \uC704",level:16.75,open:!0,groundTop:!0,pts:[[12.05,-104.95],[18.1,-104.95],[18.1,-103.7],[12,-103.7]]},{name:"\uD559\uC0DD\uD68C\uAD00 \uBD81\uC11C \uACC4\uB2E8 \uC704 \uC624\uB974\uB9C9",ramp:{a:[15,-114],b:[15,-106],y1:16.75},open:!0,groundTop:!0,pts:[[12.3,-114],[17.9,-114],[18.1,-104.95],[12.05,-104.95]]},{name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uBB38 \uAE38",level:16.45,color:"#9c7766",wall:"#9c7766",open:!0,cutPaths:!0,pts:[[98.6,-90.1],[119.35,-90.1],[119.35,-85.6],[98.6,-85.6]],stairs:[{a:[97.4,-87.75],b:[98.6,-87.75],w:3.8,color:"#9c7766",wall:"#9c7766",name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uBB38 \uAE38 \uACC4\uB2E8"},{a:[101.05,-84.3],b:[101.05,-85.6],w:2,color:"#9c7766",wall:"#9c7766",name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uC6D0 \uB760 \uACC4\uB2E8"}]},{name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uBB38 \uC55E\uB9C8\uB2F9",level:17.05,color:"#9c7766",wall:"#9c7766",open:!0,cutPaths:[[[120.7,-91.2],[129.9,-91.2],[129.3,-81.8],[120.9,-82.8],[120.7,-85.1]],[[125,-91.2],[130.9,-91.2],[131.3,-99.4],[125.2,-99.6]],[[120.4,-91.3],[125,-91.2],[125,-94.9],[120.8,-94.8],[120.3,-94.7],[119.6,-93.8],[119.4,-92.6]],[[120.9,-82.8],[134.4,-81.7],[134.3,-78.5],[120.2,-79.1],[119.6,-79.5],[119,-80.3],[118.9,-81.4],[119.4,-82.3],[119.9,-82.7]]],building:{name:"\uC778\uBB38\uD559\uAD00",floorUp:.2,ground:-.45},pts:[[120.7,-85.1],[120.9,-82.8],[119.9,-82.7],[119.4,-82.3],[118.9,-81.4],[119,-80.3],[119.6,-79.5],[120.2,-79.1],[134.3,-78.5],[134.4,-81.7],[129.3,-81.8],[129.9,-91.2],[130.9,-91.2],[131.3,-99.4],[125.2,-99.6],[125,-94.9],[120.8,-94.8],[120.3,-94.7],[119.6,-93.8],[119.4,-92.6],[120.4,-91.3],[120.7,-91.2]],stairs:[{a:[119.35,-87.75],b:[120.7,-87.75],w:3.9,color:"#9c7766",wall:"#9c7766",name:"\uC778\uBB38\uD559\uAD00 \uC815\uBB38 \uC55E \uACC4\uB2E8"}]},{name:"\uC778\uBB38\uD559\uAD00 \uC815\uBB38 \uAE38 \uBD81\uCABD \uD654\uB2E8",level:16.95,color:"#4a4036",wall:"#9c7766",pts:[[98.6,-92],[119.35,-92],[119.35,-90.1],[98.6,-90.1]]},{name:"\uC778\uBB38\uD559\uAD00 \uC815\uBB38 \uAE38 \uB0A8\uCABD \uD654\uB2E8",level:16.95,color:"#4a4036",wall:"#9c7766",pts:[[103,-85.6],[119.35,-85.6],[119.35,-83.6],[103,-83.6]]},{name:"21\uC138\uAE30\uAD00 \uC548\uB730",level:13.7,sunken:!0,pts:[[-96.82,-23.7],[-38.66,-19.35],[-36.27,-1.69],[-50.85,-2.75],[-50.78,-4.62],[-69.71,-5.95],[-69.78,-4],[-71.99,-4.24],[-71.92,-6.1],[-79.56,-6.67],[-79.59,-4.87],[-99.23,-5.9],[-98.93,-10.3],[-98.58,-15.4],[-98.02,-23.7]],stairs:[{a:[-89.3,-12.55],b:[-98.85,-12.8],w:4.3,name:"21\uC138\uAE30\uAD00 \uC548\uB730 \uACC4\uB2E8"}]},{name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9",level:23.1,color:"#9c7766",open:!0,cutPaths:!0,building:{name:"\uC11C\uC6B8\uC2DC\uB9BD\uB300\uD559\uAD50\uBC15\uBB3C\uAD00",floorUp:.3},pts:[[-250.3,-12.45],[-257.95,-12.6],[-260.35,-9.6],[-260.35,-.4],[-256.35,0],[-250.3,.1]],stairs:[{a:[-254.1,-13.35],b:[-254.1,-12.5],w:7.6,color:"#9c7766",cheeks:!1,name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9 \uBD81\uCABD \uACC4\uB2E8"},{a:[-259.75,-11.6],b:[-259.15,-11.1],w:3.9,color:"#9c7766",cheeks:!1,name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9 \uBD81\uC11C \uACC4\uB2E8"},{a:[-261.2,-6.8],b:[-260.35,-6.8],w:5.6,color:"#9c7766",cheeks:!1,name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9 \uC11C\uCABD \uACC4\uB2E8"}]},{name:"\uC2DC\uB300\uC778\uC7AC\uAD00-\uD14C\uB2C8\uC2A4\uC7A5 \uC624\uB974\uB9C9\uAE38",ramp:{a:[131.8,-190.9],b:[129.73,-222.9],y1:25.37},color:"#9c7766",rail:!0,abut:!0,pts:[[133.4,-191],[131.33,-223],[128.14,-222.79],[130.2,-190.79]]},{name:"\uD14C\uB2C8\uC2A4\uC7A5 \uC11C\uCABD \uBB38 \uC55E",level:25.37,color:"#9c7766",rail:!0,abut:!0,walk:[[129.73,-222.9],[129.53,-226.1]],pts:[[131.33,-223],[131.13,-226.2],[127.93,-225.99],[128.14,-222.79]]},{name:"\uD14C\uB2C8\uC2A4\uC7A5 \uC11C\uCABD \uBB38 \uC55E \uBD81\uCABD \uB0B4\uB9AC\uB9C9",ramp:{a:[129.31,-229.5],b:[129.53,-226.1],y1:25.37},color:"#9c7766",rail:!0,abut:!0,pts:[[131.13,-226.2],[130.91,-229.6],[127.71,-229.39],[127.93,-225.99]]},{name:"\uC790\uC8FC\uD130 \uBD81\uC11C \uACC4\uB2E8 \uC704",level:16.7,open:!0,pts:[[-91.1,-113],[-77,-112.3],[-77,-115.6],[-91.1,-115.6]]},{name:"\uC790\uC8FC\uD130 \uBD81\uC11C \uB9C8\uB2F9",level:15.45,sunken:!0,grid:[[-95,-110,16.45],[-95,-105,16.45],[-90,-110,15.3]],pts:[[-91.1,-113],[-77,-112.3],[-77.1,-110.6],[-74.4,-110.6],[-74.4,-104.6],[-76.6,-104.6],[-82.6,-102.1],[-86.8,-101.8],[-88.2,-103.5],[-91.2,-104.9]],stairs:[{a:[-83.75,-110.38],b:[-83.65,-112.63],w:13,name:"\uC790\uC8FC\uD130 \uBD81\uC11C \uB9C8\uB2F9 \uACC4\uB2E8"}]},{name:"\uC628\uC2E4 \uC11C\uCABD \uB2E8",level:18.3,open:!0,groundTop:!0,building:{inside:!0,floorUp:.3,ground:0},pts:[[125.1,54.2],[137.8,54.2],[137.4,76.5],[136.8,100.5],[120.1,102],[115.4,101.5],[116.5,82.8],[124.3,83]]},{name:"\uC628\uC2E4 \uAC00\uC6B4\uB370 \uB2E8",level:20.4,open:!0,groundTop:!0,building:{inside:!0,floorUp:.3,ground:0},pts:[[137.8,54.2],[150.9,54.2],[150.5,76.9],[150,98.7],[136.8,100.5],[137.4,76.5]]},{name:"\uC628\uC2E4 \uB3D9\uCABD \uB2E8",level:22.9,open:!0,groundTop:!0,building:{inside:!0,floorUp:.3,ground:0},pts:[[150.9,54.2],[166.5,54.9],[170.4,57],[169.4,84.4],[169.5,90.5],[150.2,90.5],[150.5,76.9]]}];var n6=[[[-263.6,-101.9],[-234.3,-115.9],[0],!1],[[-261.7,-121.65],[-255.4,-121.65],[-.5,.5],!0],[[-249.4,-122.55],[-242.6,-122.55],[-.5,.5],!0],...[[-349.3,-39.3],[-342,-42.4],[-319.8,-53.9],[-314.9,-57.5],[-300,-64]].map((n,t,e)=>t?[e[t-1],n,[-.5],!0]:null).filter(Boolean),...[[313.56,-194.58],[315.71,-192.4],[318.3,-190.38],[321.04,-188.8],[324.12,-187.35]].map((n,t,e)=>t?[e[t-1],n,[.9],!0]:null).filter(Boolean)];me();me();ke();me();var UE=-.46199,E6=-UE;var VE=3.8,WE=.8,M6=WE+VE/2;me();ke();me();ke();me();ke();var y0=3.9*Math.PI/180,I6={cx:-248.6,cz:-249,ux:Math.cos(y0),uz:-Math.sin(y0),vx:Math.sin(y0),vz:Math.cos(y0)};me();ke();var N6=new _e,D6=new A,G6=new A,F6=new A(0,1,0);me();ke();me();ke();function w0(n,t){if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let[s,o]=n[e-1],[i,r]=n[e];return i-s<1e-9?r:o+(r-o)*(t-s)/(i-s)}return n[n.length-1][1]}function jp(n,t){let e=new Nt(t),s=n.attributes.position.count,o=new Float32Array(s*3);for(let i=0;i<s;i++)o[i*3]=e.r,o[i*3+1]=e.g,o[i*3+2]=e.b;return n.setAttribute("color",new He(o,3)),n}function qf(n,t){let e=new te;return e.setAttribute("position",new Bt(n,3)),e.computeVertexNormals(),t?jp(e,t):e}function qa(n,t){return n.index&&(n=n.toNonIndexed()),n.deleteAttribute("uv"),t?jp(n,t):n}var wn=(n,t,e,s,o,i,r)=>qa(new $(n,t,e).translate(s,o,i),r);function XE(n,t,e){let[s,o,i]=n,r=[o[0]-s[0],o[1]-s[1],o[2]-s[2]],a=[i[0]-s[0],i[1]-s[1],i[2]-s[2]],l=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]];l[0]*t[0]+l[1]*t[1]+l[2]*t[2]<0&&(n=n.slice().reverse());let c=[];for(let h=1;h+1<n.length;h++)c.push(...n[0],...n[h],...n[h+1]);return qf(c,e)}function Xp(n,t){let e=n.map(a=>t(a).map(([l,c])=>[a,c,l])),s=e[0].length,o=[],i=(a,l,c)=>o.push(...a,...l,...c);for(let a=0;a+1<e.length;a++)for(let l=0;l<s;l++){let c=(l+1)%s,h=e[a][l],f=e[a+1][l],d=e[a+1][c],u=e[a][c];i(h,f,d),i(h,d,u)}let r=(a,l)=>{let c=[0,1,2].map(h=>a.reduce((f,d)=>f+d[h],0)/s);for(let h=0;h<s;h++){let f=(h+1)%s;l?i(c,a[f],a[h]):i(c,a[h],a[f])}};return r(e[0],!1),r(e[e.length-1],!0),qf(o)}function Yp(n,t,e,s){let o=rs.triangulateShape(n.map(([r,a])=>new Mt(r,a)),[]),i=[];for(let r of[1,-1])for(let a of o){let[l,c,h]=a.map(f=>n[f]);((c[0]-l[0])*(h[1]-l[1])-(c[1]-l[1])*(h[0]-l[0]))*r<0&&([c,h]=[h,c]);for(let[f,d]of[l,c,h])i.push(f,d,r*(t(f,d)+e))}return qf(i,s)}var Yf={morning:{L:3.595,W:1.595,H:1.485,axles:[1.15,-1.25],R:.29,clr:.16,noseH:.76,xa:.92,cowlH:.93,xw:.12,xc:-1.38,xr:-1.7,beltR:1,tumble:.15,aPil:.1,cPil:.24,B:[-.36],lamp:"pair",tail:"pair",grille:.8},ray:{L:3.595,W:1.595,H:1.7,axles:[1.18,-1.34],R:.29,clr:.16,noseH:.86,xa:1.06,cowlH:.99,xw:.42,xc:-1.64,xr:-1.71,beltR:1.02,tumble:.08,aPil:.12,cPil:.16,B:[-.22,-1.18],lamp:"pair",tail:"vert",grille:.55},avante:{L:4.71,W:1.825,H:1.42,axles:[1.455,-1.265],R:.315,clr:.15,noseH:.72,xa:1.02,cowlH:.91,xw:.08,xc:-.95,xr:-1.62,beltR:.98,deck:.98,tumble:.17,aPil:.11,cPil:.3,B:[-.24],lamp:"pair",tail:"bar",grille:1.05},sonata:{L:4.91,W:1.86,H:1.445,axles:[1.505,-1.335],R:.33,clr:.15,noseH:.72,xa:1.1,cowlH:.9,xw:.1,xc:-.98,xr:-1.86,beltR:.98,deck:.97,tumble:.17,aPil:.11,cPil:.32,B:[-.24],lamp:"pair",tail:"bar",grille:1.1},grandeur:{L:5.035,W:1.88,H:1.46,axles:[1.5375,-1.3575],R:.34,clr:.15,noseH:.8,xa:1.18,cowlH:.95,xw:.22,xc:-.95,xr:-1.72,beltR:1,deck:1.01,tumble:.16,aPil:.12,cPil:.34,B:[-.2],lamp:"bar",tail:"bar",grille:1.25},tucson:{L:4.63,W:1.865,H:1.665,axles:[1.395,-1.36],R:.36,clr:.21,noseH:.92,xa:1.22,cowlH:1.06,xw:.42,xc:-1.95,xr:-2.2,beltR:1.12,tumble:.14,aPil:.12,cPil:.4,B:[-.15,-1.25],lamp:"pair",tail:"pair",grille:1.2,clad:!0,rails:!0,rim:"#7d8287"},sorento:{L:4.815,W:1.9,H:1.7,axles:[1.4575,-1.3575],R:.37,clr:.21,noseH:.98,xa:1.28,cowlH:1.09,xw:.5,xc:-2.08,xr:-2.3,beltR:1.14,tumble:.13,aPil:.12,cPil:.3,B:[-.12,-1.3],lamp:"pair",tail:"vert",grille:1.3,clad:!0,rails:!0},carnival:{L:5.155,W:1.995,H:1.775,axles:[1.6,-1.49],R:.355,clr:.18,noseH:.95,xa:1.55,cowlH:1.08,xw:.6,xc:-2.35,xr:-2.5,beltR:1.1,tumble:.1,aPil:.14,cPil:.28,B:[.15,-1.45],lamp:"pair",tail:"bar",grille:1.35,rails:!0},porter:{L:5.115,W:1.69,H:1.97,axles:[1.62,-1.02],R:.33,Rr:.29,clr:.46,noseH:1.3,xa:2.42,cowlH:1.32,xw:2.2,xc:.95,xr:.88,beltR:1.3,tumble:.06,aPil:.09,cPil:.2,B:[],cab:.86,bedW:1.74,rearPane:[.2,.7,.32],rim:"#c3c7cb"}};Yf.taxi={...Yf.sonata,sign:!0};function YE(n){let{L:t,W:e,H:s,R:o,clr:i}=n,r=t/2,a=e/2,l=o+.075,c=n.cab??-r,h=n.cab!==void 0,f=n.deck!==void 0?[[c,n.deck-.1],[c+.12,n.deck],[n.xr,n.beltR],[n.xa,n.cowlH],[r-.1,n.noseH],[r,n.noseH-.07]]:[[c,n.beltR-(h?.02:.08)],[n.xr,n.beltR],[n.xa,n.cowlH],[r-.1,n.noseH],[r,n.noseH-.07]],d=[[c,i+(h?.03:.16)],[c+.35,i],[r-.35,i],[r,i+.13]],u=h?[[c,a*.98],[c+.08,a],[r-.25,a],[r,a*.93]]:[[c,a*.84],[c+.18,a*.95],[c+.55,a],[r-.65,a],[r-.22,a*.94],[r,a*.78]],p=[[n.xr,n.beltR],[n.xc,s-.05],[n.xc+.3,s-.015],[n.xw-.35,s],[n.xw,s-.04],[n.xa,n.cowlH]],x=j=>w0(f,j),m=j=>w0(d,j),g=j=>w0(u,j),y=j=>w0(p,j),w=j=>{let ct=m(j);for(let xt of n.axles){let rt=Math.abs(j-xt);rt<=l+1e-6&&(ct=Math.max(ct,o+Math.sqrt(Math.max(0,l*l-rt*rt))))}return ct},E=(j,ct,xt)=>[...new Set(j)].filter(rt=>rt>=ct-1e-6&&rt<=xt+1e-6).sort((rt,ot)=>rt-ot).filter((rt,ot,Xt)=>ot===0||rt-Xt[ot-1]>.01),b=[...f,...d,...u].map(([j])=>j);for(let j of n.axles){for(let ct of[-1,-.87,-.5,0,.5,.87,1])b.push(j+ct*l);b.push(j-l-.012,j+l+.012)}let v=j=>{let ct=m(j),xt=x(j),rt=g(j),ot=xt-Math.min(.09,(xt-ct)*.3),Xt=Math.min(w(j),ot-.07),Rt=Math.min(Xt+.06,ot-.01),jt=[[rt-.27,ct],[rt-.27,Xt],[rt-.03,Xt],[rt,Rt],[rt,ot],[rt-.07,xt]];return[...jt,...jt.slice().reverse().map(([ee,Z])=>[-ee,Z])]},M=[Xp(E(b,c,r),v)],T=j=>{let ct=x(j)-.02,xt=Math.max(0,y(j)-ct),rt=g(j)-.045;return{yb:ct,hg:xt,d:Math.min(.045,xt*.3),wb:rt,wt:rt-n.tumble*Math.min(1,xt/(s-n.cowlH)),k:Math.min(1,xt/.2)}},I=j=>{let ct=T(j),xt=[[ct.wb,ct.yb],[ct.wt,ct.yb+ct.hg-ct.d],[ct.wt-.05*ct.k,ct.yb+ct.hg]];return[...xt,...xt.slice().reverse().map(([rt,ot])=>[-rt,ot])]};M.push(Xp(E([n.xr,n.xc,n.xc+.3,n.xw-.35,n.xw,n.xa,...u.map(([j])=>j),...f.map(([j])=>j)],n.xr,n.xa),I));let z=(j,ct)=>{let xt=T(j),rt=Math.min(1,Math.max(0,(ct-xt.yb)/Math.max(.01,xt.hg-xt.d)));return xt.wb+(xt.wt-xt.wb)*rt},B=T(n.xa-.2);for(let j of[1,-1])M.push(wn(.2,.12,.16,n.xa-.22,n.cowlH+.14,j*(B.wb+.08)));let G=[],O=(j,ct,xt,rt,ot)=>{let Xt=T(j),Rt=T(ct),jt=y(j),ee=y(ct),Z=Xt.wt-.05*Xt.k,Tt=Rt.wt-.05*Rt.k,St=ct-j,Ut=ee-jt,Pt=Math.hypot(St,Ut),ge=Ut/Pt,Zt=-St/Pt,se=(ve,it)=>[j+St*ve+ge*.012,jt+Ut*ve+Zt*.012,it*(Z+(Tt-Z)*ve-ot)];return XE([se(xt,1),se(rt,1),se(rt,-1),se(xt,-1)],[ge,Zt,0])};G.push(O(n.xa,n.xw,.05,.95,.07));let[k,V,J]=n.rearPane||[.06,.94,.08];G.push(O(n.xc,n.xr,k,V,J));let W=j=>Math.min(y(j+n.aPil),y(j-n.cPil))-.08,gt=[],X=[];for(let j=n.xr;j<=n.xa+1e-6;j+=.08){let ct=x(j)+.03,xt=W(j);xt-ct>.03&&(gt.push([j,ct]),X.push([j,xt]))}gt.length>1&&G.push(Yp([...gt,...X.reverse()],z,.012));let K=[],lt=[],yt=(j,ct,xt,rt,ot,Xt,Rt,jt)=>{K.push(wn(j,ct,xt,rt,ot,Xt,Rt)),lt.push(wn(j+.01,ct+.01,xt+.01,rt+Math.sign(rt)*.006,ot,Xt,jt))},Yt="#fff3d6",nt="#ff2418";for(let j of n.B)K.push(Yp([[j-.045,x(j)+.02],[j+.045,x(j)+.02],[j+.045,W(j)+.01],[j-.045,W(j)+.01]],z,.02,"#111214"));if(n.axles.forEach((j,ct)=>{let xt=ct===0?o:n.Rr||o,rt=h&&ct>0,ot=(h&&ct>0?n.bedW/2:a)-(rt?.2:.14);for(let Xt of[1,-1]){K.push(qa(new zt(xt,xt,rt?.3:.21,14).rotateX(Math.PI/2).translate(j,xt,Xt*ot),"#1a1b1d"));let Rt=new Nn(xt*.64,14);if(Xt<0&&Rt.rotateY(Math.PI),K.push(qa(Rt.translate(j,xt,Xt*(ot+(rt?.152:.107))),n.rim||"#a4a9ae")),!(h&&ct>0)){let jt=new Nn(l,10,0,Math.PI);Xt<0&&jt.rotateY(Math.PI),K.push(qa(jt.translate(j,o,Xt*(a-.265)),"#0b0b0c"))}}}),h){for(let Xt of[1,-1])yt(.05,.15,.3,r+.005,.98,Xt*.58,"#e3e8eb",Yt),K.push(wn(.05,.15,.08,r+.005,.98,Xt*.78,"#de8b2c"));K.push(wn(.04,.16,.7,r+.005,.98,0,"#202124")),K.push(wn(.14,.22,n.bedW,r+.02,.56,0,"#4b4e52")),K.push(wn(.02,.11,.52,r+.1,.56,0,"#f1f1ec"));let j="#c9ccce",ct=n.bedW/2,xt=n.cab-.08,rt=xt+r,ot=(xt-r)/2;K.push(wn(rt,.1,n.bedW,ot,.83,0,j));for(let Xt of[1,-1])K.push(wn(rt,.4,.035,ot,1.08,Xt*(ct-.018),j));K.push(wn(.035,.4,n.bedW,-r+.018,1.08,0,j)),K.push(wn(.05,.8,n.bedW-.06,xt-.03,1.28,0,"#3a3c40")),K.push(wn(rt,.18,.9,ot,.69,0,"#1c1d1f"));for(let Xt of[1,-1])K.push(wn(.75,.03,.36,n.axles[1],.77,Xt*(ct-.2),"#1c1d1f")),yt(.05,.1,.22,-r-.01,.7,Xt*.66,"#a3141b",nt);K.push(wn(.08,.08,1.4,-r+.04,.62,0,"#2a2b2d")),K.push(wn(.02,.11,.52,-r-.03,.72,0,"#f1f1ec"))}else{let j=n.noseH,ct=x(-r+.02)-.07,xt="#f1f1ec";if(n.lamp==="bar"){yt(.08,.035,a*1.55,r-.06,j-.035,0,"#f3f6f8",Yt);for(let ot of[1,-1])yt(.1,.07,a*.3,r-.02,j-.2,ot*a*.6,"#dfe5e9",Yt)}else for(let ot of[1,-1])yt(.16,.09,a*.42,r-.07,j-.07,ot*a*.58,"#e3e8eb",Yt);let rt=j-i-.34;if(K.push(wn(.06,rt,a*n.grille,r-.02,i+.2+rt/2,0,"#17181a")),K.push(wn(.05,.08,a*1.25,r-.012,i+.18,0,"#202124")),K.push(wn(.02,.11,.52,r+.016,i+.29,0,xt)),n.tail==="bar"){yt(.06,.04,a*1.6,-r+.02,ct,0,"#a3141b",nt);for(let ot of[1,-1])yt(.08,.08,a*.34,-r+.03,ct-.03,ot*a*.6,"#8f1218",nt)}else if(n.tail==="vert")for(let ot of[1,-1])yt(.09,.3,.13,-r+.04,ct-.12,ot*a*.78,"#9a161c",nt);else for(let ot of[1,-1])yt(.1,.1,a*.4,-r+.04,ct-.02,ot*a*.6,"#9a161c",nt);if(K.push(wn(.02,.11,.52,-r-.016,(i+.16+ct)/2-.04,0,xt)),K.push(wn(.05,.07,a*1.45,-r+.008,i+.205,0,"#232427")),n.clad){for(let Rt of n.axles)for(let jt of[1,-1]){let ee=new Yo(l-.01,l+.06,12,1,0,Math.PI);jt<0&&ee.rotateY(Math.PI),K.push(qa(ee.translate(Rt,o,jt*(a+.006)),"#222326"))}let[ot,Xt]=n.axles;for(let Rt of[1,-1])K.push(wn(ot-Xt-2*l,.14,.02,(ot+Xt)/2,i+.08,Rt*(a+.004),"#222326"))}if(n.rails){let ot=T((n.xw+n.xc)/2),Xt=n.xc+.3,Rt=n.xw-.35;for(let jt of[1,-1])K.push(wn(Rt-Xt,.05,.045,(Xt+Rt)/2,s+.018,jt*(ot.wt-.1),"#2a2b2e"))}n.sign&&K.push(wn(.24,.14,.52,-.3,s+.06,0,"#f2e6b3"))}return{body:Kt(M),glass:Kt(G),detail:Kt(K),lamps:Kt(lt),len:t}}var qE=Object.fromEntries(Object.entries(Yf).map(([n,t])=>[n,YE(t)])),jE=Object.keys(qE);var qp={morning:[["#f0f1ef",30],["#aeb2b6",10],["#5b5f64",10],["#16171a",8],["#c63a2e",6],["#e3c24f",5],["#7fb8ad",5],["#d9cdb4",5],["#3f6aa0",5],["#e07a35",3]],carnival:[["#eef0ef",34],["#16171a",26],["#5b5f64",16],["#2b3c55",8],["#aeb2b6",8],["#6e5a48",4]],porter:[["#f1f2f0",70],["#3966a8",18],["#b3b7bb",8],["#2d3036",4]],taxi:[["#dc9a52",70],["#eef0ef",30]]};qp.ray=qp.morning;me();ke();me();me();ke();me();ke();var dv={C:[192.5,-64],rIn:25.3,rOut:43.2,n:6,a0:9*Math.PI/180,a1:91*Math.PI/180,chan:50.6*Math.PI/180,chanW:2.5,cap:.35,blend:10,edge:4},pv={rIn:6.5,rOut:14.3,ring:16.6,n:6,a0:9*Math.PI/180,a1:96*Math.PI/180,pad:2.7,edge:2.5,cap:.4,lift:.22,rail:1.05};me();me();me();ke();var $p=14.5,yv={building:"\uB300\uD559\uBCF8\uBD80",level:36.4-$p,foot:34.9-$p,floorUp:.15,top:[-154.1,-150.5],bot:[-153.1,-139],w:6.8,flights:[{v:1.6,n:6},{v:5.12,n:7},{v:10.24,n:3,wide:[-3.9,3.55]}],tread:.42,pots:[{v:.8,r:.45},{v:4.62,r:.42},{v:9.15,r:.62}],beds:{west:3,east:4.4,v0:-.5,v1:10.24},westBed:{x0:-189.2,xm:-186.6,x1:-184.1,z0:-177.5,z1:-152.5},footWalls:[{side:1,pts:[[-157.1,-138.9],[-157,-137.3],[-157.1,-135.7],[-157.45,-134.7],[-158.15,-134.1],[-159.25,-133.9],[-161.95,-133.8]]},{side:-1,pts:[[-149.6,-139.2],[-149.55,-138],[-149.25,-137.1],[-148.6,-135.8],[-147.9,-134.9],[-146.9,-134.35],[-143.6,-134.3]]}],railFoot:[[-156.95,-137.4],[-149.7,-138.2]],westSteps:{x0:-189.2,x1:-185,z0:-156.7,n:7},westStair:{pts:[[-185.95,-178.1],[-187,-191.55],[-187.9,-203.2]],w:2,at35:11.5},box:{x0:-188,x1:-133,z0:-178,z1:-133},stairCols:[-157.9,-149.8],eastSteps:[{pts:[[-133.9,-169.85],[-124.75,-170.6]],w:3.6},{pts:[[-133.6,-163.4],[-124.15,-164]],w:3}]};me();ke();me();ke();var Hv={x:-180.85,z:-134.35,type:"twin",rot:Math.atan2(.94,.34)};var ZE=[[-349.3,-39.3],[-342,-42.4],[-319.8,-53.9],[-314.9,-57.5],[-300,-64]],JE=(n,t,e)=>{for(let s=1;s<n.length;s++){let[o,i]=n[s-1],[r,a]=n[s],l=Math.hypot(r-o,a-i);if(t<=l||s===n.length-1){let c=(r-o)/l,h=(a-i)/l;return[o+c*t+h*e,i+h*t-c*e]}t-=l}};var Cv=[3,10,17,24,31,38,45,52].map(n=>JE(ZE,n,1.4));var b0={x:-88.2,z0:-84.9,groups:[2,1,2,1],pair:.64,gap:2.2,rot:Math.PI/2,stones:[-96,-81.3]},zv=b0.groups.reduce((n,t,e)=>{let s=n.length?n[n.length-1]-(b0.gap+.62):b0.z0;for(let o=0;o<t;o++)o&&(s-=b0.pair),n.push(s);return n},[]);var Pv={x:5,z:-133,rot:Math.PI/3};me();ke();me();ke();var QE="#5c391c";var kv=new pe({color:QE,side:Sn});var Bv=new Ot({vertexColors:!0,roughness:.8,side:Pe});var Rr=[26.55,-59.48],T0=[28.33,-96],Kp=Math.hypot(T0[0]-Rr[0],T0[1]-Rr[1]),S0=[(T0[0]-Rr[0])/Kp,(T0[1]-Rr[1])/Kp],Zp=[-S0[1],S0[0]],jf=(n,t)=>[Rr[0]+S0[0]*n+Zp[0]*t,Rr[1]+S0[1]*n+Zp[1]*t],Io={depth:5.5,tower:30.8,piers:[.65,6.65,12.65,18.65,24.65],pw:1.2,door:22.45,ramp:[19.25,21.05,5.6],tread:.34,statue:[17.4,-2],liftFloors:2,fh:3.5},_r=[79.27,-93.37],R0=[77.45,-56.97],Jp=Math.hypot(R0[0]-_r[0],R0[1]-_r[1]),_0=[(R0[0]-_r[0])/Jp,(R0[1]-_r[1])/Jp],Qp=[_0[1],-_0[0]],tM=(n,t)=>[_r[0]+_0[0]*n+Qp[0]*t,_r[1]+_0[1]*n+Qp[1]*t],$f={s0:13.8,s1:27,d:6,h:.28},v0=(n,t,e,s,o)=>[n(t,s),n(e,s),n(e,o),n(t,o)];var eM=[v0(jf,-.5,Io.tower,-1,Io.depth),v0(jf,Io.ramp[0]-.4,Io.ramp[1]+.4,-Io.ramp[2]-.5,0),v0(jf,Io.statue[0]-1.4,Io.statue[0]+1.4,Io.statue[1]-1.4,Io.statue[1]+1.4),v0(tM,$f.s0-.3,$f.s1+.3,0,$f.d+.6)];me();ke();var nM=[{at:[-29.6,-26],dir:[0,1],tiers:4},{at:[-29.6,3],dir:[0,1],tiers:4},{at:[-7.8,-6],dir:[0,1],tiers:3},{at:[-355.6,-13],dir:[.6,.8],tiers:4,color:"#2f5fa8",keep:!0}],sM=nM.filter(n=>n.keep).map(({at:[n,t],dir:[e,s]})=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([o,i])=>[n+e*3.1*o-s*.6*i,t+s*3.1*o+e*.6*i]));me();ke();me();ke();var Ja=n=>n*Math.PI/180;function pn(n,t){let e=Math.cos(Ja(t)),s=Math.sin(Ja(t));return{F:(i,r)=>[+(n[0]+e*i-s*r).toFixed(2),+(n[1]+s*i+e*r).toFixed(2)],U:[e,s],V:[-s,e]}}function ne(n,t,e,s,o,i,r){let a=l=>{let c=l[1]==="u"?n.U:n.V,h=l[0]==="-"?-1:1;return[c[0]*h,c[1]*h]};return{o:n.F(t,e),u:a("+"+s),n:a(o),count:i,...r?{w:r}:{}}}var Ar=pn([-132,-103],4.3),Hs=pn([-106,38],1.5),Vn=pn([70.2,-6.2],24.9),js=pn([38,-34],1.5),Ci=pn([38,-208],-2.6),$a=pn([-24,-170],-2.6),A0=pn([-184,-170],-1.7),H0=pn([103.3,-191.2],-3.5),Kf=pn([32,50.4],3.5),Ka=pn([-56.5,-219.45],-1),C0=pn([-124.1,-243.5],-5.6),oM=pn([-238.9,-584.65],90),iM=pn([-246,-581.6],90),t1=pn([-242.6,-574.6],0),_n=pn([-662,-552],-60),ti=pn([-595.7,-520.3],-55.2),Za=pn([-567.9,-571.5],33.2),Zf=pn([-1052.9,-690.1],-25.4),z0=pn([-1154,74.9],-43.2),Cs=pn([-995.3,420.1],-56.6),zs=pn([285,-742],-18.5),P0=pn([-224.75,-787.5],-6.6),rM=pn([-219.5,-777.9],-4.8),$s=pn([376.25,-523.1],-16.6),L0=pn([369,-446.2],64.4);function I0(n,t,e,s,o,i,r=45,a=2.5){let l=Ja(r),c=s==="+v"?1:-1,h=o*Math.cos(l),f=c*Math.sin(l);return{o:n.F(t,e),u:n.U,n:[n.U[0]*h+n.V[0]*f,n.U[1]*h+n.V[1]*f],count:i,w:a/Math.sin(l)}}function fs(n,t,e,s,o,i,r="u"){let a=ne(n,t,e,r,s,1);return{o:a.o,u:a.u,n:a.n,w:o,hatch:i}}var Zv=[{name:"\uAC74\uC124\uACF5\uD559\uAD00 \uB3D9\uCABD",near:[-114,-82],rows:[ne(Ar,8,6.4,"v","-u",10),ne(Ar,15,6,"v","+u",17),ne(Ar,25,6,"v","-u",17),ne(Ar,31,-12.5,"v","+u",24)],moves:[{from:[-121.3,-98.1],to:Ar.F(11.5,4)},{from:[-125.6,-51.5],to:Ar.F(11.5,50.9)}],lower:[[-130,-100,-125,-95],[-125,-100,-125,-95],[-130,-95,-125,-95],[-130,-90,-125,-90],[-130,-85,-125,-85],[-130,-80,-125,-80],[-130,-75,-125,-75],[-130,-70,-125,-70],[-130,-65,-125,-65]],raise:[-100,-95,-90,-85,-80,-75,-70,-65,-60,-55].map(n=>[-95,n,-100,n,99]),plane:[[-129,-95,17.6],[-94,-95,16.55],[-129,-50,17.6]]},{name:"\uC790\uC5F0\uACFC\uD559\uAD00 \uB3D9\uCABD",near:[-90,50],pts:[Hs.F(4,-2),Hs.F(35.6,-2),Hs.F(35.6,19.8),Hs.F(4,19.8)],rows:[ne(Hs,9.2,1,"v","-u",5),ne(Hs,14.4,-.5,"v","+u",6),ne(Hs,24.6,-.5,"v","-u",6),ne(Hs,30.3,-.5,"v","+u",7)],aisle:{ends:[[-78,31.7],[-94.1,30.5]],pts:[[-78,31.7],Hs.F(27.6,-1),Hs.F(27.6,17),Hs.F(11.8,17),Hs.F(11.8,-1),[-94.1,30.5]]}},{name:"\uB300\uAC15\uB2F9 \uB3D9\uCABD",near:[58,5],pts:[js.F(.3,2.3),js.F(30.5,2.3),Vn.F(5.6,-12),Vn.F(5.6,45),Vn.F(-5.3,50.5),Vn.F(-9.8,50),Vn.F(-9.8,39),Vn.F(-5.3,39),Vn.F(-5.3,15.2),Vn.F(-10.6,15.2),Vn.F(-10.6,-1.6),Vn.F(-5.3,-1.6),Vn.F(-5.3,-6),js.F(29,15),js.F(22.5,15),js.F(22.5,19.8),js.F(.3,19.8)],rows:[ne(Vn,.2,-11.5,"v","+u",14),ne(Vn,.2,27.3,"v","+u",6),ne(Vn,-4.6,-.3,"v","-u",6),ne(Vn,-4.4,39.5,"v","-u",4),ne(js,1.8,9.3,"u","-v",9),ne(js,2.3,14.6,"u","+v",8)],marks:[fs(js,24.3,9.3,"-v",2.3,1.2),fs(Vn,.2,23.5,"+u",2.5,1.3,"v")],moves:[{from:[70.2,-6.2],to:Vn.F(-2.4,0)},{from:[40.8,-24.8],to:js.F(2,12)},{from:[63.2,-23.7],to:js.F(25.5,12)}],insert:[{after:[47.2,43.4],before:[70.2,-6.2],pt:Vn.F(-2.5,47)}],raise:[[55,-5,60,-5,14.78],[55,0,60,0,14.78],[55,5,60,5,14.78]]},{name:"\uBC30\uBD09\uAD00 \uB3D9\uCABD",near:[45,-175],rows:[ne(Ci,8.7,14.5,"v","-u",12),ne(Ci,11.2,10.7,"v","+u",2),ne(Ci,15.4,26.5,"v","+u",9),ne(Ci,25,25.5,"u","+v",11),ne($a,18.6,12,"u","-v",6,2.32),ne($a,50.9,11.2,"u","-v",6),ne($a,5.5,16.9,"u","+v",9),ne($a,47.6,16,"u","+v",12)],marks:[fs($a,46.6,11.2,"-v",2.6,1.7)],nudge:[{from:[8.2,-164.8],to:[9.3,-164.9]},{from:[8.5,-160.6],to:[9.6,-160.65]}],moves:[{from:[60.9,-183.1],to:Ci.F(21.75,22.7)},{from:[87.8,-185.5],to:Ci.F(48.73,22.7)}],insert:[{after:[44.3,-198.3],before:[50.6,-184.3],pt:Ci.F(8.6,15)}],lower:[[-20,-155,-15,-155]]},{name:"\uB300\uD559\uBCF8\uBD80 \uB0A8\uC11C\uCABD",near:[-174,-162],rows:[ne(A0,.4,5.2,"u","-v",5),ne(A0,5.4,11,"v","-u",2)],marks:[fs(A0,12.9,5.2,"-v",2.25,.5),fs(A0,15.65,5.2,"-v",2.25,.5)]},{name:"\uAD11\uC7A5 \uB0A8\uCABD \uC21C\uD658\uB85C \uBD81\uCABD \uAC00",near:[-40,31.5],add:!0,pts:[[-63,28.85],[-50,29.7],[-33.8,30.65],[-25,30.65],[-20,33],[-16.8,34.6],[-16.8,37.4],[-29.4,35.6],[-50,33.9],[-63,32.9]],rows:[]},{name:"\uBC84\uC2A4 \uCC28\uACE0\uC9C0",near:[-355,0],rows:[],pts:[[-365.3,-3.5],[-364.9,-8],[-361,-8],[-361.2,-4.3],[-359.4,-1.8],[-358.7,-1.3],[-345.1,-1.2],[-345.2,9.7],[-353.3,9.7],[-353.3,14.2],[-383.9,14.2],[-383.9,-1.8],[-367.2,-1.8]],aisle:{ends:[[-359.3,-24.8],[-358.8,8.4]],pts:[[-359.3,-24.8],[-362.6,-19],[-362.6,-4.5],[-361.2,1]]}},{name:"\uAC74\uC124\uACF5\uD559\uAD00 \uB0A8\uCABD (\uBCC4\uAD00 \uC790\uB9AC)",near:[-150.6,-21.3],drop:!0},{name:"\uC2DC\uB300\uC778\uC7AC\uAD00 \uB0A8\uCABD",near:[110,-194],add:!0,pts:[H0.F(-3.9,-5.3),H0.F(17.9,-5.3),[120.3,-199.45],[127.06,-200.04],[129.7,-199.9],[130.3,-189.6],[121.6,-189.6],[104.2,-190.2],[101.3,-191.5],[99.4,-192.5]],rows:[ne(H0,0,0,"u","-v",7)],marks:[fs(H0,-3.8,0,"-v",2.4,1.4)],lower:[100,105,110,115,120,125].map(n=>[n,-195,n,-190])},{name:"\uC790\uC5F0\uACFC\uD559\uAD00 \uB3D9\uCABD \uD1B5\uB85C",near:[34,58],add:!0,pts:[[31.3,50],Kf.F(5,-.4),Kf.F(5,15.8),[31.1,66]],rows:[ne(Kf,0,0,"v","+u",6,2.6)]},{name:"\uCC3D\uC758\uD601\uC2E0\uAD00 \uC11C\uCABD \uD2C8",near:[-53,-212],add:!0,pts:[[-61.9,-220.7],[-44.6,-221],Ka.F(11.9,14.4),Ka.F(11.9,18),Ka.F(-5.2,18),[-62.1,-212.4],[-62,-216]],rows:[ne(Ka,0,2.5,"v","-u",6),ne(Ka,6.75,-.8,"v","+u",6)],plane:[[-60.1,-210.2,20.5],[-41.5,-208.5,20.5],[-53,-221,20.6]]},{name:"\uD718\uACBD\uCD08 \uCC28\uC591 \uC8FC\uCC28\uC7A5",near:[-110,-240],rows:[ne(C0,-7.3,-.8,"u","-v",20,2.48),ne(C0,-7.1,6.8,"u","+v",19,2.48)],nudge:[{from:[-84,-256],to:[-82,-256.2]}],aisle:{ends:[[-135.1,-237.9],[-82.6,-242.1]],pts:[[-135.1,-237.9],C0.F(-6,2.7),C0.F(41.5,2.7)]}},{name:"\uB3D9\uCABD \uB9C8\uB2F9 \uC8FC\uCC28\uC7A5",near:[371.9,-414.7],pave:"concrete",rows:[{...ne(L0,8.5,5,"u","-v",20),fill:.2},{...ne(L0,9.5,17,"u","+v",9),fill:.75},{...ne(L0,43.5,17,"u","+v",6),fill:.75}],lower:[[365,-445,360,-445],[370,-445,360,-445],[370,-440,365,-440],[370,-435,365,-435],[375,-435,365,-435],[375,-430,370,-430],[375,-425,370,-425],[380,-425,370,-425],[380,-420,375,-420],[380,-415,375,-415],[385,-415,375,-415],[385,-410,380,-410],[385,-405,380,-405],[390,-405,380,-405],[390,-400,385,-400],[390,-395,385,-395],[395,-395,385,-395],[390,-390,385,-390],[395,-390,385,-390]],raise:[[355,-415,360,-415,99],[360,-410,365,-410,99],[360,-405,365,-405,99],[365,-400,370,-400,99],[365,-395,370,-395,99],[370,-390,375,-390,99],[370,-385,375,-385,99]]},{name:"\uBD81\uB3D9\uCABD \uD070 \uC8FC\uCC28\uC7A5",near:[307.7,-716.8],nudge:[{from:[318.4,-754.1],to:zs.F(37.5,-.9)},{from:[334.8,-723.9],to:zs.F(45.5,33)},{from:[323.7,-704],to:zs.F(30,48.5)},{from:[317.3,-688.4],to:zs.F(20.5,61)}],rows:[ne(zs,3.3,6.7,"u","+v",14),ne(zs,3.3,16.7,"u","-v",14),ne(zs,2.6,22.5,"u","+v",16),ne(zs,2.6,32.5,"u","-v",16),ne(zs,2.1,38.6,"u","+v",11),ne(zs,2.1,48.6,"u","-v",10),ne(zs,1.6,54.4,"u","+v",7),ne(zs,1.6,64.4,"u","-v",6)].map((n,t)=>({...n,fill:[.85,.7,.5,.75,.7,.4,.3,.65][t]}))},{name:"\uB9DD\uC6B0\uB85C \uB0A8\uCABD \uC791\uC740 \uB9C8\uB2F9",near:[-244,-580],pave:"concrete",rows:[{...ne(oM,0,0,"u","-v",4),fill:1},{...ne(iM,0,0,"u","+v",3,2.6),fill:1}]},{name:"\uB9DD\uC6B0\uB85C \uB0A8\uCABD \uB124\uBAA8 \uB9C8\uB2F9",near:[-235,-565],pave:"concrete",rows:[{...ne(t1,7.2,6.6,"u","-v",3),fill:1},{...ne(t1,1.65,12.1,"u","+v",5),fill:.8}]},{name:"\uCCAD\uB7C9\uACE0 \uC785\uAD6C \uAE38 \uC606 \uC8FC\uCC28\uC7A5",near:[-654,-575],pts:[_n.F(45.4,-13.3),_n.F(4,-20),_n.F(-10.2,-20),_n.F(-20.5,0),_n.F(-23.5,8),_n.F(-22,24),_n.F(2,24),_n.F(2,17.8),_n.F(19,17.8),_n.F(19,12.2),_n.F(45.4,10.7)],marks:[0,1,2].map(n=>fs(_n,.6+3.3*n,12.6,"+v",3.3,0)),moves:[{from:[-663.9,-561.3],to:_n.F(-3,4)},{from:[-664.7,-562.7],to:_n.F(-3,-7)},{from:[-665.1,-564],to:_n.F(2,-7)},{from:[-665,-565.2],to:_n.F(10,-7)}],rows:[{...ne(_n,5.5,-9.5,"u","-v",12),fill:.25},{...ne(_n,3.5,-4.5,"u","+v",12),fill:.85},{...ne(_n,.5,5.5,"u","-v",14),fill:.9},{...ne(_n,40,-6.5,"v","+u",6),fill:1},{...ne(_n,10.5,12.6,"u","+v",3),fill:1}]},{name:"\uC655\uC0B0\uB85C \uC11C\uCABD \uB0A8\uCABD \uCF58\uD06C\uB9AC\uD2B8 \uC8FC\uCC28\uC7A5",near:[-582,-525],pave:"concrete",nudge:[{from:[-595.7,-520.3],to:ti.F(-2.8,0)},{from:[-582.2,-511.1],to:ti.F(-2.8,16.3)},{from:[-582.6,-539.3],to:ti.F(27.3,0)},{from:[-569.2,-530.1],to:ti.F(27.3,16.2)}],marks:[fs(ti,-2.1,5,"-v",2.3,1.2),fs(ti,1.4,5,"-v",2.3,1.2)],rows:[{...ne(ti,4.9,5,"u","-v",7),fill:.85},{...ne(ti,-2.1,10.5,"u","+v",11,2.6),fill:.65}]},{name:"\uC655\uC0B0\uB85C \uC11C\uCABD \uBD81\uCABD \uCF58\uD06C\uB9AC\uD2B8 \uC8FC\uCC28\uC7A5",near:[-563,-557],pave:"concrete",nudge:[{from:[-548.2,-558.6],to:Za.F(26.8,0)},{from:[-558.4,-543.2],to:Za.F(26.8,20.2)},{from:[-578.1,-556],to:Za.F(0,20.2)}],rows:[{...ne(Za,.9,5.6,"u","-v",10,2.55),fill:.8},{...ne(Za,5.6,15,"u","+v",8,2.6),fill:.6}]},{name:"\uC11C\uCABD \uD759 \uBE48\uD130",near:[-955,-280],dirt:!0},{name:"\uBC84\uC2A4 \uCC28\uACE0 \uC606 \uB760 \uC8FC\uCC28\uC7A5",near:[-1032,-697],nudge:[{from:[-1052.9,-690.1],to:Zf.F(0,-1.2)},{from:[-1013.7,-708.7],to:Zf.F(43.4,-1.2)}],rows:[{...ne(Zf,5.2,4.2,"u","-v",15),fill:1}]},{name:"\uCD08\uB85D \uC9C0\uBD95 \uAC74\uBB3C \uC606 \uBE48 \uC8FC\uCC28\uC7A5",near:[-1118,67],nudge:[{from:[-1128.5,100.4],to:z0.F(1.1,40.3)},{from:[-1083.2,60.1],to:z0.F(61.7,40.3)}],marks:[fs(z0,57.3,35.3,"+v",3.2,0)],rows:[{...ne(z0,2.3,35.3,"u","+v",24,2.29),fill:.15}]},{name:"\uCC28\uB7C9\uAE30\uC9C0 \uC606 \uB760 \uC8FC\uCC28\uC7A5",near:[-940,340],nudge:[{from:[-995.3,420.1],to:Cs.F(2.5,-1.5)},{from:[-985.4,426.8],to:Cs.F(2.5,15.3)},{from:[-902.3,304.8],to:Cs.F(147.4,15.3)},{from:[-883.8,273.9],to:Cs.F(183.4,15.3)},{from:[-893.9,266.1],to:Cs.F(184.4,-2.6)}],marks:[fs(Cs,9,-.6,"-u",3.3,.9,"v"),fs(Cs,9,3.6,"-u",3.3,.9,"v"),fs(Cs,9,7.8,"-u",3.3,.9,"v")],rows:[{...I0(Cs,17,4.5,"+v",-1,25),fill:.85},{...I0(Cs,118.5,4.5,"+v",-1,16),fill:.85},{...I0(Cs,14.5,12.4,"-v",1,24),fill:.7},{...I0(Cs,108,12.4,"-v",1,19),fill:.85}]},{name:"\uD68C\uAE30\uC5ED \uB0A8\uCABD \uB9C8\uB2F9",near:[-40,-727],rows:[],pave:"concrete"},{name:"\uB9DD\uC6B0\uB85C \uB0A8\uCABD \uD3C9\uBA74 \uC8FC\uCC28\uC7A5",near:[-210,-785],add:!0,pts:[[-230.5,-799.5],[-190.3,-799.5],[-190.3,-776.3],[-202.3,-772.3],[-222.7,-769.7],[-230.5,-770.6]],marks:[fs(P0,0,5,"-v",3,.5),fs(P0,3.5,5,"-v",3,.5)],rows:[{...ne(P0,0,-5,"u","+v",11),fill:.65},{...ne(P0,7,5,"u","-v",9),fill:.9},{...ne(rM,0,0,"u","+v",11),fill:.75}]},{name:"\uC0BC\uC721\uC11C\uC6B8\uBCD1\uC6D0 \uB0A8\uCABD \uB9C8\uB2F9 \uC8FC\uCC28\uC7A5",near:[400,-505],add:!0,pave:"concrete",pts:[$s.F(-9.3,-11),$s.F(52.5,-11),$s.F(52.5,64),$s.F(-9.3,64)],rows:[{...ne($s,-.75,-1.5,"u","+v",18),fill:.6},{...ne($s,14.25,15,"u","+v",8),fill:.5},{...ne($s,-4.3,8.5,"v","-u",11),fill:.45},{...ne($s,47.5,14,"v","+u",12),fill:.35},{...ne($s,-1.75,40,"u","+v",16),fill:0},{...ne($s,-1.75,57,"u","+v",16),fill:0}]},{name:"\uC0BC\uC721\uC11C\uC6B8\uBCD1\uC6D0 \uB2E8\uC9C0 \uAC00\uC6B4\uB370 \uC8FC\uCC28\uC7A5",near:[400,-636],add:!0,rows:[],pts:[[387.6,-650.9],[400,-646.2],[410,-643.4],[416.5,-643.2],[416.6,-631],[414.4,-626.5],[410,-621.6],[396.2,-623.2],[396.3,-626.6],[390.4,-627.1],[389.8,-623.6],[378.6,-625.1],[378.4,-630.2],[385.8,-629.6],[387.9,-645],[387.4,-649]]}],aM=[[3,.95],[13,1],[27,1.25],[50.5,1.05],[57.5,.95]].map(([n,t])=>{let[e,s]=L0.F(n,-2.5);return{sp:"cherry",x:e,z:s,s:t}}),lM=[[12,9.6,73.4],[19.5,9.6,73.4],[25.3,9.6,73.4],[8.5,22.2,73.4],[8.5,25.2,73.4],[30,31.5,163.4],[30,42.5,163.4],[-.5,59.5,163.4],[17.5,59.5,163.4],[30,59.5,163.4]],cM=[[393,-646.4,165],[398.6,-645,200],[392.6,-641.2,180],[403.5,-642.5,180],[401.8,-637.3,165],[397.6,-631.2,180],[400.1,-630.2,180],[402.5,-627.5,180],[386,-626.8,90],[414,-638.7,270],[414,-636.2,270],[414,-633.8,270],[414,-631.4,270]],hM=[[-45.2,-751.9,15],[-42.5,-753.8,15],[-39.4,-755.7,15],[-36.4,-754,15],[-27.6,-719.3,90],[-28.6,-711.7,90],...lM.map(([n,t,e])=>[...$s.F(n,t),e]),...cM].map(([n,t,e])=>{let s=Math.sin(Ja(e)),o=-Math.cos(Ja(e));return{x:n,z:t,ax:-o,az:s,nx:s,nz:o,fill:1}});var fM=[[-541.6,10.7],[-545.7,17],[-550.1,22.9],[-612.8,119.8],[-626.5,142],[-632.2,149.3],[-637.2,157.3],[-641.7,164.7],[-646.8,173],[-651.9,181],[-656.5,186.8],[-661.8,195],[-667,203.2],[-671.8,210.7],[-675.8,217.1],[-692.7,243.2],[-707.7,266.5]],uM=[[-537.7,-32.2],[-555.5,-3.8],[-560.8,5.3],[-565.1,11.9],[-570.1,19.6],[-577.4,30.9],[-581.4,36.9],[-586.8,45.1],[-592.1,52.9],[-600.9,66.4],[-618.4,92.8],[-624,100.3],[-628.6,106.4],[-649,141.3],[-652.3,147],[-655.1,150.2],[-665.5,167.4],[-675,181.3],[-681,190.7],[-690.6,205.8],[-698.8,218.5],[-706.4,230.3],[-711,236.5]],dM=[[-445.9,-63.2],[-439.2,-61.6],[-432.9,-60],[-428.3,-58.5],[-421.3,-56.1],[-402.1,-50.1]],pM=[[-34.4,-688.1],[-48.7,-682.9],[-75.6,-673.3],[-86.5,-669.6],[-96.9,-666]],mM=[...fM.map(([n,t],e)=>({sp:"zelkova",x:n,z:t,s:.76+e%3*.04})),...uM.map(([n,t],e)=>({sp:"zelkova",x:n,z:t,s:.52+e%3*.04})),...dM.map(([n,t],e)=>({sp:"zelkova",x:n,z:t,s:.56+e%3*.04})),...pM.map(([n,t],e)=>({sp:"zelkova",x:n,z:t,s:.6+e%3*.04}))];me();me();ke();me();ke();me();ke();me();me();ke();var gM=3.6,e1=1,n1=gM/Math.tan(Math.PI/6),xM=1.8,dT=e1+n1+xM;var pT=e1+n1+.6;me();me();me();ke();var s1=3.6,Jf=.1,TT=(s1*s1/4+Jf*Jf)/(2*Jf);me();ke();var EM=[{kind:"bars",pts:[[-142.48,-222.05],[-131.03,-222.25]]},{kind:"bars",pts:[[-13.98,-229.16],[-12.44,-229.21],[-5.38,-227.52],[2.17,-225.61],[20.68,-220.41],[29.26,-218.14],[39.23,-216.38],[39.97,-216.33]]},{kind:"parapet",pts:[[148.43,3.51],[148.39,5.84],[147.47,27.98]]},{kind:"parapet",pts:[[89.02,38.97],[98.3,39.13],[121.89,40.12],[128.93,40.49],[136.99,40.73]]},{kind:"rail",pts:[[182.71,-140.9],[186.92,-141.36],[193.09,-140.93],[195.47,-140.38]]},{kind:"rail",pts:[[202.04,-141.2],[208.5,-139.47],[227.99,-134.86]]},{kind:"wood",pts:[[172,-132.59],[178.36,-134.58],[182.58,-135.6],[186.67,-135.67],[191.08,-135.35],[194.66,-134.43]]},{kind:"wood",pts:[[198.18,-133.49],[201.97,-132.44]]}];var AT=EM.map(n=>({P:n.pts,x0:Math.min(...n.pts.map(t=>t[0])),x1:Math.max(...n.pts.map(t=>t[0])),z0:Math.min(...n.pts.map(t=>t[1])),z1:Math.max(...n.pts.map(t=>t[1]))}));var HT=new _e,CT=new A,zT=new A,PT=new A(0,1,0),IT=new A(1,0,0);me();ke();var MM=[{at:[-366.5,-23.4],face:[.468,-.884],kind:"stand"},{at:[128.2,-226.2],face:[0,-1],kind:"wall"}],yM={stand:{w:2.5,h:2.1,d:.3},wall:{w:2.9,h:2,d:.45}},ei=[-368.7,-24.5],wM=[...MM.map(({at:[n,t],kind:e})=>{let s=yM[e].w/2+.6;return[[n-s,t-s],[n+s,t-s],[n+s,t+s],[n-s,t+s]]}),[[ei[0]-.6,ei[1]-.6],[ei[0]+.6,ei[1]-.6],[ei[0]+.6,ei[1]+.6],[ei[0]-.6,ei[1]+.6]]];me();ke();me();ke();me();ke();var k_={uGrass:{value:new A(1,1,1)},uSnow:{value:0}};function ja(n,t,e){let s=!1;for(let o=0,i=e.length-1;o<e.length;i=o++){let r=e[o][0],a=e[o][1],l=e[i][0],c=e[i][1];a>t!=c>t&&n<(l-r)*(t-a)/(c-a)+r&&(s=!s)}return s}function o1(n,t,e){let s=1/0,o=0,i=0,r=0,a=0;for(let l=0,c=e.length-1;l<e.length;c=l++){let h=e[c][0],f=e[c][1],d=e[l][0]-h,u=e[l][1]-f,p=d*d+u*u||1e-9,x=((n-h)*d+(t-f)*u)/p;x=x<0?0:x>1?1:x;let m=h+d*x,g=f+u*x,y=(n-m)**2+(t-g)**2;y<s&&(s=y,o=m,i=g,r=u,a=-d)}return{d:Math.sqrt(s),x:o,z:i,nx:r,nz:a}}function i1(){let n=new ye(1800,32,16),t=new cs({side:Sn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Nt("#4f8fd6")},horizon:{value:new Nt("#cfe3f5")},bottom:{value:new Nt("#9fb0bf")},sunDir:{value:new A(0,1,0)},sunColor:{value:new Nt("#fff2cc")},stars:{value:0},time:{value:0},cloud:{value:.45}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunColor; uniform float stars; uniform float time; uniform float cloud; varying vec3 vDir;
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
      }`}),e=new H(n,t);return e.renderOrder=-1,e.frustumCulled=!1,e}var B_=[[-223.6,-64.6],[-223.6,-58.2],[-223.6,-52]].map(([n,t])=>({x:n,z:t,ax:0,az:1,nx:0,nz:1})).concat([{x:-38.2,z:31.75,ax:.08,az:-1,nx:.997,nz:.079}]);var bM=[];for(let n=210.9;n<=218.3;n+=1.25)bM.push({sp:"forsythia",x:n,z:-66.3,s:.95},{sp:"forsythia",x:n+.6,z:-65,s:.85});me();function vM(n){let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d");e.clearRect(0,0,64,64),e.fillStyle=n,e.fillRect(0,0,64,64),e.strokeStyle="rgba(255,255,255,0.95)",e.lineWidth=9,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(14,44),e.lineTo(32,22),e.lineTo(50,44),e.stroke();let s=new we(t);return s.wrapS=s.wrapT=Fe,s.colorSpace=oe,s}var Qf={main:"rgba(255,196,40,0.42)",sub:"rgba(50,140,255,0.42)"},k0=class{constructor(t,e,s=Qf.main,o=.16){this.world=e,this.lift=o,this.tex=vM(s),this.mat=new pe({map:this.tex,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,fog:!1}),this.mesh=new H(new te,this.mat),this.mesh.renderOrder=3,this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh)}set(t){if(!t||t.length<2){this.mesh.visible=!1;return}let e=1.1,s=[];for(let c=1;c<t.length;c++){let[h,f]=t[c-1],[d,u]=t[c],p=Math.hypot(d-h,u-f),x=Math.max(1,Math.ceil(p/1));for(let m=c===1?0:1;m<=x;m++)s.push([h+(d-h)*m/x,f+(u-f)*m/x])}let o=[],i=[],r=[],a=0;for(let c=0;c<s.length;c++){let h=s[Math.max(0,c-1)],f=s[Math.min(s.length-1,c+1)],d=f[0]-h[0],u=f[1]-h[1],p=Math.hypot(d,u)||1,x=-u/p*e/2,m=d/p*e/2;c>0&&(a+=Math.hypot(s[c][0]-s[c-1][0],s[c][1]-s[c-1][1]));let[g,y]=s[c],w=this.world.groundAt(g+x,y+m)+this.lift,E=this.world.groundAt(g-x,y-m)+this.lift;if(o.push(g+x,w,y+m,g-x,E,y-m),i.push(0,a/e,1,a/e),c>0){let b=(c-1)*2;r.push(b,b+2,b+1,b+1,b+2,b+3)}}let l=new te;l.setAttribute("position",new Bt(o,3)),l.setAttribute("uv",new Bt(i,2)),l.setIndex(r),this.mesh.geometry.dispose(),this.mesh.geometry=l,this.mesh.visible=!0}hide(){this.mesh.visible=!1}tick(t){this.tex.offset.y-=t*1.4}};me();ke();var r1={trunk:0,primary:14,secondary:11,secondary_link:7,tertiary:9,residential:6,service:3.6,footway:2,path:1.6,steps:2,cycleway:2.4,busway:3.4,trunk_link:0};function ln(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}function si(n,t,e){let s=!1;for(let o=0,i=e.length-1;o<e.length;i=o++){let[r,a]=e[o],[l,c]=e[i];a>t!=c>t&&n<(l-r)*(t-a)/(c-a)+r&&(s=!s)}return s}var N0=class{constructor(t){Object.assign(this,t),this.h=Float32Array.from(t.h),this.cuts=[]}raw(t,e){let{x0:s,z0:o,step:i,nx:r,nz:a,h:l}=this,c=Math.max(0,Math.min(r-1.001,(t-s)/i)),h=Math.max(0,Math.min(a-1.001,(e-o)/i)),f=Math.floor(c),d=Math.floor(h),u=c-f,p=h-d,x=l[d*r+f],m=l[d*r+f+1],g=l[(d+1)*r+f],y=l[(d+1)*r+f+1];return x*(1-u)*(1-p)+m*u*(1-p)+g*(1-u)*p+y*u*p}heightAt(t,e){let s=this.raw(t,e);for(let o of this.cuts){let i=Math.hypot(t-o.x,e-o.z);i<o.r&&(s=o.y+(s-o.y)*Math.min(1,Math.max(0,(i-o.r*.6)/(o.r*.4))))}return s}};function ni(n,t,e,s=.04,o=1.5){let i=[];for(let f=0;f<n.length-1;f++){let[d,u]=n[f],[p,x]=n[f+1],m=Math.hypot(p-d,x-u),g=Math.max(1,Math.ceil(m/o));for(let y=f?1:0;y<=g;y++)i.push([d+(p-d)*y/g,u+(x-u)*y/g])}let r=[],a=[],l=[],c=0;for(let f=0;f<i.length;f++){let d=i[f],u=i[Math.max(0,f-1)],p=i[Math.min(i.length-1,f+1)],x=p[0]-u[0],m=p[1]-u[1],g=Math.hypot(x,m)||1;x/=g,m/=g,f&&(c+=Math.hypot(d[0]-i[f-1][0],d[1]-i[f-1][1]));let y=-m*t/2,w=x*t/2;for(let E of[-1,1]){let b=d[0]+y*E,v=d[1]+w*E;r.push(b,e.heightAt(b,v)+s,v),a.push(E<0?0:1,c/t)}if(f){let E=(f-1)*2;l.push(E,E+1,E+2,E+1,E+3,E+2)}}let h=new te;return h.setAttribute("position",new Bt(r,3)),h.setAttribute("uv",new Bt(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function TM(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=ln(3);t.fillStyle="#34373c",t.fillRect(0,0,128,256);for(let i=0;i<900;i++)t.fillStyle=`rgba(${e()<.5?"255,255,255":"0,0,0"},${.03+e()*.05})`,t.fillRect(e()*128,e()*256,1+e()*2,1+e()*2);t.fillStyle="rgba(214,222,234,.22)",t.fillRect(0,0,128,256);for(let i of[36,92]){let r=t.createLinearGradient(i-11,0,i+11,0);r.addColorStop(0,"rgba(28,30,34,0)"),r.addColorStop(.3,"rgba(28,30,34,.55)"),r.addColorStop(.7,"rgba(28,30,34,.55)"),r.addColorStop(1,"rgba(28,30,34,0)"),t.fillStyle=r,t.fillRect(i-11,0,22,256)}for(let i=0;i<140;i++)t.fillStyle=`rgba(236,241,248,${.08+e()*.18})`,t.fillRect(8+e()*112,e()*256,1+e()*2,2+e()*5);let s=t.createLinearGradient(0,0,128,0);s.addColorStop(0,"rgba(236,241,248,.98)"),s.addColorStop(.06,"rgba(228,234,244,.6)"),s.addColorStop(.12,"rgba(220,228,240,0)"),s.addColorStop(.88,"rgba(220,228,240,0)"),s.addColorStop(.94,"rgba(228,234,244,.6)"),s.addColorStop(1,"rgba(236,241,248,.98)"),t.fillStyle=s,t.fillRect(0,0,128,256);let o=new we(n);return o.wrapS=o.wrapT=Fe,o.colorSpace=oe,o.anisotropy=4,o}function SM(){let n=document.createElement("canvas");n.width=128,n.height=128;let t=n.getContext("2d"),e=ln(5);t.fillStyle="#7c7f84",t.fillRect(0,0,128,128);for(let o=0;o<128;o+=16)for(let i=o/16%2?-12:0;i<128;i+=24){let r=110+e()*30;t.fillStyle=`rgb(${r},${r+2},${r+5})`,t.fillRect(i+1,o+1,22,14)}t.fillStyle="rgba(232,238,246,.35)";for(let o=0;o<50;o++)t.fillRect(e()*128,e()*128,3+e()*9,2+e()*5);let s=new we(n);return s.wrapS=s.wrapT=Fe,s.colorSpace=oe,s}function l1(n,t){let e=new bt;e.name="\uAE38";let s=new Ot({map:TM(),roughness:.55,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new Ot({map:SM(),roughness:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),i={a:[],p:[]};for(let l of n.roads){let c=r1[l.t];if(!c||l.bridge||l.layer&&+l.layer>0)continue;let f=["footway","path","steps","cycleway"].includes(l.t),d=ni(l.pts,c,t,f?.06:.04+(14-c)*.002),u=d.attributes.uv;for(let p=0;p<u.count;p++)u.setY(p,u.getY(p)*.5);(f?i.p:i.a).push(d)}if(i.a.length){let l=new H(Kt(i.a),s);l.receiveShadow=!0,e.add(l)}if(i.p.length){let l=new H(Kt(i.p),o);l.receiveShadow=!0,e.add(l)}let r=[],a=[];for(let l of n.roads){let c=r1[l.t];if(!c||!(l.bridge||l.layer&&+l.layer>0))continue;let h=ni(l.pts,c,{heightAt:(f,d)=>Math.max(t.heightAt(f,d)+7,7)},0);r.push(h);for(let f=0;f<l.pts.length;f+=2){let[d,u]=l.pts[f],p=t.heightAt(d,u);a.push(new $(1.4,8,1.4).translate(d,p+3,u))}}if(r.length){let l=new H(Kt(r),new Ot({map:s.map,roughness:.6,side:Pe}));e.add(l),a.length&&e.add(new H(Kt(a),new Ot({color:"#8d9096",roughness:.9})))}return e}var RM=3;function c1(n){let t=0;for(let e=0;e<n.length;e++){let s=n[e],o=n[(e+1)%n.length];t+=s[0]*o[1]-o[0]*s[1]}return t/2}function _M(n,t,e){let s=n.pts.slice();c1(s)>0&&s.reverse();let o=1/0,i=-1/0;for(let[v,M]of s){let T=t.heightAt(v,M);o=Math.min(o,T),i=Math.max(i,T)}let r=n.base??o+Math.min(.6,(i-o)*.35),a=o-1.5,l=n.floors,c=n.fh||RM,h=n.para??.7,f=r+l*c+h,d=Vf,u=e.bay||3.4,p=[[a,r,ho.para[0]+.01,ho.para[0]+.05],[r,r+c,0,d]];for(let v=1;v<=l-2;v+=4){let M=Math.min(4,l-1-v);p.push([r+v*c,r+(v+M)*c,ho.typ[0],ho.typ[0]+M*d])}l>=2&&p.push([r+(l-1)*c,r+l*c,ho.top[0],ho.top[1]]),h>0&&p.push([r+l*c,f,ho.para[0],ho.para[1]]);let x=[],m=[],g=[],y=0;for(let v=0;v<s.length;v++){let[M,T]=s[v],[I,z]=s[(v+1)%s.length],B=Math.hypot(I-M,z-T);if(B<.05)continue;let G=y/u/4,O=(y+B)/u/4;y+=B;let k=(z-T)/B,V=-(I-M)/B;for(let[J,W,gt,X]of p){x.push(M,J,T,I,J,z,I,W,z,M,J,T,I,W,z,M,W,T),m.push(G,gt,O,gt,O,X,G,gt,O,X,G,X);for(let K=0;K<6;K++)g.push(-k,0,-V)}}let w=new te;w.setAttribute("position",new Bt(x,3)),w.setAttribute("normal",new Bt(g,3)),w.setAttribute("uv",new Bt(m,2));let E=new kn(s.map(([v,M])=>new Mt(v,-M))),b=new Os(E).rotateX(-Math.PI/2).translate(0,f-h*.85,0);return{wall:w,roof:b,top:f,base:r}}var a1=["villa","villaB","villaC","houseA","houseB"];function h1(n,t,e={}){let s=new bt;s.name="\uAC74\uBB3C";let o={},i=[],r=[],a=ln(11);for(let h of n){if(h.skip)continue;let f=Math.abs(c1(h.pts));h.floors||=h.lv||(f>400?4:f>120?3:2);let d=h.spec||a1[Math.floor(a()*a1.length)],u={...Sr[d],...h.specOver||{}},p=_M(h,t,u);(o[d+(h.specOver?h.id:"")]||={spec:u,list:[]}).list.push(p.wall),i.push(p.roof),r.push({b:h,top:p.top,base:p.base})}let l=21;for(let{spec:h,list:f}of Object.values(o)){let d=Xf(h,l++,1),u=new Ot({map:d.map,emissiveMap:d.em,emissive:new Nt("#ffd9a0"),emissiveIntensity:e.night??1.15,roughness:h.rough??.85,metalness:.02}),p=new H(Kt(f),u);p.castShadow=p.receiveShadow=!0,s.add(p)}let c=new H(Kt(i),new Ot({color:"#e8edf4",roughness:.9,side:Pe}));return c.receiveShadow=!0,s.add(c),{group:s,info:r}}function f1(n=9e3,t={x:70,y:32,z:70}){let e=new te,s=ln(99),o=new Float32Array(n*3),i=new Float32Array(n);for(let l=0;l<n;l++)o[l*3]=(s()-.5)*t.x,o[l*3+1]=s()*t.y,o[l*3+2]=(s()-.5)*t.z,i[l]=s();e.setAttribute("position",new He(o,3)),e.setAttribute("seed",new He(i,1));let r=new cs({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uCenter:{value:new A},uBox:{value:new A(t.x,t.y,t.z)},uSize:{value:1}},vertexShader:`attribute float seed; uniform float uT; uniform vec3 uCenter; uniform vec3 uBox; uniform float uSize; varying float vA;
      void main(){ vec3 p = position; float sp = 1.1 + seed * 0.9;
        p.y = mod(p.y - uT * sp, uBox.y);
        p.x += sin(uT * (0.6 + seed) + seed * 40.0) * 0.6 + uT * 0.35; p.z += cos(uT * (0.5 + seed * 0.7) + seed * 17.0) * 0.5;
        // \uCE74\uBA54\uB77C \uB458\uB808 \uC0C1\uC790 \uC548\uC5D0\uC11C \uB418\uD480\uC774
        p.x = uCenter.x + mod(p.x - uCenter.x + uBox.x * 0.5, uBox.x) - uBox.x * 0.5;
        p.z = uCenter.z + mod(p.z - uCenter.z + uBox.z * 0.5, uBox.z) - uBox.z * 0.5;
        p.y += uCenter.y - 8.0;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        float d = -mv.z; float dia = 0.018 + seed * 0.03;
        gl_PointSize = clamp(dia * uSize / d, 1.0, 36.0); vA = (0.45 + seed * 0.5) * smoothstep(0.8, 2.5, d); }`,fragmentShader:"varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.15, length(d)) * vA; gl_FragColor = vec4(0.96, 0.97, 1.0, a); }"}),a=new Ro(e,r);return a.frustumCulled=!1,a.name="\uB208",a}var B0=null;function AM(){if(B0)return B0;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.55)"),e.addColorStop(.45,"rgba(255,255,255,.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),B0=new we(n),B0}function D0(n,t=1,e=1){let s=new te,o=new Float32Array(n.length*3),i=new Float32Array(n.length*3),r=new Float32Array(n.length);n.forEach((c,h)=>{o.set(c.p,h*3);let f=new Nt(c.c);i.set([f.r,f.g,f.b],h*3),r[h]=c.ph??Math.random()}),s.setAttribute("position",new He(o,3)),s.setAttribute("color",new He(i,3)),s.setAttribute("ph",new He(r,1));let a=new cs({transparent:!0,depthWrite:!1,blending:ro,uniforms:{map:{value:AM()},uSize:{value:t},uT:{value:0},uOp:{value:e},uTw:{value:.25}},vertexShader:`attribute vec3 color; attribute float ph; uniform float uSize; uniform float uT; uniform float uTw; varying vec3 vC;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        float tw = 1.0 - uTw + uTw * (0.5 + 0.5 * sin(uT * 3.0 + ph * 37.0));
        vC = color * tw; gl_PointSize = min(uSize * 420.0 / -mv.z, 26.0); }`,fragmentShader:"uniform sampler2D map; uniform float uOp; varying vec3 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.a * uOp, 1.0); }"}),l=new Ro(s,a);return l.frustumCulled=!1,l.renderOrder=5,l}me();ke();me();ke();var on=(n,t={})=>new Ot({color:n,roughness:.8,...t}),Qa=on("#eef2f8",{roughness:.95}),Ce={warm:"#ffc46b",red:"#ff3b3b",green:"#3dff7a",gold:"#ffd84a",blue:"#4aa8ff",white:"#fff4dc"},u1=[Ce.red,Ce.gold,Ce.green,Ce.blue,Ce.warm];function Ks(n,t,{n:e=24,sag:s=.6,colors:o=[Ce.warm],wire:i="#1b1d20",bulb:r=.045}={}){let a=[];for(let d=0;d<=40;d++){let u=d/40;a.push(new A().lerpVectors(n,t,u).add(new A(0,-s*4*u*(1-u),0)))}let l=new bt;l.add(new H(new ms(new Yn(a),40,.012,4),on(i)));let c=[],h=new ye(r,6,4),f={};for(let d=0;d<e;d++){let u=(d+.5)/e,p=new A().lerpVectors(n,t,u).add(new A(0,-s*4*u*(1-u)-.05,0)),x=o[d%o.length];(f[x]||=[]).push(h.clone().translate(p.x,p.y,p.z)),c.push({p:[p.x,p.y,p.z],c:x,ph:d*.37%1})}for(let[d,u]of Object.entries(f))l.add(new H(Kt(u),new pe({color:new Nt(d).multiplyScalar(1.6)})));return{group:l,glows:c}}function oi(n=2.2,{lights:t=!0,snow:e=!0,seed:s=1}={}){let o=new bt,i=ln(s),r=[],a=on("#1f5a35",{roughness:.9}),l=on("#5a3b26");o.add(new H(new zt(n*.05,n*.06,n*.18,8).translate(0,n*.09,0),l));let c=4;for(let p=0;p<c;p++){let x=n*(.14+p*.19),m=n*(.36-p*.04),g=n*(.38-p*.075);o.add(new H(new mn(g,m,14).translate(0,x+m/2,0),a)),e&&o.add(new H(new mn(g*.72,m*.32,14).translate(0,x+m*.84,0),Qa))}let h={"#c62828":[],"#e0b13a":[],"#d8dde6":[]},f=Object.keys(h);for(let p=0;p<26;p++){let x=n*(.2+i()*.68),m=n*.38*(1-(x/n-.14)/.95)*.92,g=i()*Math.PI*2;h[f[p%3]].push(new ye(n*.025,8,6).translate(Math.cos(g)*m,x,Math.sin(g)*m))}for(let[p,x]of Object.entries(h))o.add(new H(Kt(x),on(p,{roughness:.3,metalness:.5})));let d=new kn;for(let p=0;p<10;p++){let x=Math.PI/2+p*Math.PI/5,m=p%2?n*.035:n*.085;d[p?"lineTo":"moveTo"](Math.cos(x)*m,Math.sin(x)*m)}let u=new Gs(d,{depth:n*.02,bevelEnabled:!1}).translate(0,0,-n*.01).translate(0,n*.98,0);if(o.add(new H(u,new pe({color:"#ffe27a"}))),r.push({p:[0,n*.98,0],c:"#ffe27a",ph:.1,big:!0}),t){let p=Math.round(36*n/2.2);for(let m=0;m<p;m++){let g=m/p,y=n*(.17+g*.76),w=n*.38*(1-g*.92)*.98+.02,E=g*Math.PI*2*5.5,b=u1[m%u1.length];r.push({p:[Math.cos(E)*w,y,Math.sin(E)*w],c:b,ph:i()})}let x={};for(let m of r.slice(1))(x[m.c]||=[]).push(new ye(n*.012,5,4).translate(...m.p));for(let[m,g]of Object.entries(x))o.add(new H(Kt(g),new pe({color:new Nt(m).multiplyScalar(1.5)})))}return{group:o,glows:r}}function G0(n=1){let t=new bt,e=on("#f4f6fa",{roughness:.95});t.add(new H(new ye(.42*n,16,12).translate(0,.36*n,0),e)),t.add(new H(new ye(.3*n,16,12).translate(0,.9*n,0),e)),t.add(new H(new ye(.21*n,16,12).translate(0,1.3*n,0),e));let s=on("#151515");for(let i of[-.07,.07])t.add(new H(new ye(.025*n,6,4).translate(i*n,1.36*n,.19*n),s));for(let i of[.82,.95,1.06])t.add(new H(new ye(.03*n,6,4).translate(0,i*n,.29*n*Math.cos((i-.9)*2)),s));t.add(new H(new mn(.035*n,.2*n,8).rotateX(Math.PI/2).translate(0,1.29*n,.29*n),on("#ee7a22"))),t.add(new H(new je(.2*n,.05*n,6,16).rotateX(Math.PI/2).translate(0,1.13*n,0),on("#c62828"))),t.add(new H(new $(.08*n,.32*n,.03*n).translate(.12*n,.98*n,.2*n),on("#c62828"))),t.add(new H(new mn(.17*n,.34*n,14).rotateZ(-.25).translate(.03*n,1.6*n,0),on("#c62828"))),t.add(new H(new je(.17*n,.04*n,6,16).rotateX(Math.PI/2).translate(0,1.46*n,0),e)),t.add(new H(new ye(.05*n,8,6).translate(.12*n,1.76*n,0),e));let o=on("#4a3220");return t.add(new H(new zt(.015*n,.015*n,.5*n).rotateZ(1).translate(-.42*n,1*n,0),o)),t.add(new H(new zt(.015*n,.015*n,.5*n).rotateZ(-.6).translate(.4*n,1.08*n,0),o)),t}function zi(n=.32){let t=new bt,e=[];t.add(new H(new je(n,n*.28,8,24),on("#1d5230",{roughness:.95})));let s=ln(4),o=[];for(let r=0;r<14;r++){let a=s()*Math.PI*2;o.push(new ye(n*.07,6,4).translate(Math.cos(a)*n,Math.sin(a)*n,n*.22))}t.add(new H(Kt(o),on("#c62828",{roughness:.4})));let i=on("#c4202a",{roughness:.5});t.add(new H(new ye(n*.22,8,6).scale(1.3,.8,.5).translate(-n*.24,-n*.95,n*.2),i)),t.add(new H(new ye(n*.22,8,6).scale(1.3,.8,.5).translate(n*.24,-n*.95,n*.2),i)),t.add(new H(new $(n*.12,n*.5,n*.06).translate(-n*.1,-n*1.25,n*.2).rotateZ(.1),i)),t.add(new H(new $(n*.12,n*.5,n*.06).translate(n*.1,-n*1.25,n*.2).rotateZ(-.1),i));for(let r=0;r<12;r++){let a=r/12*Math.PI*2;e.push({p:[Math.cos(a)*n,Math.sin(a)*n,n*.3],c:Ce.warm,ph:r/12})}return{group:t,glows:e}}function F0(n=.4,t=.3,e=.4,s="#b71c1c",o="#f2c75c"){let i=new bt;i.add(new H(new $(n,t,e).translate(0,t/2,0),on(s,{roughness:.6})));let r=on(o,{roughness:.4,metalness:.3});return i.add(new H(new $(n+.01,t+.01,e*.14).translate(0,t/2,0),r)),i.add(new H(new $(n*.14,t+.01,e+.01).translate(0,t/2,0),r)),i.add(new H(new je(n*.12,n*.035,6,12).translate(-n*.1,t+n*.08,0).rotateY(.3),r)),i.add(new H(new je(n*.12,n*.035,6,12).translate(n*.1,t+n*.08,0).rotateY(-.3),r)),i}function d1(n,t,e,s=0,{lamp:o=!0}={}){let i=new bt,r=9.5;i.add(new H(new zt(.14,.2,r,10).translate(0,r/2,0),on("#9a9ea4",{roughness:.9}))),i.add(new H(new $(1.6,.1,.1).translate(0,r-.6,0),on("#5c6066"))),i.add(new H(new $(1.2,.1,.1).translate(0,r-1.4,0),on("#5c6066"))),i.add(new H(new zt(.28,.28,.8,10).translate(.42,r-2.6,0),on("#7f868c",{metalness:.3}))),i.add(new H(new zt(.2,.2,.06,10).translate(0,r+.02,0),Qa));let a=null;return o&&(i.add(new H(new zt(.035,.035,1.4,6).rotateZ(Math.PI/2).translate(0,6.2,0).translate(.7,0,0),on("#55595e"))),i.add(new H(new $(.5,.12,.22).translate(1.4,6.12,0),on("#3d4146"))),i.add(new H(new $(.44,.03,.18).translate(1.4,6.05,0),new pe({color:"#fff1d0"}))),a=new A(1.4,6,0)),i.position.set(n,t,e),i.rotation.y=s,i.updateMatrixWorld(!0),{group:i,lamp:a&&a.applyMatrix4(i.matrixWorld),top:new A(0,r-.6,0).applyMatrix4(i.matrixWorld),mid:new A(0,r-1.4,0).applyMatrix4(i.matrixWorld)}}function tu(n,t,e=.5){let s=[];for(let o=0;o<=24;o++){let i=o/24;s.push(new A().lerpVectors(n,t,i).add(new A(0,-e*4*i*(1-i),0)))}return new H(new ms(new Yn(s),24,.018,4),on("#111215"))}function p1(n,t,e=3){let s=document.createElement("canvas");s.width=256,s.height=128;let o=s.getContext("2d");o.fillStyle="#e9ecef",o.fillRect(0,0,256,128),o.fillStyle="#2e7d4f",o.fillRect(0,96,256,14),o.fillStyle="#c8cdd2";for(let f=0;f<256;f+=64)o.fillRect(f,0,3,128);o.fillStyle="#2e7d4f",o.font="bold 26px sans-serif",o.fillText("\uC548\uC804\uC81C\uC77C",70,60);let i=new we(s);i.wrapS=Fe,i.colorSpace=oe;let r=[],a=[],l=[],c=0;for(let f=0;f<n.length;f++){let[d,u]=n[f];f&&(c+=Math.hypot(d-n[f-1][0],u-n[f-1][1]));let p=t.heightAt(d,u)-.2;if(r.push(d,p,u,d,p+e,u),a.push(c/6,0,c/6,1),f){let x=(f-1)*2;l.push(x,x+2,x+1,x+1,x+2,x+3)}}let h=new te;return h.setAttribute("position",new Bt(r,3)),h.setAttribute("uv",new Bt(a,2)),h.setIndex(l),h.computeVertexNormals(),new H(h,new Ot({map:i,roughness:.8,side:Pe}))}function m1(n="#2b3340"){let t=new bt,e=on(n,{roughness:.45,metalness:.3});t.add(new H(new $(1.8,.62,4.3).translate(0,.58,0),e)),t.add(new H(new $(1.6,.55,2.3).translate(0,1.15,-.15),on("#1a2028",{roughness:.2,metalness:.4}))),t.add(new H(new $(1.62,.16,2.2).translate(0,1.5,-.15),Qa)),t.add(new H(new $(1.7,.08,1).translate(0,.93,1.55),Qa)),t.add(new H(new $(1.7,.08,.7).translate(0,.93,-1.75),Qa));let s=on("#141414");for(let[o,i]of[[-.82,1.35],[.82,1.35],[-.82,-1.35],[.82,-1.35]])t.add(new H(new zt(.33,.33,.24,12).rotateZ(Math.PI/2).translate(o,.33,i),s));return t}function g1(n=3.2){let t=new bt,e=new pe({color:new Nt("#ff2a2a").multiplyScalar(1.6)});t.add(new H(new $(.22,n,.22).translate(0,n/2,0),e)),t.add(new H(new $(n*.55,.22,.22).translate(0,n*.7,0),e)),t.add(new H(new zt(.06,.06,1.2,6).translate(0,-.6,0),on("#555")));let s=[];for(let o=0;o<=8;o++)s.push({p:[0,n*o/8,0],c:"#ff3030",ph:0});for(let o=-3;o<=3;o++)s.push({p:[o*n*.55/6,n*.7,0],c:"#ff3030",ph:0});return{group:t,glows:s}}function Hr(n,t,e={}){let s=[];for(let{obj:i,glows:r}of n){i.updateMatrixWorld(!0);for(let a of r){let l=new A(...a.p).applyMatrix4(i.matrixWorld);s.push({...a,p:[l.x,l.y,l.z]})}}let o=D0(s,t,e.opacity??1);return e.twinkle!==void 0&&(o.material.uniforms.uTw.value=e.twinkle),o}var E1=(n,t={})=>new Ot({color:n,roughness:.8,...t}),HM=[Ce.red,Ce.gold,Ce.green,Ce.blue,Ce.warm];function x1(n){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+Math.hypot(n[s][0]-n[s-1][0],n[s][1]-n[s-1][1]));let e=t[t.length-1];return{L:e,at(s,o=0){s=Math.min(e,Math.max(0,s));let i=1;for(;i<t.length-1&&t[i]<s;)i++;let r=n[i-1],a=n[i],l=t[i]-t[i-1]||1,c=(s-t[i-1])/l,h=[(a[0]-r[0])/l,(a[1]-r[1])/l];return{x:r[0]+(a[0]-r[0])*c+h[1]*o,z:r[1]+(a[1]-r[1])*c-h[0]*o,yaw:Math.atan2(h[0],h[1])}}}}var Pi=null;function CM(n=1){if(!Pi){let s=document.createElement("canvas");s.width=64,s.height=64;let o=s.getContext("2d");o.fillStyle="#f7f3ee",o.fillRect(0,0,64,64),o.fillStyle="#d0202a";for(let i=-2;i<4;i++)o.beginPath(),o.moveTo(i*32,0),o.lineTo(i*32+16,0),o.lineTo(i*32+48,64),o.lineTo(i*32+32,64),o.fill();Pi=new we(s),Pi.colorSpace=oe,Pi.wrapS=Pi.wrapT=Fe,Pi.repeat.set(14,1)}let t=[new A(0,0,0),new A(0,n*.75,0)];for(let s=1;s<=8;s++){let o=Math.PI*s/8;t.push(new A(-n*.14+Math.cos(o)*n*.14,n*.75+Math.sin(o)*n*.14,0))}t.push(new A(-n*.28,n*.66,0));let e=new ms(new Yn(t,!1,"catmullrom",.2),48,n*.035,8);return new H(e,new Ot({map:Pi,roughness:.35,emissive:"#3a0a0a",emissiveIntensity:.4}))}var zM=[[[-.55,1],[-.4,1.2],[0,1.25],[.4,1.2],[.55,1.05],[.45,.85],[0,.8],[-.45,.85],[-.55,1]],[[.45,1.15],[.62,1.5],[.9,1.48],[.95,1.4],[.7,1.38]],[[.66,1.55],[.58,1.9]],[[.61,1.75],[.45,1.84]],[[.74,1.55],[.8,1.92]],[[.78,1.76],[.94,1.86]],[[.38,.85],[.42,0]],[[.24,.82],[.2,0]],[[-.36,.85],[-.33,0]],[[-.22,.82],[-.28,0]],[[-.55,1.05],[-.68,1.16]]];function PM(n=1,t="#fff1cf"){let e=new bt,s=[],o=[];for(let r of zM){let a=r.length===2&&r[1][1]===0;for(let l of a?[0]:[-.1,.1])for(let c=1;c<r.length;c++){let[h,f]=r[c-1],[d,u]=r[c],p=Math.max(2,Math.ceil(Math.hypot(d-h,u-f)/.07));o.push(h*n,f*n,l*n,d*n,u*n,l*n);for(let x=0;x<p;x++)s.push({p:[(h+(d-h)*x/p)*n,(f+(u-f)*x/p)*n,l*n],c:t,ph:x*.13%1})}}let i=new te;return i.setAttribute("position",new Bt(o,3)),e.add(new dr(i,new Ei({color:new Nt(t).multiplyScalar(1.3)}))),{group:e,glows:s}}function IM(n,t){let e=[],s=[],o=[];for(let{x:r,z:a,yaw:l}of n){let c=t.heightAt(r,a),h=(f,d,u,p)=>new $(f,d,u).rotateY(l).translate(r,c+p,a);e.push(h(.24,.04,.24,.02),h(.26,.05,.26,.36),new mn(.17,.12,4).rotateY(l+Math.PI/4).translate(r,c+.44,a)),s.push(h(.18,.3,.18,.19)),o.push({p:[r,c+.2,a],c:"#ffc46b",ph:0})}let i=new bt;return i.add(new H(Kt(e),E1("#1f2226",{metalness:.5,roughness:.5}))),i.add(new H(Kt(s),new pe({color:new Nt("#ffcf85").multiplyScalar(1.5)}))),{group:i,glows:o}}function LM(n=6,t=1.1){let e=document.createElement("canvas");e.width=1024,e.height=Math.round(1024*t/n);let s=e.getContext("2d");s.fillStyle="#0f3d26",s.fillRect(0,0,e.width,e.height),s.strokeStyle="#f2c75c",s.lineWidth=8,s.strokeRect(14,14,e.width-28,e.height-28),s.fillStyle="#ffe08a",s.font="700 104px Cinzel, serif",s.letterSpacing="6px",s.textAlign="center",s.textBaseline="middle",s.fillText("MERRY CHRISTMAS",e.width/2,e.height/2+6);let o=new we(e);return o.colorSpace=oe,new H(new xe(n,t),new pe({map:o}))}function M1(n,t,{road:e,alley:s,solids:o,hoard:i,skip:r=[]}){let a=[],l=[],c=ln(77),h=(w,E,b,v,M,T=0)=>{if(w.position.set(b,v,M),w.rotation.y=T,n.add(w),E){w.updateMatrixWorld(!0);for(let I of E){let z=new A(...I.p).applyMatrix4(w.matrixWorld);a.push({...I,p:[z.x,z.y,z.z]})}}},f=(w,E,b=.4)=>o.some(v=>si(w,E,v.pts))||r.some(([v,M,T])=>Math.hypot(w-v,E-M)<T+b),d=x1(e),u=x1(s),p=[];for(let w=3;w<d.L-2;w+=8)for(let E of[1,-1]){let b=d.at(w+(E<0?4:0),E*3.9);if(f(b.x,b.z))continue;let v=t.heightAt(b.x,b.z);n.add(new H(new zt(.05,.06,5.8,8).translate(b.x,v+2.9,b.z),E1("#2a2d31",{metalness:.5}))),p.push(new A(b.x,v+5.7,b.z))}for(let w=0;w<p.length-1;w++){let E=Ks(p[w],p[w+1],{n:26,sag:.55,colors:HM});n.add(E.group),a.push(...E.glows)}let x=[];for(let w=1.5;w<d.L-1;w+=2.4)for(let E of[1,-1]){let b=d.at(w,E*3.4);f(b.x,b.z)||x.push(b)}for(let w=1;w<u.L-1.5;w+=2)for(let E of[1,-1]){let b=u.at(w,E*1.55);f(b.x,b.z,.25)||x.push(b)}let m=IM(x,t);n.add(m.group),a.push(...m.glows);let g=0;for(let w=6;w<d.L-3;w+=5,g++){let E=g%2?-1:1,b=d.at(w,E*(5.2+c()*.8));if(f(b.x,b.z,1.2))continue;let v=2+c()*.9,M=oi(v,{seed:40+g});h(M.group,M.glows,b.x,t.heightAt(b.x,b.z),b.z,c()*6);let T=new en("#ffb070",6,7,2);T.position.set(b.x,t.heightAt(b.x,b.z)+v*.6,b.z),n.add(T);for(let I=0;I<3;I++){let z=[["#b71c1c","#f2c75c"],["#1b5e20","#e8e2d0"],["#1a3d7a","#e0b13a"],["#f2efe8","#c62828"]][(g+I)%4],B=.3+c()*.25,G=F0(B,B*(.6+c()*.5),B,z[0],z[1]),O=d.at(w+(I-1)*.55,E*(4.3+c()*.3));h(G,null,O.x,t.heightAt(O.x,O.z),O.z,c()*3)}}for(let w=2.7;w<d.L-1;w+=4.8)for(let E of[1,-1]){let b=d.at(w,E*3.55);f(b.x,b.z)||h(CM(.95),null,b.x,t.heightAt(b.x,b.z),b.z,b.yaw+(E>0?0:Math.PI))}for(let[w,E,b,v]of[[11,8.5,1.15,.5],[13.5,9.6,.95,-.4],[22,-7.2,1.1,2.6]]){let M=d.at(w,E);if(f(M.x,M.z,1))continue;let T=PM(b);h(T.group,null,M.x,t.heightAt(M.x,M.z),M.z,M.yaw+v),T.group.updateMatrixWorld(!0);for(let I of T.glows){let z=new A(...I.p).applyMatrix4(T.group.matrixWorld);l.push({...I,p:[z.x,z.y,z.z]})}}for(let[w,E]of[[17,6.6],[27,-5.8]]){let b=d.at(w,E);f(b.x,b.z,1)||h(G0(.9+c()*.2),null,b.x,t.heightAt(b.x,b.z),b.z,b.yaw+Math.PI*.8)}{let[w,E]=i,b=Math.hypot(E[0]-w[0],E[1]-w[1]),v=[(E[0]-w[0])/b,(E[1]-w[1])/b],M=[-v[1],v[0]],T=(O,k,V=.12)=>new A(w[0]+v[0]*O+M[0]*V,t.heightAt(w[0]+v[0]*O,w[1]+v[1]*O)+k,w[1]+v[1]*O+M[1]*V),I=Math.atan2(M[0],M[1]);for(let O=0;O<b-3;O+=3){let k=Ks(T(O,3),T(O+3,3),{n:12,sag:.35,colors:[Ce.red,Ce.green,Ce.gold]});n.add(k.group),a.push(...k.glows)}for(let O=2;O<b;O+=4){let k=zi(.42),V=T(O,1.9,.14);h(k.group,k.glows,V.x,V.y,V.z,I)}let z=LM(6.4,1.15),B=T(b*.55,2.2,.16);h(z,null,B.x,B.y,B.z,I);let G=new en("#ffe1a0",10,9,2);G.position.copy(B).add(new A(M[0]*1.5,.8,M[1]*1.5)),n.add(G)}let y=(w,E,b)=>{for(let v=0;v<=d.L;v+=2){let M=d.at(v);if(Math.hypot(M.x-w,M.z-E)<b)return M}for(let v=0;v<=u.L;v+=1){let M=u.at(v);if(Math.hypot(M.x-w,M.z-E)<b)return M}return null};for(let w of o){let E=w.pts.reduce((b,v)=>[b[0]+v[0]/w.pts.length,b[1]+v[1]/w.pts.length],[0,0]);for(let b=0;b<w.pts.length;b++){let v=w.pts[b],M=w.pts[(b+1)%w.pts.length],T=Math.hypot(M[0]-v[0],M[1]-v[1]);if(T<2)continue;let I=[(v[0]+M[0])/2,(v[1]+M[1])/2],z=[(M[1]-v[1])/T,-(M[0]-v[0])/T];z[0]*(I[0]-E[0])+z[1]*(I[1]-E[1])<0&&(z=[-z[0],-z[1]]);let B=y(I[0],I[1],16);if(!B||z[0]*(B.x-I[0])+z[1]*(B.z-I[1])<=0)continue;let G=w.top-.02,O=c()<.5?"#eaf4ff":"#fff1d6";for(let k=.15;k<T-.1;k+=.22){let V=v[0]+(M[0]-v[0])*k/T+z[0]*.08,J=v[1]+(M[1]-v[1])*k/T+z[1]*.08;l.push({p:[V,G,J],c:O,ph:c()});let W=1+Math.floor(c()*3);for(let gt=1;gt<=W;gt++)l.push({p:[V,G-gt*.14,J],c:O,ph:c()})}}}for(let w of[3,9,15])for(let E of[1,-1]){let b=u.at(w,E*1.5);for(let v=1.5;v<4;v+=.1){let M=u.at(w,E*v);if(o.some(T=>si(M.x,M.z,T.pts))){let T=u.at(w,E*(v-.06)),I=zi(.3);h(I.group,I.glows,T.x,t.heightAt(T.x,T.z)+2,T.z,b.yaw+(E>0?Math.PI/2:-Math.PI/2));break}}}for(let[w,E]of[[1.2,1],[1.2,-1]]){let b=u.at(w,E*2.2);if(f(b.x,b.z,.8))continue;let v=oi(1.6,{seed:90+E});h(v.group,v.glows,b.x,t.heightAt(b.x,b.z),b.z,.4)}return{glows:a,small:l}}me();var nn=[.94,.341],xn=[.341,-.94],y1=[-12.7+xn[0]*4.2,2+xn[1]*4.2],Ue=(n,t)=>[y1[0]+nn[0]*n+xn[0]*t,y1[1]+nn[1]*n+xn[1]*t],Ps=(n,t,e,s)=>[Ue(n,e),Ue(t,e),Ue(t,s),Ue(n,s)],O0=Math.atan2(nn[0],nn[1]),nu=[{id:"h19-8",name:"19-8",pts:Ps(3.6,9.3,.4,9),floors:3,spec:"villaCShop",home:!0},{id:"h19-6",name:"19-6",pts:Ps(9.4,17.4,.4,9),floors:3,spec:"villaB"},{id:"h19-4",name:"19-4",pts:Ps(18.2,26,.8,8.6),floors:3,spec:"villaB"},{id:"h19-46",name:"19-46",pts:Ps(2,9.5,12.5,19.5),floors:2,spec:"houseA"},{id:"h19-44",name:"19-44",pts:Ps(10.5,18,13,20.5),floors:2,spec:"villa"},{id:"h19-16",name:"19-16",pts:Ps(25,32,12,19),floors:2,spec:"houseB"},{id:"h19-40",name:"19-40",pts:Ps(12,20,23.5,30.5),floors:2,spec:"villaB"},{id:"h19-52",name:"19-52",pts:Ps(3,10.5,24,31),floors:2,spec:"houseA"},{id:"h16-8",name:"16-8",pts:Ps(7,14,34,41),floors:2,spec:"villa"},{id:"h16-10",name:"16-10",pts:Ps(15,21.5,34.5,41),floors:2,spec:"houseB"},{id:"h16-12",name:"16-12",pts:Ps(22.5,29,33,40),floors:2,spec:"villaC"}],su=[Ue(9.2,10.2),Ue(14,11.2),Ue(20,11.5),Ue(26,12),Ue(33,22)],Ht={s0:2,s1:3.55,n0:.45,n1:4,rise:2.2,end:9.6,x:2.68},bn={s:3.6,n:7.6},Cr=Ue(Ht.x-.6,-1.5),Ve={s0:-2.5,s1:2,n0:.45,n1:6.5};function w1(n,t,e){return n<Ht.s0-.05||n>Ht.s1+.1||t<Ht.n0||t>Ht.end?null:e+Ht.rise*Math.min(1,(t-Ht.n0)/(Ht.n1-Ht.n0))}var gn=(n,t={})=>new Ot({color:n,roughness:.75,...t}),el=.9,eu=null;function nl(){if(eu)return eu;let n=document.createElement("canvas");n.width=128,n.height=4;let t=n.getContext("2d");t.fillStyle="#8f1022",t.fillRect(0,0,128,4),t.fillStyle="#d4ad55",t.fillRect(0,0,9,4),t.fillRect(119,0,9,4),t.fillStyle="#5a0a15",t.fillRect(9,0,2,4),t.fillRect(117,0,2,4);let e=new we(n);return e.colorSpace=oe,e.wrapS=e.wrapT=Fe,e.anisotropy=4,eu=new Ot({map:e,roughness:.88})}function tl(n,t,e,s=[1,1]){let o=document.createElement("canvas");o.width=n,o.height=t,e(o.getContext("2d"),n,t);let i=new we(o);return i.colorSpace=oe,i.wrapS=i.wrapT=Fe,i.repeat.set(...s),i.anisotropy=4,i}var U0=n=>()=>(n=n*16807%2147483647)/2147483647,kM=(n,t,e)=>{let s=U0(7);n.fillStyle="#4d4842",n.fillRect(0,0,t,e);let o=["#a89d8a","#968b78","#b5aa95","#8c8272","#9f927c","#bfb39c","#857c6c"];for(let i=0;i<e;){let r=26+s()*18;for(let a=-s()*40;a<t;){let l=34+s()*46,c=()=>(s()-.5)*7;for(let h of[0,-t,t])n.fillStyle=o[Math.floor(s()*o.length)],n.beginPath(),n.moveTo(a+h+3+c(),i+3+c()),n.lineTo(a+h+l*.5+c(),i+2+c()),n.lineTo(a+h+l-3+c(),i+4+c()),n.lineTo(a+h+l-2+c(),i+r-3+c()),n.lineTo(a+h+l*.4+c(),i+r-2+c()),n.lineTo(a+h+3+c(),i+r-4+c()),n.closePath(),n.fill();a+=l}i+=r}},BM=(n,t,e)=>{let s=U0(11);n.fillStyle="#b9a996",n.fillRect(0,0,t,e);for(let o=0,i=0;i<e;o++,i+=16)for(let r=o%2?-24:0;r<t;r+=48)n.fillStyle=["#8e3b2b","#7d3324","#9a4a35","#843a2a"][Math.floor(s()*4)],n.fillRect(r+1.5,i+1.5,45,13)},NM=(n,t,e)=>{let s=U0(5);n.fillStyle="#e6d6cf",n.fillRect(0,0,t,e);for(let o=0;o<e;o+=32)for(let i=0;i<t;i+=64){let r=.94+s()*.1;n.fillStyle=`rgb(${201*r|0},${154*r|0},${140*r|0})`,n.fillRect(i+2,o+2,60,28)}},DM=(n,t,e)=>{n.clearRect(0,0,t,e),n.strokeStyle="#3f8f6a",n.lineWidth=3;for(let s=-e;s<t+e;s+=21)n.beginPath(),n.moveTo(s,0),n.lineTo(s+e,e),n.stroke(),n.beginPath(),n.moveTo(s+e,0),n.lineTo(s,e),n.stroke()},GM=(n,t,e)=>{n.fillStyle="#4a3c36",n.beginPath(),n.roundRect(0,0,t,e,18),n.fill(),n.strokeStyle="rgba(255,255,255,.55)",n.lineWidth=3,n.beginPath(),n.roundRect(8,8,t-16,e-16,12),n.stroke(),n.fillStyle="#ffffff",n.textBaseline="middle",n.font='700 62px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',n.fillText("\uC11C\uB300\uBB38 \uC774\uC74C\uAE38",34,66);let s=n.measureText("\uC11C\uB300\uBB38 \uC774\uC74C\uAE38").width;n.font='600 40px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',n.fillText("(\uAD81\uB3D9\uC0B0)",34+s+10,70),n.font='500 24px "Pretendard Variable", "Noto Sans", sans-serif',n.globalAlpha=.85,n.fillText("Seodaemun Ieumgil Trail",36,124),n.globalAlpha=1,n.strokeStyle="#ffffff",n.lineWidth=9,n.lineJoin="round",n.lineCap="round",n.beginPath(),n.moveTo(t-118,104),n.lineTo(t-78,58),n.lineTo(t-38,104),n.stroke()};function b1(n,t){let e=new bt,s=(dt,Y,_)=>{let[S,U]=Ue(dt,Y);return new A(S,_,U)},o=Math.atan2(xn[0],xn[1]),i=n.heightAt(...Ue(Ht.x,Ht.n0)),r=i+Ht.rise,a=r-.15,l=(dt,Y,_,S,U,L,ht)=>{let Ct=new H(new $(Y-dt,L-U,S-_).rotateY(o),ht);return Ct.position.copy(s((dt+Y)/2,(_+S)/2,(U+L)/2)),e.add(Ct),Ct},c=gn("#eef2f8",{roughness:.95}),h=gn("#857d70",{roughness:.95}),f=gn("#8f8b84",{roughness:.9}),d=gn("#c9ccd0",{roughness:.35,metalness:.8}),u=gn("#2b2e32",{roughness:.6,metalness:.4}),p=[],x=(dt,Y,_,S,U)=>p.push({pts:Ps(dt,Y,_,S),top:U}),m=i-.6,g=11,y=(Ht.n1-Ht.n0)/g,w=U0(3),E=[];for(let dt=0;dt<g;dt++){let Y=Ht.n0+dt*y,_=i+Ht.rise*(dt+1)/g+(w()-.5)*.03;E.push(_),l(Ht.s0,Ht.s1,Y,Ht.n1+.01,m,_,h),l(Ht.s0+.1,Ht.s1-.25-w()*.2,Y+.06,Y+y-.04,_,_+.025,c)}let b=nl(),v=el,M=Ht.x,T=(dt,Y,_,S,U,L,ht=!1)=>{let Ct=ht?new $(S-_,L-U,Y-dt).rotateY(o+Math.PI/2):new $(Y-dt,L-U,S-_).rotateY(o),_t=new H(Ct,b);_t.position.copy(s((dt+Y)/2,(_+S)/2,(U+L)/2)),e.add(_t)};for(let dt=0;dt<g;dt++){let Y=Ht.n0+dt*y,_=dt?E[dt-1]+.03:i+.03;T(M-v/2,M+v/2,Y,Y+y+.002,E[dt]+.028,E[dt]+.042),T(M-v/2,M+v/2,Y-.014,Y,_-.03,E[dt]+.042)}T(M-v/2,M+v/2,Ht.n1,bn.n+v/2,r+.026,r+.04),T(M+v/2,bn.s-.04,bn.n-v/2,bn.n+v/2,r+.026,r+.04,!0),l(Ht.s0-.3,Ht.s1+.05,Ht.n1,Ht.end,m,r,f),l(Ht.s0+.05,Ht.s1-.5,Ht.n1+.1,Ht.end-.1,r,r+.02,c);let I=(dt,Y)=>tl(256,256,kM,[dt/1.6,Y/1.6]),z=a-m,B=l(Ve.s0,Ve.s1,Ve.n0,Ve.n0+.35,m,a,gn("#ffffff",{roughness:.95,map:I(Ve.s1-Ve.s0,z)})),G=l(Ve.s1-.35,Ve.s1,Ve.n0+.35,Ht.n1+.2,m,a,gn("#ffffff",{roughness:.95,map:I(Ht.n1-Ve.n0,z)}));l(Ve.s0,Ve.s1-.35,Ve.n0+.35,Ve.n1,m,a-.05,gn("#cfd6dc",{roughness:.95})),l(Ve.s1-.35,Ve.s1,Ht.n1+.2,Ve.n1,m,a-.05,gn("#cfd6dc",{roughness:.95})),x(Ve.s0,Ve.s1,Ve.n0,Ve.n1,a+1.6);let O=gn("#2f4a30",{roughness:.9}),k=gn("#e8edf2",{roughness:.95}),V=(dt,Y,_,S)=>{let U=s(dt,Y,_),L=new H(new ye(S,10,8).scale(1,.75,1),O);L.position.copy(U).add(new A(0,S*.55,0)),e.add(L);let ht=new H(new ye(S*.82,10,6,0,Math.PI*2,0,Math.PI*.42),k);ht.position.copy(U).add(new A(0,S*.62,0)),e.add(ht)};for(let dt=0;dt<9;dt++)V(Ve.s0+.5+dt*.58+w()*.2,Ve.n0+.8+w()*.5,a-.05,.3+w()*.22);for(let dt=0;dt<5;dt++)V(Ve.s1-.7-w()*.3,Ve.n0+1.6+dt*.95,a-.05,.28+w()*.2);let J=new Ot({map:tl(128,128,DM),alphaTest:.4,side:Pe,roughness:.6}),W=gn("#2f6e52",{roughness:.6,metalness:.3}),gt=(dt,Y,_,S)=>{let U=s(dt,Y,a),L=s(_,S,a),ht=U.distanceTo(L),Ct=U.clone().add(L).multiplyScalar(.5),_t=J.map.clone();_t.repeat.set(ht/.6,1.6/.6),_t.needsUpdate=!0;let tt=new H(new xe(ht,1.6),J.clone());tt.material.map=_t,tt.position.copy(Ct).add(new A(0,.8,0)),tt.rotation.y=Math.atan2(L.x-U.x,L.z-U.z)-Math.PI/2,e.add(tt);for(let At=0;At<=Math.ceil(ht/2.2);At++){let N=U.clone().lerp(L,At/Math.ceil(ht/2.2)),mt=new H(new zt(.03,.03,1.65,6),W);mt.position.copy(N).add(new A(0,.82,0)),e.add(mt)}let ut=new H(new zt(.025,.025,ht,6).rotateZ(Math.PI/2),W);ut.position.copy(Ct).add(new A(0,1.62,0)),ut.rotation.y=tt.rotation.y,e.add(ut)};gt(Ve.s0+.1,Ve.n0+1.5,Ve.s1-.25,Ve.n0+1.5),gt(Ve.s1-.2,Ve.n0+1.5,Ve.s1-.2,Ve.n1-.05);let X=Ht.s0+.15,K=s(X,Ht.n0-.05,i),lt=s(X,Ht.n1+.25,r),yt=[];for(let dt of[.95,.62]){let Y=K.clone().add(new A(0,dt,0)),_=lt.clone().add(new A(0,dt,0)),S=new H(new zt(.024,.024,Y.distanceTo(_),10).rotateX(Math.PI/2),d);S.position.copy(Y.clone().add(_).multiplyScalar(.5)),S.lookAt(_),e.add(S),dt>.9&&yt.push(Y,_)}for(let dt of[0,.5,1]){let Y=K.clone().lerp(lt,dt),_=new H(new zt(.028,.028,.95,8),d);_.position.copy(Y).add(new A(0,.475,0)),e.add(_)}x(X-.05,X+.05,Ht.n0-.1,Ht.n1+.3,r+1);let Yt=gn("#e9e7e2",{roughness:.5}),nt=new Ot({color:"#3a3d40",roughness:.7});for(let[dt,Y]of[[3.35,r-.32],[3.35,r+.34]]){let _=l(Ht.s1-.32,Ht.s1+.03,dt,dt+.82,Y,Y+.6,Yt),S=new H(new Nn(.2,20),nt);S.position.copy(s(Ht.s1-.33,dt+.5,Y+.3)),S.rotation.y=Math.atan2(-nn[0],-nn[1]),e.add(S)}l(Ht.s1-.3,Ht.s1,3.4,4.12,r+.94,r+.97,c),x(Ht.s1-.33,Ht.s1+.1,3.35,4.17,r+1);let j=l(Ht.s0-.3,Ht.s0,Ve.n1,Ht.end,m,r+2,gn("#ffffff",{roughness:.9,map:tl(256,128,BM,[(Ht.end-Ve.n1)/1.6,(r+2-m)/.8])}));x(Ht.s0-.3,Ht.s0,Ve.n1,Ht.end,r+2),l(Ht.s0-.35,Ht.s0,Ve.n1,Ht.end,r+2,r+2.06,c),l(Ht.s0-.3,bn.s+.4,Ht.end,Ht.end+.2,m,r+1.2,gn("#cfc8bb",{roughness:.9})),l(Ht.s0-.3,bn.s+.4,Ht.end-.02,Ht.end+.22,r+1.2,r+1.25,c),x(Ht.s0-.3,bn.s+.4,Ht.end,Ht.end+.2,r+1.2);let ct=gn("#9a958c",{roughness:.85});for(let[dt,Y]of[[4.3,bn.n-.75],[bn.n+.75,Ht.end]]){l(bn.s-.45,bn.s,dt,Y,r,r+.38,ct);for(let _=dt+.3;_<Y-.2;_+=.55)V(bn.s-.22,_,r+.36,.24+w()*.12);x(bn.s-.45,bn.s,dt,Y,r+.45)}let xt=new H(new xe(Ht.end-4.1,3),gn("#ffffff",{roughness:.7,map:tl(256,128,NM,[(Ht.end-4.1)/1.6,3/.8])}));xt.position.copy(s(bn.s-.015,(4.1+Ht.end)/2,r+1.5)),xt.rotation.y=Math.atan2(-nn[0],-nn[1]),e.add(xt);let rt=s(bn.s-.03,bn.n,r),ot=new bt;ot.position.copy(rt),ot.rotation.y=Math.atan2(-nn[0],-nn[1]),e.add(ot);let Xt=gn("#e4e0d8",{roughness:.8}),Rt=gn("#8e2a25",{roughness:.5,metalness:.4}),jt=gn("#16181b",{roughness:.45,metalness:.6});for(let dt of[-.78,.78])ot.add(new H(new $(.24,2.35,.3).translate(dt,1.175,.05),Xt));ot.add(new H(new $(1.8,.14,.34).translate(0,2.42,.05),Xt)),ot.add(new H(new $(1.84,.04,.4).translate(0,2.51,.05),c));let ee=.63,Z=()=>{let dt=new bt;dt.add(new H(new $(ee,1.35,.04).translate(ee/2,1,0),jt));for(let[Y,_]of[[.06,.04],[.32,.04],[1.68,.04],[2.02,.05]])dt.add(new H(new $(ee,_,.05).translate(ee/2,Y,0),Rt));for(let Y of[.02,ee-.02])dt.add(new H(new $(.04,2,.05).translate(Y,1.04,0),Rt));for(let Y=.08;Y<ee-.04;Y+=.075)for(let[_,S]of[[.08,.3],[1.7,2]])dt.add(new H(new zt(.011,.011,S-_,5).translate(Y,(_+S)/2,0),jt));return dt},Tt=Z();Tt.position.set(-.66,0,.03),ot.add(Tt);let St=Z();St.position.set(.66,0,.03),St.rotation.y=Math.PI,ot.add(St),Tt.add(new H(new $(.05,.12,.05).translate(ee-.06,1.05,.04),gn("#c9a64a",{metalness:.8,roughness:.3})));let Ut=(dt,Y,_)=>rt.clone().add(new A(-xn[0]*dt-nn[0]*_,Y,-xn[1]*dt-nn[1]*_));yt.push(Ut(-.9,2.58,.22),Ut(.9,2.58,.22));let Pt=new H(new xe(1.3,2.05),new pe({color:new Nt("#ffd9a0").multiplyScalar(1.4)}));Pt.position.set(0,1.03,-.06),ot.add(Pt);let ge=s(Ht.s0-1.5,-.3,n.heightAt(...Ue(Ht.s0-1.5,-.3))),Zt=new H(new zt(.12,.17,9,12).translate(0,4.5,0),gn("#a7a49e",{roughness:.9}));Zt.position.copy(ge),e.add(Zt);for(let dt of[6.9,7.6,8.3]){let Y=new H(new $(1.1,.08,.08),u);Y.position.copy(ge).add(new A(0,dt,0)),Y.rotation.y=Math.atan2(nn[0],nn[1])-Math.PI/2,e.add(Y)}let se=s(Ht.s0-.1,-1.4,ge.y+6.55),ve=ge.clone().add(new A(0,6.2,0)),it=ve.distanceTo(se),P=new H(new zt(.04,.05,it,8).rotateX(Math.PI/2),u);P.position.copy(ve.clone().add(se).multiplyScalar(.5)),P.lookAt(se),e.add(P);let Dt=new bt;Dt.position.copy(se),Dt.lookAt(se.x+(se.x-ve.x),se.y,se.z+(se.z-ve.z)),e.add(Dt),Dt.add(new H(new $(.34,.13,.62),u)),Dt.add(new H(new $(.36,.03,.64).translate(0,.08,0),c));let qt=new H(new xe(.26,.5).rotateX(Math.PI/2),new pe({color:new Nt("#ffe2b0").multiplyScalar(2.2),side:Pe}));qt.position.y=-.07,Dt.add(qt),x(Ht.s0-1.7,Ht.s0-1.3,-.5,-.1,9);let Te=s(Ht.s0-.95,-.12,n.heightAt(...Ue(Ht.s0-.95,-.12))),wt=new H(new zt(.035,.035,2.95,8).translate(0,1.475,0),gn("#8a8f94",{roughness:.4,metalness:.7}));wt.position.copy(Te),e.add(wt);let Be=new bt;return Be.position.copy(s(Ht.s0-.15,-.15,Te.y+2.45)),Be.rotation.y=Math.atan2(-xn[0],-xn[1]),e.add(Be),Be.add(new H(new $(1.52,.33,.03).translate(0,0,-.02),gn("#3a2f2a",{roughness:.6}))),Be.add(new H(new xe(1.5,.31),new pe({map:tl(768,160,GM),color:new Nt(.8,.8,.8)}))),x(Ht.s0-1,Ht.s0-.9,-.17,-.07,3),{group:e,door:ot,leaf:Tt,leafW:ee,rail:yt,H2:r,yb:i,lotY:a,doorPos:rt,yaw:o,cols:p,lamp:se.clone().add(new A(0,-.25,0))}}me();me();ke();me();ke();var de={skin:0,top:1,bottom:2,hair:3,shoe:4,bag:5,inner:6,fore:7,thigh:8,shin:9,eye:10,sole:11},FM=12,ou={hipX:.095,hipY:.9,thigh:.43,armX:.262,armY:1.36};function An(n,t){return n.setAttribute("aSlot",new He(new Float32Array(n.attributes.position.count).fill(t),1)),n}var es=(n,t,e,[s,o,i],[r,a,l]=[1,1,1])=>An(new ye(n,t.w,t.h).scale(r,a,l).translate(s,o,i),e),sl=(n,t,e,s,o,i)=>An(new zt(n,t,e,s.c,1).translate(0,i-e/2,0),o),Lo=(n,t,e,s,[o,i,r])=>An(new $(n,t,e).translate(o,i,r),s),ol=1.655;function OM(n,t,e,s,o,i,r,a=de.hair){return An(new ye(t,n.w,n.h,0,Math.PI*2,0,e).scale(o,i,r).rotateX(s).translate(0,ol+.008,-.01),a)}function zr(n,t,e,s,o,i,r=1,a=1){return An(new ye(t,n.w,n.h,Math.PI/2+o,Math.PI*2-o*2,e,s-e).scale(r,1,a).rotateX(i).translate(0,ol+.008,-.01),de.hair)}function S1(n=0){let t=n?{w:18,h:12,c:12,l:20}:{w:11,h:8,c:8,l:12},e=Math.PI,s=[[.152,.86],[.158,.98],[.171,1.08],[.187,1.18],[.197,1.27],[.195,1.33],[.172,1.39],[.125,1.435],[.06,1.462],[.001,1.47]].map(([m,g])=>new Mt(m,g)),o=An(new Fs(s,t.l).scale(1.2,1,.78),de.top),i=Kt([o,es(.17,t,de.bottom,[0,.9,0],[1.12,.62,.84]),es(.085,t,de.top,[-.215,1.352,0],[1,.9,1]),es(.085,t,de.top,[.215,1.352,0],[1,.9,1]),sl(.058,.064,.14,t,de.skin,1.54),es(.185,t,de.skin,[0,ol,0],[.94,1.06,.98]),es(.042,t,de.skin,[-.172,1.645,-.005],[.45,1,.75]),es(.042,t,de.skin,[.172,1.645,-.005],[.45,1,.75]),es(.028,t,de.skin,[0,1.627,.178],[.85,1.1,1]),es(.023,t,de.eye,[-.066,1.668,.163],[1,1.25,.6]),es(.023,t,de.eye,[.066,1.668,.163],[1,1.25,.6]),Lo(.052,.011,.02,de.hair,[-.068,1.71,.162]),Lo(.052,.011,.02,de.hair,[.068,1.71,.162])]),r=(m=.2,g=.47*e,y=-.3,w=1,E=1,b=1.05)=>OM(t,m,g,y,w,E,b),a=[Kt([r(),zr(t,.197,.4*e,.6*e,.95,-.3)]),Kt([r(),zr(t,.198,.4*e,.8*e,1,-.3,1.02),An(new As(.16,.22,4,t.w).scale(1.12,1,.5).translate(0,1.47,-.105),de.hair)]),Kt([r(),zr(t,.197,.4*e,.6*e,.95,-.3),es(.066,t,de.hair,[0,1.71,-.2]),An(new As(.046,.16,3,t.c).rotateX(-.2).translate(0,1.585,-.235),de.hair)]),Kt([r(.21,.47*e,-.15,1.05,1,1.06),zr(t,.212,.4*e,.74*e,.85,-.15,1.08,1.05)]),Kt([An(new ye(.205,t.w,t.h,0,e*2,0,.5*e).scale(1.02,.86,1.06).translate(0,ol+.03,-.008),de.inner),An(new zt(.13,.13,.016,t.c*2,1,!1,-e/2,e).scale(1.35,1,1.15).rotateX(.12).translate(0,ol+.045,.1),de.inner),zr(t,.197,.45*e,.6*e,1.1,-.3)]),Kt([r(.196,.5*e,-.35,.98,1,1),zr(t,.19,.45*e,.58*e,1.1,-.35)])],l=Kt([An(new je(.13,.05,6,t.c+4,e*1.25).rotateX(e/2).rotateY(e*1.125).translate(0,1.43,-.01),de.top),es(.13,t,de.top,[0,1.46,-.15],[1.25,.72,.8]),An(new zt(.008,.008,.13,4).translate(-.045,1.32,.152),de.inner),An(new zt(.008,.008,.13,4).translate(.045,1.32,.152),de.inner)]),c=Kt([Lo(.1,.44,.02,de.inner,[0,1.17,.148]),An(new je(.088,.03,6,t.c+4).rotateX(e/2).scale(1.05,1,.92).translate(0,1.44,0),de.top)]),h=An(new Fs([[.27,.6],[.25,.7],[.205,.84],[.175,.95]].map(([m,g])=>new Mt(m,g)),t.l).scale(1,1,.86),de.bottom),f=Kt([An(new As(.12,.18,4,t.w).scale(1.25,1,.62).translate(0,1.15,-.215),de.bag),Lo(.17,.12,.04,de.bag,[0,1.05,-.285]),Lo(.035,.3,.02,de.bag,[-.1,1.24,.142]),Lo(.035,.3,.02,de.bag,[.1,1.24,.142]),Lo(.035,.02,.3,de.bag,[-.11,1.4,-0]),Lo(.035,.02,.3,de.bag,[.11,1.4,-0])]),d=Kt([An(new $(.035,.62,.02).rotateZ(.62).translate(.02,1.13,.155),de.bag),An(new $(.035,.62,.02).rotateZ(.62).translate(.02,1.13,-.155),de.bag),An(new As(.075,.12,3,t.c).rotateZ(e/2).scale(1,1,.55).translate(.2,.9,.05),de.bag)]),u=m=>{let g=An(new zt(.05,.042,.25,t.c).translate(0,-.125,0).rotateX(-.3).translate(0,-.31,0),de.fore),y=-.31-.27*Math.cos(.3),w=.27*Math.sin(.3);return Kt([es(.068,t,de.top,[0,0,0]),sl(.068,.062,.2,t,de.top,0),sl(.058,.052,.12,t,de.fore,-.2),es(.052,t,de.fore,[0,-.31,0]),g,es(.048,t,de.skin,[0,y,w],[.75,1.15,.95])]).rotateZ(m*.07)},p=Kt([es(.086,t,de.thigh,[0,0,0]),sl(.088,.072,.43,t,de.thigh,0)]),x=Kt([es(.07,t,de.shin,[0,0,0]),sl(.068,.05,.4,t,de.shin,0),An(new As(.058,.13,3,t.c).rotateX(e/2).scale(1.05,.72,1).translate(0,-.425,.05),de.shoe),Lo(.12,.025,.25,de.sole,[0,-.4575,.05])]);return{core:i,hair:a,hood:l,jacket:c,skirt:h,pack:f,sling:d,armL:u(-1),armR:u(1),thigh:p,shin:x}}var UM={skin:["#f3cfae","#efc4a0","#e8b98f","#e8b98f","#dcaa80","#c68c5f","#a8704a"],hair:["#141210","#1d1a19","#1d1a19","#2e2420","#2e2420","#3a2a20","#4a3426","#6b4a33","#8a5a3c","#b08860","#5a3a4a"],top:["#1f2a44","#2b2f36","#ececec","#ececec","#8a8f98","#c9b48f","#5b6b3a","#8fb8de","#7a2e3a","#d9d2c3","#3f7fd6","#e85d5d","#f2c14e","#47b37a","#d65c9a","#5ec4c9","#9a7b5f","#6f5bd6"],bottom:["#2d3a5c","#2d3a5c","#4a6a9a","#1f1f22","#1f1f22","#5a5f66","#c9b99a","#3b3530","#e8e4da"],skirt:["#1f1f22","#3b4a6b","#c9b99a","#7a2e3a","#d9d2c3","#6b7a5a"],shoe:["#f2f2f0","#f2f2f0","#f2f2f0","#1b1b1b","#1b1b1b","#8a6a4a","#c0c6cc","#2c4a6e"],bag:["#20262e","#20262e","#2c4a6e","#6b3b2b","#e3dccf","#3b5a3b","#7d8794","#a33a3a"],inner:["#f2f2f0","#d9d9d9","#2b2f36","#c9b48f","#8fb8de","#1f2a44"],tights:["#1b1b1b","#3a3236"]};var v1=new Set(["summer"]),VM=new Set(["spring","autumn"]),WM=new Set(["winter","late","early"]);function iu(n,t="spring"){let e=h=>new Nt(h),s=n.skin||UM.skin[1],o=n.shirt||"#3f7fd6",i=n.pants||"#2d3440",r=!n.outer&&n.tee&&(v1.has(t)||VM.has(t)&&n.shorts),a=!n.skirt&&n.shorts&&v1.has(t),l=n.skirt?WM.has(t)?n.tights||"#1b1b1b":s:null,c=new Array(FM);return c[de.skin]=e(s),c[de.top]=e(o),c[de.bottom]=e(i),c[de.hair]=e(n.hair||"#1d1a19"),c[de.shoe]=e(n.shoe||"#f2f2f0"),c[de.bag]=e(n.bag||"#20262e"),c[de.inner]=e(n.inner||"#f2f2f0"),c[de.fore]=e(r?s:o),c[de.thigh]=e(l||i),c[de.shin]=e(l||(a?s:i)),c[de.eye]=e("#1a1716"),c[de.sole]=e("#f4f2ee"),c}function ru(n,t){let e=n.attributes.aSlot.array,s=e.length,o=new Float32Array(s*3);for(let i=0;i<s;i++){let r=t[e[i]];o[i*3]=r.r,o[i*3+1]=r.g,o[i*3+2]=r.b}return n.setAttribute("color",new He(o,3)),n.deleteAttribute("aSlot"),n}var T1=null,XM=new Ot({vertexColors:!0,roughness:.55,metalness:.15});function YM(){let n=[],t=(x,m)=>{let g=new Nt(m),y=x.attributes.position.count,w=new Float32Array(y*3);for(let E=0;E<y;E++)w[E*3]=g.r,w[E*3+1]=g.g,w[E*3+2]=g.b;return x.setAttribute("color",new He(w,3)),n.push(x),x},e=new A(0,1,0),s=new yn,o=(x,m,g,y,w=10)=>{let E=new A(...x),b=new A(...m),v=b.clone().sub(E),M=v.length();s.setFromUnitVectors(e,v.normalize());let T=new zt(g,g,M,w,1).applyQuaternion(s).translate((E.x+b.x)/2,(E.y+b.y)/2,(E.z+b.z)/2);t(T,y),t(new ye(g*1.02,w,6).translate(b.x,b.y,b.z),y)},i="#22a35a",r="#eef1f2",a="#1b1b1b",l="#9aa3a8",c=[0,.33,-.38],h=[0,.33,.68],f=[0,.29,.12];for(let[x,m,g]of[c,h]){t(new je(.3,.034,8,30).rotateY(Math.PI/2).translate(x,m,g),a),t(new je(.262,.014,5,26).rotateY(Math.PI/2).translate(x,m,g),l),t(new zt(.032,.032,.11,10).rotateZ(Math.PI/2).translate(x,m,g),l);for(let y=0;y<6;y++)t(new $(.005,.52,.005).rotateX(y*Math.PI/6).translate(x,m,g),"#c9ced2")}t(new je(.345,.03,4,16,Math.PI*.72).rotateZ(-Math.PI*.12).scale(1,1,1.6).rotateY(Math.PI/2).translate(...c),r),t(new je(.345,.03,4,16,Math.PI*.62).rotateZ(Math.PI*.38).scale(1,1,1.6).rotateY(Math.PI/2).translate(...h),r),o([0,.64,.56],[0,.47,.44],.036,i),o([0,.47,.44],[0,.34,.27],.036,i),o([0,.34,.27],f,.036,i),o(f,[0,.8,-.03],.03,i),o([0,.6,.565],[0,.88,.52],.034,i);for(let x of[-.055,.055])o([x*.4,.29,.1],[x,.33,-.38],.016,r,8),o([x*.5,.76,-.03],[x,.33,-.38],.016,r,8),o([x*.6,.62,.565],[x,.33,.68],.019,r,8);o([0,.8,-.03],[0,.93,-.045],.018,l,8),t(new As(.07,.12,4,10).rotateX(Math.PI/2).scale(1.2,.48,1).translate(0,.955,-.02),a),o([0,.88,.52],[0,1.05,.49],.02,l,8),o([-.29,1.08,.4],[-.12,1.06,.49],.014,l,8),o([-.12,1.06,.49],[.12,1.06,.49],.014,l,8),o([.12,1.06,.49],[.29,1.08,.4],.014,l,8);for(let x of[-1,1])t(new zt(.021,.021,.1,8).rotateZ(Math.PI/2).rotateY(x*.5).translate(x*.27,1.08,.41),a);let d=new A(0,.31-.33,-.38-.12);t(new As(.06,.42,3,10).scale(.5,1,1).rotateX(Math.atan2(d.z,d.y)).translate(.075,.31,-.13),r);for(let x of[-1,1])t(new $(.02,.17,.03).translate(0,-.07*x,.03*x).translate(x*.095,.29,.12),"#3a3f44"),t(new $(.09,.022,.055).translate(x*.14,.29-.15*x,.12+.06*x),a);let u=.8,p=.92;t(new $(.36,.015,.28).translate(0,p-.12,u),r);for(let x of[-1,1])t(new $(.015,.24,.28).translate(x*.175,p,u),r);t(new $(.36,.24,.015).translate(0,p,u-.135),r),t(new $(.36,.24,.015).translate(0,p,u+.135),r),t(new $(.3,.07,.01).translate(0,p+.03,u+.145),i);for(let x of[-1,1])o([x*.05,.42,.67],[x*.12,p-.12,u+.05],.009,l,6);return t(new zt(.035,.03,.06,10).rotateX(Math.PI/2).translate(0,p-.07,u+.17),"#fff6c8"),o([.06,.28,-.04],[.13,.015,-.12],.011,l,6),t(new $(.06,.03,.015).translate(0,.5,-.71),"#d23a3a"),Kt(n)}function R1(){T1||=YM();let n=new H(T1,XM);return n.castShadow=!0,n}me();var V0="#f1eee6",qM={\uD589\uC815\uD559\uACFC:"Public Administration",\uAD6D\uC81C\uAD00\uACC4\uD559\uACFC:"International Relations",\uACBD\uC81C\uD559\uBD80:"Economics",\uC0AC\uD68C\uBCF5\uC9C0\uD559\uACFC:"Social Welfare",\uC138\uBB34\uD559\uACFC:"Taxation",\uACBD\uC601\uD559\uBD80:"Business Administration",\uC804\uC790\uC804\uAE30\uCEF4\uD4E8\uD130\uACF5\uD559\uBD80:"Electrical & Computer Eng.",\uD654\uD559\uACF5\uD559\uACFC:"Chemical Engineering",\uAE30\uACC4\uC815\uBCF4\uACF5\uD559\uACFC:"Mechanical Engineering",\uC2E0\uC18C\uC7AC\uACF5\uD559\uACFC:"Materials Science",\uD1A0\uBAA9\uACF5\uD559\uACFC:"Civil Engineering",\uC601\uC5B4\uC601\uBB38\uD559\uACFC:"English Literature",\uAD6D\uC5B4\uAD6D\uBB38\uD559\uACFC:"Korean Literature",\uAD6D\uC0AC\uD559\uACFC:"Korean History",\uCCA0\uD559\uACFC:"Philosophy",\uC911\uAD6D\uC5B4\uBB38\uD654\uD559\uACFC:"Chinese Culture",\uC218\uD559\uACFC:"Mathematics",\uD1B5\uACC4\uD559\uACFC:"Statistics",\uBB3C\uB9AC\uD559\uACFC:"Physics",\uC0DD\uBA85\uACFC\uD559\uACFC:"Life Science",\uD658\uACBD\uC6D0\uC608\uD559\uACFC:"Environmental Horticulture",\uC735\uD569\uC751\uC6A9\uD654\uD559\uACFC:"Applied Chemistry","\uAC74\uCD95\uD559\uBD80(\uAC74\uCD95\uACF5\uD559)":"Architectural Engineering","\uAC74\uCD95\uD559\uBD80(\uAC74\uCD95\uD559)":"Architecture",\uB3C4\uC2DC\uACF5\uD559\uACFC:"Urban Planning",\uAD50\uD1B5\uACF5\uD559\uACFC:"Transportation Engineering",\uC870\uACBD\uD559\uACFC:"Landscape Architecture",\uB3C4\uC2DC\uD589\uC815\uD559\uACFC:"Urban Administration",\uB3C4\uC2DC\uC0AC\uD68C\uD559\uACFC:"Urban Sociology",\uACF5\uAC04\uC815\uBCF4\uACF5\uD559\uACFC:"Geoinformatics",\uD658\uACBD\uACF5\uD559\uBD80:"Environmental Engineering",\uC74C\uC545\uD559\uACFC:"Music",\uB514\uC790\uC778\uD559\uACFC:"Design",\uC870\uAC01\uD559\uACFC:"Sculpture",\uC2A4\uD3EC\uCE20\uACFC\uD559\uACFC:"Sport Science",\uC790\uC720\uC804\uACF5\uD559\uBD80:"Liberal Studies",\uCEF4\uD4E8\uD130\uACFC\uD559\uBD80:"Computer Science",\uC778\uACF5\uC9C0\uB2A5\uD559\uACFC:"Artificial Intelligence",\uCCA8\uB2E8\uC735\uD569\uD559\uBD80:"Convergence Studies"},rl='Georgia, "Times New Roman", "Noto Serif", serif';function A1(n,t,e){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let o=new we(s);return o.colorSpace=oe,o.anisotropy=4,o}var au=new Map,H1=(n,t)=>(au.has(n)||au.set(n,t()),au.get(n)),lu=(n,t,e=512,s=512)=>H1(`m:${n}`,()=>{let o=new Ot({map:A1(e,s,t),transparent:!0,alphaTest:.35,roughness:.85,side:Pe});return o.userData.shared=!0,o});function Pr(n,t,e,s,o,{line:i=7,edge:r="#0d1730"}={}){n.font=`900 ${e}px ${rl}`,n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=i,n.strokeStyle=r,n.strokeText(t,s,o),n.fillStyle="#f7f5ef",n.fillText(t,s,o)}function jM(n,t){return lu(`back:${n}:${t}`,(e,s)=>{let o="UNIVERSITY",r=s/2,a=410,l=1.2;for(let f=0;f<o.length;f++){let d=-l/2+l*f/(o.length-1);e.save(),e.translate(r+Math.sin(d)*340,a-Math.cos(d)*340),e.rotate(d),Pr(e,o[f],76,0,0,{line:8}),e.restore()}Pr(e,"OF",54,r,186),Pr(e,"SEOUL",130,r,292,{line:10});let c=qM[t]||"Since 1918",h=64;for(e.font=`italic 700 ${h}px ${rl}`;e.measureText(c).width>490&&h>30;)h-=2,e.font=`italic 700 ${h}px ${rl}`;e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=6,e.strokeStyle="#0d1730",e.strokeText(c,r,412),e.fillStyle="#f7f5ef",e.fillText(c,r,412)})}var C1={khu:["KYUNG HEE","UNIVERSITY"],hufs:["HANKUK UNIV.","HUFS"]};function $M(n,t){let[e,s]=C1[t];return lu(`back:${n}:${t}`,(o,i)=>{let a=i/2,l=410,c=1.2,h=e.length,f=Math.min(76,Math.round(c*340/(h-1)*1.6));for(let u=0;u<h;u++){if(e[u]===" ")continue;let p=-c/2+c*u/(h-1);o.save(),o.translate(a+Math.sin(p)*340,l-Math.cos(p)*340),o.rotate(p),Pr(o,e[u],f,0,0,{line:8}),o.restore()}let d=150;for(o.font=`900 ${d}px ${rl}`;o.measureText(s).width>450&&d>40;)d-=4,o.font=`900 ${d}px ${rl}`;Pr(o,s,d,a,250,{line:10})})}function KM(){return lu("front",(n,t,e)=>{n.fillStyle="#f2f0ea";for(let s=0;s<5;s++)n.beginPath(),n.arc(106,40+s*98,13,0,Math.PI*2),n.fill();Pr(n,"S",205,360,190,{line:12})})}function ZM(n){return H1(`rib:${n}`,()=>{let t=new Ot({map:A1(8,64,(e,s,o)=>{[n,V0,n,V0,n].forEach((i,r)=>{e.fillStyle=i,e.fillRect(0,r*o/5,s,o/5+1)})}),roughness:.9});return t.userData.shared=!0,t})}var il=[[.152,.86],[.158,.98],[.171,1.08],[.187,1.18],[.197,1.27],[.195,1.33],[.172,1.39],[.125,1.435]],JM=n=>{for(let t=1;t<il.length;t++)if(n<=il[t][1]){let[e,s]=il[t-1],[o,i]=il[t];return e+(o-e)*(n-s)/(i-s)}return il.at(-1)[0]};function _1(n,t,e,s,o=1.03,i=.78){let r=[];for(let a=0;a<=12;a++){let l=n+(t-n)*a/12;r.push(new Mt(JM(l)*o,l))}return new Fs(r,16,e,s).scale(1.2,1,i)}var ko={};function QM(){if(ko.back)return ko;ko.back=_1(.98,1.34,Math.PI-.8,1.6,1.035),ko.front=_1(.88,1.38,-.25,1.2,1.03),ko.hem=new zt(.166,.162,.075,20,1,!0).scale(1.2,1,.93).translate(0,.895,0),ko.collar=new je(.09,.034,8,24).rotateX(Math.PI/2).scale(1.05,1,.92).translate(0,1.44,0);let n=t=>new zt(.049,.047,.06,12,1,!0).translate(0,-.215,0).rotateX(-.3).translate(0,-.31,0).rotateZ(t*.07);return ko.cuffL=n(-1),ko.cuffR=n(1),ko}var Ii=(n,t,e)=>{let s=new H(t,e);return s.userData.keep=!0,s.castShadow=!1,n.add(s),s};function z1(n,t,e={}){let s=QM();if(e.uos!==!1?(Ii(n.body,s.back,jM(t,e.dept)),Ii(n.body,s.front,KM())):C1[e.school]&&Ii(n.body,s.back,$M(t,e.school)),e.lite)return;let i=ZM(t);Ii(n.body,s.hem,i),Ii(n.body,s.collar,i),Ii(n.armL,s.cuffL,i),Ii(n.armR,s.cuffR,i)}var hu=new Ot({vertexColors:!0,roughness:.78});hu.userData.shared=!0;var ty=null;function al(n={}){let t=ty||=S1(1),e={...n,bag:n.bag===void 0?"#20262e":n.bag},s=e.gwajam&&(e.gwajam===!0?{}:e.gwajam);s&&(e.outer=2,e.inner=e.shirt);let o=iu(e,n.season),i=s?iu({...e,shirt:s.sleeve||V0},n.season):o,r=new bt,a=[t.core,t.hair[e.hairStyle??0]||t.hair[0]];e.outer===1?a.push(t.hood):e.outer===2&&a.push(t.jacket),e.skirt&&a.push(t.skirt),e.bag&&a.push(e.sling?t.sling:t.pack);let l=new H(ru(Kt(a.map(y=>y.clone())),o),hu);r.add(l);let c=(y,w,E,b,v=o)=>{let M=new bt;return M.position.set(w,E,0),M.add(new H(ru(y.clone(),v),hu)),b.add(M),M},h=ou,f=c(t.thigh,-h.hipX,h.hipY,r),d=c(t.thigh,h.hipX,h.hipY,r),u=c(t.shin,0,-h.thigh,f),p=c(t.shin,0,-h.thigh,d),x=c(t.armL,-h.armX,h.armY,r,i),m=c(t.armR,h.armX,h.armY,r,i);r.traverse(y=>{y.isMesh&&(y.castShadow=!!n.shadows)});let g={root:r,legL:f,legR:d,kneeL:u,kneeR:p,armL:x,armR:m,body:l,phase:0};return s&&z1(g,e.shirt,s),g}var ey=new pe({color:"#9ad1ff",depthFunc:ir,depthWrite:!1,fog:!1});function P1(n){n.root.traverse(t=>{t.isMesh&&(t.renderOrder=11)});for(let t of[n.body,n.armL.children[0],n.armR.children[0]]){let e=new H(t.geometry,ey);e.name="\uBCBD \uB108\uBA38 \uBE44\uCE68",e.renderOrder=10,e.castShadow=!1,e.userData.noGroundCheck=!0,t.add(e)}}var I1=.2,W0={walk:4.6*1.3,run:8*1.3,bike:11*1.3,bikeRun:16*1.3},cu={v:8.2,clear:1.5,drop:2.2};function ll(n,t,e,s=!1){if(s){n.phase+=e*Math.min(t,11)*1.1;let h=Math.sin(n.phase);n.legL.rotation.x=-1.05+.3*h,n.legR.rotation.x=-1.05-.3*h,n.kneeL.rotation.x=1.25-.3*h,n.kneeR.rotation.x=1.25+.3*h,n.armL.rotation.x=n.armR.rotation.x=-.6,n.body.position.y=0;return}let o=Math.min(t/4.6,1.6),i=t>6;t>.05&&(n.phase+=e*(4+t*1.3));let r=(i?.8:.5)*Math.min(o,1.2),a=(i?1.3:.7)*Math.min(o,1),l=Math.sin(n.phase),c=Math.cos(n.phase);n.legL.rotation.x=r*l,n.legR.rotation.x=-r*l,n.kneeL.rotation.x=.04+a*Math.max(0,-c),n.kneeR.rotation.x=.04+a*Math.max(0,c),n.armL.rotation.x=-r*l*.85,n.armR.rotation.x=r*l*.85,n.body.position.y=Math.abs(c)*.04*Math.min(o,1)}var X0=class{constructor(t){this.keys=new Set,this.joy={x:0,y:0,active:!1},this.look={dx:0,dy:0},this.zoom=0,this.runToggle=!1,this.pressed=new Set,this.enabled=!0,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;let e=new Map;addEventListener("keydown",f=>{if(f.target.tagName==="INPUT"||f.target.tagName==="SELECT"||f.target.tagName==="TEXTAREA")return;let d=/^Key[A-Z]$/.test(f.code),u=d?f.code.slice(3).toLowerCase():f.key.toLowerCase();e.set(f.code,u),this.keys.has(u)||this.pressed.add(u),this.keys.add(u),[" ","arrowup","arrowdown","arrowleft","arrowright","alt","tab"].includes(u)&&f.preventDefault(),f.altKey&&d&&f.preventDefault(),(u==="enter"||u===" ")&&f.target.tagName==="BUTTON"&&!f.target.closest("#title")&&f.preventDefault()}),addEventListener("keyup",f=>{this.keys.delete(e.get(f.code)??f.key.toLowerCase()),e.delete(f.code),f.key==="Alt"&&f.preventDefault()}),addEventListener("blur",()=>this.keys.clear()),this.locked=!1,this.aim=!1,this.lockOK=()=>!1,document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t}),t.addEventListener("contextmenu",f=>f.preventDefault());let s=null;t.addEventListener("pointerdown",f=>{if(f.pointerType!=="touch"){if(f.button===2){this.aim=!0;return}if(!this.locked){if(this.lockOK()){t.requestPointerLock()?.catch?.(()=>{});return}s={x:f.clientX,y:f.clientY},t.setPointerCapture(f.pointerId)}}}),t.addEventListener("pointermove",f=>{if(f.pointerType!=="touch"){if(this.locked){this.look.dx+=f.movementX*.6,this.look.dy+=f.movementY*.6;return}s&&(this.look.dx+=f.clientX-s.x,this.look.dy+=f.clientY-s.y,s={x:f.clientX,y:f.clientY})}}),t.addEventListener("pointerup",f=>{s=null,f.button===2&&(this.aim=!1)}),addEventListener("blur",()=>{this.aim=!1});let o=null;t.addEventListener("pointerdown",f=>{o=f.button===0&&(f.pointerType==="touch"?f.clientX>innerWidth/2:this.locked)?{x:f.clientX,y:f.clientY,t:performance.now()}:null}),t.addEventListener("pointerup",f=>{o&&Math.hypot(f.clientX-o.x,f.clientY-o.y)<7&&performance.now()-o.t<350&&this.pressed.add("tap"),o=null}),t.addEventListener("wheel",f=>{this.zoom+=Math.sign(f.deltaY),f.preventDefault()},{passive:!1});let i=document.getElementById("stick"),r=i.querySelector("i"),a=new Map,l=null;t.addEventListener("touchstart",f=>{for(let u of f.changedTouches)u.clientX<innerWidth*.45&&![...a.values()].some(p=>p.kind==="joy")?(a.set(u.identifier,{kind:"joy",ox:u.clientX,oy:u.clientY}),i.style.left=`${u.clientX-60}px`,i.style.top=`${u.clientY-60}px`,i.style.bottom="auto",this.joy.active=!0):a.set(u.identifier,{kind:"look",x:u.clientX,y:u.clientY});let d=[...f.touches].filter(u=>a.get(u.identifier)?.kind==="look");d.length===2&&(l=Math.hypot(d[0].clientX-d[1].clientX,d[0].clientY-d[1].clientY)),f.preventDefault()},{passive:!1}),t.addEventListener("touchmove",f=>{let d=[...f.touches].filter(u=>a.get(u.identifier)?.kind==="look");if(d.length===2&&l){let u=Math.hypot(d[0].clientX-d[1].clientX,d[0].clientY-d[1].clientY);this.zoom+=(l-u)*.03,l=u}for(let u of f.changedTouches){let p=a.get(u.identifier);if(p)if(p.kind==="joy"){let x=u.clientX-p.ox,m=u.clientY-p.oy,g=Math.hypot(x,m),y=50;g>y&&(x*=y/g,m*=y/g),this.joy.x=x/y,this.joy.y=m/y,r.style.transform=`translate(${x}px, ${m}px)`}else d.length<2&&(this.look.dx+=(u.clientX-p.x)*1.2,this.look.dy+=(u.clientY-p.y)*1.2,p.x=u.clientX,p.y=u.clientY)}f.preventDefault()},{passive:!1});let c=f=>{for(let d of f.changedTouches)a.get(d.identifier)?.kind==="joy"&&(this.joy={x:0,y:0,active:!1},r.style.transform="",i.style.left="28px",i.style.top="auto",i.style.bottom="36px"),a.delete(d.identifier);l=null};t.addEventListener("touchend",c),t.addEventListener("touchcancel",c);let h=(f,d)=>{let u=document.getElementById(f);u.addEventListener("touchstart",p=>{this.pressed.add(d),this.keys.add(d),p.preventDefault()},{passive:!1}),u.addEventListener("touchend",()=>this.keys.delete(d)),u.addEventListener("click",()=>this.pressed.add(d))};h("t-act","f"),h("t-jump"," "),document.getElementById("t-run").addEventListener("click",f=>{this.runToggle=!this.runToggle,f.currentTarget.classList.toggle("on",this.runToggle)})}move(){let t=0,e=0;(this.keys.has("w")||this.keys.has("arrowup")||this.keys.has("\u3148"))&&(e-=1),(this.keys.has("s")||this.keys.has("arrowdown")||this.keys.has("\u3134"))&&(e+=1),(this.keys.has("a")||this.keys.has("arrowleft")||this.keys.has("\u3141"))&&(t-=1),(this.keys.has("d")||this.keys.has("arrowright")||this.keys.has("\u3147"))&&(t+=1),this.joy.active&&(t+=this.joy.x,e+=this.joy.y);let s=Math.hypot(t,e);return s>1&&(t/=s,e/=s),{x:t,y:e,run:this.keys.has("shift")||this.runToggle}}consume(t){let e=this.pressed.has(t);return this.pressed.delete(t),e}endFrame(){this.pressed.clear(),this.look.dx=this.look.dy=0,this.zoom=0}},Y0=class{constructor(t,e,s){this.world=t,this.ch=al({...e,shadows:s.shadows}),P1(this.ch),this.obj=this.ch.root,this.bike=R1(),this.bike.traverse(o=>{o.isMesh&&(o.renderOrder=11)}),this.bike.visible=!1,this.bike.position.y=-I1,this.obj.add(this.bike),this.pos=new A,this.vy=0,this.heading=0,this.speed=0,this.onGround=!0,this.riding=!1,this.radius=.38,this.moved=0}place(t,e,s=0){this.pos.set(t,this.world.groundAt?this.world.groundAt(t,e):this.world.terrain.heightAt(t,e),e),this.heading=s,this.resolve(),this.sync()}setLook(t){let e=this.obj.parent,s=this.obj.position.clone(),o=this.obj.rotation.y;e?.remove(this.obj),this.obj.remove(this.bike),this.obj.traverse(i=>i.geometry?.dispose?.()),this.ch=al({...t,shadows:!0}),P1(this.ch),this.obj=this.ch.root,this.obj.add(this.bike),this.obj.position.copy(s),this.obj.rotation.y=o,e?.add(this.obj)}setRiding(t){this.riding=t,this.bike.visible=t}sitDown(t){let s=t.y+.48;this.seat=t,this.speed=0,this.vy=0,this.riding&&this.setRiding(!1),this.pos.set(t.x+Math.sin(t.rot)*.08,s+.05-ou.hipY,t.z+Math.cos(t.rot)*.08),this.heading=t.rot+Math.PI,this.lift=0;let o=this.ch;o.legL.rotation.x=o.legR.rotation.x=-Math.PI/2,o.kneeL.rotation.x=o.kneeR.rotation.x=Math.PI/2,o.armL.rotation.x=o.armR.rotation.x=-.35,o.armL.rotation.z=o.armR.rotation.z=0,o.body.position.y=0,this.sync()}standUp(){let t=this.seat;if(!t)return;this.seat=null;let e=t.kind==="chair"?-.6:.75;this.pos.x=t.x-Math.sin(t.rot)*e,this.pos.z=t.z-Math.cos(t.rot)*e,this.pos.y=this.world.groundAt?this.world.groundAt(this.pos.x,this.pos.z,t.y+.5):t.y}update(t,e,s){if(this.seat){let b=e.enabled?e.move():{x:0,y:0};if(e.enabled&&(Math.hypot(b.x,b.y)>.3||e.consume(" ")))this.standUp();else{this.moved=0,this.running=!1,this.sync();return}}let o=e.enabled?e.move():{x:0,y:0,run:!1},i=s,r=-Math.sin(i),a=-Math.cos(i),l=Math.cos(i),c=-Math.sin(i),h=l*o.x-r*o.y,f=c*o.x-a*o.y,d=o.run;Math.hypot(h,f)<.05&&this.auto&&(h=this.auto[0],f=this.auto[1],d=!0);let u=Math.hypot(h,f),p=0;if(u>.05){h/=u,f/=u,p=(this.riding?d?W0.bikeRun:W0.bike:d?W0.run:W0.walk)*Math.min(u,1);let v=Math.atan2(h,f)-this.heading;v=Math.atan2(Math.sin(v),Math.cos(v)),this.heading+=v*Math.min(1,t*(this.riding?6:12))}this.speed+=(p-this.speed)*Math.min(1,t*(p>this.speed?8:10));let x=this.pos.x,m=this.pos.z;if(this.speed>.01){let b=Math.sin(this.heading),v=Math.cos(this.heading);this.pos.x+=b*this.speed*t,this.pos.z+=v*this.speed*t}let g=this.onGround&&this.world.belt?.(this.pos.x,this.pos.z,this.pos.y);g&&(this.pos.x+=g[0]*t,this.pos.z+=g[1]*t),this.resolve();let y=this.world.terrain,w=8;this.pos.x=Math.min(Math.max(this.pos.x,y.x0+w),y.x0+y.w-w),this.pos.z=Math.min(Math.max(this.pos.z,y.z0+w),y.z0+y.d-w),this.moved=Math.hypot(this.pos.x-x,this.pos.z-m),this.running=d&&this.speed>5&&!this.riding;let E=this.world.groundAt?this.world.groundAt(this.pos.x,this.pos.z,this.pos.y):y.heightAt(this.pos.x,this.pos.z);E=Math.max(E,this.standTop()),e.enabled&&e.consume(" ")&&this.onGround&&!this.riding&&(this.vy=cu.v,this.onGround=!1),this.vy-=20*t,this.pos.y+=this.vy*t,this.pos.y<=E?(this.pos.y=E,this.vy=0,this.onGround=!0):this.onGround&&this.pos.y-E<.6?(this.pos.y=E,this.vy=0):this.onGround=!1;{let b=this.world.paveLift||(()=>0),v=this.world.groundAt||((z,B)=>y.heightAt(z,B)),M=b(this.pos.x,this.pos.z),T=0;if(this.riding){let z=Math.sin(this.heading),B=Math.cos(this.heading),G=[this.pos.x+z*.68,this.pos.z+B*.68],O=[this.pos.x-z*.38,this.pos.z-B*.38],k=v(...G,this.pos.y)+b(...G),V=v(...O,this.pos.y)+b(...O);T=Math.atan2(k-V,1.06),M=Math.min(Math.max(V+(k-V)*(.38/1.06)-this.pos.y,-.05),.3)}let I=Math.min(1,t*12);this.lift=(this.lift??M)+(M-(this.lift??M))*I,this.pitch=(this.pitch??0)+(T-(this.pitch??0))*I}if(ll(this.ch,this.onGround?this.speed:0,t,this.riding),this.reachT>0){this.reachT-=t;let b=Math.sin(Math.max(0,1-this.reachT/.4)*Math.PI);this.ch.armR.rotation.x=this.ch.armR.rotation.x*(1-b)-1.55*b}if(!this.onGround){let b=this.ch;b.legL.rotation.x=.5,b.legR.rotation.x=-.4,b.kneeL.rotation.x=.3,b.kneeR.rotation.x=.7}this.sync()}reachTo(t){this.seat||(this.heading=t,this.reachT=.4)}sync(){this.obj.position.copy(this.pos),this.obj.position.y+=(this.lift||0)+(this.riding?I1:0),this.bike.rotation.x=this.riding?-(this.pitch||0):0,this.obj.rotation.y=this.heading}jumpTop(t){if(t.jumpTop!==void 0)return t.jumpTop;let e=1/0,s=-1/0,o=t.pts,i=this.world,r=(h,f)=>i.groundAt?i.groundAt(h,f):i.terrain.heightAt(h,f),a=(t.minx+t.maxx)/2,l=(t.minz+t.maxz)/2,c=i.groundAt?i.groundAt(a,l,1/0):i.terrain.heightAt(a,l);if(!t.water&&t.bottom===void 0&&!t.noJump&&o?.length>2&&t.top-c>=.1)for(let h=0;h<o.length;h++){let[f,d]=o[h],[u,p]=o[(h+1)%o.length],x=Math.hypot(u-f,p-d);if(x<1e-6)continue;let m=(p-d)/x,g=-(u-f)/x;ja((f+u)/2+m*.05,(d+p)/2+g*.05,o)&&(m=-m,g=-g);let y=Math.max(1,Math.round(x/2));for(let w=0;w<=y;w++){let E=w/y,b=f+(u-f)*E,v=d+(p-d)*E,M=r(b+m*.6,v+g*.6);s=Math.max(s,M),e=Math.min(e,M,r(b+m*1.5,v+g*1.5),r(b+m*3,v+g*3))}}return t.jumpTop=e<1/0&&t.top-s<=cu.clear&&t.top-e<=cu.drop?t.top:1/0}standTop(){let{x:t,y:e,z:s}=this.pos,o=-1/0;for(let i of this.world.grid.query(t,s,.5)){if(t<i.minx||t>i.maxx||s<i.minz||s>i.maxz)continue;let r=this.jumpTop(i);r>o&&e>=r-.05&&ja(t,s,i.pts)&&(o=r)}return o}resolve(){let t=this.radius;for(let e=0;e<3;e++){let s=!1;for(let o of this.world.grid.query(this.pos.x,this.pos.z,t+1)){let{x:i,z:r}=this.pos;if(i<o.minx-t||i>o.maxx+t||r<o.minz-t||r>o.maxz+t||o.bottom!==void 0&&this.pos.y+1.6<o.bottom||this.pos.y>=this.jumpTop(o)-.02||o.water&&this.world.groundAt&&this.world.groundAt(i,r)>o.level+.3)continue;let a=ja(i,r,o.pts),l=o1(i,r,o.pts);if(a||l.d<t){let c=i-l.x,h=r-l.z,f=Math.hypot(c,h);a&&(c=-c,h=-h),f<1e-6&&(c=l.nx,h=l.nz,f=Math.hypot(c,h)||1),this.pos.x=l.x+c/f*(t+.01),this.pos.z=l.z+h/f*(t+.01),s=!0}}if(!s)break}}},Ir=class{constructor(t,e){this.camera=t,this.world=e,this.yaw=-Math.PI/2,this.pitch=.32,this.minPitch=-.15,this.dist=5.5,this.cur=5.5,this.target=new A,this.fp=!1,this.fpEye=new A}setFP(t){t!==this.fp&&(this.fp=t,t?(this.tpPitch=this.pitch,this.pitch=.06,this.free=null):(this.pitch=this.tpPitch??.32,this.cur=.6,this.free=null))}get moveYaw(){return this.free?this.free.yaw:this.yaw}update(t,e,s,o){let i=!!e.keys?.has("alt");i&&(this.free||={yaw:this.yaw,pitch:this.pitch}),this.yaw-=e.look.dx*.005;let r=this.fp?-1.35:this.minPitch,a=Math.min(1.25,this.pitch+e.look.dy*.004);if(this.pitch=a>=r?a:this.pitch<r?Math.max(a,this.pitch+(r-this.pitch)*Math.min(1,t*3)):r,!i&&this.free){let u=Math.atan2(Math.sin(this.free.yaw-this.yaw),Math.cos(this.free.yaw-this.yaw)),p=Math.min(1,t*12);this.yaw+=u*p,this.pitch+=(this.free.pitch-this.pitch)*p,Math.abs(u)<.01&&Math.abs(this.free.pitch-this.pitch)<.01&&(this.yaw=this.free.yaw,this.pitch=this.free.pitch,this.free=null)}if(this.dist=Math.min(40,Math.max(3,this.dist+e.zoom*1.2)),this.fp){let u=this.fpEye.set(s.x,o??s.y+1.64,s.z),p=Math.cos(this.pitch);this.target.copy(u),this.camera.position.copy(u),this.camera.lookAt(u.x-Math.sin(this.yaw)*p,u.y-Math.sin(this.pitch),u.z-Math.cos(this.yaw)*p);return}let l=.55;this.target.lerp(new A(s.x+Math.cos(this.yaw)*l,s.y+1.6,s.z-Math.sin(this.yaw)*l),Math.min(1,t*12));let c=new A(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch)),h=e.aim?Math.min(this.dist,2.4):this.dist,f=Math.min(80,Math.ceil(h/.5)),d=h;for(let u=1;u<=f;u++){let p=d*u/f,x=this.target.x+c.x*p,m=this.target.y+c.y*p,g=this.target.z+c.z*p,y=this.world.isBlocked(x,g,.3);if(y&&!y.water&&m<y.top+.5||m<this.world.terrain.heightAt(x,g)+.4){h=Math.max(1.2,p-.6);break}}this.cur+=(h-this.cur)*Math.min(1,t*(h<this.cur?18:e.aim===!1&&this.cur<2.6?10:4)),this.camera.position.copy(this.target).addScaledVector(c,this.cur),this.camera.lookAt(this.target)}};var Zs=(n,t={})=>new Ot({color:n,roughness:.85,...t}),q0=Zs("#f4f1ea",{roughness:1}),L1=Zs("#b31f2a",{roughness:.7}),ny=Zs("#141414",{roughness:.5}),fu=Zs("#d9b24a",{roughness:.35,metalness:.7}),sy=1.655;function oy(n=.35){let t=new bt;t.add(new H(new je(.19,.045,8,20).rotateX(Math.PI/2),q0));let e=new H(new mn(.185,.42,16,1,!0),L1);e.position.set(0,.2,0),t.add(e);let s=new bt;s.position.set(0,.4,0),s.rotation.z=-n*2.2,t.add(s);let o=new H(new mn(.07,.22,10),L1);o.position.set(0,.08,0),s.add(o);let i=new H(new ye(.055,10,8),q0);return i.position.set(0,.2,0),s.add(i),t.position.set(0,sy+.11,-.015),t.rotation.x=-.18,t}function j0(n={}){let t=al({skin:n.skin,shirt:"#b31f2a",pants:"#b31f2a",inner:"#f4f1ea",outer:2,hair:n.hair||"#191614",hairStyle:n.hairStyle??0,shoe:"#151515",bag:null,season:"winter"});t.body.add(oy(n.tilt??.35)),t.body.add(new H(new je(.168,.035,6,24).scale(1.2,1,.82).rotateX(Math.PI/2).translate(0,.98,0),ny)),t.body.add(new H(new $(.11,.08,.03).translate(0,.98,.15),fu)),t.body.add(new H(new je(.17,.045,6,24).scale(1.22,1,.86).rotateX(Math.PI/2).translate(0,.84,0),q0));for(let e of[t.armL,t.armR]){let s=new H(new je(.052,.026,6,14).rotateX(Math.PI/2).translate(0,-.5,0),q0);e.add(s)}return t}function uu(){let n=al({shirt:"#b8915f",pants:"#2d3a5c",inner:"#2b2f36",outer:2,hair:"#1b1816",hairStyle:5,shoe:"#e9e6df",bag:null,season:"winter"});n.body.add(new H(new je(.1,.05,8,18).scale(1.1,1,1).rotateX(Math.PI/2).translate(0,1.47,0),Zs("#c8302e"))),n.body.add(new H(new $(.08,.3,.04).translate(.06,1.3,.14),Zs("#c8302e")));let t=new bt;t.add(new H(new zt(.038,.038,.2,12).translate(0,-.1,0),Zs("#1d4d2b",{roughness:.15,metalness:.2}))),t.add(new H(new zt(.014,.034,.1,10).translate(0,.05,0),Zs("#1d4d2b",{roughness:.15}))),t.add(new H(new zt(.016,.016,.05,8).translate(0,.11,0),fu)),t.add(new H(new zt(.039,.039,.07,12).translate(0,-.1,0),Zs("#efe6cf"))),t.position.set(0,-.62,.04),t.rotation.x=.25,n.armR.add(t);let e=new bt;return e.add(new H(new $(.26,.28,.12).translate(0,-.2,0),Zs("#a8202b",{roughness:.6}))),e.add(new H(new $(.27,.035,.125).translate(0,-.12,0),fu)),e.add(new H(new je(.06,.01,6,12,Math.PI).translate(0,-.06,0),Zs("#d9b24a"))),e.position.set(0,-.6,.02),n.armL.add(e),n}function $0(n,t,e){n.phase=t,ll(n,e,0)}function cl(n,t,e=0){n.legL.rotation.x=n.legR.rotation.x=0,n.kneeL.rotation.x=n.kneeR.rotation.x=.04,n.armL.rotation.x=n.armR.rotation.x=0,n.armL.rotation.z=n.armR.rotation.z=0,n.body.position.y=Math.sin(t*2.2+e)*.006}function ii(n,t,e,s=0){cl(n,t,s);let o=Math.sin(t*9+s)*.18*e;n.armL.rotation.x=-2.6*e,n.armR.rotation.x=-2.6*e,n.armL.rotation.z=-.35*e+o,n.armR.rotation.z=.35*e-o,n.body.position.y=Math.abs(Math.sin(t*7+s))*.05*e}me();ke();me();var qe=(n,t={})=>new Ot({color:n,roughness:.8,...t});function Lr(n,t,e,s=[1,1]){let o=document.createElement("canvas");o.width=n,o.height=t,e(o.getContext("2d"),n,t);let i=new we(o);return i.colorSpace=oe,i.wrapS=i.wrapT=Fe,i.repeat.set(...s),i.anisotropy=4,i}function Li(n=1,{cross:t=!1,villa:e=!0}={}){return Lr(512,256,(s,o,i)=>{let r=ln(n),a=s.createLinearGradient(0,0,0,i);a.addColorStop(0,"#08101f"),a.addColorStop(.7,"#1a2742"),a.addColorStop(1,"#2a3550"),s.fillStyle=a,s.fillRect(0,0,o,i);for(let l=0;l<14;l++){let c=r()*o,h=26+r()*40,f=50+r()*110;s.fillStyle="#0f1729",s.fillRect(c,i-f,h,f);for(let d=i-f+6;d<i-4;d+=9)for(let u=c+4;u<c+h-4;u+=7)r()<.32&&(s.fillStyle=r()<.8?"#f5c46a":"#cfe3ff",s.fillRect(u,d,3,4))}if(t){let l=o*.68,c=i*.36;s.shadowColor="#ff2a2a",s.shadowBlur=14,s.fillStyle="#ff3b3b",s.fillRect(l-2,c-16,4,34),s.fillRect(l-9,c-8,18,4),s.shadowBlur=0}if(e){s.fillStyle="#c9c6c0",s.fillRect(0,i*.28,o*.34,i),s.fillStyle="#9d9a94",s.fillRect(o*.34,i*.32,8,i);for(let[l,c]of[[30,110],[110,110],[30,190],[110,190]])s.fillStyle="#3a3f4a",s.fillRect(l,c,34,26),s.fillStyle=r()<.5?"#f2c66d":"#3a3f4a",s.fillRect(l+3,c+3,28,20)}for(let l=0;l<60;l++)s.fillStyle="rgba(255,255,255,.7)",s.fillRect(r()*o,r()*i*.6,1.5,1.5)})}var re={F2:2.8,RUN0:-1.3,RUN1:-5.1,N:16};function K0(n,t){return t>=0?0:t<re.RUN1?re.F2:n<-.05?re.F2*Math.min(1,Math.max(0,(re.RUN0-t+.12)/(re.RUN0-re.RUN1))):re.F2}var k1=(n,t)=>t>=3?9:t>=0?2.55:5.3;function B1(){let n=new So;n.background=new Nt("#0a1120");let t=new bt;n.add(t);let e=[],s=(it,P,Dt,qt,Te,wt,Be)=>{let dt=new H(new $(P-it,qt-Dt,wt-Te).translate((it+P)/2,(Dt+qt)/2,(Te+wt)/2),Be);return t.add(dt),dt},o=(it,P,Dt,qt)=>{let Te=new A(...it),wt=new A(...P),Be=Te.distanceTo(wt),dt=new H(new zt(Dt,Dt,Be,8),qt);return dt.position.copy(Te).add(wt).multiplyScalar(.5),dt.quaternion.setFromUnitVectors(new A(0,1,0),wt.clone().sub(Te).normalize()),t.add(dt),dt},i=qe("#ebe8e3",{roughness:.95}),r=qe("#d3c29c",{roughness:1}),a=qe("#7f7d78",{roughness:1}),l=qe("#2b2b2b",{roughness:.6}),c=qe("#c9ccd0",{metalness:.85,roughness:.28}),h=qe("#8f969d",{metalness:.6,roughness:.5}),f=it=>Lr(128,128,P=>{P.fillStyle="#c9c6bf",P.fillRect(0,0,128,128);let Dt=ln(5);for(let qt=0;qt<500;qt++)P.fillStyle=`rgba(${Dt()<.5?90:240},${Dt()<.5?90:236},${Dt()<.5?85:230},.25)`,P.fillRect(Dt()*128,Dt()*128,2,2);P.strokeStyle="rgba(110,105,98,.55)",P.lineWidth=2,P.strokeRect(0,0,64,64),P.strokeRect(64,64,64,64),P.strokeRect(64,0,64,64),P.strokeRect(0,64,64,64)},it),d=Lr(128,128,it=>{it.fillStyle="#86837d",it.fillRect(0,0,128,128);let P=ln(9);for(let Dt=0;Dt<700;Dt++){let qt=100+P()*70;it.fillStyle=`rgba(${qt},${qt-3},${qt-8},.35)`,it.fillRect(P()*128,P()*128,2+P()*3,2)}},[3,3]);t.add(new H(new xe(4.2,4.6).rotateX(-Math.PI/2).translate(.1,0,2.3),qe("#ffffff",{map:d,roughness:1}))),s(-2,2.2,2.55,2.75,-.05,3,a),s(-2,2.2,2.75,9,0,3,qe("#e4e0d8",{roughness:1})),s(-2.1,-2,0,2.55,-.05,3,i),s(-2.1,-2,0,2.6,3,4.7,r),s(-1.99,-1.97,0,2,3.4,4.2,qe("#c2ad80",{roughness:.7}));for(let it=0;it<3;it++)s(-2,-1.84,1.4,1.68,1.9+it*.26,2.1+it*.26,qe("#bfc3c6",{roughness:.5}));o([-1.95,1.2,1.85],[-1.95,1.2,2.75],.02,qe("#e0b32a",{roughness:.5})),s(2.2,2.3,0,2.6,-.05,4.7,i),s(-2.1,-.45,0,2.3,4.6,4.7,qe("#b9b2a8",{roughness:1})),s(.45,2.3,0,2.3,4.6,4.7,qe("#b9b2a8",{roughness:1}));let u=new bt;u.position.set(0,0,4.63),t.add(u),u.add(new H(new $(.9,2.05,.04).translate(0,1.025,0),qe("#141414",{roughness:.5,metalness:.3})));for(let[it,P,Dt,qt]of[[.96,.05,0,2.06],[.96,.05,0,.02],[.05,2.06,-.47,1.03],[.05,2.06,.47,1.03]])u.add(new H(new $(it,P,.06).translate(Dt,qt,0),qe("#8e1b24",{roughness:.5})));u.add(new H(new $(.03,.14,.05).translate(.36,1.05,-.04),qe("#bfa15a",{metalness:.8,roughness:.3})));let p=new H(new xe(16,8),new pe({map:Li(3,{villa:!1})}));p.position.set(0,3.2,9),p.rotation.y=Math.PI,t.add(p);let x=new H(new xe(12,8),new pe({map:Li(4,{villa:!1})}));x.position.set(7,3.2,3),x.rotation.y=-Math.PI/2,t.add(x);let m=12;for(let it=0;it<m;it++){let P=3.9-(it+.5)*(3.5/m),Dt=(it+1)*(2.75/m);s(1.3,2.15,Dt-.03,Dt,P-.14,P+.14,h)}for(let it of[1.3,2.15])o([it,0,3.95],[it,2.75,.4],.035,h);for(let it=0;it<=4;it++){let P=it/4,Dt=3.9-P*3.5,qt=P*2.75;o([1.28,qt,Dt],[1.28,qt+.95,Dt],.015,h)}o([1.28,.95,3.9],[1.28,3.7,.4],.022,h),s(-2,-1.25,0,2.55,-.1,0,i),s(-.35,2.2,0,2.55,-.1,0,i),s(-1.25,-.35,2.12,2.55,-.1,0,i),s(-1.3,1.3,2.55,5.3,-.1,0,i),o([-2,2.3,.04],[2.2,2.3,.04],.025,qe("#d9d6d0",{roughness:.6})),s(-1.3,-1.25,0,2.12,-.12,.02,l),s(-.35,-.3,0,2.12,-.12,.02,l),s(-1.3,-.3,2.07,2.12,-.12,.02,l);let g=Lr(128,256,it=>{it.fillStyle="#f1efea",it.fillRect(0,0,128,256),it.fillStyle="#9b978f";for(let P=14;P<250;P+=9)for(let Dt=12;Dt<120;Dt+=9)it.beginPath(),it.arc(Dt,P,2.2,0,7),it.fill();it.strokeStyle="#2b2b2b",it.lineWidth=6,it.strokeRect(3,3,122,250)}),y=new bt;y.position.set(-1.25,0,-.05),t.add(y),y.add(new H(new $(.9,2.05,.05).translate(.45,1.025,0),qe("#ffffff",{map:g,roughness:.6})));let w=new pe({color:"#4aa8ff"}),E=(it,P,Dt,qt)=>{it.add(new H(new $(.08,.26,.03).translate(P,Dt,qt),qe("#1b1d22",{roughness:.35,metalness:.4})));let Te=[];for(let wt=0;wt<4;wt++)for(let Be=0;Be<3;Be++)Te.push(new xe(.014,.014).translate(P-.02+Be*.02,Dt+.06-wt*.028,qt+.016));it.add(new H(iy(Te),w))};E(y,.78,1.1,.03),y.add(new H(new $(.03,.18,.04).translate(.8,.95,.05),c));let b=new bt;b.position.set(.62,0,.26),t.add(b);let v=qe("#151515",{roughness:.7}),M=qe("#f2f2f0",{roughness:.35,metalness:.2});for(let it of[-.34,.34]){let P=new H(new je(.31,.022,8,28),v);P.position.set(it,.33,0),b.add(P),b.add(new H(new je(.27,.006,4,24).translate(it,.33,0),c))}let T=(it,P,Dt=.018)=>{let qt=o(it,P,Dt,M);t.remove(qt),b.add(qt)};T([-.34,.33,0],[-.02,.36,0]),T([-.02,.36,0],[-.1,.86,0]),T([-.1,.86,0],[.26,.84,0]),T([.26,.84,0],[-.02,.36,0]),T([.26,.84,0],[.34,.33,0]),T([-.1,.86,0],[-.34,.33,0],.012);{let it=o([.24,.98,-.18],[.24,.98,.18],.016,v);t.remove(it),b.add(it);let P=new H(new $(.2,.04,.07).translate(-.12,.92,0),v);b.add(P)}b.rotation.z=.04;let I=new H(new zt(.16,.16,.04,20).translate(.2,2.53,1.5),new pe({color:"#fff1d6"}));t.add(I),s(-1.3,-.1,-.02,0,-1.3,0,(it=>qe("#ffffff",{map:f(it),roughness:.45}))([1,1]));let B=(re.RUN0-re.RUN1)/re.N,G=re.F2/re.N,O=qe("#d8d4cc",{roughness:.5}),k=qe("#5d5a55",{roughness:.6});for(let it=0;it<re.N;it++){let P=re.RUN0-it*B,Dt=P-B,qt=(it+1)*G;s(-1.3,-.1,0,qt,Dt,P,O),s(-1.28,-.12,qt-.006,qt+.004,P-.05,P,k)}s(-1.3,1.3,0,re.F2,-6.3,re.RUN1,qe("#ffffff",{map:f([2,1]),roughness:.45})),s(0,1.3,0,re.F2,re.RUN1,-.1,qe("#ffffff",{map:f([1,4]),roughness:.45})),s(-1.4,-1.3,0,5.3,-6.4,0,i),s(-1.4,1.4,0,5.3,-6.4,-6.3,i),s(1.3,1.4,0,5.3,-6.4,-.1,i),s(-.1,0,0,re.F2,re.RUN1,-.1,i),t.add(new H(new xe(2.6,6.3).rotateX(Math.PI/2).translate(0,5.3,-3.15),qe("#f4f2ee",{roughness:1})));for(let[it,P,Dt,qt,Te]of[[-1.29,-1.27,-6.3,-.1,0],[-1.29,1.29,-6.29,-6.27,re.F2],[1.27,1.29,-6.3,-.1,re.F2],[0,.02,re.RUN1,-.1,re.F2]])s(it,P,Te,Te+.1,Dt,qt,l);o([-1.24,.9,re.RUN0+.3],[-1.24,re.F2+.9,re.RUN1],.022,c),o([-.05,re.F2+.95,re.RUN1-.05],[-.05,re.F2+.95,-.15],.025,c),o([-.05,re.F2+.12,re.RUN1-.05],[-.05,re.F2+.12,-.15],.012,c);for(let it=-.25;it>re.RUN1;it-=.14)o([-.05,re.F2+.12,it],[-.05,re.F2+.95,it],.008,c);let V=qe("#a5592a",{roughness:.55});s(.12,1.18,3.42,3.5,-.14,-.08,V),s(.12,1.18,5,5.08,-.14,-.08,V),s(.12,.2,3.42,5.08,-.14,-.08,V),s(1.1,1.18,3.42,5.08,-.14,-.08,V),s(.62,.68,3.42,5.08,-.14,-.08,V);let J=new H(new xe(.98,1.5),new pe({map:Li(7,{cross:!0})}));J.position.set(.65,4.25,-.115),J.rotation.y=Math.PI,t.add(J);let W=qe("#222326",{metalness:.5,roughness:.4}),gt=ln(6);for(let it of[.05,.42,.79]){s(.74,1.24,re.F2+it,re.F2+it+.02,-.62,-.16,W);for(let P=0;P<3;P++)s(.78+P*.15,.9+P*.15,re.F2+it+.02,re.F2+it+.1,-.55,-.27,qe(["#2a2a2a","#e6e3dc","#7a4a2a","#c8302e","#3d5a8a"][Math.floor(gt()*5)]))}for(let[it,P]of[[.74,-.62],[1.24,-.62],[.74,-.16],[1.24,-.16]])s(it-.01,it+.01,re.F2,re.F2+1,P-.01,P+.01,W);let X=Lr(128,256,it=>{it.fillStyle="#efece6",it.fillRect(0,0,128,256),it.fillStyle="#9a6a48";for(let P=20;P<236;P+=12)for(let Dt=84;Dt<118;Dt+=12)((Dt+P)%24===8||P%36===20)&&it.fillRect(Dt,P,7,7)});s(1.25,1.3,re.F2,re.F2+2.12,-2.46,-2.4,qe("#55575c",{metalness:.5,roughness:.4})),s(1.25,1.3,re.F2,re.F2+2.12,-1.5,-1.44,qe("#55575c",{metalness:.5,roughness:.4})),s(1.25,1.3,re.F2+2.06,re.F2+2.12,-2.46,-1.44,qe("#55575c",{metalness:.5,roughness:.4}));let K=new bt;K.position.set(1.27,re.F2,-2.4),K.rotation.y=-Math.PI/2,t.add(K),K.add(new H(new $(.9,2.05,.05).translate(.45,1.025,0),qe("#ffffff",{map:X,roughness:.5}))),E(K,.8,1.18,.03),K.add(new H(new $(.03,.2,.05).translate(.82,.98,.05),qe("#1b1d22",{metalness:.5,roughness:.3})));let lt=new H(new xe(.2,.08),new pe({map:Lr(64,26,it=>{it.fillStyle="#2b2b2b",it.fillRect(0,0,64,26),it.fillStyle="#e8e2d0",it.font="bold 18px sans-serif",it.textAlign="center",it.fillText("201",32,20)})}));lt.position.set(1.295,re.F2+2.3,-1.95),lt.rotation.y=-Math.PI/2,t.add(lt);let yt=zi(.22);yt.group.position.set(1.18,re.F2+1.55,-1.95),yt.group.rotation.y=-Math.PI/2,t.add(yt.group),e.push({obj:yt.group,glows:yt.glows});let Yt=Ks(new A(-.05,re.F2+.97,re.RUN1),new A(-.05,re.F2+.97,-.2),{n:26,sag:.08,colors:[Ce.red,Ce.gold,Ce.green,Ce.warm],bulb:.02});t.add(Yt.group),e.push({obj:n,glows:Yt.glows});let nt=nl(),j=el*.95,ct={heightAt:(it,P)=>K0(it,P)};t.add(new H(ni([[0,4.55],[-.35,2.2],[-.72,.6],[-.72,-1.2]],j,ct,.012,.5),nt));for(let it=0;it<re.N;it++){let P=re.RUN0-it*B,Dt=(it+1)*G;s(-.72-j/2,-.72+j/2,Dt+.004,Dt+.016,P-B-.002,P,nt),s(-.72-j/2,-.72+j/2,Dt-G+.004,Dt+.016,P,P+.012,nt)}t.add(new H(ni([[-.72,re.RUN1+.02],[-.72,-5.7],[.65,-5.7],[.65,-1.95],[1.25,-1.95]],j,ct,.012,.4),nt)),e.push({obj:n,glows:[]});let xt=Hr(e,.12,{twinkle:.35});n.add(xt),n.add(new Ao("#dfe6f5","#3b3631",.6));let rt=new en("#ffd9a8",7,8,2);rt.position.set(.2,2.35,1.5),n.add(rt);let ot=new en("#f4f1ea",4,5,2);ot.position.set(-.7,2.4,-.7),n.add(ot);let Xt=new en("#f4f1ea",9,9,2);Xt.position.set(.6,5.1,-2.6),n.add(Xt);let Rt=new en("#f4f1ea",5,6,2);Rt.position.set(0,5.1,-5.6),n.add(Rt);for(let[it,P]of[[.6,-2.6],[0,-5.6]])t.add(new H(new $(.5,.03,.5).translate(it,5.28,P),new pe({color:"#fbfaf6"})));let jt=new en("#ffcf94",0,5,2);jt.position.set(1,re.F2+1.4,-1.95),n.add(jt);let ee=220,Z=ln(11),Tt=new Float32Array(ee*3),St=[];for(let it=0;it<ee;it++)St.push([-2+Z()*4.2,3+Z()*6,Z()*7,.3+Z()*.4]);let Ut=new te;Ut.setAttribute("position",new He(Tt,3));let Pt=new Ro(Ut,new Mi({color:"#eef3ff",size:.035,transparent:!0,opacity:.85,depthWrite:!1}));Pt.frustumCulled=!1,n.add(Pt);let ge=it=>{xt.material.uniforms.uT.value=it;for(let P=0;P<ee;P++){let[Dt,qt,Te,wt]=St[P];Tt[P*3]=Dt+Math.sin(it*.7+P)*.15,Tt[P*3+1]=7-(Te+it*wt)%7,Tt[P*3+2]=qt}Ut.attributes.position.needsUpdate=!0};ge(0);let Zt=[[-2.1,-2,0,4.7],[2.2,2.3,-.1,4.7],[-2.1,-.45,4.6,4.7],[.45,2.3,4.6,4.7],[-.45,.45,4.58,4.7],[-2.1,-1.25,-.1,0],[-.35,2.3,-.1,0],[1.25,2.2,.3,4],[.2,1.05,0,.42],[-2,-1.82,1.8,2.7],[-1.4,-1.3,-6.4,0],[-1.4,1.4,-6.4,-6.3],[1.3,1.4,-6.4,0],[-.1,0,re.RUN1,0],[.72,1.3,-.66,-.1]],se=[[-1.95,2.15,.05,4.55],[-1.25,-.15,-6.25,-.05],[-1.25,1.25,-6.25,re.RUN1-.05],[.05,1.25,re.RUN1-.05,-.15]];return{scene:n,group:t,update:ge,cols:Zt,rects:se,where:(it,P,Dt)=>P>=0?"19-6 \xB7 1\uCE35 \uD544\uB85C\uD2F0":Dt<re.F2-.3?"19-6 \xB7 \uACC4\uB2E8":"19-6 \xB7 2\uCE35 \uBCF5\uB3C4",bldLeaf:y,aptLeaf:K,doorLight:jt,bldCol:[-1.25,-.35,-.1,0],bldOpenCol:[-1.3,-1.18,-.95,0],entry:[0,3.95,Math.PI],gatePt:[0,4.2],bldPt:[-.8,.55],aptPt:[.82,-1.95],aptBack:[.7,-1.95,-Math.PI/2],pathBld:[[0,3.95],[-.35,2.2],[-.8,.6]],pathUp:[[-.8,.6],[-.72,-.4],[-.72,re.RUN0],[-.72,re.RUN1],[-.6,-5.7],[.55,-5.7],[.65,-5],[.65,-2.2],[.82,-1.95]]}}function iy(n){let t=[],e=[],s=0;for(let i of n){let r=i.attributes.position.array;t.push(...r);let a=i.index.array;for(let l of a)e.push(l+s);s+=r.length/3}let o=new te;return o.setAttribute("position",new Bt(t,3)),o.setIndex(e),o}var kt=(n,t={})=>new Ot({color:n,roughness:.8,...t}),ry={H:2.45};function ds(n,t,e,s=[1,1]){let o=document.createElement("canvas");o.width=n,o.height=t,e(o.getContext("2d"),n,t);let i=new we(o);return i.colorSpace=oe,i.wrapS=i.wrapT=Fe,i.repeat.set(...s),i.anisotropy=4,i}var ay=()=>ds(256,256,(n,t,e)=>{let s=ln(8);for(let o=0;o<e;o+=32)for(let i=o/32%2?-64:0;i<t;i+=128){let r=128+s()*26;n.fillStyle=`rgb(${r},${r*.5},${r*.3})`,n.fillRect(i,o,127,31),n.strokeStyle="rgba(60,25,12,.22)";for(let a=0;a<5;a++)n.beginPath(),n.moveTo(i,o+4+s()*24),n.lineTo(i+127,o+4+s()*24),n.stroke()}},[3,4]),ly=()=>ds(128,128,(n,t,e)=>{n.fillStyle="#efe9df",n.fillRect(0,0,t,e);let s=ln(2);for(let o=0;o<400;o++)n.fillStyle=`rgba(${s()<.5?255:180},${s()<.5?250:170},${s()<.5?240:160},.12)`,n.fillRect(s()*t,s()*e,2,2)},[4,2]);function cy(n){return ds(1024,128,(t,e,s)=>{t.clearRect(0,0,e,s);let o=[...n],i=e/o.length;o.forEach((r,a)=>{if(r===" ")return;let l=a*i+i/2;t.fillStyle=a%2?"#1f6b3a":"#b71c1c",t.beginPath(),t.moveTo(l-i*.42,10),t.lineTo(l+i*.42,10),t.lineTo(l,s-6),t.closePath(),t.fill(),t.fillStyle="#fff6dc",t.font=`700 ${Math.round(i*.5)}px Cinzel, serif`,t.textAlign="center",t.fillText(r,l,62)})})}function hy(){let n=document.createElement("canvas");n.width=256,n.height=144;let t=new we(n);t.colorSpace=oe;let e=n.getContext("2d"),s=o=>{e.fillStyle="#1a0d08",e.fillRect(0,0,256,144),e.fillStyle="#4a2a1a",e.fillRect(40,112,176,14),e.fillRect(60,104,136,10);for(let i=0;i<26;i++){let r=60+i*53%140,a=.5+.5*Math.sin(o*9+i*1.7),l=30+a*50+i%3*8,c=e.createRadialGradient(r,110,2,r,110-l*.5,l*.7);c.addColorStop(0,"rgba(255,240,170,.9)"),c.addColorStop(.4,"rgba(255,140,40,.6)"),c.addColorStop(1,"rgba(120,20,0,0)"),e.fillStyle=c,e.beginPath(),e.ellipse(r,110-l*.4,10+a*6,l*.6,0,0,7),e.fill()}t.needsUpdate=!0};return s(0),{tex:t,draw:s}}var us=ry.H,ki=2.05,kr=.1,fy={hall:[-2.5,1.9,-2.8,0],room2:[-4.7,-.85,-6,-2.8],room1:[.2,4.7,-6.2,-2.8],kitchen:[1.9,3.95,-2.8,0],bath:[-4.2,-2.5,-1.55,-.2],front:[-1.4,-.4],door2:[-2.1,-1.3],door1:[.75,1.65],bathDoor:[-1.35,-.55]};function N1(){let n=new So;n.background=new Nt("#120e0c");let t=new bt;n.add(t);let e=[],s=[],o=fy,i=new H(new xe(9.4,6.2).rotateX(-Math.PI/2).translate(0,0,-3.1),kt("#ffffff",{map:ay(),roughness:.55}));i.material.map.repeat.set(6,5),t.add(i);let r=ds(64,64,C=>{C.fillStyle="#9a958e",C.fillRect(0,0,64,64),C.fillStyle="#b9b4ac",C.fillRect(1,1,30,30),C.fillRect(33,33,30,30),C.fillStyle="#aaa59d",C.fillRect(33,1,30,30),C.fillRect(1,33,30,30)},[4,3]);t.add(new H(new xe(1.4,1).rotateX(-Math.PI/2).translate(-.9,.005,-.5),kt("#ffffff",{map:r,roughness:.6}))),t.add(new H(new $(1.4,.04,.04).translate(-.9,.02,-1),kt("#6b4f38")));let a=ds(64,64,C=>{C.fillStyle="#e8e4dc",C.fillRect(0,0,64,64),C.strokeStyle="#c9c3b8",C.lineWidth=2,C.strokeRect(0,0,32,32),C.strokeRect(32,32,32,32),C.strokeRect(32,0,32,32),C.strokeRect(0,32,32,32)},[4,6]);t.add(new H(new xe(2.05,2.8).rotateX(-Math.PI/2).translate(2.925,.004,-1.4),kt("#ffffff",{map:a,roughness:.5}))),t.add(new H(new xe(9.4,6.2).rotateX(Math.PI/2).translate(0,us,-3.1),kt("#f4f0ea",{roughness:1})));let l=kt("#ffffff",{map:ly(),roughness:.95}),c=(C,F,pt,Lt,vt=[])=>{let Me=Math.abs(Lt-F)<1e-6,Oe=Me?Math.min(C,pt):Math.min(F,Lt),Tn=Me?Math.max(C,pt):Math.max(F,Lt),so=Me?F:C,Ts=(qn,ss,Wn,q)=>{if(ss-qn<.01)return;let ft=Me?new $(ss-qn,q-Wn,kr).translate((qn+ss)/2,(Wn+q)/2,so):new $(kr,q-Wn,ss-qn).translate(so,(Wn+q)/2,(qn+ss)/2);t.add(new H(ft,l))},go=Oe;for(let[qn,ss]of vt.slice().sort((Wn,q)=>Wn[0]-q[0]))Ts(go,qn,0,us),Ts(qn,ss,ki,us),go=ss;Ts(go,Tn,0,us)};c(-4.2,0,4.7,0,[o.front]),c(-2.5,-2.8,-2.5,0,[o.bathDoor]),c(-4.2,-1.55,-4.2,0),c(-4.2,-1.55,-2.5,-1.55),c(-4.7,-2.8,4.7,-2.8,[o.door2,o.door1]),c(-4.7,-6,-4.7,-2.8),c(-4.7,-6,-.85,-6),c(-.85,-6,-.85,-2.8),c(.2,-6.2,.2,-2.8),c(.2,-6.2,4.7,-6.2),c(4.7,-6.2,4.7,-2.8),c(3.95,-2.8,3.95,0);let h=kt("#7a5a40");for(let[C,F,pt,Lt]of[[-2.44,-2.74,1.9,-2.74],[.26,-6.14,4.64,-6.14],[.26,-6.14,.26,-2.86],[4.64,-6.14,4.64,-2.86],[-2.44,-2.74,-2.44,-1.38],[-2.44,-.52,-2.44,-.06]]){let vt=Math.hypot(pt-C,Lt-F),Me=new $(Math.abs(pt-C)>.01?vt:.02,.08,Math.abs(Lt-F)>.01?vt:.02).translate((C+pt)/2,.04,(F+Lt)/2);t.add(new H(Me,h))}let f=kt("#b8652f",{roughness:.55}),d=kt("#99511f",{roughness:.6}),u=(C,F=f)=>{let pt=new bt;return pt.add(new H(new $(C,2,.04).translate(C/2,1,0),F)),pt.add(new H(new ye(.03,8,6).translate(C-.08,1,.04),kt("#c9a54a",{metalness:.8,roughness:.3}))),pt},p=u(1,kt("#d4d1cb",{roughness:.45,metalness:.2}));for(let C of[-.035,.035])p.add(new H(new $(.08,.26,.025).translate(.86,1.1,C),kt("#1b1d22",{roughness:.35,metalness:.4})));let x=u(.8);x.position.set(-1.3,0,-2.8),x.rotation.y=Math.PI/2-.3,t.add(x);let m=u(.9);m.position.set(1.65,0,-2.8),m.rotation.y=Math.PI/2+.5,t.add(m);let g=u(.8);g.position.set(-2.44,0,-.55),g.rotation.y=Math.PI/2+1.3,t.add(g);let y=new H(new xe(.2,.12),new pe({map:ds(64,40,C=>{C.fillStyle="#2b4f7a",C.fillRect(0,0,64,40),C.fillStyle="#fff",C.font="bold 24px sans-serif",C.textAlign="center",C.fillText("WC",32,29)})}));y.position.set(-2.44,2.22,-.95),y.rotation.y=Math.PI/2,t.add(y);for(let[C,F]of[o.bathDoor]){t.add(new H(new $(kr+.04,.06,F-C+.12).translate(-2.5,ki+.03,(C+F)/2),d));for(let pt of[C,F])t.add(new H(new $(kr+.04,ki,.06).translate(-2.5,ki/2,pt),d))}for(let[C,F,pt]of[[o.door2[0],o.door2[1],-2.8],[o.door1[0],o.door1[1],-2.8],[o.front[0],o.front[1],0]]){t.add(new H(new $(F-C+.12,.06,kr+.04).translate((C+F)/2,ki+.03,pt),d));for(let Lt of[C,F])t.add(new H(new $(.06,ki,kr+.04).translate(Lt,ki/2,pt),d))}t.add(new H(new $(.9,1,.38).translate(-1.95,.5,-.24),kt("#d8cfc2",{roughness:.6})));let w=oi(.7,{snow:!1,seed:5});w.group.position.set(-1.95,1,-.24),t.add(w.group),s.push({obj:w.group,glows:w.glows});let E=ln(3);for(let C=0;C<5;C++){let F=["#222","#e9e6df","#7a4a2a","#222","#c8302e"][C];for(let pt of[-.06,.06])t.add(new H(new $(.1,.08,.26).rotateY(E()*.6-.3).translate(-1.3+C*.22+pt,.04,-.35-E()*.3),kt(F)))}let b=ds(128,96,C=>{C.fillStyle="#c49a64",C.fillRect(0,0,128,96),C.fillStyle="#a77e4a",C.fillRect(0,40,128,14),C.fillStyle="#2a2a2a",C.font="bold 26px sans-serif",C.textAlign="center",C.fillText("\uC774\uC0BF\uC9D0",64,34)}),v=kt("#ffffff",{map:b,roughness:1});for(let[C,F,pt,Lt,vt,Me]of[[-.3,0,-2.45,.6,.45,.5],[-.3,.45,-2.45,.5,.38,.42],[.3,0,-2.5,.45,.4,.42]])t.add;for(let C=0;C<3;C++){let F=new bt;F.position.set(.05+C*.32,1.35,-.06),F.rotation.y=Math.PI,t.add(F);let pt=C%2?"#1f6b3a":"#b71c1c";F.add(new H(new $(.12,.24,.04).translate(0,-.12,0),kt(pt))),F.add(new H(new $(.17,.09,.04).translate(.03,-.27,0),kt(pt))),F.add(new H(new $(.14,.06,.05),kt("#f4f1ea")))}let M=(C,F,pt,Lt,vt=.14,Me=.025)=>{let Oe=Ks(C,F,{n:pt,sag:vt,colors:Lt,bulb:Me});t.add(Oe.group),s.push({obj:n,glows:Oe.glows})},T=(C,F,pt)=>new A(C,F,pt);M(T(-2.4,us-.1,-2.7),T(1.85,us-.1,-2.7),34,[Ce.red,Ce.gold,Ce.green,Ce.warm],.25),M(T(-2.4,us-.1,-.1),T(1.85,us-.1,-.1),30,[Ce.warm,Ce.gold],.2),M(T(-2.4,us-.1,-.1),T(-2.4,us-.1,-2.7),18,[Ce.warm,Ce.gold],.15);let I=new bt;t.add(I),I.add(new H(new $(.62,.86,1.9).translate(3.62,.43,-1.8),kt("#f1efea",{roughness:.5}))),I.add(new H(new $(.66,.04,1.94).translate(3.6,.88,-1.8),kt("#3c3f44",{roughness:.3}))),I.add(new H(new $(.4,.02,.5).translate(3.62,.9,-2.2),kt("#b8bcc2",{metalness:.8,roughness:.3}))),I.add(new H(new $(.5,.6,1.6).translate(3.7,1.95,-1.9),kt("#f1efea",{roughness:.5}))),I.add(new H(new $(.7,1.8,.68).translate(3.58,.9,-.42),kt("#d7dadf",{metalness:.4,roughness:.35})));let z=new H(new $(.42,.05,.42).translate(3.55,.93,-1.45),kt("#ffffff",{map:ds(64,64,C=>{C.fillStyle="#f2efe8",C.fillRect(0,0,64,64),C.fillStyle="#c62828",C.font="bold 15px sans-serif",C.textAlign="center",C.fillText("PIZZA",32,37)})}));I.add(z),["#1d4d2b","#3b1520","#8ad19a"].forEach((C,F)=>{I.add(new H(new zt(.04,.04,.26,12).translate(3.5,1.03,-1-F*.12),kt(C,{roughness:.12}))),I.add(new H(new zt(.015,.035,.1,10).translate(3.5,1.21,-1-F*.12),kt(C,{roughness:.12})))}),M(T(3.4,1.62,-2.7),T(3.4,1.62,-1.1),16,[Ce.red,Ce.green,Ce.gold],.08,.02);for(let[C,F,pt,Lt,vt,Me]of[[.9,0,-3.6,.6,.45,.5],[.9,.45,-3.6,.55,.4,.45],[1.6,0,-4.3,.5,.42,.45],[2.6,0,-5.4,.6,.45,.5],[2.6,.45,-5.4,.5,.4,.4]])t.add(new H(new $(Lt,vt,Me).translate(C,F+vt/2,pt),v));let B=ds(64,64,C=>{C.fillStyle="#eef0f0",C.fillRect(0,0,64,64),C.strokeStyle="#c3c9cc",C.lineWidth=2;for(let[F,pt]of[[0,0],[32,0],[0,32],[32,32]])C.strokeRect(F+1,pt+1,30,30)},[5,6]),G=kt("#ffffff",{map:B,roughness:.3}),O=kt("#fbfbf9",{roughness:.15});t.add(new H(new xe(1.7,1.55).rotateX(-Math.PI/2).translate(-3.35,.006,-.775),kt("#ffffff",{map:r,roughness:.5})));for(let[C,F,pt,Lt]of[[1.55,-4.145,-.775,Math.PI/2],[1.7,-3.35,-1.495,0],[1.7,-3.35,-.055,Math.PI]]){let vt=new H(new xe(C,2.2),G);vt.position.set(F,1.1,pt),vt.rotation.y=Lt,t.add(vt)}t.add(new H(new zt(.17,.13,.4,18).scale(1.25,1,1).translate(-3.84,.2,-.95),O)),t.add(new H(new zt(.2,.2,.04,18).scale(1.25,1,1).translate(-3.84,.42,-.95),O)),t.add(new H(new $(.2,.36,.42).translate(-4.04,.62,-.95),O)),t.add(new H(new $(.5,.14,.36).translate(-2.88,.82,-1.32),O)),t.add(new H(new $(.14,.75,.14).translate(-2.88,.37,-1.4),O)),t.add(new H(new xe(.44,.56).translate(-2.88,1.45,-1.49),new pe({color:"#b6c1c9"}))),t.add(new H(new $(.7,.03,.14).translate(-3.55,1.32,-1.47),kt("#d7dadd",{metalness:.5,roughness:.3}))),["#2f7fd0","#f0e9d8","#e05a8c","#3cae8a","#ffffff"].forEach((C,F)=>t.add(new H(new zt(.03,.03,.16+F%2*.05,10).translate(-3.82+F*.13,1.42+F%2*.025,-1.46),kt(C,{roughness:.3}))));let k=new bt;k.position.set(-2.33,0,-2),k.rotation.z=.1,t.add(k),k.add(new H(new $(.04,1.5,.48).translate(0,.75,0),kt("#c9a56a",{roughness:.5}))),k.add(new H(new xe(.4,1.4).rotateY(Math.PI/2).translate(.022,.75,0),new pe({color:"#aab6bf"})));let V=ds(128,176,C=>{C.fillStyle="#f7f5f0",C.fillRect(0,0,128,176),C.fillStyle="#333",C.font="bold 20px serif",C.textAlign="center",C.fillText("2025",64,30);let F=["#8a5a36","#e8d9b8","#f3efe6","#c58b4a","#6b3f24","#efe3c8"];for(let pt=0;pt<3;pt++)for(let Lt=0;Lt<4;Lt++)C.fillStyle=F[(pt*4+Lt)%6],C.beginPath(),C.arc(20+Lt*29,52+pt*30,11,0,7),C.fill(),C.strokeStyle="#ccc",C.stroke();C.fillStyle="#999";for(let pt=0;pt<6;pt++)for(let Lt=0;Lt<14;Lt++)C.fillRect(10+Lt*8,140+pt*5,5,2)}),J=new H(new xe(.3,.42),new Ot({map:V,roughness:.9}));J.position.set(3.225,1.3,-.42),J.rotation.y=-Math.PI/2,t.add(J),[["#3b6fb5",1.58,-.6],["#d8473a",1.05,-.22],["#f2c75c",1.6,-.25],["#5c9e5a",.98,-.62],["#e889b5",1.2,-.66]].forEach(([C,F,pt])=>t.add(new H(new $(.012,.06,.045).translate(3.222,F,pt),kt(C,{roughness:.4}))));let W=new bt;W.position.set(3.22,.95,-.2),t.add(W);let gt=kt("#141414",{roughness:.9});W.add(new H(new ye(.07,10,8).scale(.6,1,1),gt)),W.add(new H(new ye(.06,10,8).scale(.6,.9,1).translate(0,.1,0),gt));for(let C of[-.035,.035])W.add(new H(new mn(.02,.05,6).translate(0,.17,C),gt));let X=new bt;X.position.set(2.27,0,-2.45),t.add(X),X.add(new H(new $(.6,.85,.6).translate(0,.425,0),kt("#f3f3f1",{roughness:.35}))),X.add(new H(new je(.17,.03,8,24).translate(0,.45,.305),kt("#c9ccd0",{metalness:.6,roughness:.3}))),X.add(new H(new Nn(.15,24).translate(0,.45,.302),kt("#2a3038",{roughness:.1}))),X.add(new H(new $(.5,.3,.38).translate(0,1,-.08),kt("#f1f0ec",{roughness:.4}))),X.add(new H(new xe(.3,.2).translate(-.05,1,.112),kt("#1c2026",{roughness:.1}))),X.add(new H(new $(.62,.03,.28).translate(0,1.45,-.16),kt("#f4f3ef",{roughness:.5})));for(let[C,F]of[[-.18,.3],[-.06,.26]])X.add(new H(new zt(.045,.045,F,12).translate(C,1.465+F/2,-.16),kt("#a8611d",{roughness:.1,metalness:.1}))),X.add(new H(new zt(.047,.047,.08,12).translate(C,1.465+F*.45,-.16),kt("#f3efe2",{roughness:.6}))),X.add(new H(new zt(.016,.03,.08,10).translate(C,1.465+F+.04,-.16),kt("#1b1b1b")));X.add(new H(new $(.2,.26,.02).translate(.16,1.6,-.24),kt("#d7d4cc",{metalness:.6,roughness:.15})));let K=ds(512,176,C=>{C.clearRect(0,0,512,176);let F=ln(31),pt=["#f6d6e2","#cfe3f6","#ffffff","#1d1d1d","#e9f3d2","#ffe6b8","#d9d2f4"];for(let Lt=0;Lt<7;Lt++){let vt=8+Lt*62+F()*6,Me=8+F()*10;C.save(),C.translate(vt+25,Me+78),C.rotate((F()-.5)*.12),C.translate(-25,-78),C.fillStyle=pt[Lt],C.fillRect(0,0,50,156);for(let Oe=0;Oe<4;Oe++)C.fillStyle=["#9fb7d6","#f2b6c8","#c7d9a8","#f5d48c"][(Lt+Oe)%4],C.fillRect(4,4+Oe*36,42,32),C.fillStyle="#e8c4a2",C.beginPath(),C.arc(17,22+Oe*36,6,0,7),C.arc(33,21+Oe*36,6,0,7),C.fill(),C.fillStyle="#2b2b2b",C.fillRect(11,14+Oe*36,12,4),C.fillRect(27,13+Oe*36,12,4);C.fillStyle="rgba(90,220,90,.85)",C.fillRect(14,-4,22,9),C.restore()}C.fillStyle="#fbf6e4",C.fillRect(448,20,58,76),C.fillStyle="#c9a23a",C.beginPath(),C.arc(477,80,8,0,7),C.fill(),C.fillStyle="#888";for(let Lt=0;Lt<6;Lt++)C.fillRect(456,34+Lt*7,42,2)}),lt=new H(new xe(1.55,.53),new Ot({map:K,transparent:!0,roughness:.8}));lt.position.set(-.3,1.55,-2.745),t.add(lt);let yt=new bt;yt.position.set(3.6,0,-5.82),t.add(yt);let Yt=kt("#f1f0ec",{roughness:.4}),nt=kt("#18191b",{roughness:.5});yt.add(new H(new $(1.45,.04,.66).translate(0,.73,0),Yt));for(let[C,F]of[[-.68,-.28],[.68,-.28],[-.68,.28],[.68,.28]])yt.add(new H(new $(.04,.71,.04).translate(C,.355,F),Yt));yt.add(new H(new $(.34,.06,.24).translate(-.02,.78,-.12),kt("#8c9096",{metalness:.7,roughness:.3})));let j=ds(128,80,C=>{C.fillStyle="#101624",C.fillRect(0,0,128,80);let F=ln(4);for(let pt=0;pt<9;pt++)C.fillStyle=["#5ec8ff","#ff6fa8","#9cff7a","#ffd25e"][pt%4],C.fillRect(8+F()*60,8+pt*7,20+F()*40,4);C.fillStyle="#2b3550",C.fillRect(96,6,26,68)});yt.add(new H(new $(.34,.23,.01).rotateX(-.25).translate(-.02,.95,-.25),kt("#8c9096",{metalness:.7,roughness:.3})));let ct=new H(new xe(.31,.2).rotateX(-.25).translate(-.02,.95,-.243),new pe({map:j,toneMapped:!1}));yt.add(ct),yt.add(new H(new $(.38,.02,.13).translate(-.02,.76,.12),kt("#f4f4f2",{roughness:.4}))),yt.add(new H(new xe(.34,.1).rotateX(-Math.PI/2).translate(-.02,.771,.12),new pe({color:"#7fb2ff",transparent:!0,opacity:.55,toneMapped:!1}))),yt.add(new H(new $(.3,.03,.17).translate(-.52,.765,.06),kt("#f4f4f2",{roughness:.4}))),["#ff3b6b","#ff8a3b","#ffe14a","#5cff7a","#3be0ff","#3b7bff","#a35bff","#ff5bd8"].forEach((C,F)=>yt.add(new H(new xe(.026,.026).rotateX(-Math.PI/2).translate(-.64+F*.034,.782,.02),new pe({color:C,toneMapped:!1}))));for(let C of[-.6,.6])yt.add(new H(new $(.17,.27,.19).translate(C,.885,-.18),nt));yt.add(new H(new $(.19,.05,.12).translate(.36,.775,.06),kt("#c8262c",{roughness:.4,metalness:.2})));let xt=new bt;xt.position.set(.42,0,-5.3),t.add(xt);for(let C of[-.6,.6])xt.add(new H(new zt(.015,.015,1.7,8).translate(0,.85,C),kt("#2b2b2b",{metalness:.5})));xt.add(new H(new zt(.015,.015,1.24,8).rotateX(Math.PI/2).translate(0,1.66,0),kt("#2b2b2b",{metalness:.5})));let rt=ds(64,64,C=>{C.fillStyle="#c8202a",C.fillRect(0,0,64,64),C.fillStyle="#fff";let F=ln(2);for(let pt=0;pt<10;pt++){let Lt=F()*64,vt=F()*64;for(let Me=0;Me<5;Me++)C.beginPath(),C.ellipse(Lt+Math.cos(Me*1.26)*4,vt+Math.sin(Me*1.26)*4,3,1.6,Me*1.26,0,7),C.fill()}},[1,2]);["#1e1e1e","#3b3f47","#1f2b44","haw","#5a5f66","#151515","#7a6a58"].forEach((C,F)=>xt.add(new H(new $(.42,.78,.05).translate(0,1.22,-.5+F*.16),C==="haw"?kt("#ffffff",{map:rt,roughness:1}):kt(C,{roughness:1}))));let ot=new bt;ot.position.set(4.45,0,-4.62),t.add(ot);for(let[C,F]of[[-.18,-.25],[.18,-.25],[-.18,.25],[.18,.25]])ot.add(new H(new zt(.01,.01,1.5,6).translate(C,.75,F),kt("#c9ccd0",{metalness:.8,roughness:.3})));for(let C of[.4,.85,1.3])ot.add(new H(new $(.38,.012,.52).translate(0,C,0),kt("#dfe6ea",{roughness:.1})));ot.add(new H(new ye(.11,12,10).translate(0,.97,-.12),kt("#3aa0d8",{roughness:1}))),ot.add(new H(new ye(.09,12,10).scale(1,1.2,1).translate(0,.96,.13),kt("#f2f0ea",{roughness:1}))),ot.add(new H(new ye(.07,12,10).translate(0,1.38,0),kt("#1a1a1a",{roughness:.6})));for(let C=0;C<5;C++)ot.add(new H(new $(.3,.3,.012).translate(0,.57,-.22+C*.1),kt(["#7a1c24","#e8e2d0","#1b1b1b","#3d5a8a","#c49a64"][C],{roughness:.7})));let Xt=new bt;Xt.position.set(4.64,1.5,-3.55),Xt.rotation.y=-Math.PI/2,t.add(Xt),Xt.add(new H(new xe(.9,.9),new pe({map:Li(23,{cross:!0})})));for(let[C,F,pt,Lt]of[[1,.05,0,.47],[1,.05,0,-.47],[.05,.99,-.48,0],[.05,.99,.48,0],[.04,.94,0,0]])Xt.add(new H(new $(C,F,.06).translate(pt,Lt,.02),kt("#f2f2f2")));let Rt=o.room2,jt=Rt[2],ee=new bt;ee.position.set(-2.75,1.35,jt+.06),t.add(ee),ee.add(new H(new xe(1.5,1.1),new pe({map:Li(21)})));for(let[C,F,pt,Lt]of[[1.6,.06,0,.58],[1.6,.06,0,-.58],[.05,1.15,0,0]])ee.add(new H(new $(C,F,.06).translate(pt,Lt,.02),kt("#f2f2f2")));for(let C of[-1,1])ee.add(new H(new $(.4,1.5,.05).translate(C*.95,-.05,.08),kt("#7a1c24",{roughness:1})));let Z=[];for(let C=0;C<18;C++){let F=ln(40+C);Z.push(new Nn(.012+F()*.02,6).translate(-.7+F()*1.4,-.5+F()*1,.01))}ee.add(new H(Kt(Z),new pe({color:"#dfe8ff"})));for(let C=0;C<9;C++){let F=-3.5+C*.19;M(T(F,2,jt+.1),T(F,.85+C%3*.1,jt+.1),7,[Ce.white],0,.018)}let Tt=new H(new xe(3.2,.4),new Ot({map:cy("MERRY XMAS"),transparent:!0,roughness:.9,side:Pe}));Tt.position.set(-2.8,2.15,jt+.08),t.add(Tt);let St=Rt[0]+.55,Ut=jt+.6,Pt=oi(1.75,{snow:!1,seed:9});Pt.group.position.set(St,0,Ut),t.add(Pt.group),s.push({obj:Pt.group,glows:Pt.glows});for(let[C,F,pt,Lt,vt,Me,Oe]of[[.3,.22,.3,"#b71c1c","#f2c75c",.45,.25],[.36,.28,.3,"#1f6b3a","#e8e2d0",.6,-.15],[.24,.18,.24,"#2d4f9e","#f2c75c",.1,.55],[.28,.2,.28,"#f2c75c","#b71c1c",.55,.6]]){let Tn=F0(C,F,pt,Lt,vt);Tn.position.set(St+Me,0,Ut+Oe),Tn.rotation.y=Me*3,t.add(Tn)}let ge=ds(128,128,C=>{C.fillStyle="#f4f6fb",C.fillRect(0,0,128,128),C.fillStyle="rgba(52,92,170,.55)";for(let F=0;F<128;F+=32)C.fillRect(F,0,14,128),C.fillRect(0,F,128,14)},[2,2]),Zt=new bt;Zt.position.set(Rt[1]-.58,0,jt+.55),t.add(Zt),Zt.add(new H(new $(1,.24,1).translate(0,.12,0),kt("#ebe6dc",{roughness:1}))),Zt.add(new H(new $(1.03,.1,1.03).translate(0,.29,0),kt("#ffffff",{map:ge,roughness:1})));let se=new bt;se.position.set(-.15,.36,.1),Zt.add(se),se.add(new H(new ye(.12,12,10).scale(1,1.1,.9),kt("#8a5a36"))),se.add(new H(new ye(.08,12,10).translate(0,.17,.02),kt("#8a5a36"))),se.add(new H(new ye(.025,8,6).translate(0,.16,.1),new pe({color:"#ff2a2a"})));for(let[C,F,pt,Lt,vt,Me,Oe]of[[-.15,0,1.05,.6,.45,.5,.1],[-.12,.45,1.05,.5,.38,.42,-.15],[.32,0,1.25,.42,.36,.4,.3]]){let Tn=new H(new $(Lt,vt,Me).translate(0,vt/2,0),v);Tn.position.set(C,F,pt),Tn.rotation.y=Oe,Zt.add(Tn)}let ve=ds(64,256,C=>{C.fillStyle="#b48a52",C.fillRect(0,0,64,256);for(let F=0;F<256;F+=6)C.fillStyle=F%12?"#9c7442":"#c9a066",C.fillRect(0,F,64,3);C.fillStyle="rgba(60,40,20,.5)",C.fillRect(10,0,3,256),C.fillRect(50,0,3,256)}),it=new H(new $(.03,1.75,.45).translate(0,.875,0),kt("#ffffff",{map:ve,roughness:.9}));it.position.set(-1.08,0,-3.95),it.rotation.z=-.1,t.add(it);let P=new H(new xe(.36,.62),kt("#a768d2",{roughness:1,side:Pe}));P.position.set(-.905,1.5,-4.75),P.rotation.y=-Math.PI/2,t.add(P),t.add(new H(new $(.04,.04,.22).translate(-.9,1.83,-4.75),kt("#d8d4cc")));let Dt=new bt;Dt.position.set(-1.98,0,-5.8),Dt.rotation.y=.7,t.add(Dt);let qt=kt("#f2f1ee",{roughness:.4});Dt.add(new H(new zt(.15,.17,.04,20).translate(0,.02,0),qt)),Dt.add(new H(new zt(.015,.015,.95,8).translate(0,.5,0),qt)),Dt.add(new H(new je(.2,.012,6,28).translate(0,1.05,.05),qt)),Dt.add(new H(new ye(.06,10,8).scale(1,1,1.4).translate(0,1.05,-.03),qt));for(let C=0;C<5;C++)Dt.add(new H(new $(.06,.17,.006).translate(0,.09,0).rotateZ(C*Math.PI*2/5).translate(0,1.05,.05),kt("#dfe7ec",{roughness:.3})));let Te=new bt;Te.position.set(Rt[0]+.06,1.65,-4.5),Te.rotation.y=Math.PI/2,t.add(Te),Te.add(new H(new xe(.86,.86),new pe({map:Li(22)})));for(let[C,F,pt,Lt]of[[.96,.05,0,.45],[.96,.05,0,-.45],[.05,.95,-.46,0],[.05,.95,.46,0],[.04,.9,0,0]])Te.add(new H(new $(C,F,.06).translate(pt,Lt,.02),kt("#f2f2f2")));t.add(new H(new $(.62,.02,.62).translate(-2.8,us-.012,-4.4),new pe({color:"#fff8ea"})));let wt=new bt;wt.position.set(Rt[0]+.25,0,-3.65),wt.rotation.y=Math.PI/2,t.add(wt),wt.add(new H(new $(1.2,.45,.4).translate(0,.225,0),kt("#3b2a20"))),wt.add(new H(new $(1,.6,.05).translate(0,.8,0),kt("#111")));let Be=hy(),dt=new H(new xe(.94,.53),new pe({map:Be.tex,toneMapped:!1}));dt.position.set(0,.8,.03),wt.add(dt);for(let C=0;C<3;C++){let F=new bt;F.position.set(-.4+C*.4,.36,.22),wt.add(F);let pt=C%2?"#1f6b3a":"#b71c1c";F.add(new H(new $(.11,.2,.04).translate(0,-.1,0),kt(pt))),F.add(new H(new $(.16,.08,.04).translate(.03,-.22,0),kt(pt))),F.add(new H(new $(.13,.05,.05),kt("#f4f1ea")))}let Y=new bt;Y.position.set(-3,0,-4.55),t.add(Y),Y.add(new H(new $(1.3,.04,.8).translate(0,.34,0),kt("#c59a6a",{roughness:.5})));for(let[C,F]of[[-.58,-.34],[.58,-.34],[-.58,.34],[.58,.34]])Y.add(new H(new $(.05,.32,.05).translate(C,.16,F),kt("#a57a4e")));let _=ln(12),S=["#e53935","#fdd835","#1e88e5","#43a047","#fb8c00","#8e24aa"];for(let C=0;C<7;C++){let F=new H(new ye(.11,10,8).scale(1,.45,.75),kt(S[C%6],{roughness:.35,metalness:.2}));F.position.set(-.45+C%4*.3+_()*.05,.4,-.2+Math.floor(C/4)*.32+_()*.05),F.rotation.y=_()*3,Y.add(F)}Y.add(new H(new zt(.14,.09,.07,16).translate(.05,.39,.05),kt("#f2f2f2",{roughness:.3})));let U=[];for(let C=0;C<18;C++)U.push(new ye(.025,6,4).scale(1,.4,1).translate(.05+(_()-.5)*.18,.43+_()*.02,.05+(_()-.5)*.18));Y.add(new H(Kt(U),kt("#e3b45a"))),["#1d4d2b","#3b1520","#8ad19a","#5a3b1a"].forEach((C,F)=>{let pt=new bt;pt.position.set(-.5+F*.32,.36,.3-F%2*.08),Y.add(pt),pt.add(new H(new zt(.04,.04,.22,12).translate(0,.11,0),kt(C,{roughness:.12,metalness:.15,transparent:!0,opacity:.92}))),pt.add(new H(new zt(.015,.035,.1,10).translate(0,.27,0),kt(C,{roughness:.12})))});for(let C=0;C<4;C++)Y.add(new H(new zt(.035,.028,.08,10).translate(-.3+C*.22,.4,-.32),kt("#f7f4ef")));Y.add(new H(new zt(.115,.1,.13,20).translate(.53,.425,-.08),kt("#b3261e",{roughness:.3}))),Y.add(new H(new Nn(.1,20).rotateX(-Math.PI/2).translate(.53,.48,-.08),kt("#4a0d14",{roughness:.15})));for(let C=0;C<3;C++)Y.add(new H(new zt(.03,.03,.006,12).translate(.5+(C-1)*.045,.485,-.1+C%2*.05),kt("#f08a24",{roughness:.5})));Y.add(new H(new zt(.008,.008,.26,6).rotateZ(.9).translate(.6,.55,-.08),kt("#d9d4c8",{metalness:.7,roughness:.3})));for(let[C,F]of[[-1,0],[0,-.72],[0,.72]])t.add(new H(new $(.48,.07,.48).translate(Y.position.x+C,.035,Y.position.z+F),kt("#c7433f",{roughness:1})));let L=new bt;L.position.set(Rt[0]+.75,.01,-3.25),L.rotation.y=.3,t.add(L),L.add(new H(new $(.7,.01,.7),kt("#e9d7a8",{roughness:1})));for(let C=0;C<4;C++){let F=new H(new zt(.02,.02,.2,8).rotateZ(Math.PI/2),kt("#c89a62"));F.position.set(-.15+C*.1,.03,.2-C*.06),F.rotation.y=C,L.add(F)}let ht=[[Rt[0]+.06,jt+.06],[Rt[1]-.06,jt+.06],[Rt[1]-.06,Rt[3]-.06],[Rt[0]+.06,Rt[3]-.06]];for(let C=0;C<4;C++){let[F,pt]=ht[C],[Lt,vt]=ht[(C+1)%4];M(T(F,us-.08,pt),T(Lt,us-.08,vt),Math.round(Math.hypot(Lt-F,vt-pt)*6),[Ce.warm,Ce.warm,Ce.gold],.18)}s.push({obj:n,glows:e});let Ct=Hr(s,.16,{twinkle:.35});n.add(Ct),n.add(new Ao("#ffe2bf","#4a3428",.75));let _t=new en("#ffd7a8",7,7,2);_t.position.set(-.5,us-.25,-1.3),n.add(_t);let tt=new en("#ffd9a6",10.5,8,2);tt.position.set(-2.6,us-.3,-4),n.add(tt);let ut=new en("#ffb36b",5,5,2);ut.position.set(St+.3,1.2,Ut+.3),n.add(ut);let At=new en("#ff8a3c",2.5,4,2);At.position.set(Rt[0]+.7,.8,-3.65),n.add(At);let N=new en("#fff0d8",3,4,2);N.position.set(3.3,1.5,-1.6),n.add(N);let mt=new en("#b9a6ff",1.2,4,2);mt.position.set(2.4,2,-4.4),n.add(mt);let at=new en("#ffcf8a",2.4,4,2);at.position.set(3.1,1.4,-5.7),n.add(at);let Gt=new en("#8fb8ff",1.3,3,2);Gt.position.set(3.6,1.05,-5.5),n.add(Gt);let It=new en("#f2f6ff",2.4,3.5,2);return It.position.set(-3.3,2.2,-.8),n.add(It),{scene:n,group:t,spots:{\uC548\uC900\uD638:[-1.2,-2],\uC815\uC1A1\uC724:[-3.6,-5.45],\uCC44\uBA85\uC11D:[-3,-5.5]},update:C=>{Be.draw(C),Ct.material.uniforms.uT.value=C,At.intensity=2.2+Math.sin(C*11)*.5+Math.sin(C*17)*.3},door:[-.9,0],table:[Y.position.x,Y.position.z]}}me();ke();var J0=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),ns=(n,t,e)=>{let s=J0((e-n)/(t-n));return s*s*(3-2*s)},uy='<i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>',F1=n=>({pts:n,minx:Math.min(...n.map(t=>t[0])),maxx:Math.max(...n.map(t=>t[0])),minz:Math.min(...n.map(t=>t[1])),maxz:Math.max(...n.map(t=>t[1]))}),Bi=(n,t,e,s)=>F1([[n,e],[t,e],[t,s],[n,s]]),dy=[[-4.2,0,4.7,0],[-2.5,-2.8,-2.5,0,[[-1.35,-.55]]],[-4.2,-1.55,-4.2,0],[-4.2,-1.55,-2.5,-1.55],[-4.7,-2.8,4.7,-2.8,[[-2.1,-1.3],[.75,1.65]]],[-4.7,-6,-4.7,-2.8],[-4.7,-6,-.85,-6],[-.85,-6,-.85,-2.8],[.2,-6.2,.2,-2.8],[.2,-6.2,4.7,-6.2],[4.7,-6.2,4.7,-2.8],[3.95,-2.8,3.95,0]],py=[[-2.4,-1.5,-.43,-.05],[-.6,0,-2.75,-2.2],[.075,.525,-2.75,-2.29],[3.3,3.95,-2.75,-.85],[3.23,3.95,-.76,-.05],[-4.7,-3.55,-6,-4.8],[-1.96,-.9,-6,-4.2],[-3.65,-2.35,-4.95,-4.15],[-4.7,-4.2,-4.2,-3.1],[.6,1.2,-3.85,-3.35],[1.35,1.85,-4.53,-4.07],[2.3,2.9,-5.65,-5.15],[-4.2,-3.6,-1.25,-.65],[-3.15,-2.6,-1.55,-1.22],[-2.45,-2.25,-2.25,-1.75],[1.95,2.6,-2.75,-2.13],[-1.15,-.85,-4.2,-3.7],[-2.12,-1.84,-5.95,-5.66],[2.85,4.35,-6.2,-5.45],[.2,.65,-5.95,-4.65],[4.2,4.7,-4.95,-4.3]],O1=py.map(n=>Bi(...n));for(let[n,t,e,s,o=[]]of dy){let i=Math.abs(s-t)<1e-6,r=i?Math.min(n,e):Math.min(t,s),a=i?Math.max(n,e):Math.max(t,s),l=i?t:n,c=r;for(let[h,f]of[...o,[a,a]])h-c>.01&&O1.push(i?Bi(c,h,l-.05,l+.05):Bi(l-.05,l+.05,c,h)),c=f}var my=[[-2.45,3.9,-2.75,-.05],[-4.65,-.9,-5.95,-2.85],[.25,4.65,-6.15,-2.85],[-2.1,-1.3,-2.87,-2.73],[.75,1.65,-2.87,-2.73],[-4.15,-2.55,-1.5,-.05],[-2.6,-2.4,-1.35,-.55]],gy=(n,t)=>my.some(e=>n>=e[0]&&n<=e[1]&&t>=e[2]&&t<=e[3]),Z0=(n,t)=>t<-2.95&&n<-.85&&n>-4.7,du=[[-1.2,-2],[-1.65,-2.75],[-2.15,-3.55],[-2.15,-4.95],[-2.4,-5.45]],D1=[[-1.7,-2.2],[-1.7,-3.6]],xy=new Set(["MeshStandardMaterial","MeshBasicMaterial","MeshLambertMaterial","MeshPhongMaterial"]),Ey=new Ot().onBeforeCompile,G1=n=>n?n.getHexString():"",My=n=>n.onBeforeCompile!==Ey||n.customProgramCacheKey!==_s.prototype.customProgramCacheKey?n.uuid:[n.type,G1(n.color),G1(n.emissive),n.emissiveIntensity,n.roughness,n.metalness,n.map?.uuid,n.emissiveMap?.uuid,n.normalMap?.uuid,n.roughnessMap?.uuid,n.metalnessMap?.uuid,n.alphaMap?.uuid,n.aoMap?.uuid,n.lightMap?.uuid,n.envMap?.uuid,n.side,n.flatShading,n.vertexColors,n.fog,n.toneMapped,n.opacity,n.alphaTest,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.depthWrite,n.depthTest,n.wireframe,n.blending,n.colorWrite,JSON.stringify(n.defines||{})].join(",");function pu(n,t){n.updateMatrixWorld(!0);let e=new Map,s=new Map;n.traverse(a=>{a.isMesh&&s.set(a.geometry,(s.get(a.geometry)||0)+1)});let o=a=>{for(let l=a;l;l=l.parent)if(t.has(l)||!l.visible)return!0;return!1};n.traverse(a=>{if(!a.isMesh||a.children.length||a.isInstancedMesh||a.isSkinnedMesh||Array.isArray(a.material)||!xy.has(a.material.type)||a.material.transparent||a.geometry.morphAttributes.position||o(a)||a.matrixWorld.determinant()<=0)return;let l=a.geometry,c=[My(a.material),Object.keys(l.attributes).sort().join(","),l.index?"i":"n",a.renderOrder,a.castShadow,a.receiveShadow].join("|");e.has(c)||e.set(c,[]),e.get(c).push(a)});let i=0,r=0;for(let a of e.values()){if(i+=a.length,a.length<2){r++;continue}let l=Kt(a.map(h=>{let f=h.geometry.clone().applyMatrix4(h.matrixWorld);return f.clearGroups(),f}));if(!l){r+=a.length;continue}let c=new H(l,a[0].material);c.renderOrder=a[0].renderOrder,c.matrixAutoUpdate=!1,n.add(c),r++;for(let h of a)h.parent.remove(h),s.get(h.geometry)===1?h.geometry.dispose():s.set(h.geometry,s.get(h.geometry)-1)}return[i,r]}function U1(n){let{renderer:t,camera:e,scene:s,room:o,me:i,guestIn:r,santas:a,santaK:l,T:c,solids:h,HOARD:f,stairY:d,home:u,questLine:p,ring:x,beacon:m,walk:g,cum:y,S_RING:w,S_DOOR:E,RING:b,pointAt:v,snowPts:M,glow:T,glowSmall:I,fill:z,drawMini:B,project:G,lbl:O,sayEl:k,hud:V,intro:J,endcard:W,questEl:gt,qDist:X,whereEl:K,promptEl:lt,fade:yt,miniWrap:Yt,clockT:nt,toastEl:j,setStage:ct,bgm:xt}=n,rt=q=>document.getElementById(q);document.body.classList.add("game"),window.__gameOn=!0;let ot=n.lobby||(n.lobby=B1());window.__lob=ot,!n.merged&&!window.__noMerge&&(n.merged=[pu(s,new Set([i.root,u.leaf,x,m,p.mesh,M])),pu(o.scene,new Set([r.root,...Object.values(a).map(q=>q.root)])),pu(ot.scene,new Set([ot.bldLeaf,ot.aptLeaf]))],window.__merged=n.merged);let Xt=new WeakMap,Rt=(q,ft,Et)=>{Xt.get(q)!==ft&&(Xt.set(q,ft),Et?q.innerHTML=ft:q.textContent=ft)},jt=()=>(innerWidth<innerHeight?60:50)+(L.zone!=="out"?12:0),ee=()=>{let q=Math.min(1,innerWidth/470,innerHeight/720);ct(innerWidth/q,innerHeight/q,q,Math.min(2,(devicePixelRatio||1)*q))};ee(),addEventListener("resize",ee);let Z=new X0(t.domElement),Tt=.8,St=Z.move.bind(Z);Z.move=()=>{let q=St();return{...q,x:q.x*Tt,y:q.y*Tt}};let Ut=Z.isTouch;rt("touch").classList.toggle("hidden",!Ut),document.body.classList.toggle("touch-ui",Ut),lt.addEventListener("click",()=>Z.pressed.add("f"));let Pt=rt("help"),ge=rt("aim"),Zt=rt("qlist");Pt.innerHTML="\uC67C\uCABD\uC744 \uB04C\uC5B4 \uAC77\uAE30 \xB7 \uC624\uB978\uCABD\uC744 \uB04C\uC5B4 \uBC29\uD5A5 \xB7 \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uD655\uB300<br><b>F</b> \uC0C1\uD638\uC791\uC6A9 \xB7 <b>\u2912</b> \uC810\uD504 \xB7 <b>\uB2EC\uB9AC\uAE30</b> \uCF1C\uACE0 \uB044\uAE30";let se=h.map(q=>({pts:q.pts,minx:q.box[0],minz:q.box[1],maxx:q.box[2],maxz:q.box[3],top:q.top}));{let[q,ft]=f,Et=Math.hypot(ft[0]-q[0],ft[1]-q[1]),Re=-(ft[1]-q[1])/Et*.15,$t=(ft[0]-q[0])/Et*.15;se.push(F1([[q[0]+Re,q[1]+$t],[ft[0]+Re,ft[1]+$t],[ft[0]-Re,ft[1]-$t],[q[0]-Re,q[1]-$t]]))}let ve=(q,ft,Et)=>Re=>q>Re.minx-Et&&q<Re.maxx+Et&&ft>Re.minz-Et&&ft<Re.maxz+Et,it={terrain:{heightAt:(q,ft)=>c.heightAt(q,ft),x0:c.x0,z0:c.z0,w:(c.nx-1)*c.step,d:(c.nz-1)*c.step},groundAt:(q,ft,Et)=>{let Re=c.heightAt(q,ft),$t=d(q,ft);return $t-Re<.02?Re:Et===void 0||$t<=Et+.45?$t:Re},grid:{query:(q,ft,Et)=>se.filter(ve(q,ft,Et))},isBlocked:(q,ft)=>se.find(Et=>Et.top&&ve(q,ft,0)(Et)&&si(q,ft,Et.pts))||null},P=()=>Object.entries(a).filter(([q])=>!(q==="\uC548\uC900\uD638"&&Me())).map(([,q])=>{let{x:ft,z:Et}=q.root.position;return Bi(ft-.22,ft+.22,Et-.22,Et+.22)}),Dt={terrain:{heightAt:()=>0,x0:-100,z0:-100,w:200,d:200},groundAt:()=>0,grid:{query:(q,ft,Et)=>O1.concat(P()).filter(ve(q,ft,Et))},isBlocked:(q,ft)=>gy(q,ft)?null:{top:99}},qt=ot.cols.map(q=>Bi(...q)),Te=Bi(...ot.bldCol),wt=Bi(...ot.bldOpenCol),Be=(q,ft)=>ot.rects.some(Et=>q>=Et[0]&&q<=Et[1]&&ft>=Et[2]&&ft<=Et[3]),dt={terrain:{heightAt:(q,ft)=>K0(q,ft),x0:-100,z0:-100,w:200,d:200},groundAt:(q,ft)=>K0(q,ft),grid:{query:(q,ft,Et)=>qt.concat([L.bldOpen?wt:Te]).filter(ve(q,ft,Et))},isBlocked:(q,ft)=>Be(q,ft)?null:{top:99}},Y=new Y0(it,{},{shadows:!1}),_=new Ir(e,it),S=new Ir(e,Dt),U=new Ir(e,dt);Z.lockOK=()=>!L.busy&&L.card<=0&&!L.qlist;let L={t:0,zone:"out",inside:!1,stage:0,busy:null,talkT:-1,partyT:-1,card:0,toasts:[],bubble:null,auto:!1,qlist:!1,fp:!1,bldOpen:!1,bldT:-9};window.__game=L,window.__player=Y,window.__renderer=t,window.__camPos=()=>e.position,window.__T={at:Ue,probe:(q,ft)=>{let[Et,Re]=Ue(q,ft);return[+c.heightAt(Et,Re).toFixed(2),+d(Et,Re).toFixed(2)]},ring:b,up:Math.atan2(xn[0],xn[1]),toDoor:Math.atan2(nn[0],nn[1]),aim:q=>{Y.heading=q,ut().yaw=q+Math.PI}};for(let q of j.children)q.style.display="none";let ht="\uC11C\uC6B8 \uC11C\uB300\uBB38\uAD6C \uC131\uC0B0\uB85C7\uAE38 19-6 (2\uCE35)";W.querySelector(".ec-btns")||W.querySelector(".ec-body").insertAdjacentHTML("beforeend",'<div class="ec-btns"><button id="ec-copy" type="button">\uC8FC\uC18C \uBCF5\uC0AC</button><a id="ec-map" href="https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EC%84%9C%EB%8C%80%EB%AC%B8%EA%B5%AC%20%EC%84%B1%EC%82%B0%EB%A1%9C7%EA%B8%B8%2019-6" target="_blank" rel="noopener noreferrer">\uB124\uC774\uBC84 \uC9C0\uB3C4</a><button id="ec-stay" class="gold">\uACC4\uC18D \uB458\uB7EC\uBCF4\uAE30</button><button id="ec-again">\uCC98\uC74C\uBD80\uD130</button></div>'),rt("ec-copy").onclick=async()=>{let q=rt("ec-copy");try{await navigator.clipboard.writeText(ht),q.textContent="\uBCF5\uC0AC \uC644\uB8CC"}catch{let Et=document.createRange();Et.selectNodeContents(W.querySelector(".ec-a dd small")),getSelection().removeAllRanges(),getSelection().addRange(Et),q.textContent="\uC8FC\uC18C\uB97C \uAE38\uAC8C \uB20C\uB7EC \uBCF5\uC0AC"}},rt("ec-stay").onclick=()=>{L.card=-1},rt("ec-again").onclick=()=>Gt();let _t=[["\uC900\uD638\uB124 \uC0AC\uC800 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uD30C\uD2F0","\uB099\uC6D0\uAD50\uD68C \uC55E\uC5D0\uC11C \uC624\uB974\uB9C9\uC744 \uC62C\uB77C \uC548\uC900\uD638 \uC0AC\uC800\uB85C"],["\uC900\uD638\uB124 \uCCA0\uBB38 \uC5F4\uAE30","\uD3B8\uC9D1\uC0F5 \uC606 \uB3CC\uACC4\uB2E8\uC744 \uC62C\uB77C \uAC80\uC740 \uCCA0\uBB38 \uC55E\uC5D0\uC11C F"],["\uAC74\uBB3C \uD604\uAD00 \uC5F4\uAE30","\uC790\uC804\uAC70 \uC606 \uD770 \uD604\uAD00\uBB38 \uBC88\uD638\uD0A4 \uC55E\uC5D0\uC11C F"],["2\uCE35 \uC900\uD638\uB124 \uC9D1\uC73C\uB85C","\uACC4\uB2E8\uC73C\uB85C 2\uCE35\uC5D0 \uC62C\uB77C 201\uD638 \uBB38 \uC55E\uC5D0\uC11C F"],["\uC548\uC900\uD638\uC5D0\uAC8C \uC778\uC0AC\uD558\uAE30","\uBCF5\uB3C4\uC5D0\uC11C \uAE30\uB2E4\uB9AC\uB294 \uC548\uC900\uD638\uC5D0\uAC8C \uAC00\uC11C F"],["\uBC292 \uD30C\uD2F0\uC5D0 \uD569\uB958\uD558\uAE30","\uC548\uC900\uD638\uB97C \uB530\uB77C \uC67C\uCABD \uC704 \uBC292\uB85C"],["\uD30C\uD2F0 \uC785\uC7A5 \uC644\uB8CC","\uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4!"]],tt={HOME:0,GATE:1,BLD:2,UP:3,HELLO:4,PARTY:5,DONE:6},ut=()=>L.zone==="in"?S:L.zone==="lobby"?U:_;function At(q){L.auto&&q!==L.stage&&C(!1,"",!0),L.stage=q,gt.style.opacity=1,rt("q-title").textContent=_t[q][0],rt("q-desc").textContent=_t[q][1],gt.classList.toggle("done",q===tt.DONE),Zt.querySelector("ol").innerHTML=_t.slice(0,tt.DONE).map(([ft,Et],Re)=>`<li class="${Re<q?"ok":Re===q?"now":""}"><b>${ft}</b><span>${Et}</span></li>`).join("")}function N(q,ft,Et="",Re=2.4){let $t=document.createElement("div");$t.className="toast deco "+Et,$t.innerHTML=`${uy}${q?`<div class="t-k">${q}</div>`:""}<div class="t-m">${ft}</div>`,j.appendChild($t),L.toasts.push({el:$t,t0:L.t,d:Re})}function mt(q,ft,Et){L.zone="lobby",L.inside=!1,Y.world=dt,Y.ch=i,Y.obj=i.root,Y.radius=.25,ot.scene.add(i.root),Y.vy=0,Y.speed=0,Y.onGround=!0,Y.place(q,ft,Et),U.yaw=Et+Math.PI,U.cur=2,U.target.set(q,Y.pos.y+1.6,ft)}function at(q,ft,Et){L.zone="out",L.inside=!1,Y.world=it,Y.ch=i,Y.obj=i.root,Y.radius=.38,s.add(i.root),Y.vy=0,Y.speed=0,Y.onGround=!0,Y.place(q,ft,Et),_.yaw=Et+Math.PI,_.cur=_.dist,_.target.set(q,Y.pos.y+1.6,ft)}function Gt(){for(let $t of L.toasts)$t.el.remove();Object.assign(L,{t:0,busy:null,talkT:-1,partyT:-1,card:0,toasts:[],bubble:null,started:!1,qlist:!1}),C(!1,"",!0);let[q,ft]=g[0],[Et,Re]=g[1];at(q,ft,Math.atan2(Et-q,Re-ft)),u.leaf.rotation.y=0,u.doorLight.intensity=0,L.bldOpen=!1,L.bldT=-9,ot.bldLeaf.rotation.y=0,ot.aptLeaf.rotation.y=-Math.PI/2,ot.doorLight.intensity=0;for(let[$t,ce]of Object.entries(a)){let[Ne,un]=o.spots[$t];ce.root.position.set(Ne,0,un)}L.fp&&so(!1),At(0),Z.enabled=!0}function It(q,ft,Et){let Re={s:0,d:1e9};for(let $t=1;$t<g.length&&y[$t-1]<Et;$t++){let ce=g[$t-1],Ne=g[$t],un=Ne[0]-ce[0],rn=Ne[1]-ce[1],Je=un*un+rn*rn,fe=J0(((q-ce[0])*un+(ft-ce[1])*rn)/(Je||1)),Qe=Math.hypot(q-ce[0]-un*fe,ft-ce[1]-rn*fe);Qe<Re.d&&(Re={s:Math.min(Et,y[$t-1]+Math.sqrt(Je)*fe),d:Qe})}return Re}let Ft=()=>{let{x:q,z:ft}=Y.pos;if(L.zone==="out"){let Et=L.stage===0?w:E,Re=It(q,ft,Et),$t=[[q,ft]];for(let ce=Re.s+.5;ce<Et;ce+=.5)$t.push(v(ce));return $t.push(v(Et)),L.stage>=tt.GATE&&$t.push([u.doorPos.x-nn[0]*.5,u.doorPos.z-nn[1]*.5]),$t}return L.zone==="lobby"?L.stage===tt.BLD?he(q,ft,ot.pathBld):L.stage===tt.UP?he(q,ft,ot.pathBld.concat(ot.pathUp.slice(1))):null:L.stage===tt.HELLO?[[q,ft],[a.\uC548\uC900\uD638.root.position.x,a.\uC548\uC900\uD638.root.position.z]]:L.stage===tt.PARTY?[[q,ft],...ft<-2.85?D1.slice(1):D1]:null};function he(q,ft,Et){let Re=0,$t=1e9;for(let ce=1;ce<Et.length;ce++){let Ne=Et[ce-1],un=Et[ce],rn=un[0]-Ne[0],Je=un[1]-Ne[1],fe=J0(((q-Ne[0])*rn+(ft-Ne[1])*Je)/(rn*rn+Je*Je||1)),Qe=Math.hypot(q-Ne[0]-rn*fe,ft-Ne[1]-Je*fe);Qe<$t&&($t=Qe,Re=ce)}return[[q,ft],...Et.slice(Re)]}function C(q=!L.auto,ft="",Et=!1){q&&!Ft()&&(N("","\u{1F9ED} \uB530\uB77C\uAC08 \uAE38\uC774 \uC5C6\uC5B4\uC694","mini",2.2),q=!1),q!==L.auto&&(L.auto=q,Y.auto=null,Et||N("",q?"\u{1F9ED} \uB178\uB780 \uAE38 \uC790\uB3D9 \uB530\uB77C\uAC00\uAE30 \uCF2C \xB7 \uB6F0\uC5B4\uC11C \uAC00\uC694 \xB7 G \uB85C \uB044\uAE30":`\u{1F9ED} \uC790\uB3D9 \uB530\uB77C\uAC00\uAE30 \uB054${ft?` (${ft})`:""}`,"mini",2.2))}function F(){let q=Z.move(),ft=Ft();if(Z.enabled&&Math.hypot(q.x,q.y)>.3)return C(!1,"\uC9C1\uC811 \uC6C0\uC9C1\uC784");if(!ft)return C(!1,"\uAE38 \uC548\uB0B4\uAC00 \uB05D\uB0A8");let{x:Et,z:Re}=Y.pos,$t=ft[ft.length-1];if(Math.hypot($t[0]-Et,$t[1]-Re)<(L.inside?L.stage===tt.HELLO?1.3:.9:.6))return Y.auto=null,L.zone==="lobby"&&(L.turn=L.stage===tt.UP?Math.PI/2:Math.PI),C(!1,"\uB3C4\uCC29");let ce=L.zone!=="out"?1:1.6,Ne=Et,un=Re;for(let Je=1;Je<ft.length&&ce>0;Je++){let fe=Math.hypot(ft[Je][0]-Ne,ft[Je][1]-un);fe>=ce?(Ne+=(ft[Je][0]-Ne)*ce/fe,un+=(ft[Je][1]-un)*ce/fe,ce=0):(ce-=fe,Ne=ft[Je][0],un=ft[Je][1])}let rn=(Math.hypot(Ne-Et,un-Re)||1)/Tt;Y.auto=[(Ne-Et)/rn,(un-Re)/rn]}function pt(q){L.busy={kind:q,t0:L.t,swapped:!1},Y.speed=0,Z.enabled=!1,Z.locked&&document.exitPointerLock(),C(!1,"",!0)}function Lt(){let q=L.busy;if(!q){yt.style.opacity=0;return}let ft=L.t-q.t0;if(q.kind==="gate"&&!q.swapped&&(u.leaf.rotation.y=1.45*ns(0,.5,ft),u.doorLight.intensity=30*ns(0,.4,ft)),q.kind==="apt"&&!q.swapped&&(ot.aptLeaf.rotation.y=-Math.PI/2+1.2*ns(0,.5,ft),ot.doorLight.intensity=22*ns(0,.4,ft)),yt.style.opacity=ns(.3,.8,ft)*(1-ns(.85,1.35,ft)),ft>=.8&&!q.swapped)if(q.swapped=!0,q.kind==="gate")mt(...ot.entry),L.stage<tt.BLD&&(At(tt.BLD),N("NEW QUEST",_t[tt.BLD][0],"quest")),L.fpOut=L.fp,L.fp||so(!0),u.leaf.rotation.y=0,u.doorLight.intensity=0;else if(q.kind==="apt"){L.zone="in",L.inside=!0,Y.world=Dt,Y.ch=r,Y.obj=r.root,Y.radius=.25,Y.vy=0,Y.speed=0,Y.onGround=!0;let Et=Math.atan2(-.35,-1.45);Y.place(-.85,-.55,Et),S.yaw=Et+Math.PI,S.cur=2,S.target.set(-.85,1.6,-.55),L.stage<tt.HELLO&&(At(tt.HELLO),N("NEW QUEST",_t[tt.HELLO][0],"quest")),ot.aptLeaf.rotation.y=-Math.PI/2,ot.doorLight.intensity=0}else if(q.kind==="outApt")mt(...ot.aptBack);else{let[Et,Re]=Ue(Ht.x,bn.n);at(Et,Re,Math.atan2(-nn[0],-nn[1])),L.fp!==!!L.fpOut&&so(!!L.fpOut)}ft>1.35&&(L.busy=null,Z.enabled=!0)}function vt(){L.bldOpen=!0,L.bldT=L.t,N("","\u{1F513} \uC090\uBE45 \xB7 \uD604\uAD00\uBB38\uC774 \uC5F4\uB838\uC5B4\uC694","mini",2),L.stage<tt.UP&&(At(tt.UP),N("NEW QUEST",_t[tt.UP][0],"quest"))}let Me=()=>L.talkT>=0&&L.t>L.talkT+2.2&&L.t<L.talkT+5;function Oe(q,ft,Et,Re){let $t=[0];for(let zn=1;zn<q.length;zn++)$t.push($t[zn-1]+Math.hypot(q[zn][0]-q[zn-1][0],q[zn][1]-q[zn-1][1]));let ce=$t[$t.length-1],Ne=J0((Re-ft)/(Et-ft)),un=Ne*Ne*(3-2*Ne)*ce,rn=1;for(;rn<$t.length-1&&$t[rn]<un;)rn++;let Je=q[rn-1],fe=q[rn],Qe=(un-$t[rn-1])/($t[rn]-$t[rn-1]||1);return{x:Je[0]+(fe[0]-Je[0])*Qe,z:Je[1]+(fe[1]-Je[1])*Qe,yaw:Math.atan2(fe[0]-Je[0],fe[1]-Je[1]),speed:6*Ne*(1-Ne)*ce/(Et-ft),moving:Re>ft&&Re<Et}}let Tn=new Map;function so(q){L.fp=q;for(let ft of[_,S,U])q?(Tn.set(ft,ft.pitch),ft.pitch=.05,ft.minPitch=-1.1):(ft.minPitch=-.15,ft.pitch=Tn.get(ft)??.32);q||(i.root.visible=r.root.visible=!0),N("",q?"\u{1F441} 1\uC778\uCE6D \uC2DC\uC810 \xB7 V \uB85C \uB3CC\uC544\uAC00\uAE30":"\u{1F441} 3\uC778\uCE6D \uC2DC\uC810","mini",1.8)}let Ts=new A;function go(q,ft){if(L.auto&&Y.auto){let Et=Math.atan2(Math.sin(Y.heading+Math.PI-q.yaw),Math.cos(Y.heading+Math.PI-q.yaw));q.yaw+=Et*Math.min(1,ft*4)}Ts.set(Math.sin(q.yaw)*Math.cos(q.pitch),Math.sin(q.pitch),Math.cos(q.yaw)*Math.cos(q.pitch)),e.position.set(Y.pos.x,Y.pos.y+1.55,Y.pos.z),e.lookAt(e.position.x-Ts.x,e.position.y-Ts.y,e.position.z-Ts.z),Y.obj.visible=!1}let qn=(q,ft,Et,Re=1)=>{let ce=Math.atan2(ft-q.root.position.x,Et-q.root.position.z)-q.root.rotation.y;ce=Math.atan2(Math.sin(ce),Math.cos(ce)),q.root.rotation.y+=ce*Re},ss=performance.now();function Wn(q){let ft=Math.min(.05,(q-ss)/1e3);ss=q,L.t+=ft;let Et=L.t;Z.enabled&&L.card<=0&&((Z.consume("g")||Z.consume("\u314E"))&&C(),(Z.consume("q")||Z.consume("\u3142"))&&(L.qlist=!L.qlist),(Z.consume("m")||Z.consume("\u3161"))&&Yt.classList.toggle("big"),(Z.consume("v")||Z.consume("\u314D"))&&so(!L.fp)),Z.consume("escape")&&(L.qlist=!1,Yt.classList.remove("big")),L.qlist&&Z.locked&&document.exitPointerLock(),Zt.classList.toggle("hidden",!L.qlist),L.auto&&F();let Re=ut();Y.update(ft,Z,Re.moveYaw),Lt();let{x:$t,z:ce}=Y.pos,Ne=null;if(L.zone==="out"){let fe=L.stage===0?w:E,Qe=It($t,ce,fe);if(p.mesh.visible=Et>2.4,p.mesh.visible){let st=Array.from({length:Math.ceil((fe-Qe.s)/1.5)+1},(et,Vt)=>v(Math.min(fe,Qe.s+1.2+Vt*1.5)));Qe.d>2&&st.unshift([$t,ce]);let Q=`${Qe.s.toFixed(1)}|${Qe.d>2?`${$t.toFixed(1)},${ce.toFixed(1)}`:""}|${fe}`;Q!==L.lineKey&&(L.lineKey=Q,p.set(st)),p.tex.offset.y=-Et*1.4}let zn=Math.sin(Et*1e3/300);x.visible=L.stage===0,x.material.opacity=.62+zn*.18,x.scale.setScalar(1+zn*.04);let jn=Math.hypot(b[0]-$t,b[1]-ce);m.visible=L.stage===0&&jn>2.5,m.material.opacity=(.22+zn*.08)*Math.min(1,Math.max(.4,(jn-2.5)/30)),L.stage===tt.HOME&&jn<2&&(At(tt.GATE),N("QUEST COMPLETE","\uC900\uD638\uB124 \uC0AC\uC800 \uB3C4\uCC29","done")),L.stage===0?(X.style.display="",Rt(X,`\uB0A8\uC740 \uAC70\uB9AC <b class="gold-text">${Math.round(Math.max(0,w-Qe.s)+Math.max(0,Qe.d-1.5))}m</b> \xB7 \uC624\uB974\uB9C9`,!0)):X.style.display="none";let R=Y.pos.y>u.H2-.4;!L.busy&&R&&Math.hypot(u.doorPos.x-$t,u.doorPos.z-ce)<1.3&&(Ne="\uCCA0\uBB38 \uC5F4\uACE0 \uB4E4\uC5B4\uAC00\uAE30",Z.consume("f")&&pt("gate")),_.update(ft,Z,Y.pos),L.fp&&go(_,ft),e.fov!==jt()&&(e.fov=jt(),e.updateProjectionMatrix());let D=`${$t.toFixed(1)}|${ce.toFixed(1)}|${Y.heading.toFixed(2)}|${L.stage}`;D!==L.miniKey&&(L.miniKey=D,B($t,ce,Y.heading,L.stage===0?Qe.s:w)),Rt(K,jn<14||R?"\uC548\uC900\uD638 \uC0AC\uC800":"\uC5F0\uD76C\uB3D9 \uC131\uC0B0\uB85C7\uAE38"),M.material.uniforms.uT.value=Et,M.material.uniforms.uCenter.value.copy(e.position),M.material.uniforms.uSize.value=t.domElement.height/(2*Math.tan(Jo.degToRad(e.fov/2))),T.material.uniforms.uT.value=Et,I.material.uniforms.uT.value=Et,z.position.copy(e.position).add(new A(0,1,0))}else if(L.zone==="lobby"){let fe=Y.pos.y;if(ot.bldLeaf.rotation.y=L.bldOpen?1.45*ns(L.bldT,L.bldT+.6,Et):0,L.turn!==void 0){let jn=Math.atan2(Math.sin(L.turn-Y.heading),Math.cos(L.turn-Y.heading));Math.abs(jn)<.02||Math.hypot(Z.move().x,Z.move().y)>.3?L.turn=void 0:(Y.heading+=jn*Math.min(1,ft*6),U.yaw=Y.heading+Math.PI)}if(!L.busy){let jn=Math.hypot(ot.bldPt[0]-$t,ot.bldPt[1]-ce),R=Math.hypot(ot.aptPt[0]-$t,ot.aptPt[1]-ce),D=Math.hypot(ot.gatePt[0]-$t,ot.gatePt[1]-ce);!L.bldOpen&&ce>0&&jn<1.1?(Ne="\uD604\uAD00 \uBC88\uD638\uD0A4 \uB204\uB974\uAE30",Z.consume("f")&&vt()):fe>2.4&&R<1?(Ne="\uC900\uD638\uB124 \uC9D1 \uB4E4\uC5B4\uAC00\uAE30",Z.consume("f")&&pt("apt")):D<.9&&(Ne="\uBC16\uC73C\uB85C \uB098\uAC00\uAE30",Z.consume("f")&&pt("outLob"))}U.update(ft,Z,Y.pos);let Qe=k1(e.position.x,e.position.z)-.15;if(e.position.y>Qe){let jn=(Qe-U.target.y)/(e.position.y-U.target.y);e.position.lerpVectors(U.target,e.position,Math.max(.15,jn)),e.lookAt(U.target)}L.fp&&go(U,ft),e.fov!==jt()&&(e.fov=jt(),e.updateProjectionMatrix());let zn=`lob|${Y.heading.toFixed(2)}`;zn!==L.miniKey&&(L.miniKey=zn,B(u.doorPos.x,u.doorPos.z,Y.heading,w)),X.style.display="none",Rt(K,ot.where($t,ce,fe)),ot.update(Et)}else{let fe=a.\uC548\uC900\uD638;if(L.talkT<0)fe.root.position.set(du[0][0],0,du[0][1]),qn(fe,$t,ce,Math.min(1,ft*6)),ii(fe,Et,Math.hypot(fe.root.position.x-$t,fe.root.position.z-ce)<4?.55:0,0);else{let D=Oe(du,L.talkT+2.2,L.talkT+5,Et);fe.root.position.set(D.x,0,D.z),D.moving?(fe.root.rotation.y=D.yaw,fe.phase=Et*7,ll(fe,D.speed,0)):(qn(fe,$t,ce,Math.min(1,ft*5)),ii(fe,Et,L.partyT>=0?ns(L.partyT,L.partyT+.4,Et)*.9:0,0))}for(let D of["\uC815\uC1A1\uC724","\uCC44\uBA85\uC11D"]){let st=a[D];L.partyT>=0?(qn(st,$t,ce,Math.min(1,ft*5)),ii(st,Et,ns(L.partyT,L.partyT+.4,Et)*.9,l[D])):(cl(st,Et,l[D]),Z0($t,ce)&&qn(st,$t,ce,Math.min(1,ft*3)))}let Qe=Math.hypot(fe.root.position.x-$t,fe.root.position.z-ce);if(!L.busy&&L.stage===tt.HELLO&&Qe<1.6&&(Ne="\uC548\uC900\uD638\uC5D0\uAC8C \uC778\uC0AC\uD558\uAE30",Z.consume("f")&&(L.talkT=Et,L.bubble={who:"\uC548\uC900\uD638",text:"\uC654\uB0D0!! \uC220 \uD55C \uBCD1\uC774\uB791 \uC560\uC7A5\uD488\uC740?",t0:Et,d:2.4},At(tt.PARTY))),!L.busy&&!Ne&&ce>-.85&&$t>-1.5&&$t<-.3&&(Ne="\uBCF5\uB3C4\uB85C \uB098\uAC00\uAE30",Z.consume("f")&&pt("outApt")),L.stage===tt.PARTY&&Z0($t,ce)&&L.partyT<0&&(L.partyT=Et,At(tt.DONE),N("QUEST COMPLETE","\uD30C\uD2F0 \uC785\uC7A5","done",2.4),L.bubble={who:"\uC815\uC1A1\uC724",text:"\uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \u{1F384}",t0:Et+.6,d:2.2}),L.partyT>=0&&L.card===0&&Et>L.partyT+3.2&&(L.card=1,Z.locked&&document.exitPointerLock(),Z.enabled=!1),S.update(ft,Z,Y.pos),e.position.y>2.3){let D=(2.3-S.target.y)/(e.position.y-S.target.y);e.position.lerpVectors(S.target,e.position,Math.max(.15,D)),e.lookAt(S.target)}L.fp&&go(S,ft),e.fov!==jt()&&(e.fov=jt(),e.updateProjectionMatrix());let[zn,jn]=[u.doorPos.x,u.doorPos.z],R=`in|${Y.heading.toFixed(2)}`;R!==L.miniKey&&(L.miniKey=R,B(zn,jn,Y.heading,w)),X.style.display="none",Rt(K,Z0($t,ce)?"\uBC292 \xB7 \uD30C\uD2F0 \uBC29":$t>.2&&ce<-2.85?"\uBC291":$t>1.9?"\uBD80\uC5CC":$t<-2.5?"\uD654\uC7A5\uC2E4":"\uC548\uC900\uD638 \uC0AC\uC800 \xB7 \uBCF5\uB3C4"),o.update(Et)}e.updateMatrixWorld();for(let[fe,Qe]of Object.entries(a)){let zn=Math.hypot(Qe.root.position.x-$t,Qe.root.position.z-ce);G(Qe.root.position,2.25,O[fe],L.inside&&L.card<=0&&(fe==="\uC548\uC900\uD638"||Z0($t,ce)||zn<3.5))}let un=L.bubble&&Et>=L.bubble.t0&&Et<L.bubble.t0+L.bubble.d?L.bubble:null;un&&L.inside?(k.textContent=un.text,k.classList.add("on"),G(a[un.who].root.position,2.62,k,!0)):(k.classList.remove("on"),k.style.opacity=0),V.style.opacity=ns(1.8,2.4,Et)*(L.card>0?0:1),J.classList.add("hidden"),Et>2.6&&!L.started&&(L.started=!0,N("LOCATION","\uC5F0\uD76C\uB3D9 \xB7 \uB099\uC6D0\uAD50\uD68C \uC55E"),N("NEW QUEST",_t[0][0],"quest",2.8)),Pt.style.opacity=Ut?ns(2.4,2.9,Et)*(1-ns(12,13,Et)):0,ge.classList.toggle("off",L.card>0||L.qlist||!!L.busy);let rn=1138+Math.floor(Et/20);Rt(nt,`${String(Math.floor(rn/60)%24).padStart(2,"0")}:${String(rn%60).padStart(2,"0")}`),lt.classList.toggle("hidden",!Ne),Ne&&Rt(rt("prompt-t"),Ne),lt.classList.toggle("press",Z.keys.has("f"));for(let fe of L.toasts){let Qe=ns(fe.t0,fe.t0+.25,Et)*(1-ns(fe.t0+fe.d-.35,fe.t0+fe.d,Et));fe.el.style.opacity=Qe,fe.el.style.transform=`translateY(${(1-ns(fe.t0,fe.t0+.3,Et))*14}px)`,Et>fe.t0+fe.d&&fe.el.remove()}L.toasts=L.toasts.filter(fe=>Et<=fe.t0+fe.d),L.card>0&&(L.card=Math.min(1.8,L.card+ft)),L.card<0&&!Z.enabled&&!L.busy&&(Z.enabled=!0);let Je=L.card>0?ns(1,1.8,L.card):0;W.classList.toggle("hidden",Je<=.001),W.style.opacity=Je,W.querySelector(".ec-card").style.transform=`translateY(${(1-Je)*40}px)`,Z.endFrame(),t.render(L.zone==="in"?o.scene:L.zone==="lobby"?ot.scene:s,e),requestAnimationFrame(Wn)}Gt(),xt.loop=!0,xt.volume=.55,xt.currentTime=0,xt.play().catch(()=>{}),requestAnimationFrame(q=>{ss=q,Wn(q)})}var fn=n=>document.getElementById(n),dl=new URLSearchParams(location.search),xu=30.4,gl=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ke=(n,t,e)=>{let s=gl((e-n)/(t-n));return s*s*(3-2*s)},hl=(n,t,e)=>n+(t-n)*e,yy=fn("scene"),mo=new g0({canvas:yy,antialias:!0,preserveDrawingBuffer:dl.has("noauto")}),pl=540,ih=960,Su=()=>Math.min(innerWidth/540,innerHeight/960);function wy(n,t,e,s){pl=n,ih=t;let o=fn("stage");o.style.width=`${n}px`,o.style.height=`${t}px`,document.documentElement.style.setProperty("--k",e),mo.setPixelRatio(s),mo.setSize(n,t,!1),Hn.aspect=n/t,Hn.updateProjectionMatrix()}mo.setPixelRatio(+(dl.get("dpr")||Math.min(2.5,(devicePixelRatio||1)*Su())));mo.setSize(pl,ih,!1);mo.outputColorSpace=oe;mo.toneMapping=La;mo.toneMappingExposure=1.15;var Ae=new So,Hn=new Qn(58,pl/ih,.1,2500);Ae.fog=new ca("#232533",.014);var Y1=i1(),Vr=Y1.material.uniforms;Vr.top.value.set("#0a1022");Vr.horizon.value.set("#3a3548");Vr.bottom.value.set("#1b2032");Vr.sunDir.value.set(.3,-.4,.2).normalize();Vr.cloud.value=.92;Vr.stars.value=0;Ae.add(Y1);Ae.add(new Ao("#7a84a6","#4a4048",.55));var q1=new Pa("#a9b9ff",.45);q1.position.set(-40,80,-30);Ae.add(q1);await Promise.all(["700 40px Cinzel","800 40px Hahmlet","600 20px Hahmlet"].map(n=>document.fonts.load(n))).catch(()=>{});var Wr=await fetch("./xmas/scene.json").then(n=>n.json()),Cn=new N0(Wr.terrain),by=Wr.meta.church_front;{let{x0:n,z0:t,step:e,nx:s,nz:o}=Cn,i=2,r=Math.floor((s-1)*e/i)+1,a=Math.floor((o-1)*e/i)+1,l=new Float32Array(r*a*3),c=new Float32Array(r*a*3),h=[],f=ln(7),d=new Nt("#dde4ee"),u=new Nt("#7d7f7c");for(let x=0;x<a;x++)for(let m=0;m<r;m++){let g=n+m*i,y=t+x*i,w=x*r+m;l[w*3]=g,l[w*3+1]=Cn.heightAt(g,y)-.02,l[w*3+2]=y;let E=d.clone().lerp(u,.04+f()*.1);c.set([E.r,E.g,E.b],w*3)}for(let x=0;x<a-1;x++)for(let m=0;m<r-1;m++){let g=x*r+m;h.push(g,g+r,g+1,g+1,g+r,g+r+1)}let p=new te;p.setAttribute("position",new He(l,3)),p.setAttribute("color",new He(c,3)),p.setIndex(h),p.computeVertexNormals(),Ae.add(new H(p,new Ot({vertexColors:!0,roughness:.95})))}var j1=l1({roads:Wr.roads},Cn);Ae.add(j1);{let n=j1.children.find(t=>t.material?.roughness===.8);Ae.add(new H(ni(su,2.8,Cn,.09),n.material))}var Dr=Wr.buildings.find(n=>n.church);Dr&&Object.assign(Dr,{floors:2,fh:3.6,spec:"stucco"});for(let n of nu)n.home&&(n.spec="villaCShop");var Ru=Wr.buildings.concat(nu),rh=h1(Ru,Cn,{night:1.25});Ae.add(rh.group);var Eu=rh.info.find(n=>n.b.home),vn=b1(Cn,Eu);Ae.add(vn.group);var Js=[],li=[0,0,0],oh=[0,0],ci=[1,0];if(Dr){let n=rh.info.find(u=>u.b===Dr),t=Dr.pts[1],e=Dr.pts[2],s=[(t[0]+e[0])/2,(t[1]+e[1])/2],o=Math.hypot(e[0]-t[0],e[1]-t[1]),i=[(e[1]-t[1])/o,-(e[0]-t[0])/o];oh=s,ci=i;let r=Math.atan2(i[0],i[1]),a=g1(3.6);a.group.position.set(s[0]-i[0]*1,n.top+.1,s[1]-i[1]*1),a.group.rotation.y=r,Ae.add(a.group),Js.push({obj:a.group,glows:a.glows});let l=new en("#ff3a3a",30,30,2);l.position.set(s[0]+i[0]*1.5,n.top+2,s[1]+i[1]*1.5),Ae.add(l),li=[s[0]-i[0]*1,n.top+2,s[1]-i[1]*1];let c=document.createElement("canvas");c.width=640,c.height=160;let h=c.getContext("2d");h.fillStyle="#16264d",h.fillRect(0,0,640,160),h.strokeStyle="#f3efe6",h.lineWidth=6,h.strokeRect(10,10,620,140),h.fillStyle="#ffffff",h.font='800 92px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',h.textAlign="center",h.textBaseline="middle",h.fillText("\u271D \uB099\uC6D0\uAD50\uD68C",320,84);let f=new we(c);f.colorSpace=oe;let d=new H(new xe(4.4,1.1),new pe({map:f}));d.position.set(s[0]+i[0]*.08,n.base+4.9,s[1]+i[1]*.08),d.rotation.y=r,Ae.add(d)}{let n=document.createElement("canvas");n.width=512,n.height=96;let t=n.getContext("2d");t.fillStyle="#f3efe6",t.fillRect(0,0,512,96),t.fillStyle="#1c1c1c",t.font='600 50px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("REFLECTION STORE",256,50);let e=new we(n);e.colorSpace=oe;let s=new H(new $(3,.56,.12),[0,0,0,0,new pe({map:e}),new Ot({color:"#333"})].map((a,l)=>a||new Ot({color:"#2c2c2c"}))),[o,i]=Ue(6.45,.25);s.position.set(o,Eu.base+2.55,i),s.rotation.y=Math.atan2(-xn[0],-xn[1]),Ae.add(s);let r=new en("#fff0d8",6,6,2);r.position.set(o-xn[0]*.8,Eu.base+2.2,i-xn[1]*.8),Ae.add(r)}var uo=[];for(let n of[-6,9,28]){let[t,e]=Ue(n,.6),s=d1(t,Cn.heightAt(t,e),e,O0+Math.PI/2);Ae.add(s.group),uo.push(s)}for(let n=0;n<uo.length-1;n++)Ae.add(tu(uo[n].top,uo[n+1].top,.6)),Ae.add(tu(uo[n].mid,uo[n+1].mid,.8));for(let n of uo){let t=new en("#ffc77f",120,30,2);t.position.copy(n.lamp).add(new A(0,-.3,0)),Ae.add(t),Js.push({obj:Ae,glows:[{p:[n.lamp.x,n.lamp.y-.05,n.lamp.z],c:"#ffe3b0",ph:0}]})}{let[n,t]=Ue(5.5,11.2),e=Cn.heightAt(n,t)+3.3,s=new en("#ffd29a",40,14,2);s.position.set(n,e,t),Ae.add(s),Js.push({obj:Ae,glows:[{p:[n,e,t],c:"#ffe3b0",ph:0}]})}var Gi=(()=>{let n=[-58.4,37.9],t=[-12.7,2],e=Math.hypot(t[0]-n[0],t[1]-n[1]),s=[(t[0]-n[0])/e,(t[1]-n[1])/e],o=[s[1],-s[0]],i=([c,h])=>(c-n[0])*s[0]+(h-n[1])*s[1],r=c=>[n[0]+s[0]*c+o[0]*1.2,n[1]+s[1]*c+o[1]*1.2],a=i(by),l=i([-18.6,3.6]);return[r(a),r(a+(l-a)/3),r(a+(l-a)*2/3),r(l)]})();Ae.add(new H(ni([...Gi,Cr,Ue(Ht.x,Ht.n0)],el,Cn,.1,.6),nl()));var _u=[];{let n=[-50.5,22],t=[-17,-3.5],e=[t[0]-n[0],t[1]-n[1]],s=Math.hypot(...e),o=[-e[1]/s,e[0]/s],i=[];for(let r=0;r<=10;r++)i.push([n[0]+e[0]*r/10-o[0]*6.5,n[1]+e[1]*r/10-o[1]*6.5]);Ae.add(p1(i,Cn,3.2)),_u.push(i[0],i[10])}for(let[n,t,e]of[[-18,-1.4,"#2b3340"],[22,-1.4,"#7c8792"]]){let[s,o]=Ue(n,t),i=m1(e);i.position.set(s,Cn.heightAt(s,o),o),i.rotation.y=O0,Ae.add(i)}{let n=ln(31),t=[],e=[],s=[],o=(l,c)=>Ru.some(h=>si(l,c,h.pts)),i=Ue(0,0),r=0;for(let l=0;l<2400&&r<260;l++){let c=-10+n()*140,h=-110+n()*110;if((c-i[0])*xn[0]+(h-i[1])*xn[1]<14||o(c,h)||c<30&&h>-20)continue;let d=Cn.heightAt(c,h),u=5+n()*6,p=1.4+n()*1.2;t.push(new zt(.15,.22,u*.4,6).translate(c,d+u*.2,h)),e.push(new mn(p,u*.75,8).translate(c,d+u*.62,h)),s.push(new mn(p*.7,u*.28,8).translate(c,d+u*.86,h)),r++}let{mergeGeometries:a}=await Promise.resolve().then(()=>(ke(),Up));Ae.add(new H(a(t),new Ot({color:"#4b3a2c",roughness:.9}))),Ae.add(new H(a(e),new Ot({color:"#23402f",roughness:.9}))),Ae.add(new H(a(s),new Ot({color:"#e6ecf3",roughness:.95})))}{let n=[Gi[Gi.length-1],Cr];for(let p=0;p<n.length-1;p++){let[x,m]=n[p],[g,y]=n[p+1],w=[g-x,y-m],E=Math.hypot(...w),b=[-w[1]/E,w[0]/E],v=1.9,M=new A(x+b[0]*v,Cn.heightAt(x,m)+3.4,m+b[1]*v),T=new A(g-b[0]*v,Cn.heightAt(g,y)+3.4,y-b[1]*v),I=Ks(M,T,{n:18,sag:.35,colors:[Ce.warm,Ce.warm,Ce.gold]});Ae.add(I.group),Js.push({obj:Ae,glows:I.glows})}for(let p=0;p<uo.length-1;p++){let x=uo[p].mid.clone().add(new A(0,-.9,0)),m=uo[p+1].mid.clone().add(new A(0,-.9,0)),g=Ks(x,m,{n:30,sag:1,colors:[Ce.red,Ce.gold,Ce.green,Ce.blue]});Ae.add(g.group),Js.push({obj:Ae,glows:g.glows})}let[t,e,s,o]=vn.rail;for(let[p,x,m]of[[t,e,26],[s,o,8]]){let g=Ks(p.clone().add(new A(0,.05,0)),x.clone().add(new A(0,.05,0)),{n:m,sag:.08,colors:[Ce.red,Ce.green,Ce.gold,Ce.warm]});Ae.add(g.group),Js.push({obj:Ae,glows:g.glows})}let i=zi(.22);i.group.position.set(vn.leafW/2,1.2,.06),vn.leaf.add(i.group),Js.push({obj:i.group,glows:i.glows});let[r,a]=Ue(Ht.s0-1.7,3.4),l=oi(2.4,{seed:3});l.group.position.set(r,vn.lotY-.05,a),Ae.add(l.group),Js.push({obj:l.group,glows:l.glows});let c=new en("#ffd29a",26,16,2);c.position.copy(vn.lamp),Ae.add(c),Js.push({obj:Ae,glows:[{p:[vn.lamp.x,vn.lamp.y+.16,vn.lamp.z],c:"#ffe2b0",ph:0,big:!0}]});let[h,f]=Ue(-4,.4),d=G0(1);d.position.set(h,Cn.heightAt(h,f),f),d.rotation.y=O0+.6,Ae.add(d);let u=new en("#ffcf94",0,7,2);u.position.copy(vn.doorPos).add(new A(-nn[0]*.8,1.6,-nn[1]*.8)),Ae.add(u),vn.doorLight=u}var ah=rh.info.map(n=>({pts:n.b.pts,top:n.top,box:n.b.pts.reduce((t,e)=>[Math.min(t[0],e[0]),Math.min(t[1],e[1]),Math.max(t[2],e[0]),Math.max(t[3],e[1])],[1e9,1e9,-1e9,-1e9])}));{let n=M1(Ae,Cn,{road:Gi,alley:[Gi[Gi.length-1],Cr],solids:ah,hoard:_u,skip:[[...Ue(-4,.4),1.2],[...Cr,2.3]]});Js.push({obj:Ae,glows:n.glows}),ul=D0(n.small,.2,1),ul.material.uniforms.uTw.value=.35,Ae.add(ul)}var ul;for(let n of vn.cols)ah.push({pts:n.pts,top:n.top,box:n.pts.reduce((t,e)=>[Math.min(t[0],e[0]),Math.min(t[1],e[1]),Math.max(t[2],e[0]),Math.max(t[3],e[1])],[1e9,1e9,-1e9,-1e9])});var Au=Hr(Js,.55,{twinkle:.3});Ae.add(Au);var Or=f1(16e3,{x:60,y:30,z:60});Or.material.uniforms.uSize.value=1;Ae.add(Or);var lh=(n,t)=>{let e=Ue(0,0),s=(n-e[0])*nn[0]+(t-e[1])*nn[1],o=(n-e[0])*xn[0]+(t-e[1])*xn[1];return w1(s,o,vn.yb)??Cn.heightAt(n,t)},fl=new k0(Ae,{groundAt:(n,t)=>lh(n,t)},Qf.main),[hi,fi]=Cr,ml=new H(new zt(1.1,1.1,90,16,1,!0).translate(0,45,0),new pe({color:"#f0c96a",transparent:!0,opacity:.32,depthWrite:!1,side:Pe,blending:ro,fog:!1}));ml.position.set(hi,Cn.heightAt(hi,fi),fi);Ae.add(ml);var Fi=new H(new Yo(1.55,2.05,48).rotateX(-Math.PI/2),new pe({color:"#ecc56e",transparent:!0,opacity:.7,depthWrite:!1,fog:!1,toneMapped:!1}));Fi.renderOrder=2;Fi.position.set(hi,Cn.heightAt(hi,fi)+.1,fi);Ae.add(Fi);var to=[...Gi,[hi,fi],Ue(Ht.x,Ht.n0),Ue(Ht.x,Ht.n1),Ue(Ht.x,bn.n),Ue(bn.s+.3,bn.n)],ps=[0];for(let n=1;n<to.length;n++)ps.push(ps[n-1]+Math.hypot(to[n][0]-to[n-1][0],to[n][1]-to[n-1][1]));var Hu=ps[ps.length-1],eo=ps[to.length-5],V1=ps[to.length-3];function Ui(n){n=gl(n,0,Hu);let t=1;for(;t<ps.length-1&&ps[t]<n;)t++;let e=(n-ps[t-1])/(ps[t]-ps[t-1]||1),s=to[t-1],o=to[t];return[s[0]+(o[0]-s[0])*e,s[1]+(o[1]-s[1])*e]}function Mu(n,t=1.6){let e=Ui(n-t*.5),s=Ui(n+t);return Math.atan2(s[0]-e[0],s[1]-e[1])}var nh=ps[to.length-2],fo=[[0,0],[3.2,0],[3.2+12.8*ps[4]/eo,ps[4]],[16,eo],[16.4,eo],[16.4+2.8*(V1-eo)/(nh-eo),V1],[19.2,nh],[19.45,nh],[20,Hu]],Qs=fo[3][0],sh=fo[5][0],no=fo[6][0],Br=no+.05,po=no+.8,Gr=25.6;function yu(n){for(let t=1;t<fo.length;t++)if(n<=fo[t][0]){let[e,s]=fo[t-1],[o,i]=fo[t],r=(n-e)/(o-e||1),a=t===2?r<.12?r*r/.24/.94:(r-.06)/.94:r;return s+(i-s)*gl(a)}return fo[fo.length-1][1]}var vy=n=>(yu(n+.05)-yu(n-.05))/.1,Di=uu();window.__guestPos=()=>Di.root.position;Ae.add(Di.root);var Cu=new en("#ffe6c8",7,14,2);Ae.add(Cu);var Vi=N1(),ai={\uC548\uC900\uD638:j0({hairStyle:5,tilt:.45}),\uC815\uC1A1\uC724:j0({hairStyle:0,tilt:.25}),\uCC44\uBA85\uC11D:j0({hairStyle:0,tilt:.35})},$1={\uC548\uC900\uD638:0,\uC815\uC1A1\uC724:1.3,\uCC44\uBA85\uC11D:2.6};for(let[n,t]of Object.entries(ai)){let[e,s]=Vi.spots[n];t.root.position.set(e,0,s),t.root.rotation.y=Math.atan2(-2-e,-3-s),Vi.scene.add(t.root)}var Fr=uu();Vi.scene.add(Fr.root);var ri=[[20,[-.75,1.95,1],[-1.35,1.1,-2.2]],[21.5,[-.45,1.9,.45],[-1.3,1.25,-2.2]],[22.6,[-.9,1.95,-.9],[-2.2,1.1,-4]],[23.6,[-1.7,1.85,-2.4],[-2.9,1,-5]],[24.3,[-1.88,1.9,-2.98],[-2.95,.95,-5.2]],[25.6,[-2,2.15,-3.2],[-3,.9,-5.35]]],Ty=new Yn(ri.map(n=>new A(...n[1]))),Sy=new Yn(ri.map(n=>new A(...n[2])));function Ry(n){for(let t=1;t<ri.length;t++)if(n<=ri[t][0])return(t-1+(n-ri[t-1][0])/(ri[t][0]-ri[t-1][0]))/(ri.length-1);return 1}function mu(n,t,e,s){let o=[0];for(let u=1;u<n.length;u++)o.push(o[u-1]+Math.hypot(n[u][0]-n[u-1][0],n[u][1]-n[u-1][1]));let i=o[o.length-1],r=gl((s-t)/(e-t)),a=r*r*(3-2*r),l=a*i,c=1;for(;c<o.length-1&&o[c]<l;)c++;let h=n[c-1],f=n[c],d=(l-o[c-1])/(o[c]-o[c-1]||1);return{x:h[0]+(f[0]-h[0])*d,z:h[1]+(f[1]-h[1])*d,yaw:Math.atan2(f[0]-h[0],f[1]-h[1]),speed:6*r*(1-r)*i/(e-t),moving:s>t&&s<e}}var W1=[[-.95,-.15],[-.8,-.6],[-.6,-.95]],X1=[[-.6,-.95],[-1.5,-2.35],[-1.7,-3.2],[-1.9,-3.9]],Q0=[[-1.2,-2],[-1.65,-2.75],[-2.15,-3.55],[-2.15,-4.95],[-2.4,-5.45]],th=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),_y=fn("labels"),zu={};for(let n of Object.keys(ai)){let t=document.createElement("div");t.className="lbl npc",t.textContent=n,_y.appendChild(t),zu[n]=t}var Nr=fn("say"),Pu=fn("toasts"),K1=[{t:2.2,d:2.4,html:'<div class="t-k">LOCATION</div><div class="t-m">\uC5F0\uD76C\uB3D9 \xB7 \uB099\uC6D0\uAD50\uD68C \uC55E</div>'},{t:4,d:2.4,html:'<div class="t-k">NEW QUEST</div><div class="t-m">\uC900\uD638\uB124 \uC0AC\uC800 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uD30C\uD2F0</div>',cls:"quest"},{t:Qs+.4,d:2.2,html:'<div class="t-k">QUEST COMPLETE</div><div class="t-m">\uC900\uD638\uB124 \uC0AC\uC800 \uB3C4\uCC29</div>',cls:"done"}];for(let n of K1)n.el=document.createElement("div"),n.el.className="toast deco "+(n.cls||""),n.el.innerHTML='<i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>'+n.html,Pu.appendChild(n.el);var Z1=[{t:po+.7,d:2.1,who:"\uC548\uC900\uD638",text:"\uC654\uB0D0!! \uC220 \uD55C \uBCD1\uC774\uB791 \uC560\uC7A5\uD488\uC740?"},{t:po+3.3,d:2,who:"\uC815\uC1A1\uC724",text:"\uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \u{1F384}"}],J1=fn("minimap"),be=J1.getContext("2d");function Q1(n,t,e,s){let o=J1.width,i=o/2,r=o/120;be.save(),be.clearRect(0,0,o,o),be.beginPath(),be.arc(i,i,i,0,7),be.clip(),be.fillStyle="#121a16",be.fillRect(0,0,o,o);let a=h=>i+(h-n)*r,l=h=>i+(h-t)*r;be.lineCap="round",be.lineJoin="round";for(let h of Wr.roads){let f={primary:14,secondary:11,tertiary:9,residential:6,service:3.6,footway:2,steps:2}[h.t];f&&(be.strokeStyle="rgba(238,230,210,.30)",be.lineWidth=f*r,be.beginPath(),h.pts.forEach(([d,u],p)=>p?be.lineTo(a(d),l(u)):be.moveTo(a(d),l(u))),be.stroke())}be.strokeStyle="rgba(238,230,210,.30)";for(let[h,f]of[[su,2.8],[[Ue(Ht.x,Ht.n0),Ue(Ht.x,Ht.end)],1.5]])be.lineWidth=f*r,be.beginPath(),h.forEach(([d,u],p)=>p?be.lineTo(a(d),l(u)):be.moveTo(a(d),l(u))),be.stroke();be.fillStyle="#2b3a33";for(let h of Ru)be.beginPath(),h.pts.forEach(([f,d],u)=>u?be.lineTo(a(f),l(d)):be.moveTo(a(f),l(d))),be.closePath(),be.fill();be.strokeStyle="rgba(232,196,110,.95)",be.lineWidth=2.4*r,be.beginPath();let c=!0;for(let h=s;h<=eo;h+=1){let[f,d]=Ui(h);c?(be.moveTo(a(f),l(d)),c=!1):be.lineTo(a(f),l(d))}be.stroke(),be.fillStyle="#7d1526",be.strokeStyle="#ecc56e",be.lineWidth=4,be.beginPath(),be.arc(a(hi),l(fi),3.6*r,0,7),be.fill(),be.stroke(),be.translate(i,i),be.rotate(-e+Math.PI),be.fillStyle="#f5ebd3",be.strokeStyle="#b88c43",be.lineWidth=3,be.beginPath(),be.moveTo(0,-16),be.lineTo(11,12),be.lineTo(0,6),be.lineTo(-11,12),be.closePath(),be.fill(),be.stroke(),be.restore()}var tm=fn("minimap-wrap"),em=fn("c-time"),nm=fn("q-dist"),sm=fn("where"),wu=fn("prompt"),bu=fn("fx-fade"),Ur=fn("intro"),Oi=fn("endcard"),om=fn("hud"),vu=fn("quest");Ur.innerHTML='<div class="in-box"><p class="in-kicker">CHRISTMAS PARTY</p><div class="in-title">\uBABB\uCE5C\uC18C\uC544\uB2C8\uACE0<br>\uC678\uBAA8\uC2B9\uC778\uC81C\uC5B4\uCA4C\uACE0 \uD30C\uD2F0</div><p class="in-date">12\uC6D4 24\uC77C ~ 25\uC77C</p></div>';Oi.innerHTML=`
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
  </div>`;{let n=[Ur,Oi,Pu,fn("hud"),fn("player")].map(t=>t.textContent).join("")+Z1.map(t=>t.text).join("")+Object.keys(ai).join("")+"0123456789:";for(let t of['400 16px "Gowun Batang"','700 16px "Gowun Batang"','400 16px "Limelight"'])document.fonts.load(t,n).catch(()=>{})}var eh=new A;function Tu(n,t,e,s){if(!s){e.style.opacity=0;return}eh.set(n.x,t,n.z).project(Hn);let o=e.offsetWidth/2+10,i=Math.min(pl-o,Math.max(o,(eh.x*.5+.5)*pl)),r=Math.max(e.offsetHeight+8,(-eh.y*.5+.5)*ih);e.style.transform=`translate(${i}px, ${r}px) translate(-50%, -100%)`,e.style.opacity=eh.z<1?1:0}function Ay(n,t,e,s,o,i){let r=Ke(1.7,2.4,n)*(1-Ke(Gr-.2,Gr+.3,n));om.style.opacity=r,Ur.classList.toggle("hidden",n>2.4),Ur.style.opacity=Ke(.1,.5,n)*(1-Ke(1.6,2.2,n)),Ur.style.transform=`translateY(${-Ke(1.4,2.2,n)*30}px)`;let a=Math.min(1140,Math.floor(hl(1138,1140,gl(n/Br))));em.textContent=`${String(Math.floor(a/60)).padStart(2,"0")}:${String(a%60).padStart(2,"0")}`;let l=1-Ke(po+.3,po+.9,n);vu.style.opacity=Ke(3.8,4.2,n)*l,tm.style.opacity=l;let c=Math.max(0,eo-t);nm.innerHTML=n<Qs?`\uB0A8\uC740 \uAC70\uB9AC <b class="gold-text">${Math.round(c)}m</b> \xB7 \uC624\uB974\uB9C9`:'<span class="done">\u2726 ARRIVED</span>',vu.classList.toggle("done",n>=Qs),sm.textContent=i?"":n>Qs-1?"\uC548\uC900\uD638 \uC0AC\uC800":n>2.2?"\uC5F0\uD76C\uB3D9 \uC131\uC0B0\uB85C7\uAE38":"";let h=n>no-.75&&n<no+.15;wu.classList.toggle("hidden",!h),wu.classList.toggle("press",n>no-.25);for(let d of K1){let u=Ke(d.t,d.t+.25,n)*(1-Ke(d.t+d.d-.35,d.t+d.d,n));d.el.style.display=u>.001?"":"none",d.el.style.opacity=u,d.el.style.transform=`translateY(${(1-Ke(d.t,d.t+.3,n))*14}px) scale(${.96+.04*Ke(d.t,d.t+.3,n)})`}Q1(e,s,o,t);let f=Ke(Gr,Gr+.8,n);Oi.classList.toggle("hidden",f<=.001),Oi.style.opacity=f,Oi.querySelector(".ec-card").style.transform=`translateY(${(1-f)*40}px)`}var Ni=new A,im=new A;function Hy(n,t){let[e,s]=Ui(t),o=lh(e,s),i=Mu(t+1,4),r=6.2;Ni.set(e-Math.sin(i)*r,o+3.4,s-Math.cos(i)*r),Ni.y=Math.max(Ni.y,Cn.heightAt(Ni.x,Ni.z)+1.4),im.set(e+Math.sin(i)*4,o+1.2,s+Math.cos(i)*4)}var rm=(n,t)=>new A(oh[0]+ci[0]*n,t,oh[1]+ci[1]*n),Cy=rm(19,9.5).add(new A(-ci[1]*4,0,ci[0]*4)),zy=rm(13,4.2).add(new A(-ci[1]*2.5,0,ci[0]*2.5)),Py=new A(li[0],li[1]-.5,li[2]),Iy=new A(li[0],li[1]-3.2,li[2]);function am(n){return ah.some(t=>n.x>t.box[0]-.4&&n.x<t.box[2]+.4&&n.z>t.box[1]-.4&&n.z<t.box[3]+.4&&n.y<t.top+.3&&si(n.x,n.z,t.pts))}function Ly(n,t){let e=n.clone().sub(t),s=new A;for(let o=0;o<=40;o++)if(s.copy(t).addScaledVector(e,o/40),am(s))return n.copy(t).addScaledVector(e,Math.max(.15,(o-2)/40)),n;return n}var ky=(()=>{let[n,t]=Ue(Ht.x-.2,-5.8);return new A(n,vn.yb+2.1,t)})(),By=(()=>{let[n,t]=Ue(Ht.x,4.6);return new A(n,vn.H2+.7,t)})(),Ny=(()=>{let[n,t]=Ue(Ht.s0+.3,2.5);return new A(n,vn.H2+1.75,t)})(),Dy=vn.doorPos.clone().add(new A(0,1.1,0)),gu=Ae;window.__film=n=>{let t=yu(n),[e,s]=Ui(t),o=Mu(t),i=vy(n),r=n>=po,a=lh(e,s);Di.root.position.set(e,a,s),Di.root.rotation.y=n>no-.3?hl(Mu(t),Math.atan2(nn[0],nn[1]),Ke(no-.6,no,n)):o,$0(Di,t*2.3,i),vn.leaf.rotation.y=1.45*Ke(Br,Br+.5,n),vn.doorLight.intensity=30*Ke(Br,Br+.4,n);let l=n<Qs;fl.mesh.visible=l&&n>3.8,fl.mesh.visible&&(fl.set(Array.from({length:Math.ceil((eo-t)/1.5)+1},(u,p)=>Ui(Math.min(eo,t+1.2+p*1.5)))),fl.tex.offset.y=-n*1.4);let c=Math.sin(n*1e3/300);Fi.visible=n<Qs+.8,Fi.material.opacity=(.62+c*.18)*(1-Ke(Qs+.3,Qs+.8,n)),Fi.scale.setScalar(1+c*.04);let h=Math.hypot(hi-e,fi-s);if(ml.visible=h>2.5&&n>3.8,ml.material.opacity=(.22+c*.08)*Math.min(1,Math.max(.4,(h-2.5)/30)),r){let u=Ry(n);Hn.position.copy(Ty.getPoint(u)),Hn.lookAt(Sy.getPoint(u)),Hn.fov!==72&&(Hn.fov=72,Hn.updateProjectionMatrix()),gu=Vi.scene;let p=mu(W1,20,20.9,n),x=mu(X1,21.8,23.6,n),m=n<21.8?p:x;Fr.root.position.set(m.x,0,m.z),Fr.root.rotation.y=m.moving?m.yaw:n<21.8?hl(p.yaw,th(W1[2],Q0[0]),Ke(20.7,21.1,n)):hl(x.yaw,th(X1[3],[-3,-4.55]),Ke(23.4,23.9,n)),m.moving?$0(Fr,n*7,m.speed):cl(Fr,n,4);let g=ai.\uC548\uC900\uD638,y=mu(Q0,21.6,23.2,n);g.root.position.set(y.x,0,y.z),g.root.rotation.y=y.moving?y.yaw:n<21.6?th(Q0[0],[m.x,m.z]):hl(y.yaw,th(Q0[4],[-2,-3]),Ke(23.1,23.5,n)),y.moving?$0(g,n*7,y.speed):n<21.6?ii(g,n,.55*Ke(20.3,20.6,n)*(1-Ke(21.3,21.6,n)),0):ii(g,n,Ke(23.3,23.7,n)*(1-.4*Ke(24.6,25.4,n)),0);for(let w of["\uC815\uC1A1\uC724","\uCC44\uBA85\uC11D"])ii(ai[w],n,Ke(22.8,23.2,n)*(1-.4*Ke(24.6,25.4,n)),$1[w]);Vi.update(n)}else{Hy(n,t);let u=1-Ke(2.3,4.4,n),p=Ke(0,2.8,n),x=Cy.clone().lerp(zy,p),m=Py.clone().lerp(Iy,p),g=n>=Qs?1:0,y=n>=sh?1:0,w=ky.clone().add(new A(0,Ke(Qs,sh,n)*.6,0)),E=new A(e,a+1.2,s).lerp(By,.35),b=new A(e,a+1.3,s).lerp(Dy,Ke(sh,no-.2,n));Ly(Ni,new A(e,a+1.6,s)),Hn.position.copy(Ni).lerp(x,u).lerp(w,g).lerp(Ny,y);let v=im.clone().lerp(m,u).lerp(E,g).lerp(b,y),M=Ke(no-.2,po,n);M>0&&(Hn.position.lerp(vn.doorPos.clone().add(new A(-nn[0]*1.3-xn[0]*.5,1.75,-nn[1]*1.3-xn[1]*.5)),M*.85),v.lerp(vn.doorPos.clone().add(new A(0,1.1,0)),M)),Hn.lookAt(v),Hn.fov!==58&&(Hn.fov=58,Hn.updateProjectionMatrix()),gu=Ae}Hn.updateMatrixWorld();for(let[u,p]of Object.entries(ai))Tu(p.root.position,2.25,zu[u],r&&n<Gr+.2&&(u==="\uC548\uC900\uD638"||n>22.7));let f=Z1.find(u=>n>=u.t&&n<u.t+u.d);f&&r?(Nr.textContent=f.text,Nr.classList.add("on"),Tu(ai[f.who].root.position,2.62,Nr,!0)):(Nr.classList.remove("on"),Nr.style.opacity=0);let d=Ke(Br+.15,po,n)*(1-Ke(po,po+.45,n));return bu.style.opacity=d,Or.material.uniforms.uT.value=n,Or.material.uniforms.uCenter.value.copy(Hn.position),Or.material.uniforms.uSize.value=mo.domElement.height/(2*Math.tan(Jo.degToRad(Hn.fov/2))),Au.material.uniforms.uT.value=n,ul.material.uniforms.uT.value=n,Cu.position.copy(Hn.position).add(new A(0,1,0)),Ay(n,t,e,s,Di.root.rotation.y,r),mo.render(gu,Hn),{t:n,s:t,inside:r,blocked:!r&&am(Hn.position)}};window.__info=()=>({DUR:xu,T_RING:Qs,T_TOP:sh,T_DOOR:no,T_IN:po,T_END:Gr,LEN:Hu,S_RING:eo,KEYS:fo,CH_F:oh,CH_N:ci,churchTop:li});window.__scenes={out:Ae,in:Vi.scene};window.__ready=!0;document.documentElement.style.setProperty("--k",dl.has("noauto")?1:Su());if(!dl.has("noauto")){let g=function(y=!0){u.hidden=!0,d.hidden=!1,f.hidden=!0,e.hidden=!1;let w=d.firstElementChild;w.classList.remove("arrive"),y&&(w.offsetWidth,w.classList.add("arrive"))};addEventListener("resize",()=>{window.__gameOn||document.documentElement.style.setProperty("--k",Su())});let n=new Audio("./xmas/bgm.mp3");n.preload="auto";let t=fn("player"),e=fn("play"),s=0,o=!1,i=()=>{if(!o)return;let y=n.paused?(performance.now()-s)/1e3:n.currentTime;if(window.__film(Math.min(y,xu-.05)),y>=xu-.05){o=!1,e.querySelector("b").textContent="\uB2E4\uC2DC \uBCF4\uAE30",g(!1),t.classList.remove("hidden");return}requestAnimationFrame(i)};e.addEventListener("click",()=>{t.classList.add("hidden"),n.loop=!1,n.currentTime=0,n.play().catch(()=>{}),s=performance.now(),o=!0,requestAnimationFrame(i)});let r=()=>{o=!1,t.classList.add("hidden"),Oi.classList.add("hidden"),bu.style.opacity=0,U1({renderer:mo,camera:Hn,scene:Ae,room:Vi,me:Di,guestIn:Fr,santas:ai,santaK:$1,T:Cn,solids:ah,HOARD:_u,stairY:lh,home:vn,questLine:fl,ring:Fi,beacon:ml,walk:to,cum:ps,S_RING:eo,S_DOOR:nh,RING:[hi,fi],pointAt:Ui,snowPts:Or,glow:Au,glowSmall:ul,fill:Cu,drawMini:Q1,project:Tu,lbl:zu,sayEl:Nr,hud:om,intro:Ur,endcard:Oi,questEl:vu,qDist:nm,whereEl:sm,promptEl:wu,fade:bu,miniWrap:tm,clockT:em,toastEl:Pu,setStage:wy,bgm:n})},a=fn("gate"),l=fn("prologue"),c=fn("story"),h=fn("next"),f=fn("skip"),d=fn("title-reveal"),u=l.querySelector(".story-frame"),p=[`12\uC6D4 24\uC77C,
\uD06C\uB9AC\uC2A4\uB9C8\uC2A4\uB97C \uD558\uB8E8 \uC55E\uB454 \uC5B4\uB290 \uB0A0 \uBC24.`,`\uC5F0\uD76C\uB3D9\uC758 \uC5B4\uB290 \uC9D1\uC5D0\uC11C
\uBD81\uC801\uBD81\uC801\u2026 \uC18C\uB9AC\uAC00 \uB09C\uB2E4.`,`\uB8E8\uB3CC\uD504\uB4E4\uC774 \uC791\uB2F9 \uBAA8\uC758\uB77C\uB3C4
\uD558\uACE0 \uC788\uB294 \uAC74\uAC00?`,`\uADF8\uACF3\uC5D0\uC11C\uB294 \uB300\uCCB4
\uBB34\uC2A8 \uC77C\uC774 \uBC8C\uC5B4\uC9C0\uACE0 \uC788\uB294 \uAC78\uAE4C?`],x=0,m=y=>{c.classList.remove("visible"),c.textContent=p[y],c.offsetWidth,c.classList.add("visible")};a.addEventListener("click",()=>{l.hidden=!1,a.classList.add("open"),x=0,m(0),h.focus({preventScroll:!0})}),h.addEventListener("click",()=>{d.hidden?x<p.length-1?m(++x):g():r()}),f.addEventListener("click",r),e.hidden=!0,window.__film(+(dl.get("t")||1.2)),t.classList.remove("hidden")}export{xu as DUR};
