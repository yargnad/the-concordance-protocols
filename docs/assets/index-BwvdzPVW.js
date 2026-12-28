(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qa="170",Ac=0,go=1,wc=2,Sl=1,Tl=2,Tn=3,zn=0,Bt=1,Vt=2,Rn=0,Ai=1,jr=2,_o=3,vo=4,Rc=5,Jn=100,Cc=101,Ic=102,Lc=103,Pc=104,Dc=200,Nc=201,Uc=202,Oc=203,Jr=204,Qr=205,Fc=206,Bc=207,kc=208,Hc=209,zc=210,Gc=211,Vc=212,Wc=213,Xc=214,ea=0,ta=1,na=2,Ci=3,ia=4,sa=5,ra=6,aa=7,bl=0,qc=1,Yc=2,Hn=0,Al=1,wl=2,Rl=3,Ya=4,Kc=5,Cl=6,Il=7,Ll=300,Ii=301,Li=302,oa=303,la=304,nr=306,si=1e3,ti=1001,ca=1002,hn=1003,$c=1004,_s=1005,fn=1006,fr=1007,ni=1008,In=1009,Pl=1010,Dl=1011,os=1012,Ka=1013,ri=1014,An=1015,pn=1016,$a=1017,Za=1018,Pi=1020,Nl=35902,Ul=1021,Ol=1022,cn=1023,Fl=1024,Bl=1025,wi=1026,Di=1027,kl=1028,ja=1029,Hl=1030,Ja=1031,Qa=1033,Ws=33776,Xs=33777,qs=33778,Ys=33779,ha=35840,ua=35841,da=35842,fa=35843,pa=36196,ma=37492,ga=37496,_a=37808,va=37809,xa=37810,ya=37811,Ea=37812,Ma=37813,Sa=37814,Ta=37815,ba=37816,Aa=37817,wa=37818,Ra=37819,Ca=37820,Ia=37821,Ks=36492,La=36494,Pa=36495,zl=36283,Da=36284,Na=36285,Ua=36286,Zc=3200,jc=3201,Gl=0,Jc=1,kn="",Ot="srgb",Gi="srgb-linear",ir="linear",ot="srgb",ui=7680,xo=519,Qc=512,eh=513,th=514,Vl=515,nh=516,ih=517,sh=518,rh=519,yo=35044,Eo="300 es",wn=2e3,js=2001;class Vi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pr=Math.PI/180,Oa=180/Math.PI;function cs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]).toLowerCase()}function Ft(i,e,t){return Math.max(e,Math.min(t,i))}function ah(i,e){return(i%e+e)%e}function mr(i,e,t){return(1-t)*i+t*e}function ji(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Fe{constructor(e=0,t=0){Fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(e,t,n,s,r,a,o,l,u){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],d=n[4],f=n[7],p=n[2],m=n[5],g=n[8],v=s[0],h=s[3],c=s[6],y=s[1],T=s[4],E=s[7],P=s[2],w=s[5],R=s[8];return r[0]=a*v+o*y+l*P,r[3]=a*h+o*T+l*w,r[6]=a*c+o*E+l*R,r[1]=u*v+d*y+f*P,r[4]=u*h+d*T+f*w,r[7]=u*c+d*E+f*R,r[2]=p*v+m*y+g*P,r[5]=p*h+m*T+g*w,r[8]=p*c+m*E+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],d=e[8];return t*a*d-t*o*u-n*r*d+n*o*l+s*r*u-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],d=e[8],f=d*a-o*u,p=o*l-d*r,m=u*r-a*l,g=t*f+n*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(s*u-d*n)*v,e[2]=(o*n-s*a)*v,e[3]=p*v,e[4]=(d*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*l-u*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(gr.makeScale(e,t)),this}rotate(e){return this.premultiply(gr.makeRotation(-e)),this}translate(e,t){return this.premultiply(gr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gr=new ze;function Wl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function oh(){const i=ls("canvas");return i.style.display="block",i}const Mo={};function is(i){i in Mo||(Mo[i]=!0,console.warn(i))}function lh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ch(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hh(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Qe={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(i.r=Cn(i.r),i.g=Cn(i.g),i.b=Cn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===kn?ir:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ri(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const So=[.64,.33,.3,.6,.15,.06],To=[.2126,.7152,.0722],bo=[.3127,.329],Ao=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wo=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qe.define({[Gi]:{primaries:So,whitePoint:bo,transfer:ir,toXYZ:Ao,fromXYZ:wo,luminanceCoefficients:To,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:So,whitePoint:bo,transfer:ot,toXYZ:Ao,fromXYZ:wo,luminanceCoefficients:To,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});let di;class uh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{di===void 0&&(di=ls("canvas")),di.width=e.width,di.height=e.height;const n=di.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=di}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ls("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cn(t[n]/255)*255):t[n]=Cn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dh=0;class Xl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_r(s[a].image)):r.push(_r(s[a]))}else r=_r(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function _r(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fh=0;class Pt extends Vi{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=ti,s=ti,r=fn,a=ni,o=cn,l=In,u=Pt.DEFAULT_ANISOTROPY,d=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=cs(),this.name="",this.source=new Xl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Ll;Pt.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,n=0,s=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,u=l[0],d=l[4],f=l[8],p=l[1],m=l[5],g=l[9],v=l[2],h=l[6],c=l[10];if(Math.abs(d-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-h)<.01){if(Math.abs(d+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+h)<.1&&Math.abs(u+m+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(u+1)/2,E=(m+1)/2,P=(c+1)/2,w=(d+p)/4,R=(f+v)/4,L=(g+h)/4;return T>E&&T>P?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=R/n):E>P?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=L/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=L/r),this.set(n,s,r,t),this}let y=Math.sqrt((h-g)*(h-g)+(f-v)*(f-v)+(p-d)*(p-d));return Math.abs(y)<.001&&(y=1),this.x=(h-g)/y,this.y=(f-v)/y,this.z=(p-d)/y,this.w=Math.acos((u+m+c-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ph extends Vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Xl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qt extends ph{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ql extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mh extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],d=n[s+2],f=n[s+3];const p=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=d,e[t+3]=f;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(f!==v||l!==p||u!==m||d!==g){let h=1-o;const c=l*p+u*m+d*g+f*v,y=c>=0?1:-1,T=1-c*c;if(T>Number.EPSILON){const P=Math.sqrt(T),w=Math.atan2(P,c*y);h=Math.sin(h*w)/P,o=Math.sin(o*w)/P}const E=o*y;if(l=l*h+p*E,u=u*h+m*E,d=d*h+g*E,f=f*h+v*E,h===1-o){const P=1/Math.sqrt(l*l+u*u+d*d+f*f);l*=P,u*=P,d*=P,f*=P}}e[t]=l,e[t+1]=u,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],u=n[s+2],d=n[s+3],f=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+d*f+l*m-u*p,e[t+1]=l*g+d*p+u*f-o*m,e[t+2]=u*g+d*m+o*p-l*f,e[t+3]=d*g-o*f-l*p-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),d=o(s/2),f=o(r/2),p=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*d*f+u*m*g,this._y=u*m*f-p*d*g,this._z=u*d*g+p*m*f,this._w=u*d*f-p*m*g;break;case"YXZ":this._x=p*d*f+u*m*g,this._y=u*m*f-p*d*g,this._z=u*d*g-p*m*f,this._w=u*d*f+p*m*g;break;case"ZXY":this._x=p*d*f-u*m*g,this._y=u*m*f+p*d*g,this._z=u*d*g+p*m*f,this._w=u*d*f-p*m*g;break;case"ZYX":this._x=p*d*f-u*m*g,this._y=u*m*f+p*d*g,this._z=u*d*g-p*m*f,this._w=u*d*f+p*m*g;break;case"YZX":this._x=p*d*f+u*m*g,this._y=u*m*f+p*d*g,this._z=u*d*g-p*m*f,this._w=u*d*f-p*m*g;break;case"XZY":this._x=p*d*f-u*m*g,this._y=u*m*f-p*d*g,this._z=u*d*g+p*m*f,this._w=u*d*f+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],d=t[6],f=t[10],p=n+o+f;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(d-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+d)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,d=t._w;return this._x=n*d+a*o+s*u-r*l,this._y=s*d+a*l+r*o-n*u,this._z=r*d+a*u+n*l-s*o,this._w=a*d-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const u=Math.sqrt(l),d=Math.atan2(u,o),f=Math.sin((1-t)*d)/u,p=Math.sin(t*d)/u;return this._w=a*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ro.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ro.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),d=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*u+a*f-o*d,this.y=n+l*d+o*u-r*f,this.z=s+l*f+r*d-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vr.copy(this).projectOnVector(e),this.sub(vr)}reflect(e){return this.sub(vr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vr=new I,Ro=new hs;class us{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(e.matrixWorld),this.expandByPoint(sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vs.copy(n.boundingBox)),vs.applyMatrix4(e.matrixWorld),this.union(vs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sn),sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ji),xs.subVectors(this.max,Ji),fi.subVectors(e.a,Ji),pi.subVectors(e.b,Ji),mi.subVectors(e.c,Ji),Pn.subVectors(pi,fi),Dn.subVectors(mi,pi),Vn.subVectors(fi,mi);let t=[0,-Pn.z,Pn.y,0,-Dn.z,Dn.y,0,-Vn.z,Vn.y,Pn.z,0,-Pn.x,Dn.z,0,-Dn.x,Vn.z,0,-Vn.x,-Pn.y,Pn.x,0,-Dn.y,Dn.x,0,-Vn.y,Vn.x,0];return!xr(t,fi,pi,mi,xs)||(t=[1,0,0,0,1,0,0,0,1],!xr(t,fi,pi,mi,xs))?!1:(ys.crossVectors(Pn,Dn),t=[ys.x,ys.y,ys.z],xr(t,fi,pi,mi,xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xn=[new I,new I,new I,new I,new I,new I,new I,new I],sn=new I,vs=new us,fi=new I,pi=new I,mi=new I,Pn=new I,Dn=new I,Vn=new I,Ji=new I,xs=new I,ys=new I,Wn=new I;function xr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wn.fromArray(i,r);const o=s.x*Math.abs(Wn.x)+s.y*Math.abs(Wn.y)+s.z*Math.abs(Wn.z),l=e.dot(Wn),u=t.dot(Wn),d=n.dot(Wn);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>o)return!1}return!0}const gh=new us,Qi=new I,yr=new I;class sr{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):gh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qi.subVectors(e,this.center);const t=Qi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qi.copy(e.center).add(yr)),this.expandByPoint(Qi.copy(e.center).sub(yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yn=new I,Er=new I,Es=new I,Nn=new I,Mr=new I,Ms=new I,Sr=new I;class Yl{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yn.copy(this.origin).addScaledVector(this.direction,t),yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Er.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(Er);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Es),o=Nn.dot(this.direction),l=-Nn.dot(Es),u=Nn.lengthSq(),d=Math.abs(1-a*a);let f,p,m,g;if(d>0)if(f=a*l-o,p=a*o-l,g=r*d,f>=0)if(p>=-g)if(p<=g){const v=1/d;f*=v,p*=v,m=f*(f+a*p+2*o)+p*(a*f+p+2*l)+u}else p=r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+u;else p=-r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+u;else p<=-g?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+u):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+u):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+u);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Er).addScaledVector(Es,p),m}intersectSphere(e,t){yn.subVectors(e.center,this.origin);const n=yn.dot(this.direction),s=yn.dot(yn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const u=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;return u>=0?(n=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(n=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),d>=0?(r=(e.min.y-p.y)*d,a=(e.max.y-p.y)*d):(r=(e.max.y-p.y)*d,a=(e.min.y-p.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yn)!==null}intersectTriangle(e,t,n,s,r){Mr.subVectors(t,e),Ms.subVectors(n,e),Sr.crossVectors(Mr,Ms);let a=this.direction.dot(Sr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Nn.subVectors(this.origin,e);const l=o*this.direction.dot(Ms.crossVectors(Nn,Ms));if(l<0)return null;const u=o*this.direction.dot(Mr.cross(Nn));if(u<0||l+u>a)return null;const d=-o*Nn.dot(Sr);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,n,s,r,a,o,l,u,d,f,p,m,g,v,h){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,d,f,p,m,g,v,h)}set(e,t,n,s,r,a,o,l,u,d,f,p,m,g,v,h){const c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=s,c[1]=r,c[5]=a,c[9]=o,c[13]=l,c[2]=u,c[6]=d,c[10]=f,c[14]=p,c[3]=m,c[7]=g,c[11]=v,c[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/gi.setFromMatrixColumn(e,0).length(),r=1/gi.setFromMatrixColumn(e,1).length(),a=1/gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const p=a*d,m=a*f,g=o*d,v=o*f;t[0]=l*d,t[4]=-l*f,t[8]=u,t[1]=m+g*u,t[5]=p-v*u,t[9]=-o*l,t[2]=v-p*u,t[6]=g+m*u,t[10]=a*l}else if(e.order==="YXZ"){const p=l*d,m=l*f,g=u*d,v=u*f;t[0]=p+v*o,t[4]=g*o-m,t[8]=a*u,t[1]=a*f,t[5]=a*d,t[9]=-o,t[2]=m*o-g,t[6]=v+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*d,m=l*f,g=u*d,v=u*f;t[0]=p-v*o,t[4]=-a*f,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*d,t[9]=v-p*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*d,m=a*f,g=o*d,v=o*f;t[0]=l*d,t[4]=g*u-m,t[8]=p*u+v,t[1]=l*f,t[5]=v*u+p,t[9]=m*u-g,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,m=a*u,g=o*l,v=o*u;t[0]=l*d,t[4]=v-p*f,t[8]=g*f+m,t[1]=f,t[5]=a*d,t[9]=-o*d,t[2]=-u*d,t[6]=m*f+g,t[10]=p-v*f}else if(e.order==="XZY"){const p=a*l,m=a*u,g=o*l,v=o*u;t[0]=l*d,t[4]=-f,t[8]=u*d,t[1]=p*f+v,t[5]=a*d,t[9]=m*f-g,t[2]=g*f-m,t[6]=o*d,t[10]=v*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_h,e,vh)}lookAt(e,t,n){const s=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Un.crossVectors(n,Xt),Un.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Un.crossVectors(n,Xt)),Un.normalize(),Ss.crossVectors(Xt,Un),s[0]=Un.x,s[4]=Ss.x,s[8]=Xt.x,s[1]=Un.y,s[5]=Ss.y,s[9]=Xt.y,s[2]=Un.z,s[6]=Ss.z,s[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],d=n[1],f=n[5],p=n[9],m=n[13],g=n[2],v=n[6],h=n[10],c=n[14],y=n[3],T=n[7],E=n[11],P=n[15],w=s[0],R=s[4],L=s[8],S=s[12],x=s[1],C=s[5],V=s[9],H=s[13],B=s[2],G=s[6],X=s[10],$=s[14],k=s[3],se=s[7],he=s[11],ee=s[15];return r[0]=a*w+o*x+l*B+u*k,r[4]=a*R+o*C+l*G+u*se,r[8]=a*L+o*V+l*X+u*he,r[12]=a*S+o*H+l*$+u*ee,r[1]=d*w+f*x+p*B+m*k,r[5]=d*R+f*C+p*G+m*se,r[9]=d*L+f*V+p*X+m*he,r[13]=d*S+f*H+p*$+m*ee,r[2]=g*w+v*x+h*B+c*k,r[6]=g*R+v*C+h*G+c*se,r[10]=g*L+v*V+h*X+c*he,r[14]=g*S+v*H+h*$+c*ee,r[3]=y*w+T*x+E*B+P*k,r[7]=y*R+T*C+E*G+P*se,r[11]=y*L+T*V+E*X+P*he,r[15]=y*S+T*H+E*$+P*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],d=e[2],f=e[6],p=e[10],m=e[14],g=e[3],v=e[7],h=e[11],c=e[15];return g*(+r*l*f-s*u*f-r*o*p+n*u*p+s*o*m-n*l*m)+v*(+t*l*m-t*u*p+r*a*p-s*a*m+s*u*d-r*l*d)+h*(+t*u*f-t*o*m-r*a*f+n*a*m+r*o*d-n*u*d)+c*(-s*o*d-t*l*f+t*o*p+s*a*f-n*a*p+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],d=e[8],f=e[9],p=e[10],m=e[11],g=e[12],v=e[13],h=e[14],c=e[15],y=f*h*u-v*p*u+v*l*m-o*h*m-f*l*c+o*p*c,T=g*p*u-d*h*u-g*l*m+a*h*m+d*l*c-a*p*c,E=d*v*u-g*f*u+g*o*m-a*v*m-d*o*c+a*f*c,P=g*f*l-d*v*l-g*o*p+a*v*p+d*o*h-a*f*h,w=t*y+n*T+s*E+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=y*R,e[1]=(v*p*r-f*h*r-v*s*m+n*h*m+f*s*c-n*p*c)*R,e[2]=(o*h*r-v*l*r+v*s*u-n*h*u-o*s*c+n*l*c)*R,e[3]=(f*l*r-o*p*r-f*s*u+n*p*u+o*s*m-n*l*m)*R,e[4]=T*R,e[5]=(d*h*r-g*p*r+g*s*m-t*h*m-d*s*c+t*p*c)*R,e[6]=(g*l*r-a*h*r-g*s*u+t*h*u+a*s*c-t*l*c)*R,e[7]=(a*p*r-d*l*r+d*s*u-t*p*u-a*s*m+t*l*m)*R,e[8]=E*R,e[9]=(g*f*r-d*v*r-g*n*m+t*v*m+d*n*c-t*f*c)*R,e[10]=(a*v*r-g*o*r+g*n*u-t*v*u-a*n*c+t*o*c)*R,e[11]=(d*o*r-a*f*r-d*n*u+t*f*u+a*n*m-t*o*m)*R,e[12]=P*R,e[13]=(d*v*s-g*f*s+g*n*p-t*v*p-d*n*h+t*f*h)*R,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*h-t*o*h)*R,e[15]=(a*f*s-d*o*s+d*n*l-t*f*l-a*n*p+t*o*p)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,d=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,d*o+n,d*l-s*a,0,u*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,d=a+a,f=o+o,p=r*u,m=r*d,g=r*f,v=a*d,h=a*f,c=o*f,y=l*u,T=l*d,E=l*f,P=n.x,w=n.y,R=n.z;return s[0]=(1-(v+c))*P,s[1]=(m+E)*P,s[2]=(g-T)*P,s[3]=0,s[4]=(m-E)*w,s[5]=(1-(p+c))*w,s[6]=(h+y)*w,s[7]=0,s[8]=(g+T)*R,s[9]=(h-y)*R,s[10]=(1-(p+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=gi.set(s[0],s[1],s[2]).length();const a=gi.set(s[4],s[5],s[6]).length(),o=gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],rn.copy(this);const u=1/r,d=1/a,f=1/o;return rn.elements[0]*=u,rn.elements[1]*=u,rn.elements[2]*=u,rn.elements[4]*=d,rn.elements[5]*=d,rn.elements[6]*=d,rn.elements[8]*=f,rn.elements[9]*=f,rn.elements[10]*=f,t.setFromRotationMatrix(rn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=wn){const l=this.elements,u=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s);let m,g;if(o===wn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===js)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=wn){const l=this.elements,u=1/(t-e),d=1/(n-s),f=1/(a-r),p=(t+e)*u,m=(n+s)*d;let g,v;if(o===wn)g=(a+r)*f,v=-2*f;else if(o===js)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gi=new I,rn=new dt,_h=new I(0,0,0),vh=new I(1,1,1),Un=new I,Ss=new I,Xt=new I,Co=new dt,Io=new hs;class gn{constructor(e=0,t=0,n=0,s=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],d=s[9],f=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Co.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Co,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Io.setFromEuler(this),this.setFromQuaternion(Io,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Kl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xh=0;const Lo=new I,_i=new hs,En=new dt,Ts=new I,es=new I,yh=new I,Eh=new hs,Po=new I(1,0,0),Do=new I(0,1,0),No=new I(0,0,1),Uo={type:"added"},Mh={type:"removed"},vi={type:"childadded",child:null},Tr={type:"childremoved",child:null};class Mt extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new I,t=new gn,n=new hs,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new ze}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.multiply(_i),this}rotateOnWorldAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.premultiply(_i),this}rotateX(e){return this.rotateOnAxis(Po,e)}rotateY(e){return this.rotateOnAxis(Do,e)}rotateZ(e){return this.rotateOnAxis(No,e)}translateOnAxis(e,t){return Lo.copy(e).applyQuaternion(this.quaternion),this.position.add(Lo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Po,e)}translateY(e){return this.translateOnAxis(Do,e)}translateZ(e){return this.translateOnAxis(No,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ts.copy(e):Ts.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(es,Ts,this.up):En.lookAt(Ts,es,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),_i.setFromRotationMatrix(En),this.quaternion.premultiply(_i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uo),vi.child=e,this.dispatchEvent(vi),vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mh),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uo),vi.child=e,this.dispatchEvent(vi),vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,e,yh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,Eh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){const f=l[u];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),d=a(e.images),f=a(e.shapes),p=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const u in o){const d=o[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Mt.DEFAULT_UP=new I(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new I,Mn=new I,br=new I,Sn=new I,xi=new I,yi=new I,Oo=new I,Ar=new I,wr=new I,Rr=new I,Cr=new st,Ir=new st,Lr=new st;class ln{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),an.subVectors(e,t),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){an.subVectors(s,t),Mn.subVectors(n,t),br.subVectors(e,t);const a=an.dot(an),o=an.dot(Mn),l=an.dot(br),u=Mn.dot(Mn),d=Mn.dot(br),f=a*u-o*o;if(f===0)return r.set(0,0,0),null;const p=1/f,m=(u*l-o*d)*p,g=(a*d-o*l)*p;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(a,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Cr.setScalar(0),Ir.setScalar(0),Lr.setScalar(0),Cr.fromBufferAttribute(e,t),Ir.fromBufferAttribute(e,n),Lr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Cr,r.x),a.addScaledVector(Ir,r.y),a.addScaledVector(Lr,r.z),a}static isFrontFacing(e,t,n,s){return an.subVectors(n,t),Mn.subVectors(e,t),an.cross(Mn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),an.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ln.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;xi.subVectors(s,n),yi.subVectors(r,n),Ar.subVectors(e,n);const l=xi.dot(Ar),u=yi.dot(Ar);if(l<=0&&u<=0)return t.copy(n);wr.subVectors(e,s);const d=xi.dot(wr),f=yi.dot(wr);if(d>=0&&f<=d)return t.copy(s);const p=l*f-d*u;if(p<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(xi,a);Rr.subVectors(e,r);const m=xi.dot(Rr),g=yi.dot(Rr);if(g>=0&&m<=g)return t.copy(r);const v=m*u-l*g;if(v<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(n).addScaledVector(yi,o);const h=d*g-m*f;if(h<=0&&f-d>=0&&m-g>=0)return Oo.subVectors(r,s),o=(f-d)/(f-d+(m-g)),t.copy(s).addScaledVector(Oo,o);const c=1/(h+v+p);return a=v*c,o=p*c,t.copy(n).addScaledVector(xi,a).addScaledVector(yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Pr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class De{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=ah(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pr(a,r,e+1/3),this.g=Pr(a,r,e),this.b=Pr(a,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=$l[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Qe.fromWorkingColorSpace(Rt.copy(this),e),Math.round(Ft(Rt.r*255,0,255))*65536+Math.round(Ft(Rt.g*255,0,255))*256+Math.round(Ft(Rt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Rt.copy(this),t);const n=Rt.r,s=Rt.g,r=Rt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,u;const d=(o+a)/2;if(o===a)l=0,u=0;else{const f=a-o;switch(u=d<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Ot){Qe.fromWorkingColorSpace(Rt.copy(this),e);const t=Rt.r,n=Rt.g,s=Rt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(bs);const n=mr(On.h,bs.h,t),s=mr(On.s,bs.s,t),r=mr(On.l,bs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rt=new De;De.NAMES=$l;let Sh=0;class Wi extends Vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=cs(),this.name="",this.blending=Ai,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jr,this.blendDst=Qr,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jr&&(n.blendSrc=this.blendSrc),this.blendDst!==Qr&&(n.blendDst=this.blendDst),this.blendEquation!==Jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Et extends Wi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mt=new I,As=new Fe;class un{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yo,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yo&&(e.usage=this.usage),e}}class Zl extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class jl extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class pt extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Th=0;const Zt=new dt,Dr=new Mt,Ei=new I,qt=new us,ts=new us,yt=new I;class Wt extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wl(e)?jl:Zl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return Dr.lookAt(e),Dr.updateMatrix(),this.applyMatrix4(Dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ts.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(qt.min,ts.min),qt.expandByPoint(yt),yt.addVectors(qt.max,ts.max),qt.expandByPoint(yt)):(qt.expandByPoint(ts.min),qt.expandByPoint(ts.max))}qt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let u=0,d=o.count;u<d;u++)yt.fromBufferAttribute(o,u),l&&(Ei.fromBufferAttribute(e,u),yt.add(Ei)),s=Math.max(s,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;const u=new I,d=new I,f=new I,p=new Fe,m=new Fe,g=new Fe,v=new I,h=new I;function c(L,S,x){u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,S),f.fromBufferAttribute(n,x),p.fromBufferAttribute(r,L),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),d.sub(u),f.sub(u),m.sub(p),g.sub(p);const C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(C),h.copy(f).multiplyScalar(m.x).addScaledVector(d,-g.x).multiplyScalar(C),o[L].add(v),o[S].add(v),o[x].add(v),l[L].add(h),l[S].add(h),l[x].add(h))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,S=y.length;L<S;++L){const x=y[L],C=x.start,V=x.count;for(let H=C,B=C+V;H<B;H+=3)c(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const T=new I,E=new I,P=new I,w=new I;function R(L){P.fromBufferAttribute(s,L),w.copy(P);const S=o[L];T.copy(S),T.sub(P.multiplyScalar(P.dot(S))).normalize(),E.crossVectors(w,S);const C=E.dot(l[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,C)}for(let L=0,S=y.length;L<S;++L){const x=y[L],C=x.start,V=x.count;for(let H=C,B=C+V;H<B;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,u=new I,d=new I,f=new I;if(e)for(let p=0,m=e.count;p<m;p+=3){const g=e.getX(p+0),v=e.getX(p+1),h=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,h),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,h),o.add(d),l.add(d),u.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(h,u.x,u.y,u.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,l){const u=o.array,d=o.itemSize,f=o.normalized,p=new u.constructor(l.length*d);let m=0,g=0;for(let v=0,h=l.length;v<h;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*d;for(let c=0;c<d;c++)p[g++]=u[m++]}return new un(p,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],u=e(l,n);t.setAttribute(o,u)}const r=this.morphAttributes;for(const o in r){const l=[],u=r[o];for(let d=0,f=u.length;d<f;d++){const p=u[d],m=e(p,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const u=n[l];e.data.attributes[l]=u.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],d=[];for(let f=0,p=u.length;f<p;f++){const m=u[f];d.push(m.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const u in s){const d=s[u];this.setAttribute(u,d.clone(t))}const r=e.morphAttributes;for(const u in r){const d=[],f=r[u];for(let p=0,m=f.length;p<m;p++)d.push(f[p].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,d=a.length;u<d;u++){const f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fo=new dt,Xn=new Yl,ws=new sr,Bo=new I,Rs=new I,Cs=new I,Is=new I,Nr=new I,Ls=new I,ko=new I,Ps=new I;class Oe extends Mt{constructor(e=new Wt,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ls.set(0,0,0);for(let l=0,u=r.length;l<u;l++){const d=o[l],f=r[l];d!==0&&(Nr.fromBufferAttribute(f,e),a?Ls.addScaledVector(Nr,d):Ls.addScaledVector(Nr.sub(t),d))}t.add(Ls)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(r),Xn.copy(e.ray).recast(e.near),!(ws.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(ws,Bo)===null||Xn.origin.distanceToSquared(Bo)>(e.far-e.near)**2))&&(Fo.copy(r).invert(),Xn.copy(e.ray).applyMatrix4(Fo),!(n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const h=p[g],c=a[h.materialIndex],y=Math.max(h.start,m.start),T=Math.min(o.count,Math.min(h.start+h.count,m.start+m.count));for(let E=y,P=T;E<P;E+=3){const w=o.getX(E),R=o.getX(E+1),L=o.getX(E+2);s=Ds(this,c,e,n,u,d,f,w,R,L),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let h=g,c=v;h<c;h+=3){const y=o.getX(h),T=o.getX(h+1),E=o.getX(h+2);s=Ds(this,a,e,n,u,d,f,y,T,E),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const h=p[g],c=a[h.materialIndex],y=Math.max(h.start,m.start),T=Math.min(l.count,Math.min(h.start+h.count,m.start+m.count));for(let E=y,P=T;E<P;E+=3){const w=E,R=E+1,L=E+2;s=Ds(this,c,e,n,u,d,f,w,R,L),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let h=g,c=v;h<c;h+=3){const y=h,T=h+1,E=h+2;s=Ds(this,a,e,n,u,d,f,y,T,E),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}}function bh(i,e,t,n,s,r,a,o){let l;if(e.side===Bt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===zn,o),l===null)return null;Ps.copy(o),Ps.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Ps);return u<t.near||u>t.far?null:{distance:u,point:Ps.clone(),object:i}}function Ds(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,Rs),i.getVertexPosition(l,Cs),i.getVertexPosition(u,Is);const d=bh(i,e,t,n,Rs,Cs,Is,ko);if(d){const f=new I;ln.getBarycoord(ko,Rs,Cs,Is,f),s&&(d.uv=ln.getInterpolatedAttribute(s,o,l,u,f,new Fe)),r&&(d.uv1=ln.getInterpolatedAttribute(r,o,l,u,f,new Fe)),a&&(d.normal=ln.getInterpolatedAttribute(a,o,l,u,f,new I),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const p={a:o,b:l,c:u,normal:new I,materialIndex:0};ln.getNormal(Rs,Cs,Is,p.normal),d.face=p,d.barycoord=f}return d}class Tt extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],u=[],d=[],f=[];let p=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function g(v,h,c,y,T,E,P,w,R,L,S){const x=E/R,C=P/L,V=E/2,H=P/2,B=w/2,G=R+1,X=L+1;let $=0,k=0;const se=new I;for(let he=0;he<X;he++){const ee=he*C-H;for(let Me=0;Me<G;Me++){const qe=Me*x-V;se[v]=qe*y,se[h]=ee*T,se[c]=B,u.push(se.x,se.y,se.z),se[v]=0,se[h]=0,se[c]=w>0?1:-1,d.push(se.x,se.y,se.z),f.push(Me/R),f.push(1-he/L),$+=1}}for(let he=0;he<L;he++)for(let ee=0;ee<R;ee++){const Me=p+ee+G*he,qe=p+ee+G*(he+1),Y=p+(ee+1)+G*(he+1),te=p+(ee+1)+G*he;l.push(Me,qe,te),l.push(qe,Y,te),k+=6}o.addGroup(m,k,S),m+=k,p+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ni(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ut(i){const e={};for(let t=0;t<i.length;t++){const n=Ni(i[t]);for(const s in n)e[s]=n[s]}return e}function Ah(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const Ui={clone:Ni,merge:Ut};var wh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Lt extends Wi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wh,this.fragmentShader=Rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ni(e.uniforms),this.uniformsGroups=Ah(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ql extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=wn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fn=new I,Ho=new Fe,zo=new Fe;class Gt extends Ql{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z)}getViewSize(e,t){return this.getViewBounds(e,Ho,zo),t.subVectors(zo,Ho)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Mi=-90,Si=1;class Ch extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Gt(Mi,Si,e,t);s.layers=this.layers,this.add(s);const r=new Gt(Mi,Si,e,t);r.layers=this.layers,this.add(r);const a=new Gt(Mi,Si,e,t);a.layers=this.layers,this.add(a);const o=new Gt(Mi,Si,e,t);o.layers=this.layers,this.add(o);const l=new Gt(Mi,Si,e,t);l.layers=this.layers,this.add(l);const u=new Gt(Mi,Si,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const u of t)this.remove(u);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,u,d]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(f,p,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ec extends Pt{constructor(e,t,n,s,r,a,o,l,u,d){e=e!==void 0?e:[],t=t!==void 0?t:Ii,super(e,t,n,s,r,a,o,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ih extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ec(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tt(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Rn});r.uniforms.tEquirect.value=t;const a=new Oe(s,r),o=t.minFilter;return t.minFilter===ni&&(t.minFilter=fn),new Ch(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Ur=new I,Lh=new I,Ph=new ze;class Bn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ur.subVectors(n,t).cross(Lh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ur),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ph.getNormalMatrix(e),s=this.coplanarPoint(Ur).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qn=new sr,Ns=new I;class eo{constructor(e=new Bn,t=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],d=s[5],f=s[6],p=s[7],m=s[8],g=s[9],v=s[10],h=s[11],c=s[12],y=s[13],T=s[14],E=s[15];if(n[0].setComponents(l-r,p-u,h-m,E-c).normalize(),n[1].setComponents(l+r,p+u,h+m,E+c).normalize(),n[2].setComponents(l+a,p+d,h+g,E+y).normalize(),n[3].setComponents(l-a,p-d,h-g,E-y).normalize(),n[4].setComponents(l-o,p-f,h-v,E-T).normalize(),t===wn)n[5].setComponents(l+o,p+f,h+v,E+T).normalize();else if(t===js)n[5].setComponents(o,f,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(e){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ns.x=s.normal.x>0?e.max.x:e.min.x,Ns.y=s.normal.y>0?e.max.y:e.min.y,Ns.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Dh(i){const e=new WeakMap;function t(o,l){const u=o.array,d=o.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,d),o.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,u){const d=l.array,f=l.updateRanges;if(i.bindBuffer(u,o),f.length===0)i.bufferSubData(u,0,d);else{f.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<f.length;m++){const g=f[p],v=f[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,f[p]=v)}f.length=p+1;for(let m=0,g=f.length;m<g;m++){const v=f[m];i.bufferSubData(u,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}class Oi extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,d=l+1,f=e/o,p=t/l,m=[],g=[],v=[],h=[];for(let c=0;c<d;c++){const y=c*p-a;for(let T=0;T<u;T++){const E=T*f-r;g.push(E,-y,0),v.push(0,0,1),h.push(T/o),h.push(1-c/l)}}for(let c=0;c<l;c++)for(let y=0;y<o;y++){const T=y+u*c,E=y+u*(c+1),P=y+1+u*(c+1),w=y+1+u*c;m.push(T,E,w),m.push(E,P,w)}this.setIndex(m),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.width,e.height,e.widthSegments,e.heightSegments)}}var Nh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uh=`#ifdef USE_ALPHAHASH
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
#endif`,Oh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hh=`#ifdef USE_AOMAP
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
#endif`,zh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gh=`#ifdef USE_BATCHING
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
#endif`,Vh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yh=`#ifdef USE_IRIDESCENCE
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
#endif`,Kh=`#ifdef USE_BUMPMAP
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
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,iu=`#define PI 3.141592653589793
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
} // validated`,su=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ru=`vec3 transformedNormal = objectNormal;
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
#endif`,au=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ou=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",uu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,du=`#ifdef USE_ENVMAP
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
#endif`,fu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pu=`#ifdef USE_ENVMAP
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
#endif`,mu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gu=`#ifdef USE_ENVMAP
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
#endif`,_u=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eu=`#ifdef USE_GRADIENTMAP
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
}`,Mu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Su=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bu=`uniform bool receiveShadow;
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
#endif`,Au=`#ifdef USE_ENVMAP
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
#endif`,wu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lu=`PhysicalMaterial material;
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
#endif`,Pu=`struct PhysicalMaterial {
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
}`,Du=`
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
#endif`,Nu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ou=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ku=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vu=`#if defined( USE_POINTS_UV )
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
#endif`,Wu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ku=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$u=`#ifdef USE_MORPHTARGETS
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
#endif`,Zu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ju=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ju=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,td=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nd=`#ifdef USE_NORMALMAP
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
#endif`,id=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ad=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,od=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ld=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ud=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,md=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_d=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vd=`float getShadowMask() {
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
}`,xd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yd=`#ifdef USE_SKINNING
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
#endif`,Ed=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Md=`#ifdef USE_SKINNING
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
#endif`,Sd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Td=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ad=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wd=`#ifdef USE_TRANSMISSION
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
#endif`,Rd=`#ifdef USE_TRANSMISSION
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
#endif`,Cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Id=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nd=`uniform sampler2D t2D;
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
}`,Ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Od=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kd=`#include <common>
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
}`,Hd=`#if DEPTH_PACKING == 3200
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
}`,zd=`#define DISTANCE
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
}`,Gd=`#define DISTANCE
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
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xd=`uniform float scale;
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
}`,qd=`uniform vec3 diffuse;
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
}`,Yd=`#include <common>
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
}`,Kd=`uniform vec3 diffuse;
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
}`,$d=`#define LAMBERT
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
}`,Zd=`#define LAMBERT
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
}`,jd=`#define MATCAP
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
}`,Jd=`#define MATCAP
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
}`,Qd=`#define NORMAL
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
}`,ef=`#define NORMAL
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
}`,tf=`#define PHONG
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
}`,nf=`#define PHONG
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
}`,sf=`#define STANDARD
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
}`,rf=`#define STANDARD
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
}`,af=`#define TOON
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
}`,of=`#define TOON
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
}`,lf=`uniform float size;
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
}`,cf=`uniform vec3 diffuse;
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
}`,hf=`#include <common>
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
}`,uf=`uniform vec3 color;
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
}`,df=`uniform float rotation;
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
}`,ff=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Nh,alphahash_pars_fragment:Uh,alphamap_fragment:Oh,alphamap_pars_fragment:Fh,alphatest_fragment:Bh,alphatest_pars_fragment:kh,aomap_fragment:Hh,aomap_pars_fragment:zh,batching_pars_vertex:Gh,batching_vertex:Vh,begin_vertex:Wh,beginnormal_vertex:Xh,bsdfs:qh,iridescence_fragment:Yh,bumpmap_pars_fragment:Kh,clipping_planes_fragment:$h,clipping_planes_pars_fragment:Zh,clipping_planes_pars_vertex:jh,clipping_planes_vertex:Jh,color_fragment:Qh,color_pars_fragment:eu,color_pars_vertex:tu,color_vertex:nu,common:iu,cube_uv_reflection_fragment:su,defaultnormal_vertex:ru,displacementmap_pars_vertex:au,displacementmap_vertex:ou,emissivemap_fragment:lu,emissivemap_pars_fragment:cu,colorspace_fragment:hu,colorspace_pars_fragment:uu,envmap_fragment:du,envmap_common_pars_fragment:fu,envmap_pars_fragment:pu,envmap_pars_vertex:mu,envmap_physical_pars_fragment:Au,envmap_vertex:gu,fog_vertex:_u,fog_pars_vertex:vu,fog_fragment:xu,fog_pars_fragment:yu,gradientmap_pars_fragment:Eu,lightmap_pars_fragment:Mu,lights_lambert_fragment:Su,lights_lambert_pars_fragment:Tu,lights_pars_begin:bu,lights_toon_fragment:wu,lights_toon_pars_fragment:Ru,lights_phong_fragment:Cu,lights_phong_pars_fragment:Iu,lights_physical_fragment:Lu,lights_physical_pars_fragment:Pu,lights_fragment_begin:Du,lights_fragment_maps:Nu,lights_fragment_end:Uu,logdepthbuf_fragment:Ou,logdepthbuf_pars_fragment:Fu,logdepthbuf_pars_vertex:Bu,logdepthbuf_vertex:ku,map_fragment:Hu,map_pars_fragment:zu,map_particle_fragment:Gu,map_particle_pars_fragment:Vu,metalnessmap_fragment:Wu,metalnessmap_pars_fragment:Xu,morphinstance_vertex:qu,morphcolor_vertex:Yu,morphnormal_vertex:Ku,morphtarget_pars_vertex:$u,morphtarget_vertex:Zu,normal_fragment_begin:ju,normal_fragment_maps:Ju,normal_pars_fragment:Qu,normal_pars_vertex:ed,normal_vertex:td,normalmap_pars_fragment:nd,clearcoat_normal_fragment_begin:id,clearcoat_normal_fragment_maps:sd,clearcoat_pars_fragment:rd,iridescence_pars_fragment:ad,opaque_fragment:od,packing:ld,premultiplied_alpha_fragment:cd,project_vertex:hd,dithering_fragment:ud,dithering_pars_fragment:dd,roughnessmap_fragment:fd,roughnessmap_pars_fragment:pd,shadowmap_pars_fragment:md,shadowmap_pars_vertex:gd,shadowmap_vertex:_d,shadowmask_pars_fragment:vd,skinbase_vertex:xd,skinning_pars_vertex:yd,skinning_vertex:Ed,skinnormal_vertex:Md,specularmap_fragment:Sd,specularmap_pars_fragment:Td,tonemapping_fragment:bd,tonemapping_pars_fragment:Ad,transmission_fragment:wd,transmission_pars_fragment:Rd,uv_pars_fragment:Cd,uv_pars_vertex:Id,uv_vertex:Ld,worldpos_vertex:Pd,background_vert:Dd,background_frag:Nd,backgroundCube_vert:Ud,backgroundCube_frag:Od,cube_vert:Fd,cube_frag:Bd,depth_vert:kd,depth_frag:Hd,distanceRGBA_vert:zd,distanceRGBA_frag:Gd,equirect_vert:Vd,equirect_frag:Wd,linedashed_vert:Xd,linedashed_frag:qd,meshbasic_vert:Yd,meshbasic_frag:Kd,meshlambert_vert:$d,meshlambert_frag:Zd,meshmatcap_vert:jd,meshmatcap_frag:Jd,meshnormal_vert:Qd,meshnormal_frag:ef,meshphong_vert:tf,meshphong_frag:nf,meshphysical_vert:sf,meshphysical_frag:rf,meshtoon_vert:af,meshtoon_frag:of,points_vert:lf,points_frag:cf,shadow_vert:hf,shadow_frag:uf,sprite_vert:df,sprite_frag:ff},ae={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},dn={basic:{uniforms:Ut([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Ut([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new De(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Ut([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Ut([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Ut([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new De(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Ut([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Ut([ae.points,ae.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Ut([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Ut([ae.common,ae.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Ut([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Ut([ae.sprite,ae.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Ut([ae.common,ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Ut([ae.lights,ae.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};dn.physical={uniforms:Ut([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Us={r:0,b:0,g:0},Yn=new gn,pf=new dt;function mf(i,e,t,n,s,r,a){const o=new De(0);let l=r===!0?0:1,u,d,f=null,p=0,m=null;function g(y){let T=y.isScene===!0?y.background:null;return T&&T.isTexture&&(T=(y.backgroundBlurriness>0?t:e).get(T)),T}function v(y){let T=!1;const E=g(y);E===null?c(o,l):E&&E.isColor&&(c(E,1),T=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(y,T){const E=g(T);E&&(E.isCubeTexture||E.mapping===nr)?(d===void 0&&(d=new Oe(new Tt(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:Ni(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(P,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Yn.copy(T.backgroundRotation),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),d.material.uniforms.envMap.value=E,d.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(pf.makeRotationFromEuler(Yn)),d.material.toneMapped=Qe.getTransfer(E.colorSpace)!==ot,(f!==E||p!==E.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,f=E,p=E.version,m=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):E&&E.isTexture&&(u===void 0&&(u=new Oe(new Oi(2,2),new Lt({name:"BackgroundMaterial",uniforms:Ni(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=E,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.toneMapped=Qe.getTransfer(E.colorSpace)!==ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),u.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||p!==E.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=E,p=E.version,m=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function c(y,T){y.getRGB(Us,Jl(i)),n.buffers.color.setClear(Us.r,Us.g,Us.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),l=T,c(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,c(o,l)},render:v,addToRenderList:h}}function gf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,a=!1;function o(x,C,V,H,B){let G=!1;const X=f(H,V,C);r!==X&&(r=X,u(r.object)),G=m(x,H,V,B),G&&g(x,H,V,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,E(x,C,V,H),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function u(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function f(x,C,V){const H=V.wireframe===!0;let B=n[x.id];B===void 0&&(B={},n[x.id]=B);let G=B[C.id];G===void 0&&(G={},B[C.id]=G);let X=G[H];return X===void 0&&(X=p(l()),G[H]=X),X}function p(x){const C=[],V=[],H=[];for(let B=0;B<t;B++)C[B]=0,V[B]=0,H[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:V,attributeDivisors:H,object:x,attributes:{},index:null}}function m(x,C,V,H){const B=r.attributes,G=C.attributes;let X=0;const $=V.getAttributes();for(const k in $)if($[k].location>=0){const he=B[k];let ee=G[k];if(ee===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(ee=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(ee=x.instanceColor)),he===void 0||he.attribute!==ee||ee&&he.data!==ee.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(x,C,V,H){const B={},G=C.attributes;let X=0;const $=V.getAttributes();for(const k in $)if($[k].location>=0){let he=G[k];he===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(he=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(he=x.instanceColor));const ee={};ee.attribute=he,he&&he.data&&(ee.data=he.data),B[k]=ee,X++}r.attributes=B,r.attributesNum=X,r.index=H}function v(){const x=r.newAttributes;for(let C=0,V=x.length;C<V;C++)x[C]=0}function h(x){c(x,0)}function c(x,C){const V=r.newAttributes,H=r.enabledAttributes,B=r.attributeDivisors;V[x]=1,H[x]===0&&(i.enableVertexAttribArray(x),H[x]=1),B[x]!==C&&(i.vertexAttribDivisor(x,C),B[x]=C)}function y(){const x=r.newAttributes,C=r.enabledAttributes;for(let V=0,H=C.length;V<H;V++)C[V]!==x[V]&&(i.disableVertexAttribArray(V),C[V]=0)}function T(x,C,V,H,B,G,X){X===!0?i.vertexAttribIPointer(x,C,V,B,G):i.vertexAttribPointer(x,C,V,H,B,G)}function E(x,C,V,H){v();const B=H.attributes,G=V.getAttributes(),X=C.defaultAttributeValues;for(const $ in G){const k=G[$];if(k.location>=0){let se=B[$];if(se===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(se=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(se=x.instanceColor)),se!==void 0){const he=se.normalized,ee=se.itemSize,Me=e.get(se);if(Me===void 0)continue;const qe=Me.buffer,Y=Me.type,te=Me.bytesPerElement,_e=Y===i.INT||Y===i.UNSIGNED_INT||se.gpuType===Ka;if(se.isInterleavedBufferAttribute){const re=se.data,Ae=re.stride,Ie=se.offset;if(re.isInstancedInterleavedBuffer){for(let Be=0;Be<k.locationSize;Be++)c(k.location+Be,re.meshPerAttribute);x.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Be=0;Be<k.locationSize;Be++)h(k.location+Be);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let Be=0;Be<k.locationSize;Be++)T(k.location+Be,ee/k.locationSize,Y,he,Ae*te,(Ie+ee/k.locationSize*Be)*te,_e)}else{if(se.isInstancedBufferAttribute){for(let re=0;re<k.locationSize;re++)c(k.location+re,se.meshPerAttribute);x.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let re=0;re<k.locationSize;re++)h(k.location+re);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let re=0;re<k.locationSize;re++)T(k.location+re,ee/k.locationSize,Y,he,ee*te,ee/k.locationSize*re*te,_e)}}else if(X!==void 0){const he=X[$];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(k.location,he);break;case 3:i.vertexAttrib3fv(k.location,he);break;case 4:i.vertexAttrib4fv(k.location,he);break;default:i.vertexAttrib1fv(k.location,he)}}}}y()}function P(){L();for(const x in n){const C=n[x];for(const V in C){const H=C[V];for(const B in H)d(H[B].object),delete H[B];delete C[V]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const C=n[x.id];for(const V in C){const H=C[V];for(const B in H)d(H[B].object),delete H[B];delete C[V]}delete n[x.id]}function R(x){for(const C in n){const V=n[C];if(V[x.id]===void 0)continue;const H=V[x.id];for(const B in H)d(H[B].object),delete H[B];delete V[x.id]}}function L(){S(),a=!0,r!==s&&(r=s,u(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:h,disableUnusedAttributes:y}}function _f(i,e,t){let n;function s(u){n=u}function r(u,d){i.drawArrays(n,u,d),t.update(d,n,1)}function a(u,d,f){f!==0&&(i.drawArraysInstanced(n,u,d,f),t.update(d,n,f))}function o(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,f);let m=0;for(let g=0;g<f;g++)m+=d[g];t.update(m,n,1)}function l(u,d,f,p){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)a(u[g],d[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(n,u,0,d,0,p,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v]*p[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function vf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==In&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==An&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const d=l(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:h,maxAttributes:c,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:E,vertexTextures:P,maxSamples:w}}function xf(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Bn,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=d(f,p,0)},this.setState=function(f,p,m){const g=f.clippingPlanes,v=f.clipIntersection,h=f.clipShadows,c=i.get(f);if(!s||g===null||g.length===0||r&&!h)r?d(null):u();else{const y=r?0:n,T=y*4;let E=c.clippingState||null;l.value=E,E=d(g,p,T,m);for(let P=0;P!==T;++P)E[P]=t[P];c.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,p,m,g){const v=f!==null?f.length:0;let h=null;if(v!==0){if(h=l.value,g!==!0||h===null){const c=m+v*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(h===null||h.length<c)&&(h=new Float32Array(c));for(let T=0,E=m;T!==v;++T,E+=4)a.copy(f[T]).applyMatrix4(y,o),a.normal.toArray(h,E),h[E+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,h}}function yf(i){let e=new WeakMap;function t(a,o){return o===oa?a.mapping=Ii:o===la&&(a.mapping=Li),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===oa||o===la)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const u=new Ih(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class to extends Ql{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const bi=4,Go=[.125,.215,.35,.446,.526,.582],Qn=20,Or=new to,Vo=new De;let Fr=null,Br=0,kr=0,Hr=!1;const Zn=(1+Math.sqrt(5))/2,Ti=1/Zn,Wo=[new I(-Zn,Ti,0),new I(Zn,Ti,0),new I(-Ti,0,Zn),new I(Ti,0,Zn),new I(0,Zn,-Ti),new I(0,Zn,Ti),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Fa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Fr=this._renderer.getRenderTarget(),Br=this._renderer.getActiveCubeFace(),kr=this._renderer.getActiveMipmapLevel(),Hr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fr,Br,kr),this._renderer.xr.enabled=Hr,e.scissorTest=!1,Os(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ii||e.mapping===Li?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fr=this._renderer.getRenderTarget(),Br=this._renderer.getActiveCubeFace(),kr=this._renderer.getActiveMipmapLevel(),Hr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:pn,format:cn,colorSpace:Gi,depthBuffer:!1},s=Xo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xo(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ef(r)),this._blurMaterial=Mf(r,e,t)}return s}_compileMaterial(e){const t=new Oe(this._lodPlanes[0],e);this._renderer.compile(t,Or)}_sceneToCubeUV(e,t,n,s){const o=new Gt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Vo),d.toneMapping=Hn,d.autoClear=!1;const m=new Et({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new Oe(new Tt,m);let v=!1;const h=e.background;h?h.isColor&&(m.color.copy(h),e.background=null,v=!0):(m.color.copy(Vo),v=!0);for(let c=0;c<6;c++){const y=c%3;y===0?(o.up.set(0,l[c],0),o.lookAt(u[c],0,0)):y===1?(o.up.set(0,0,l[c]),o.lookAt(0,u[c],0)):(o.up.set(0,l[c],0),o.lookAt(0,0,u[c]));const T=this._cubeSize;Os(s,y*T,c>2?T:0,T,T),d.setRenderTarget(s),v&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=h}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ii||e.mapping===Li;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qo());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Os(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Or)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wo[(s-r-1)%Wo.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new Oe(this._lodPlanes[s],u),p=u.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Qn-1),v=r/g,h=isFinite(r)?1+Math.floor(d*v):Qn;h>Qn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Qn}`);const c=[];let y=0;for(let R=0;R<Qn;++R){const L=R/v,S=Math.exp(-L*L/2);c.push(S),R===0?y+=S:R<h&&(y+=2*S)}for(let R=0;R<c.length;R++)c[R]=c[R]/y;p.envMap.value=e.texture,p.samples.value=h,p.weights.value=c,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:T}=this;p.dTheta.value=g,p.mipInt.value=T-n;const E=this._sizeLods[s],P=3*E*(s>T-bi?s-T+bi:0),w=4*(this._cubeSize-E);Os(t,P,w,3*E,2*E),l.setRenderTarget(t),l.render(f,Or)}}function Ef(i){const e=[],t=[],n=[];let s=i;const r=i-bi+1+Go.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-bi?l=Go[a-i+bi-1]:a===0&&(l=0),n.push(l);const u=1/(o-2),d=-u,f=1+u,p=[d,d,f,d,f,f,d,d,f,f,d,f],m=6,g=6,v=3,h=2,c=1,y=new Float32Array(v*g*m),T=new Float32Array(h*g*m),E=new Float32Array(c*g*m);for(let w=0;w<m;w++){const R=w%3*2/3-1,L=w>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(S,v*g*w),T.set(p,h*g*w);const x=[w,w,w,w,w,w];E.set(x,c*g*w)}const P=new Wt;P.setAttribute("position",new un(y,v)),P.setAttribute("uv",new un(T,h)),P.setAttribute("faceIndex",new un(E,c)),e.push(P),s>bi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xo(i,e,t){const n=new Qt(i,e,t);return n.texture.mapping=nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Os(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Mf(i,e,t){const n=new Float32Array(Qn),s=new I(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:Qn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:no(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function qo(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:no(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Yo(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:no(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function no(){return`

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
	`}function Sf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,u=l===oa||l===la,d=l===Ii||l===Li;if(u||d){let f=e.get(o);const p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Fa(i)),f=u?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return u&&m&&m.height>0||d&&m&&s(m)?(t===null&&(t=new Fa(i)),f=u?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const u=6;for(let d=0;d<u;d++)o[d]!==void 0&&l++;return l===u}function r(o){const l=o.target;l.removeEventListener("dispose",r);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Tf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&is("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bf(i,e,t,n){const s={},r=new WeakMap;function a(f){const p=f.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);for(const g in p.morphAttributes){const v=p.morphAttributes[g];for(let h=0,c=v.length;h<c;h++)e.remove(v[h])}p.removeEventListener("dispose",a),delete s[p.id];const m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(f){const p=f.attributes;for(const g in p)e.update(p[g],i.ARRAY_BUFFER);const m=f.morphAttributes;for(const g in m){const v=m[g];for(let h=0,c=v.length;h<c;h++)e.update(v[h],i.ARRAY_BUFFER)}}function u(f){const p=[],m=f.index,g=f.attributes.position;let v=0;if(m!==null){const y=m.array;v=m.version;for(let T=0,E=y.length;T<E;T+=3){const P=y[T+0],w=y[T+1],R=y[T+2];p.push(P,w,w,R,R,P)}}else if(g!==void 0){const y=g.array;v=g.version;for(let T=0,E=y.length/3-1;T<E;T+=3){const P=T+0,w=T+1,R=T+2;p.push(P,w,w,R,R,P)}}else return;const h=new(Wl(p)?jl:Zl)(p,1);h.version=v;const c=r.get(f);c&&e.remove(c),r.set(f,h)}function d(f){const p=r.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&u(f)}else u(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:d}}function Af(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*a),t.update(m,n,1)}function u(p,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,p*a,g),t.update(m,n,g))}function d(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,g);let h=0;for(let c=0;c<g;c++)h+=m[c];t.update(h,n,1)}function f(p,m,g,v){if(g===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let c=0;c<p.length;c++)u(p[c]/a,m[c],v[c]);else{h.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,v,0,g);let c=0;for(let y=0;y<g;y++)c+=m[y]*v[y];t.update(c,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function wf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Rf(i,e,t){const n=new WeakMap,s=new st;function r(a,o,l){const u=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let p=n.get(o);if(p===void 0||p.count!==f){let x=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var m=x;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,h=o.morphAttributes.color!==void 0,c=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let E=0;g===!0&&(E=1),v===!0&&(E=2),h===!0&&(E=3);let P=o.attributes.position.count*E,w=1;P>e.maxTextureSize&&(w=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const R=new Float32Array(P*w*4*f),L=new ql(R,P,w,f);L.type=An,L.needsUpdate=!0;const S=E*4;for(let C=0;C<f;C++){const V=c[C],H=y[C],B=T[C],G=P*w*4*C;for(let X=0;X<V.count;X++){const $=X*S;g===!0&&(s.fromBufferAttribute(V,X),R[G+$+0]=s.x,R[G+$+1]=s.y,R[G+$+2]=s.z,R[G+$+3]=0),v===!0&&(s.fromBufferAttribute(H,X),R[G+$+4]=s.x,R[G+$+5]=s.y,R[G+$+6]=s.z,R[G+$+7]=0),h===!0&&(s.fromBufferAttribute(B,X),R[G+$+8]=s.x,R[G+$+9]=s.y,R[G+$+10]=s.z,R[G+$+11]=B.itemSize===4?s.w:1)}}p={count:f,texture:L,size:new Fe(P,w)},n.set(o,p),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let h=0;h<u.length;h++)g+=u[h];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Cf(i,e,t,n){let s=new WeakMap;function r(l){const u=n.render.frame,d=l.geometry,f=e.get(l,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function a(){s=new WeakMap}function o(l){const u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}class nc extends Pt{constructor(e,t,n,s,r,a,o,l,u,d=wi){if(d!==wi&&d!==Di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===wi&&(n=ri),n===void 0&&d===Di&&(n=Pi),super(null,s,r,a,o,l,d,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ic=new Pt,Ko=new nc(1,1),sc=new ql,rc=new mh,ac=new ec,$o=[],Zo=[],jo=new Float32Array(16),Jo=new Float32Array(9),Qo=new Float32Array(4);function Xi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=$o[s];if(r===void 0&&(r=new Float32Array(s),$o[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rr(i,e){let t=Zo[e];t===void 0&&(t=new Int32Array(e),Zo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function If(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function Pf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function Df(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function Nf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(vt(t,n))return;Qo.set(n),i.uniformMatrix2fv(this.addr,!1,Qo),xt(t,n)}}function Uf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(vt(t,n))return;Jo.set(n),i.uniformMatrix3fv(this.addr,!1,Jo),xt(t,n)}}function Of(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(vt(t,n))return;jo.set(n),i.uniformMatrix4fv(this.addr,!1,jo),xt(t,n)}}function Ff(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function kf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function Hf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function zf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function Vf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function Wf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function Xf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ko.compareFunction=Vl,r=Ko):r=ic,t.setTexture2D(e||r,s)}function qf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rc,s)}function Yf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ac,s)}function Kf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sc,s)}function $f(i){switch(i){case 5126:return If;case 35664:return Lf;case 35665:return Pf;case 35666:return Df;case 35674:return Nf;case 35675:return Uf;case 35676:return Of;case 5124:case 35670:return Ff;case 35667:case 35671:return Bf;case 35668:case 35672:return kf;case 35669:case 35673:return Hf;case 5125:return zf;case 36294:return Gf;case 36295:return Vf;case 36296:return Wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Xf;case 35679:case 36299:case 36307:return qf;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return Kf}}function Zf(i,e){i.uniform1fv(this.addr,e)}function jf(i,e){const t=Xi(e,this.size,2);i.uniform2fv(this.addr,t)}function Jf(i,e){const t=Xi(e,this.size,3);i.uniform3fv(this.addr,t)}function Qf(i,e){const t=Xi(e,this.size,4);i.uniform4fv(this.addr,t)}function ep(i,e){const t=Xi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tp(i,e){const t=Xi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function np(i,e){const t=Xi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ip(i,e){i.uniform1iv(this.addr,e)}function sp(i,e){i.uniform2iv(this.addr,e)}function rp(i,e){i.uniform3iv(this.addr,e)}function ap(i,e){i.uniform4iv(this.addr,e)}function op(i,e){i.uniform1uiv(this.addr,e)}function lp(i,e){i.uniform2uiv(this.addr,e)}function cp(i,e){i.uniform3uiv(this.addr,e)}function hp(i,e){i.uniform4uiv(this.addr,e)}function up(i,e,t){const n=this.cache,s=e.length,r=rr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ic,r[a])}function dp(i,e,t){const n=this.cache,s=e.length,r=rr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rc,r[a])}function fp(i,e,t){const n=this.cache,s=e.length,r=rr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ac,r[a])}function pp(i,e,t){const n=this.cache,s=e.length,r=rr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sc,r[a])}function mp(i){switch(i){case 5126:return Zf;case 35664:return jf;case 35665:return Jf;case 35666:return Qf;case 35674:return ep;case 35675:return tp;case 35676:return np;case 5124:case 35670:return ip;case 35667:case 35671:return sp;case 35668:case 35672:return rp;case 35669:case 35673:return ap;case 5125:return op;case 36294:return lp;case 36295:return cp;case 36296:return hp;case 35678:case 36198:case 36298:case 36306:case 35682:return up;case 35679:case 36299:case 36307:return dp;case 35680:case 36300:case 36308:case 36293:return fp;case 36289:case 36303:case 36311:case 36292:return pp}}class gp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$f(t.type)}}class _p{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mp(t.type)}}class vp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const zr=/(\w+)(\])?(\[|\.)?/g;function el(i,e){i.seq.push(e),i.map[e.id]=e}function xp(i,e,t){const n=i.name,s=n.length;for(zr.lastIndex=0;;){const r=zr.exec(n),a=zr.lastIndex;let o=r[1];const l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){el(t,u===void 0?new gp(o,i,e):new _p(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new vp(o),el(t,f)),t=f}}}class $s{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);xp(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function tl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const yp=37297;let Ep=0;function Mp(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const nl=new ze;function Sp(i){Qe._getMatrix(nl,Qe.workingColorSpace,i);const e=`mat3( ${nl.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case ir:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function il(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Mp(i.getShaderSource(e),a)}else return s}function Tp(i,e){const t=Sp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bp(i,e){let t;switch(e){case Al:t="Linear";break;case wl:t="Reinhard";break;case Rl:t="Cineon";break;case Ya:t="ACESFilmic";break;case Cl:t="AgX";break;case Il:t="Neutral";break;case Kc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fs=new I;function Ap(){Qe.getLuminanceCoefficients(Fs);const i=Fs.x.toFixed(4),e=Fs.y.toFixed(4),t=Fs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ss).join(`
`)}function Rp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ss(i){return i!==""}function sl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ip=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ba(i){return i.replace(Ip,Pp)}const Lp=new Map;function Pp(i,e){let t=Ge[e];if(t===void 0){const n=Lp.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ba(t)}const Dp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function al(i){return i.replace(Dp,Np)}function Np(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ol(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Up(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function Op(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ii:case Li:e="ENVMAP_TYPE_CUBE";break;case nr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Li:e="ENVMAP_MODE_REFRACTION";break}return e}function Bp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bl:e="ENVMAP_BLENDING_MULTIPLY";break;case qc:e="ENVMAP_BLENDING_MIX";break;case Yc:e="ENVMAP_BLENDING_ADD";break}return e}function kp(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hp(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Up(t),u=Op(t),d=Fp(t),f=Bp(t),p=kp(t),m=wp(t),g=Rp(r),v=s.createProgram();let h,c,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ss).join(`
`),h.length>0&&(h+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ss).join(`
`),c.length>0&&(c+=`
`)):(h=[ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ss).join(`
`),c=[ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Hn?bp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Tp("linearToOutputTexel",t.outputColorSpace),Ap(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ss).join(`
`)),a=Ba(a),a=sl(a,t),a=rl(a,t),o=Ba(o),o=sl(o,t),o=rl(o,t),a=al(a),o=al(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,c=["#define varying in",t.glslVersion===Eo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const T=y+h+a,E=y+c+o,P=tl(s,s.VERTEX_SHADER,T),w=tl(s,s.FRAGMENT_SHADER,E);s.attachShader(v,P),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(C){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(v).trim(),H=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(w).trim();let G=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,w);else{const $=il(s,P,"vertex"),k=il(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+$+`
`+k)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(H===""||B==="")&&(X=!1);X&&(C.diagnostics={runnable:G,programLog:V,vertexShader:{log:H,prefix:h},fragmentShader:{log:B,prefix:c}})}s.deleteShader(P),s.deleteShader(w),L=new $s(s,v),S=Cp(s,v)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,yp)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ep++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=w,this}let zp=0;class Gp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Vp(e),t.set(e,n)),n}}class Vp{constructor(e){this.id=zp++,this.code=e,this.usedTimes=0}}function Wp(i,e,t,n,s,r,a){const o=new Kl,l=new Gp,u=new Set,d=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return u.add(S),S===0?"uv":`uv${S}`}function h(S,x,C,V,H){const B=V.fog,G=H.geometry,X=S.isMeshStandardMaterial?V.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),k=$&&$.mapping===nr?$.image.height:null,se=g[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const he=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ee=he!==void 0?he.length:0;let Me=0;G.morphAttributes.position!==void 0&&(Me=1),G.morphAttributes.normal!==void 0&&(Me=2),G.morphAttributes.color!==void 0&&(Me=3);let qe,Y,te,_e;if(se){const tt=dn[se];qe=tt.vertexShader,Y=tt.fragmentShader}else qe=S.vertexShader,Y=S.fragmentShader,l.update(S),te=l.getVertexShaderID(S),_e=l.getFragmentShaderID(S);const re=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Ie=H.isInstancedMesh===!0,Be=H.isBatchedMesh===!0,rt=!!S.map,Ve=!!S.matcap,at=!!$,O=!!S.aoMap,Dt=!!S.lightMap,Ye=!!S.bumpMap,Ke=!!S.normalMap,we=!!S.displacementMap,ct=!!S.emissiveMap,Te=!!S.metalnessMap,b=!!S.roughnessMap,_=S.anisotropy>0,z=S.clearcoat>0,j=S.dispersion>0,J=S.iridescence>0,K=S.sheen>0,Se=S.transmission>0,oe=_&&!!S.anisotropyMap,ge=z&&!!S.clearcoatMap,je=z&&!!S.clearcoatNormalMap,ne=z&&!!S.clearcoatRoughnessMap,pe=J&&!!S.iridescenceMap,Re=J&&!!S.iridescenceThicknessMap,Ce=K&&!!S.sheenColorMap,me=K&&!!S.sheenRoughnessMap,We=!!S.specularMap,ke=!!S.specularColorMap,lt=!!S.specularIntensityMap,D=Se&&!!S.transmissionMap,le=Se&&!!S.thicknessMap,q=!!S.gradientMap,Z=!!S.alphaMap,de=S.alphaTest>0,ce=!!S.alphaHash,He=!!S.extensions;let ut=Hn;S.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ut=i.toneMapping);const gt={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:qe,fragmentShader:Y,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:_e,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Be,batchingColor:Be&&H._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&H.instanceColor!==null,instancingMorph:Ie&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Gi,alphaToCoverage:!!S.alphaToCoverage,map:rt,matcap:Ve,envMap:at,envMapMode:at&&$.mapping,envMapCubeUVHeight:k,aoMap:O,lightMap:Dt,bumpMap:Ye,normalMap:Ke,displacementMap:p&&we,emissiveMap:ct,normalMapObjectSpace:Ke&&S.normalMapType===Jc,normalMapTangentSpace:Ke&&S.normalMapType===Gl,metalnessMap:Te,roughnessMap:b,anisotropy:_,anisotropyMap:oe,clearcoat:z,clearcoatMap:ge,clearcoatNormalMap:je,clearcoatRoughnessMap:ne,dispersion:j,iridescence:J,iridescenceMap:pe,iridescenceThicknessMap:Re,sheen:K,sheenColorMap:Ce,sheenRoughnessMap:me,specularMap:We,specularColorMap:ke,specularIntensityMap:lt,transmission:Se,transmissionMap:D,thicknessMap:le,gradientMap:q,opaque:S.transparent===!1&&S.blending===Ai&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:de,alphaHash:ce,combine:S.combine,mapUv:rt&&v(S.map.channel),aoMapUv:O&&v(S.aoMap.channel),lightMapUv:Dt&&v(S.lightMap.channel),bumpMapUv:Ye&&v(S.bumpMap.channel),normalMapUv:Ke&&v(S.normalMap.channel),displacementMapUv:we&&v(S.displacementMap.channel),emissiveMapUv:ct&&v(S.emissiveMap.channel),metalnessMapUv:Te&&v(S.metalnessMap.channel),roughnessMapUv:b&&v(S.roughnessMap.channel),anisotropyMapUv:oe&&v(S.anisotropyMap.channel),clearcoatMapUv:ge&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:je&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(S.sheenRoughnessMap.channel),specularMapUv:We&&v(S.specularMap.channel),specularColorMapUv:ke&&v(S.specularColorMap.channel),specularIntensityMapUv:lt&&v(S.specularIntensityMap.channel),transmissionMapUv:D&&v(S.transmissionMap.channel),thicknessMapUv:le&&v(S.thicknessMap.channel),alphaMapUv:Z&&v(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ke||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!G.attributes.uv&&(rt||Z),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ae,skinning:H.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Me,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:rt&&S.map.isVideoTexture===!0&&Qe.getTransfer(S.map.colorSpace)===ot,decodeVideoTextureEmissive:ct&&S.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(S.emissiveMap.colorSpace)===ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Vt,flipSided:S.side===Bt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:He&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&S.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gt.vertexUv1s=u.has(1),gt.vertexUv2s=u.has(2),gt.vertexUv3s=u.has(3),u.clear(),gt}function c(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)x.push(C),x.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(x,S),T(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function y(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function T(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function E(S){const x=g[S.type];let C;if(x){const V=dn[x];C=Ui.clone(V.uniforms)}else C=S.uniforms;return C}function P(S,x){let C;for(let V=0,H=d.length;V<H;V++){const B=d[V];if(B.cacheKey===x){C=B,++C.usedTimes;break}}return C===void 0&&(C=new Hp(i,x,S,r),d.push(C)),C}function w(S){if(--S.usedTimes===0){const x=d.indexOf(S);d[x]=d[d.length-1],d.pop(),S.destroy()}}function R(S){l.remove(S)}function L(){l.dispose()}return{getParameters:h,getProgramCacheKey:c,getUniforms:E,acquireProgram:P,releaseProgram:w,releaseShaderCache:R,programs:d,dispose:L}}function Xp(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function qp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ll(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,p,m,g,v,h){let c=i[e];return c===void 0?(c={id:f.id,object:f,geometry:p,material:m,groupOrder:g,renderOrder:f.renderOrder,z:v,group:h},i[e]=c):(c.id=f.id,c.object=f,c.geometry=p,c.material=m,c.groupOrder=g,c.renderOrder=f.renderOrder,c.z=v,c.group=h),e++,c}function o(f,p,m,g,v,h){const c=a(f,p,m,g,v,h);m.transmission>0?n.push(c):m.transparent===!0?s.push(c):t.push(c)}function l(f,p,m,g,v,h){const c=a(f,p,m,g,v,h);m.transmission>0?n.unshift(c):m.transparent===!0?s.unshift(c):t.unshift(c)}function u(f,p){t.length>1&&t.sort(f||qp),n.length>1&&n.sort(p||ll),s.length>1&&s.sort(p||ll)}function d(){for(let f=e,p=i.length;f<p;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:d,sort:u}}function Yp(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new cl,i.set(n,[a])):s>=r.length?(a=new cl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new De};break;case"SpotLight":t={position:new I,direction:new I,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function $p(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Zp=0;function jp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jp(i){const e=new Kp,t=$p(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new I);const s=new I,r=new dt,a=new dt;function o(u){let d=0,f=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,v=0,h=0,c=0,y=0,T=0,E=0,P=0,w=0,R=0;u.sort(jp);for(let S=0,x=u.length;S<x;S++){const C=u[S],V=C.color,H=C.intensity,B=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=V.r*H,f+=V.g*H,p+=V.b*H;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],H);R++}else if(C.isDirectionalLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,k=t.get(C);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=C.shadow.matrix,y++}n.directional[m]=X,m++}else if(C.isSpotLight){const X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(V).multiplyScalar(H),X.distance=B,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[v]=X;const $=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,$.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[v]=$.matrix,C.castShadow){const k=t.get(C);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=G,E++}v++}else if(C.isRectAreaLight){const X=e.get(C);X.color.copy(V).multiplyScalar(H),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[h]=X,h++}else if(C.isPointLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const $=C.shadow,k=t.get(C);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=C.shadow.matrix,T++}n.point[g]=X,g++}else if(C.isHemisphereLight){const X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(H),X.groundColor.copy(C.groundColor).multiplyScalar(H),n.hemi[c]=X,c++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=p;const L=n.hash;(L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==h||L.hemiLength!==c||L.numDirectionalShadows!==y||L.numPointShadows!==T||L.numSpotShadows!==E||L.numSpotMaps!==P||L.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=h,n.point.length=g,n.hemi.length=c,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=E+P-w,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=h,L.hemiLength=c,L.numDirectionalShadows=y,L.numPointShadows=T,L.numSpotShadows=E,L.numSpotMaps=P,L.numLightProbes=R,n.version=Zp++)}function l(u,d){let f=0,p=0,m=0,g=0,v=0;const h=d.matrixWorldInverse;for(let c=0,y=u.length;c<y;c++){const T=u[c];if(T.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),f++}else if(T.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),m++}else if(T.isRectAreaLight){const E=n.rectArea[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(h),a.identity(),r.copy(T.matrixWorld),r.premultiply(h),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(h),p++}else if(T.isHemisphereLight){const E=n.hemi[v];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(h),v++}}}return{setup:o,setupView:l,state:n}}function hl(i){const e=new Jp(i),t=[],n=[];function s(d){u.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Qp(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new hl(i),e.set(s,[o])):r>=a.length?(o=new hl(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class em extends Wi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tm extends Wi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const nm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,im=`uniform sampler2D shadow_pass;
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
}`;function sm(i,e,t){let n=new eo;const s=new Fe,r=new Fe,a=new st,o=new em({depthPacking:jc}),l=new tm,u={},d=t.maxTextureSize,f={[zn]:Bt,[Bt]:zn,[Vt]:Vt},p=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:nm,fragmentShader:im}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new Wt;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Oe(g,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl;let c=this.type;this.render=function(w,R,L){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Rn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const H=c!==Tn&&this.type===Tn,B=c===Tn&&this.type!==Tn;for(let G=0,X=w.length;G<X;G++){const $=w[G],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const se=k.getFrameExtents();if(s.multiply(se),r.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/se.x),s.x=r.x*se.x,k.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/se.y),s.y=r.y*se.y,k.mapSize.y=r.y)),k.map===null||H===!0||B===!0){const ee=this.type!==Tn?{minFilter:hn,magFilter:hn}:{};k.map!==null&&k.map.dispose(),k.map=new Qt(s.x,s.y,ee),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const he=k.getViewportCount();for(let ee=0;ee<he;ee++){const Me=k.getViewport(ee);a.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),V.viewport(a),k.updateMatrices($,ee),n=k.getFrustum(),E(R,L,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===Tn&&y(k,L),k.needsUpdate=!1}c=this.type,h.needsUpdate=!1,i.setRenderTarget(S,x,C)};function y(w,R){const L=e.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Qt(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,L,p,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,L,m,v,null)}function T(w,R,L,S){let x=null;const C=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)x=C;else if(x=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const V=x.uuid,H=R.uuid;let B=u[V];B===void 0&&(B={},u[V]=B);let G=B[H];G===void 0&&(G=x.clone(),B[H]=G,R.addEventListener("dispose",P)),x=G}if(x.visible=R.visible,x.wireframe=R.wireframe,S===Tn?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:f[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const V=i.properties.get(x);V.light=L}return x}function E(w,R,L,S,x){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Tn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const H=e.update(w),B=w.material;if(Array.isArray(B)){const G=H.groups;for(let X=0,$=G.length;X<$;X++){const k=G[X],se=B[k.materialIndex];if(se&&se.visible){const he=T(w,se,S,x);w.onBeforeShadow(i,w,R,L,H,he,k),i.renderBufferDirect(L,null,H,he,w,k),w.onAfterShadow(i,w,R,L,H,he,k)}}}else if(B.visible){const G=T(w,B,S,x);w.onBeforeShadow(i,w,R,L,H,G,null),i.renderBufferDirect(L,null,H,G,w,null),w.onAfterShadow(i,w,R,L,H,G,null)}}const V=w.children;for(let H=0,B=V.length;H<B;H++)E(V[H],R,L,S,x)}function P(w){w.target.removeEventListener("dispose",P);for(const L in u){const S=u[L],x=w.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const rm={[ea]:ta,[na]:ra,[ia]:aa,[Ci]:sa,[ta]:ea,[ra]:na,[aa]:ia,[sa]:Ci};function am(i,e){function t(){let D=!1;const le=new st;let q=null;const Z=new st(0,0,0,0);return{setMask:function(de){q!==de&&!D&&(i.colorMask(de,de,de,de),q=de)},setLocked:function(de){D=de},setClear:function(de,ce,He,ut,gt){gt===!0&&(de*=ut,ce*=ut,He*=ut),le.set(de,ce,He,ut),Z.equals(le)===!1&&(i.clearColor(de,ce,He,ut),Z.copy(le))},reset:function(){D=!1,q=null,Z.set(-1,0,0,0)}}}function n(){let D=!1,le=!1,q=null,Z=null,de=null;return{setReversed:function(ce){if(le!==ce){const He=e.get("EXT_clip_control");le?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);const ut=de;de=null,this.setClear(ut)}le=ce},getReversed:function(){return le},setTest:function(ce){ce?re(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(ce){q!==ce&&!D&&(i.depthMask(ce),q=ce)},setFunc:function(ce){if(le&&(ce=rm[ce]),Z!==ce){switch(ce){case ea:i.depthFunc(i.NEVER);break;case ta:i.depthFunc(i.ALWAYS);break;case na:i.depthFunc(i.LESS);break;case Ci:i.depthFunc(i.LEQUAL);break;case ia:i.depthFunc(i.EQUAL);break;case sa:i.depthFunc(i.GEQUAL);break;case ra:i.depthFunc(i.GREATER);break;case aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ce}},setLocked:function(ce){D=ce},setClear:function(ce){de!==ce&&(le&&(ce=1-ce),i.clearDepth(ce),de=ce)},reset:function(){D=!1,q=null,Z=null,de=null,le=!1}}}function s(){let D=!1,le=null,q=null,Z=null,de=null,ce=null,He=null,ut=null,gt=null;return{setTest:function(tt){D||(tt?re(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(tt){le!==tt&&!D&&(i.stencilMask(tt),le=tt)},setFunc:function(tt,St,Kt){(q!==tt||Z!==St||de!==Kt)&&(i.stencilFunc(tt,St,Kt),q=tt,Z=St,de=Kt)},setOp:function(tt,St,Kt){(ce!==tt||He!==St||ut!==Kt)&&(i.stencilOp(tt,St,Kt),ce=tt,He=St,ut=Kt)},setLocked:function(tt){D=tt},setClear:function(tt){gt!==tt&&(i.clearStencil(tt),gt=tt)},reset:function(){D=!1,le=null,q=null,Z=null,de=null,ce=null,He=null,ut=null,gt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap;let d={},f={},p=new WeakMap,m=[],g=null,v=!1,h=null,c=null,y=null,T=null,E=null,P=null,w=null,R=new De(0,0,0),L=0,S=!1,x=null,C=null,V=null,H=null,B=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,$=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=$>=2);let se=null,he={};const ee=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),qe=new st().fromArray(ee),Y=new st().fromArray(Me);function te(D,le,q,Z){const de=new Uint8Array(4),ce=i.createTexture();i.bindTexture(D,ce),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<q;He++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(le+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ce}const _e={};_e[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(Ci),Ye(!1),Ke(go),re(i.CULL_FACE),O(Rn);function re(D){d[D]!==!0&&(i.enable(D),d[D]=!0)}function Ae(D){d[D]!==!1&&(i.disable(D),d[D]=!1)}function Ie(D,le){return f[D]!==le?(i.bindFramebuffer(D,le),f[D]=le,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=le),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Be(D,le){let q=m,Z=!1;if(D){q=p.get(le),q===void 0&&(q=[],p.set(le,q));const de=D.textures;if(q.length!==de.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,He=de.length;ce<He;ce++)q[ce]=i.COLOR_ATTACHMENT0+ce;q.length=de.length,Z=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,Z=!0);Z&&i.drawBuffers(q)}function rt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const Ve={[Jn]:i.FUNC_ADD,[Cc]:i.FUNC_SUBTRACT,[Ic]:i.FUNC_REVERSE_SUBTRACT};Ve[Lc]=i.MIN,Ve[Pc]=i.MAX;const at={[Dc]:i.ZERO,[Nc]:i.ONE,[Uc]:i.SRC_COLOR,[Jr]:i.SRC_ALPHA,[zc]:i.SRC_ALPHA_SATURATE,[kc]:i.DST_COLOR,[Fc]:i.DST_ALPHA,[Oc]:i.ONE_MINUS_SRC_COLOR,[Qr]:i.ONE_MINUS_SRC_ALPHA,[Hc]:i.ONE_MINUS_DST_COLOR,[Bc]:i.ONE_MINUS_DST_ALPHA,[Gc]:i.CONSTANT_COLOR,[Vc]:i.ONE_MINUS_CONSTANT_COLOR,[Wc]:i.CONSTANT_ALPHA,[Xc]:i.ONE_MINUS_CONSTANT_ALPHA};function O(D,le,q,Z,de,ce,He,ut,gt,tt){if(D===Rn){v===!0&&(Ae(i.BLEND),v=!1);return}if(v===!1&&(re(i.BLEND),v=!0),D!==Rc){if(D!==h||tt!==S){if((c!==Jn||E!==Jn)&&(i.blendEquation(i.FUNC_ADD),c=Jn,E=Jn),tt)switch(D){case Ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jr:i.blendFunc(i.ONE,i.ONE);break;case _o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,T=null,P=null,w=null,R.set(0,0,0),L=0,h=D,S=tt}return}de=de||le,ce=ce||q,He=He||Z,(le!==c||de!==E)&&(i.blendEquationSeparate(Ve[le],Ve[de]),c=le,E=de),(q!==y||Z!==T||ce!==P||He!==w)&&(i.blendFuncSeparate(at[q],at[Z],at[ce],at[He]),y=q,T=Z,P=ce,w=He),(ut.equals(R)===!1||gt!==L)&&(i.blendColor(ut.r,ut.g,ut.b,gt),R.copy(ut),L=gt),h=D,S=!1}function Dt(D,le){D.side===Vt?Ae(i.CULL_FACE):re(i.CULL_FACE);let q=D.side===Bt;le&&(q=!q),Ye(q),D.blending===Ai&&D.transparent===!1?O(Rn):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const Z=D.stencilWrite;o.setTest(Z),Z&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ct(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(D){x!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),x=D)}function Ke(D){D!==Ac?(re(i.CULL_FACE),D!==C&&(D===go?i.cullFace(i.BACK):D===wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),C=D}function we(D){D!==V&&(X&&i.lineWidth(D),V=D)}function ct(D,le,q){D?(re(i.POLYGON_OFFSET_FILL),(H!==le||B!==q)&&(i.polygonOffset(le,q),H=le,B=q)):Ae(i.POLYGON_OFFSET_FILL)}function Te(D){D?re(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function b(D){D===void 0&&(D=i.TEXTURE0+G-1),se!==D&&(i.activeTexture(D),se=D)}function _(D,le,q){q===void 0&&(se===null?q=i.TEXTURE0+G-1:q=se);let Z=he[q];Z===void 0&&(Z={type:void 0,texture:void 0},he[q]=Z),(Z.type!==D||Z.texture!==le)&&(se!==q&&(i.activeTexture(q),se=q),i.bindTexture(D,le||_e[D]),Z.type=D,Z.texture=le)}function z(){const D=he[se];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(D){qe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),qe.copy(D))}function me(D){Y.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function We(D,le){let q=u.get(le);q===void 0&&(q=new WeakMap,u.set(le,q));let Z=q.get(D);Z===void 0&&(Z=i.getUniformBlockIndex(le,D.name),q.set(D,Z))}function ke(D,le){const Z=u.get(le).get(D);l.get(le)!==Z&&(i.uniformBlockBinding(le,Z,D.__bindingPointIndex),l.set(le,Z))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},se=null,he={},f={},p=new WeakMap,m=[],g=null,v=!1,h=null,c=null,y=null,T=null,E=null,P=null,w=null,R=new De(0,0,0),L=0,S=!1,x=null,C=null,V=null,H=null,B=null,qe.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Ae,bindFramebuffer:Ie,drawBuffers:Be,useProgram:rt,setBlending:O,setMaterial:Dt,setFlipSided:Ye,setCullFace:Ke,setLineWidth:we,setPolygonOffset:ct,setScissorTest:Te,activeTexture:b,bindTexture:_,unbindTexture:z,compressedTexImage2D:j,compressedTexImage3D:J,texImage2D:pe,texImage3D:Re,updateUBOMapping:We,uniformBlockBinding:ke,texStorage2D:je,texStorage3D:ne,texSubImage2D:K,texSubImage3D:Se,compressedTexSubImage2D:oe,compressedTexSubImage3D:ge,scissor:Ce,viewport:me,reset:lt}}function ul(i,e,t,n){const s=om(n);switch(t){case Ul:return i*e;case Fl:return i*e;case Bl:return i*e*2;case kl:return i*e/s.components*s.byteLength;case ja:return i*e/s.components*s.byteLength;case Hl:return i*e*2/s.components*s.byteLength;case Ja:return i*e*2/s.components*s.byteLength;case Ol:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case Qa:return i*e*4/s.components*s.byteLength;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:case fa:return Math.max(i,16)*Math.max(e,8)/4;case ha:case da:return Math.max(i,8)*Math.max(e,8)/2;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ks:case La:case Pa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case Da:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Na:case Ua:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function om(i){switch(i){case In:case Pl:return{byteLength:1,components:1};case os:case Dl:case pn:return{byteLength:2,components:1};case $a:case Za:return{byteLength:2,components:4};case ri:case Ka:case An:return{byteLength:4,components:1};case Nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function lm(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Fe,d=new WeakMap;let f;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return m?new OffscreenCanvas(b,_):ls("canvas")}function v(b,_,z){let j=1;const J=Te(b);if((J.width>z||J.height>z)&&(j=z/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const K=Math.floor(j*J.width),Se=Math.floor(j*J.height);f===void 0&&(f=g(K,Se));const oe=_?g(K,Se):f;return oe.width=K,oe.height=Se,oe.getContext("2d").drawImage(b,0,0,K,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+K+"x"+Se+")."),oe}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function h(b){return b.generateMipmaps}function c(b){i.generateMipmap(b)}function y(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(b,_,z,j,J=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let K=_;if(_===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),_===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),_===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),_===i.RGBA){const Se=J?ir:Qe.getTransfer(j);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=Se===ot?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function E(b,_){let z;return b?_===null||_===ri||_===Pi?z=i.DEPTH24_STENCIL8:_===An?z=i.DEPTH32F_STENCIL8:_===os&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ri||_===Pi?z=i.DEPTH_COMPONENT24:_===An?z=i.DEPTH_COMPONENT32F:_===os&&(z=i.DEPTH_COMPONENT16),z}function P(b,_){return h(b)===!0||b.isFramebufferTexture&&b.minFilter!==hn&&b.minFilter!==fn?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function w(b){const _=b.target;_.removeEventListener("dispose",w),L(_),_.isVideoTexture&&d.delete(_)}function R(b){const _=b.target;_.removeEventListener("dispose",R),x(_)}function L(b){const _=n.get(b);if(_.__webglInit===void 0)return;const z=b.source,j=p.get(z);if(j){const J=j[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(b),Object.keys(j).length===0&&p.delete(z)}n.remove(b)}function S(b){const _=n.get(b);i.deleteTexture(_.__webglTexture);const z=b.source,j=p.get(z);delete j[_.__cacheKey],a.memory.textures--}function x(b){const _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let J=0;J<_.__webglFramebuffer[j].length;J++)i.deleteFramebuffer(_.__webglFramebuffer[j][J]);else i.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)i.deleteFramebuffer(_.__webglFramebuffer[j]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const z=b.textures;for(let j=0,J=z.length;j<J;j++){const K=n.get(z[j]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(z[j])}n.remove(b)}let C=0;function V(){C=0}function H(){const b=C;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),C+=1,b}function B(b){const _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function G(b,_){const z=n.get(b);if(b.isVideoTexture&&we(b),b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){const j=b.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,b,_);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function X(b,_){const z=n.get(b);if(b.version>0&&z.__version!==b.version){Y(z,b,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function $(b,_){const z=n.get(b);if(b.version>0&&z.__version!==b.version){Y(z,b,_);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function k(b,_){const z=n.get(b);if(b.version>0&&z.__version!==b.version){te(z,b,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}const se={[si]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},he={[hn]:i.NEAREST,[$c]:i.NEAREST_MIPMAP_NEAREST,[_s]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[fr]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},ee={[Qc]:i.NEVER,[rh]:i.ALWAYS,[eh]:i.LESS,[Vl]:i.LEQUAL,[th]:i.EQUAL,[sh]:i.GEQUAL,[nh]:i.GREATER,[ih]:i.NOTEQUAL};function Me(b,_){if(_.type===An&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===fn||_.magFilter===fr||_.magFilter===_s||_.magFilter===ni||_.minFilter===fn||_.minFilter===fr||_.minFilter===_s||_.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,se[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,se[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,se[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,he[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,he[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===hn||_.minFilter!==_s&&_.minFilter!==ni||_.type===An&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function qe(b,_){let z=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",w));const j=_.source;let J=p.get(j);J===void 0&&(J={},p.set(j,J));const K=B(_);if(K!==b.__cacheKey){J[K]===void 0&&(J[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[K].usedTimes++;const Se=J[b.__cacheKey];Se!==void 0&&(J[b.__cacheKey].usedTimes--,Se.usedTimes===0&&S(_)),b.__cacheKey=K,b.__webglTexture=J[K].texture}return z}function Y(b,_,z){let j=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=i.TEXTURE_3D);const J=qe(b,_),K=_.source;t.bindTexture(j,b.__webglTexture,i.TEXTURE0+z);const Se=n.get(K);if(K.version!==Se.__version||J===!0){t.activeTexture(i.TEXTURE0+z);const oe=Qe.getPrimaries(Qe.workingColorSpace),ge=_.colorSpace===kn?null:Qe.getPrimaries(_.colorSpace),je=_.colorSpace===kn||oe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ne=v(_.image,!1,s.maxTextureSize);ne=ct(_,ne);const pe=r.convert(_.format,_.colorSpace),Re=r.convert(_.type);let Ce=T(_.internalFormat,pe,Re,_.colorSpace,_.isVideoTexture);Me(j,_);let me;const We=_.mipmaps,ke=_.isVideoTexture!==!0,lt=Se.__version===void 0||J===!0,D=K.dataReady,le=P(_,ne);if(_.isDepthTexture)Ce=E(_.format===Di,_.type),lt&&(ke?t.texStorage2D(i.TEXTURE_2D,1,Ce,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Ce,ne.width,ne.height,0,pe,Re,null));else if(_.isDataTexture)if(We.length>0){ke&&lt&&t.texStorage2D(i.TEXTURE_2D,le,Ce,We[0].width,We[0].height);for(let q=0,Z=We.length;q<Z;q++)me=We[q],ke?D&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,me.width,me.height,pe,Re,me.data):t.texImage2D(i.TEXTURE_2D,q,Ce,me.width,me.height,0,pe,Re,me.data);_.generateMipmaps=!1}else ke?(lt&&t.texStorage2D(i.TEXTURE_2D,le,Ce,ne.width,ne.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,pe,Re,ne.data)):t.texImage2D(i.TEXTURE_2D,0,Ce,ne.width,ne.height,0,pe,Re,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ke&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Ce,We[0].width,We[0].height,ne.depth);for(let q=0,Z=We.length;q<Z;q++)if(me=We[q],_.format!==cn)if(pe!==null)if(ke){if(D)if(_.layerUpdates.size>0){const de=ul(me.width,me.height,_.format,_.type);for(const ce of _.layerUpdates){const He=me.data.subarray(ce*de/me.data.BYTES_PER_ELEMENT,(ce+1)*de/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ce,me.width,me.height,1,pe,He)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,me.width,me.height,ne.depth,pe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ce,me.width,me.height,ne.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,me.width,me.height,ne.depth,pe,Re,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ce,me.width,me.height,ne.depth,0,pe,Re,me.data)}else{ke&&lt&&t.texStorage2D(i.TEXTURE_2D,le,Ce,We[0].width,We[0].height);for(let q=0,Z=We.length;q<Z;q++)me=We[q],_.format!==cn?pe!==null?ke?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ce,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?D&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,me.width,me.height,pe,Re,me.data):t.texImage2D(i.TEXTURE_2D,q,Ce,me.width,me.height,0,pe,Re,me.data)}else if(_.isDataArrayTexture)if(ke){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Ce,ne.width,ne.height,ne.depth),D)if(_.layerUpdates.size>0){const q=ul(ne.width,ne.height,_.format,_.type);for(const Z of _.layerUpdates){const de=ne.data.subarray(Z*q/ne.data.BYTES_PER_ELEMENT,(Z+1)*q/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,pe,Re,de)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,pe,Re,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,ne.width,ne.height,ne.depth,0,pe,Re,ne.data);else if(_.isData3DTexture)ke?(lt&&t.texStorage3D(i.TEXTURE_3D,le,Ce,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,pe,Re,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,ne.width,ne.height,ne.depth,0,pe,Re,ne.data);else if(_.isFramebufferTexture){if(lt)if(ke)t.texStorage2D(i.TEXTURE_2D,le,Ce,ne.width,ne.height);else{let q=ne.width,Z=ne.height;for(let de=0;de<le;de++)t.texImage2D(i.TEXTURE_2D,de,Ce,q,Z,0,pe,Re,null),q>>=1,Z>>=1}}else if(We.length>0){if(ke&&lt){const q=Te(We[0]);t.texStorage2D(i.TEXTURE_2D,le,Ce,q.width,q.height)}for(let q=0,Z=We.length;q<Z;q++)me=We[q],ke?D&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,pe,Re,me):t.texImage2D(i.TEXTURE_2D,q,Ce,pe,Re,me);_.generateMipmaps=!1}else if(ke){if(lt){const q=Te(ne);t.texStorage2D(i.TEXTURE_2D,le,Ce,q.width,q.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Re,ne)}else t.texImage2D(i.TEXTURE_2D,0,Ce,pe,Re,ne);h(_)&&c(j),Se.__version=K.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function te(b,_,z){if(_.image.length!==6)return;const j=qe(b,_),J=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+z);const K=n.get(J);if(J.version!==K.__version||j===!0){t.activeTexture(i.TEXTURE0+z);const Se=Qe.getPrimaries(Qe.workingColorSpace),oe=_.colorSpace===kn?null:Qe.getPrimaries(_.colorSpace),ge=_.colorSpace===kn||Se===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const je=_.isCompressedTexture||_.image[0].isCompressedTexture,ne=_.image[0]&&_.image[0].isDataTexture,pe=[];for(let Z=0;Z<6;Z++)!je&&!ne?pe[Z]=v(_.image[Z],!0,s.maxCubemapSize):pe[Z]=ne?_.image[Z].image:_.image[Z],pe[Z]=ct(_,pe[Z]);const Re=pe[0],Ce=r.convert(_.format,_.colorSpace),me=r.convert(_.type),We=T(_.internalFormat,Ce,me,_.colorSpace),ke=_.isVideoTexture!==!0,lt=K.__version===void 0||j===!0,D=J.dataReady;let le=P(_,Re);Me(i.TEXTURE_CUBE_MAP,_);let q;if(je){ke&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,We,Re.width,Re.height);for(let Z=0;Z<6;Z++){q=pe[Z].mipmaps;for(let de=0;de<q.length;de++){const ce=q[de];_.format!==cn?Ce!==null?ke?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,0,0,ce.width,ce.height,Ce,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,We,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,0,0,ce.width,ce.height,Ce,me,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,We,ce.width,ce.height,0,Ce,me,ce.data)}}}else{if(q=_.mipmaps,ke&&lt){q.length>0&&le++;const Z=Te(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,We,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,pe[Z].width,pe[Z].height,Ce,me,pe[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,pe[Z].width,pe[Z].height,0,Ce,me,pe[Z].data);for(let de=0;de<q.length;de++){const He=q[de].image[Z].image;ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,0,0,He.width,He.height,Ce,me,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,We,He.width,He.height,0,Ce,me,He.data)}}else{ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ce,me,pe[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,Ce,me,pe[Z]);for(let de=0;de<q.length;de++){const ce=q[de];ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,0,0,Ce,me,ce.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,We,Ce,me,ce.image[Z])}}}h(_)&&c(i.TEXTURE_CUBE_MAP),K.__version=J.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function _e(b,_,z,j,J,K){const Se=r.convert(z.format,z.colorSpace),oe=r.convert(z.type),ge=T(z.internalFormat,Se,oe,z.colorSpace),je=n.get(_),ne=n.get(z);if(ne.__renderTarget=_,!je.__hasExternalTextures){const pe=Math.max(1,_.width>>K),Re=Math.max(1,_.height>>K);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,K,ge,pe,Re,_.depth,0,Se,oe,null):t.texImage2D(J,K,ge,pe,Re,0,Se,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Ke(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,J,ne.__webglTexture,0,Ye(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,J,ne.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(b,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){const j=_.depthTexture,J=j&&j.isDepthTexture?j.type:null,K=E(_.stencilBuffer,J),Se=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=Ye(_);Ke(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,K,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,b)}else{const j=_.textures;for(let J=0;J<j.length;J++){const K=j[J],Se=r.convert(K.format,K.colorSpace),oe=r.convert(K.type),ge=T(K.internalFormat,Se,oe,K.colorSpace),je=Ye(_);z&&Ke(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,ge,_.width,_.height):Ke(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,ge,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ge,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(_.depthTexture);j.__renderTarget=_,(!j.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),G(_.depthTexture,0);const J=j.__webglTexture,K=Ye(_);if(_.depthTexture.format===wi)Ke(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===Di)Ke(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ie(b){const _=n.get(b),z=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){const j=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),j){const J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=j}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ae(_.__webglFramebuffer,b)}else if(z){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]===void 0)_.__webglDepthbuffer[j]=i.createRenderbuffer(),re(_.__webglDepthbuffer[j],b,!1);else{const J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),re(_.__webglDepthbuffer,b,!1);else{const j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(b,_,z){const j=n.get(b);_!==void 0&&_e(j.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ie(b)}function rt(b){const _=b.texture,z=n.get(b),j=n.get(_);b.addEventListener("dispose",R);const J=b.textures,K=b.isWebGLCubeRenderTarget===!0,Se=J.length>1;if(Se||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=_.version,a.memory.textures++),K){z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[oe]=[];for(let ge=0;ge<_.mipmaps.length;ge++)z.__webglFramebuffer[oe][ge]=i.createFramebuffer()}else z.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let oe=0;oe<_.mipmaps.length;oe++)z.__webglFramebuffer[oe]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Se)for(let oe=0,ge=J.length;oe<ge;oe++){const je=n.get(J[oe]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Ke(b)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let oe=0;oe<J.length;oe++){const ge=J[oe];z.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[oe]);const je=r.convert(ge.format,ge.colorSpace),ne=r.convert(ge.type),pe=T(ge.internalFormat,je,ne,ge.colorSpace,b.isXRRenderTarget===!0),Re=Ye(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,pe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,z.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),re(z.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Me(i.TEXTURE_CUBE_MAP,_);for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0)for(let ge=0;ge<_.mipmaps.length;ge++)_e(z.__webglFramebuffer[oe][ge],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ge);else _e(z.__webglFramebuffer[oe],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);h(_)&&c(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let oe=0,ge=J.length;oe<ge;oe++){const je=J[oe],ne=n.get(je);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),Me(i.TEXTURE_2D,je),_e(z.__webglFramebuffer,b,je,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,0),h(je)&&c(i.TEXTURE_2D)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(oe=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,j.__webglTexture),Me(oe,_),_.mipmaps&&_.mipmaps.length>0)for(let ge=0;ge<_.mipmaps.length;ge++)_e(z.__webglFramebuffer[ge],b,_,i.COLOR_ATTACHMENT0,oe,ge);else _e(z.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,oe,0);h(_)&&c(oe),t.unbindTexture()}b.depthBuffer&&Ie(b)}function Ve(b){const _=b.textures;for(let z=0,j=_.length;z<j;z++){const J=_[z];if(h(J)){const K=y(b),Se=n.get(J).__webglTexture;t.bindTexture(K,Se),c(K),t.unbindTexture()}}}const at=[],O=[];function Dt(b){if(b.samples>0){if(Ke(b)===!1){const _=b.textures,z=b.width,j=b.height;let J=i.COLOR_BUFFER_BIT;const K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(b),oe=_.length>1;if(oe)for(let ge=0;ge<_.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ge=0;ge<_.length;ge++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);const je=n.get(_[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,z,j,0,0,z,j,J,i.NEAREST),l===!0&&(at.length=0,O.length=0,at.push(i.COLOR_ATTACHMENT0+ge),b.depthBuffer&&b.resolveDepthBuffer===!1&&(at.push(K),O.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let ge=0;ge<_.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);const je=n.get(_[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ye(b){return Math.min(s.maxSamples,b.samples)}function Ke(b){const _=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function we(b){const _=a.render.frame;d.get(b)!==_&&(d.set(b,_),b.update())}function ct(b,_){const z=b.colorSpace,j=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||z!==Gi&&z!==kn&&(Qe.getTransfer(z)===ot?(j!==cn||J!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function Te(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=H,this.resetTextureUnits=V,this.setTexture2D=G,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=k,this.rebindTextures=Be,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ke}function cm(i,e){function t(n,s=kn){let r;const a=Qe.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pl)return i.BYTE;if(n===Dl)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Ul)return i.ALPHA;if(n===Ol)return i.RGB;if(n===cn)return i.RGBA;if(n===Fl)return i.LUMINANCE;if(n===Bl)return i.LUMINANCE_ALPHA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===Hl)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===Ws||n===Xs||n===qs||n===Ys)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ha||n===ua||n===da||n===fa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pa||n===ma||n===ga)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pa||n===ma)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ga)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_a||n===va||n===xa||n===ya||n===Ea||n===Ma||n===Sa||n===Ta||n===ba||n===Aa||n===wa||n===Ra||n===Ca||n===Ia)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_a)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===va)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ya)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ea)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ta)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Aa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ra)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ks||n===La||n===Pa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ks)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Da||n===Na||n===Ua)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ks)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class hm extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class bn extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const um={type:"move"};class Gr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const v of e.hand.values()){const h=t.getJointPose(v,n),c=this._getHandJoint(u,v);h!==null&&(c.matrix.fromArray(h.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=h.radius),c.visible=h!==null}const d=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],p=d.position.distanceTo(f.position),m=.02,g=.005;u.inputState.pinching&&p>m+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=m-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(um)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const dm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fm=`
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

}`;class pm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Pt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Lt({vertexShader:dm,fragmentShader:fm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mm extends Vi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,u=null,d=null,f=null,p=null,m=null,g=null;const v=new pm,h=t.getContextAttributes();let c=null,y=null;const T=[],E=[],P=new Fe;let w=null;const R=new Gt;R.viewport=new st;const L=new Gt;L.viewport=new st;const S=[R,L],x=new hm;let C=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=T[Y];return te===void 0&&(te=new Gr,T[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=T[Y];return te===void 0&&(te=new Gr,T[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=T[Y];return te===void 0&&(te=new Gr,T[Y]=te),te.getHandSpace()};function H(Y){const te=E.indexOf(Y.inputSource);if(te===-1)return;const _e=T[te];_e!==void 0&&(_e.update(Y.inputSource,Y.frame,u||a),_e.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<T.length;Y++){const te=E[Y];te!==null&&(E[Y]=null,T[Y].disconnect(te))}C=null,V=null,v.reset(),e.setRenderTarget(c),m=null,p=null,f=null,s=null,y=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(c=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),h.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){const te={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Qt(m.framebufferWidth,m.framebufferHeight,{format:cn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil})}else{let te=null,_e=null,re=null;h.depth&&(re=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=h.stencil?Di:wi,_e=h.stencil?Pi:ri);const Ae={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};f=new XRWebGLBinding(s,t),p=f.createProjectionLayer(Ae),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Qt(p.textureWidth,p.textureHeight,{format:cn,type:In,depthTexture:new nc(p.textureWidth,p.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(Y){for(let te=0;te<Y.removed.length;te++){const _e=Y.removed[te],re=E.indexOf(_e);re>=0&&(E[re]=null,T[re].disconnect(_e))}for(let te=0;te<Y.added.length;te++){const _e=Y.added[te];let re=E.indexOf(_e);if(re===-1){for(let Ie=0;Ie<T.length;Ie++)if(Ie>=E.length){E.push(_e),re=Ie;break}else if(E[Ie]===null){E[Ie]=_e,re=Ie;break}if(re===-1)break}const Ae=T[re];Ae&&Ae.connect(_e)}}const X=new I,$=new I;function k(Y,te,_e){X.setFromMatrixPosition(te.matrixWorld),$.setFromMatrixPosition(_e.matrixWorld);const re=X.distanceTo($),Ae=te.projectionMatrix.elements,Ie=_e.projectionMatrix.elements,Be=Ae[14]/(Ae[10]-1),rt=Ae[14]/(Ae[10]+1),Ve=(Ae[9]+1)/Ae[5],at=(Ae[9]-1)/Ae[5],O=(Ae[8]-1)/Ae[0],Dt=(Ie[8]+1)/Ie[0],Ye=Be*O,Ke=Be*Dt,we=re/(-O+Dt),ct=we*-O;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ct),Y.translateZ(we),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Te=Be+we,b=rt+we,_=Ye-ct,z=Ke+(re-ct),j=Ve*rt/b*Te,J=at*rt/b*Te;Y.projectionMatrix.makePerspective(_,z,j,J,Te,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function se(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let te=Y.near,_e=Y.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(_e=v.depthFar)),x.near=L.near=R.near=te,x.far=L.far=R.far=_e,(C!==x.near||V!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,V=x.far),R.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,x.layers.mask=R.layers.mask|L.layers.mask;const re=Y.parent,Ae=x.cameras;se(x,re);for(let Ie=0;Ie<Ae.length;Ie++)se(Ae[Ie],re);Ae.length===2?k(x,R,L):x.projectionMatrix.copy(R.projectionMatrix),he(Y,x,re)};function he(Y,te,_e){_e===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(_e.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Oa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let ee=null;function Me(Y,te){if(d=te.getViewerPose(u||a),g=te,d!==null){const _e=d.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let re=!1;_e.length!==x.cameras.length&&(x.cameras.length=0,re=!0);for(let Ie=0;Ie<_e.length;Ie++){const Be=_e[Ie];let rt=null;if(m!==null)rt=m.getViewport(Be);else{const at=f.getViewSubImage(p,Be);rt=at.viewport,Ie===0&&(e.setRenderTargetTextures(y,at.colorTexture,p.ignoreDepthValues?void 0:at.depthStencilTexture),e.setRenderTarget(y))}let Ve=S[Ie];Ve===void 0&&(Ve=new Gt,Ve.layers.enable(Ie),Ve.viewport=new st,S[Ie]=Ve),Ve.matrix.fromArray(Be.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Be.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(rt.x,rt.y,rt.width,rt.height),Ie===0&&(x.matrix.copy(Ve.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),re===!0&&x.cameras.push(Ve)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){const Ie=f.getDepthInformation(_e[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,s.renderState)}}for(let _e=0;_e<T.length;_e++){const re=E[_e],Ae=T[_e];re!==null&&Ae!==void 0&&Ae.update(re,te,u||a)}ee&&ee(Y,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const qe=new tc;qe.setAnimationLoop(Me),this.setAnimationLoop=function(Y){ee=Y},this.dispose=function(){}}}const Kn=new gn,gm=new dt;function _m(i,e){function t(h,c){h.matrixAutoUpdate===!0&&h.updateMatrix(),c.value.copy(h.matrix)}function n(h,c){c.color.getRGB(h.fogColor.value,Jl(i)),c.isFog?(h.fogNear.value=c.near,h.fogFar.value=c.far):c.isFogExp2&&(h.fogDensity.value=c.density)}function s(h,c,y,T,E){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(h,c):c.isMeshToonMaterial?(r(h,c),f(h,c)):c.isMeshPhongMaterial?(r(h,c),d(h,c)):c.isMeshStandardMaterial?(r(h,c),p(h,c),c.isMeshPhysicalMaterial&&m(h,c,E)):c.isMeshMatcapMaterial?(r(h,c),g(h,c)):c.isMeshDepthMaterial?r(h,c):c.isMeshDistanceMaterial?(r(h,c),v(h,c)):c.isMeshNormalMaterial?r(h,c):c.isLineBasicMaterial?(a(h,c),c.isLineDashedMaterial&&o(h,c)):c.isPointsMaterial?l(h,c,y,T):c.isSpriteMaterial?u(h,c):c.isShadowMaterial?(h.color.value.copy(c.color),h.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(h,c){h.opacity.value=c.opacity,c.color&&h.diffuse.value.copy(c.color),c.emissive&&h.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(h.map.value=c.map,t(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.bumpMap&&(h.bumpMap.value=c.bumpMap,t(c.bumpMap,h.bumpMapTransform),h.bumpScale.value=c.bumpScale,c.side===Bt&&(h.bumpScale.value*=-1)),c.normalMap&&(h.normalMap.value=c.normalMap,t(c.normalMap,h.normalMapTransform),h.normalScale.value.copy(c.normalScale),c.side===Bt&&h.normalScale.value.negate()),c.displacementMap&&(h.displacementMap.value=c.displacementMap,t(c.displacementMap,h.displacementMapTransform),h.displacementScale.value=c.displacementScale,h.displacementBias.value=c.displacementBias),c.emissiveMap&&(h.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,h.emissiveMapTransform)),c.specularMap&&(h.specularMap.value=c.specularMap,t(c.specularMap,h.specularMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest);const y=e.get(c),T=y.envMap,E=y.envMapRotation;T&&(h.envMap.value=T,Kn.copy(E),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),h.envMapRotation.value.setFromMatrix4(gm.makeRotationFromEuler(Kn)),h.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=c.reflectivity,h.ior.value=c.ior,h.refractionRatio.value=c.refractionRatio),c.lightMap&&(h.lightMap.value=c.lightMap,h.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,h.lightMapTransform)),c.aoMap&&(h.aoMap.value=c.aoMap,h.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,h.aoMapTransform))}function a(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform))}function o(h,c){h.dashSize.value=c.dashSize,h.totalSize.value=c.dashSize+c.gapSize,h.scale.value=c.scale}function l(h,c,y,T){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.size.value=c.size*y,h.scale.value=T*.5,c.map&&(h.map.value=c.map,t(c.map,h.uvTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)}function u(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.rotation.value=c.rotation,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)}function d(h,c){h.specular.value.copy(c.specular),h.shininess.value=Math.max(c.shininess,1e-4)}function f(h,c){c.gradientMap&&(h.gradientMap.value=c.gradientMap)}function p(h,c){h.metalness.value=c.metalness,c.metalnessMap&&(h.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,h.metalnessMapTransform)),h.roughness.value=c.roughness,c.roughnessMap&&(h.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,h.roughnessMapTransform)),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)}function m(h,c,y){h.ior.value=c.ior,c.sheen>0&&(h.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),h.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(h.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,h.sheenColorMapTransform)),c.sheenRoughnessMap&&(h.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,h.sheenRoughnessMapTransform))),c.clearcoat>0&&(h.clearcoat.value=c.clearcoat,h.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(h.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,h.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(h.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Bt&&h.clearcoatNormalScale.value.negate())),c.dispersion>0&&(h.dispersion.value=c.dispersion),c.iridescence>0&&(h.iridescence.value=c.iridescence,h.iridescenceIOR.value=c.iridescenceIOR,h.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(h.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,h.iridescenceMapTransform)),c.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),c.transmission>0&&(h.transmission.value=c.transmission,h.transmissionSamplerMap.value=y.texture,h.transmissionSamplerSize.value.set(y.width,y.height),c.transmissionMap&&(h.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,h.transmissionMapTransform)),h.thickness.value=c.thickness,c.thicknessMap&&(h.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=c.attenuationDistance,h.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(h.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(h.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=c.specularIntensity,h.specularColor.value.copy(c.specularColor),c.specularColorMap&&(h.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,h.specularColorMapTransform)),c.specularIntensityMap&&(h.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,c){c.matcap&&(h.matcap.value=c.matcap)}function v(h,c){const y=e.get(c).light;h.referencePosition.value.setFromMatrixPosition(y.matrixWorld),h.nearDistance.value=y.shadow.camera.near,h.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vm(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,T){const E=T.program;n.uniformBlockBinding(y,E)}function u(y,T){let E=s[y.id];E===void 0&&(g(y),E=d(y),s[y.id]=E,y.addEventListener("dispose",h));const P=T.program;n.updateUBOMapping(y,P);const w=e.render.frame;r[y.id]!==w&&(p(y),r[y.id]=w)}function d(y){const T=f();y.__bindingPointIndex=T;const E=i.createBuffer(),P=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,P,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,E),E}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const T=s[y.id],E=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,R=E.length;w<R;w++){const L=Array.isArray(E[w])?E[w]:[E[w]];for(let S=0,x=L.length;S<x;S++){const C=L[S];if(m(C,w,S,P)===!0){const V=C.__offset,H=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let G=0;G<H.length;G++){const X=H[G],$=v(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,V+B,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,B),B+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,T,E,P){const w=y.value,R=T+"_"+E;if(P[R]===void 0)return typeof w=="number"||typeof w=="boolean"?P[R]=w:P[R]=w.clone(),!0;{const L=P[R];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return P[R]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(y){const T=y.uniforms;let E=0;const P=16;for(let R=0,L=T.length;R<L;R++){const S=Array.isArray(T[R])?T[R]:[T[R]];for(let x=0,C=S.length;x<C;x++){const V=S[x],H=Array.isArray(V.value)?V.value:[V.value];for(let B=0,G=H.length;B<G;B++){const X=H[B],$=v(X),k=E%P,se=k%$.boundary,he=k+se;E+=se,he!==0&&P-he<$.storage&&(E+=P-he),V.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=E,E+=$.storage}}}const w=E%P;return w>0&&(E+=P-w),y.__size=E,y.__cache={},this}function v(y){const T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=48,T.storage=48):y.isMatrix4?(T.boundary=64,T.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),T}function h(y){const T=y.target;T.removeEventListener("dispose",h);const E=a.indexOf(T.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function c(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:u,dispose:c}}class xm{constructor(e={}){const{canvas:t=oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),v=new Int32Array(4);let h=null,c=null;const y=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=Hn,this.toneMappingExposure=1;const E=this;let P=!1,w=0,R=0,L=null,S=-1,x=null;const C=new st,V=new st;let H=null;const B=new De(0);let G=0,X=t.width,$=t.height,k=1,se=null,he=null;const ee=new st(0,0,X,$),Me=new st(0,0,X,$);let qe=!1;const Y=new eo;let te=!1,_e=!1;const re=new dt,Ae=new dt,Ie=new I,Be=new st,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function at(){return L===null?k:1}let O=n;function Dt(M,N){return t.getContext(M,N)}try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qa}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",ce,!1),O===null){const N="webgl2";if(O=Dt(N,M),O===null)throw Dt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ye,Ke,we,ct,Te,b,_,z,j,J,K,Se,oe,ge,je,ne,pe,Re,Ce,me,We,ke,lt,D;function le(){Ye=new Tf(O),Ye.init(),ke=new cm(O,Ye),Ke=new vf(O,Ye,e,ke),we=new am(O,Ye),Ke.reverseDepthBuffer&&p&&we.buffers.depth.setReversed(!0),ct=new wf(O),Te=new Xp,b=new lm(O,Ye,we,Te,Ke,ke,ct),_=new yf(E),z=new Sf(E),j=new Dh(O),lt=new gf(O,j),J=new bf(O,j,ct,lt),K=new Cf(O,J,j,ct),Ce=new Rf(O,Ke,b),ne=new xf(Te),Se=new Wp(E,_,z,Ye,Ke,lt,ne),oe=new _m(E,Te),ge=new Yp,je=new Qp(Ye),Re=new mf(E,_,z,we,K,m,l),pe=new sm(E,K,Ke),D=new vm(O,ct,Ke,we),me=new _f(O,Ye,ct),We=new Af(O,Ye,ct),ct.programs=Se.programs,E.capabilities=Ke,E.extensions=Ye,E.properties=Te,E.renderLists=ge,E.shadowMap=pe,E.state=we,E.info=ct}le();const q=new mm(E,O);this.xr=q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const M=Ye.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ye.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(M){M!==void 0&&(k=M,this.setSize(X,$,!1))},this.getSize=function(M){return M.set(X,$)},this.setSize=function(M,N,F=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=M,$=N,t.width=Math.floor(M*k),t.height=Math.floor(N*k),F===!0&&(t.style.width=M+"px",t.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(X*k,$*k).floor()},this.setDrawingBufferSize=function(M,N,F){X=M,$=N,k=F,t.width=Math.floor(M*F),t.height=Math.floor(N*F),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(C)},this.getViewport=function(M){return M.copy(ee)},this.setViewport=function(M,N,F,W){M.isVector4?ee.set(M.x,M.y,M.z,M.w):ee.set(M,N,F,W),we.viewport(C.copy(ee).multiplyScalar(k).round())},this.getScissor=function(M){return M.copy(Me)},this.setScissor=function(M,N,F,W){M.isVector4?Me.set(M.x,M.y,M.z,M.w):Me.set(M,N,F,W),we.scissor(V.copy(Me).multiplyScalar(k).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(M){we.setScissorTest(qe=M)},this.setOpaqueSort=function(M){se=M},this.setTransparentSort=function(M){he=M},this.getClearColor=function(M){return M.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(M=!0,N=!0,F=!0){let W=0;if(M){let U=!1;if(L!==null){const ie=L.texture.format;U=ie===Qa||ie===Ja||ie===ja}if(U){const ie=L.texture.type,ue=ie===In||ie===ri||ie===os||ie===Pi||ie===$a||ie===Za,ye=Re.getClearColor(),xe=Re.getClearAlpha(),Le=ye.r,Ne=ye.g,Ee=ye.b;ue?(g[0]=Le,g[1]=Ne,g[2]=Ee,g[3]=xe,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Le,v[1]=Ne,v[2]=Ee,v[3]=xe,O.clearBufferiv(O.COLOR,0,v))}else W|=O.COLOR_BUFFER_BIT}N&&(W|=O.DEPTH_BUFFER_BIT),F&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),ge.dispose(),je.dispose(),Te.dispose(),_.dispose(),z.dispose(),K.dispose(),lt.dispose(),D.dispose(),Se.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ln),q.removeEventListener("sessionend",li),_n.stop()};function Z(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const M=ct.autoReset,N=pe.enabled,F=pe.autoUpdate,W=pe.needsUpdate,U=pe.type;le(),ct.autoReset=M,pe.enabled=N,pe.autoUpdate=F,pe.needsUpdate=W,pe.type=U}function ce(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function He(M){const N=M.target;N.removeEventListener("dispose",He),ut(N)}function ut(M){gt(M),Te.remove(M)}function gt(M){const N=Te.get(M).programs;N!==void 0&&(N.forEach(function(F){Se.releaseProgram(F)}),M.isShaderMaterial&&Se.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,F,W,U,ie){N===null&&(N=rt);const ue=U.isMesh&&U.matrixWorld.determinant()<0,ye=hr(M,N,F,W,U);we.setMaterial(W,ue);let xe=F.index,Le=1;if(W.wireframe===!0){if(xe=J.getWireframeAttribute(F),xe===void 0)return;Le=2}const Ne=F.drawRange,Ee=F.attributes.position;let Je=Ne.start*Le,be=(Ne.start+Ne.count)*Le;ie!==null&&(Je=Math.max(Je,ie.start*Le),be=Math.min(be,(ie.start+ie.count)*Le)),xe!==null?(Je=Math.max(Je,0),be=Math.min(be,xe.count)):Ee!=null&&(Je=Math.max(Je,0),be=Math.min(be,Ee.count));const Ue=be-Je;if(Ue<0||Ue===1/0)return;lt.setup(U,W,ye,F,xe);let nt,Pe=me;if(xe!==null&&(nt=j.get(xe),Pe=We,Pe.setIndex(nt)),U.isMesh)W.wireframe===!0?(we.setLineWidth(W.wireframeLinewidth*at()),Pe.setMode(O.LINES)):Pe.setMode(O.TRIANGLES);else if(U.isLine){let fe=W.linewidth;fe===void 0&&(fe=1),we.setLineWidth(fe*at()),U.isLineSegments?Pe.setMode(O.LINES):U.isLineLoop?Pe.setMode(O.LINE_LOOP):Pe.setMode(O.LINE_STRIP)}else U.isPoints?Pe.setMode(O.POINTS):U.isSprite&&Pe.setMode(O.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Pe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))Pe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const fe=U._multiDrawStarts,Xe=U._multiDrawCounts,$e=U._multiDrawCount,Nt=xe?j.get(xe).bytesPerElement:1,nn=Te.get(W).currentProgram.getUniforms();for(let _t=0;_t<$e;_t++)nn.setValue(O,"_gl_DrawID",_t),Pe.render(fe[_t]/Nt,Xe[_t])}else if(U.isInstancedMesh)Pe.renderInstances(Je,Ue,U.count);else if(F.isInstancedBufferGeometry){const fe=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Xe=Math.min(F.instanceCount,fe);Pe.renderInstances(Je,Ue,Xe)}else Pe.render(Je,Ue)};function tt(M,N,F){M.transparent===!0&&M.side===Vt&&M.forceSinglePass===!1?(M.side=Bt,M.needsUpdate=!0,ci(M,N,F),M.side=zn,M.needsUpdate=!0,ci(M,N,F),M.side=Vt):ci(M,N,F)}this.compile=function(M,N,F=null){F===null&&(F=M),c=je.get(F),c.init(N),T.push(c),F.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(c.pushLight(U),U.castShadow&&c.pushShadow(U))}),M!==F&&M.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(c.pushLight(U),U.castShadow&&c.pushShadow(U))}),c.setupLights();const W=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ie=U.material;if(ie)if(Array.isArray(ie))for(let ue=0;ue<ie.length;ue++){const ye=ie[ue];tt(ye,F,U),W.add(ye)}else tt(ie,F,U),W.add(ie)}),T.pop(),c=null,W},this.compileAsync=function(M,N,F=null){const W=this.compile(M,N,F);return new Promise(U=>{function ie(){if(W.forEach(function(ue){Te.get(ue).currentProgram.isReady()&&W.delete(ue)}),W.size===0){U(M);return}setTimeout(ie,10)}Ye.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let St=null;function Kt(M){St&&St(M)}function Ln(){_n.stop()}function li(){_n.start()}const _n=new tc;_n.setAnimationLoop(Kt),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(M){St=M,q.setAnimationLoop(M),M===null?_n.stop():_n.start()},q.addEventListener("sessionstart",Ln),q.addEventListener("sessionend",li),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),M.isScene===!0&&M.onBeforeRender(E,M,N,L),c=je.get(M,T.length),c.init(N),T.push(c),Ae.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Ae),_e=this.localClippingEnabled,te=ne.init(this.clippingPlanes,_e),h=ge.get(M,y.length),h.init(),y.push(h),q.enabled===!0&&q.isPresenting===!0){const ie=E.xr.getDepthSensingMesh();ie!==null&&Ki(ie,N,-1/0,E.sortObjects)}Ki(M,N,0,E.sortObjects),h.finish(),E.sortObjects===!0&&h.sort(se,he),Ve=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ve&&Re.addToRenderList(h,M),this.info.render.frame++,te===!0&&ne.beginShadows();const F=c.state.shadowsArray;pe.render(F,M,N),te===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=h.opaque,U=h.transmissive;if(c.setupLights(),N.isArrayCamera){const ie=N.cameras;if(U.length>0)for(let ue=0,ye=ie.length;ue<ye;ue++){const xe=ie[ue];fs(W,U,M,xe)}Ve&&Re.render(M);for(let ue=0,ye=ie.length;ue<ye;ue++){const xe=ie[ue];$i(h,M,xe,xe.viewport)}}else U.length>0&&fs(W,U,M,N),Ve&&Re.render(M),$i(h,M,N);L!==null&&(b.updateMultisampleRenderTarget(L),b.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(E,M,N),lt.resetDefaultState(),S=-1,x=null,T.pop(),T.length>0?(c=T[T.length-1],te===!0&&ne.setGlobalState(E.clippingPlanes,c.state.camera)):c=null,y.pop(),y.length>0?h=y[y.length-1]:h=null};function Ki(M,N,F,W){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)F=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)c.pushLight(M),M.castShadow&&c.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Y.intersectsSprite(M)){W&&Be.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ae);const ue=K.update(M),ye=M.material;ye.visible&&h.push(M,ue,ye,F,Be.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Y.intersectsObject(M))){const ue=K.update(M),ye=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Be.copy(M.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Be.copy(ue.boundingSphere.center)),Be.applyMatrix4(M.matrixWorld).applyMatrix4(Ae)),Array.isArray(ye)){const xe=ue.groups;for(let Le=0,Ne=xe.length;Le<Ne;Le++){const Ee=xe[Le],Je=ye[Ee.materialIndex];Je&&Je.visible&&h.push(M,ue,Je,F,Be.z,Ee)}}else ye.visible&&h.push(M,ue,ye,F,Be.z,null)}}const ie=M.children;for(let ue=0,ye=ie.length;ue<ye;ue++)Ki(ie[ue],N,F,W)}function $i(M,N,F,W){const U=M.opaque,ie=M.transmissive,ue=M.transparent;c.setupLightsView(F),te===!0&&ne.setGlobalState(E.clippingPlanes,F),W&&we.viewport(C.copy(W)),U.length>0&&Gn(U,N,F),ie.length>0&&Gn(ie,N,F),ue.length>0&&Gn(ue,N,F),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function fs(M,N,F,W){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[W.id]===void 0&&(c.state.transmissionRenderTarget[W.id]=new Qt(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?pn:In,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const ie=c.state.transmissionRenderTarget[W.id],ue=W.viewport||C;ie.setSize(ue.z,ue.w);const ye=E.getRenderTarget();E.setRenderTarget(ie),E.getClearColor(B),G=E.getClearAlpha(),G<1&&E.setClearColor(16777215,.5),E.clear(),Ve&&Re.render(F);const xe=E.toneMapping;E.toneMapping=Hn;const Le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),c.setupLightsView(W),te===!0&&ne.setGlobalState(E.clippingPlanes,W),Gn(M,F,W),b.updateMultisampleRenderTarget(ie),b.updateRenderTargetMipmap(ie),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ee=0,Je=N.length;Ee<Je;Ee++){const be=N[Ee],Ue=be.object,nt=be.geometry,Pe=be.material,fe=be.group;if(Pe.side===Vt&&Ue.layers.test(W.layers)){const Xe=Pe.side;Pe.side=Bt,Pe.needsUpdate=!0,Zi(Ue,F,W,nt,Pe,fe),Pe.side=Xe,Pe.needsUpdate=!0,Ne=!0}}Ne===!0&&(b.updateMultisampleRenderTarget(ie),b.updateRenderTargetMipmap(ie))}E.setRenderTarget(ye),E.setClearColor(B,G),Le!==void 0&&(W.viewport=Le),E.toneMapping=xe}function Gn(M,N,F){const W=N.isScene===!0?N.overrideMaterial:null;for(let U=0,ie=M.length;U<ie;U++){const ue=M[U],ye=ue.object,xe=ue.geometry,Le=W===null?ue.material:W,Ne=ue.group;ye.layers.test(F.layers)&&Zi(ye,N,F,xe,Le,Ne)}}function Zi(M,N,F,W,U,ie){M.onBeforeRender(E,N,F,W,U,ie),M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(E,N,F,W,M,ie),U.transparent===!0&&U.side===Vt&&U.forceSinglePass===!1?(U.side=Bt,U.needsUpdate=!0,E.renderBufferDirect(F,N,W,U,M,ie),U.side=zn,U.needsUpdate=!0,E.renderBufferDirect(F,N,W,U,M,ie),U.side=Vt):E.renderBufferDirect(F,N,W,U,M,ie),M.onAfterRender(E,N,F,W,U,ie)}function ci(M,N,F){N.isScene!==!0&&(N=rt);const W=Te.get(M),U=c.state.lights,ie=c.state.shadowsArray,ue=U.state.version,ye=Se.getParameters(M,U.state,ie,N,F),xe=Se.getProgramCacheKey(ye);let Le=W.programs;W.environment=M.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(M.isMeshStandardMaterial?z:_).get(M.envMap||W.environment),W.envMapRotation=W.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Le===void 0&&(M.addEventListener("dispose",He),Le=new Map,W.programs=Le);let Ne=Le.get(xe);if(Ne!==void 0){if(W.currentProgram===Ne&&W.lightsStateVersion===ue)return ms(M,ye),Ne}else ye.uniforms=Se.getUniforms(M),M.onBeforeCompile(ye,E),Ne=Se.acquireProgram(ye,xe),Le.set(xe,Ne),W.uniforms=ye.uniforms;const Ee=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ee.clippingPlanes=ne.uniform),ms(M,ye),W.needsLights=gs(M),W.lightsStateVersion=ue,W.needsLights&&(Ee.ambientLightColor.value=U.state.ambient,Ee.lightProbe.value=U.state.probe,Ee.directionalLights.value=U.state.directional,Ee.directionalLightShadows.value=U.state.directionalShadow,Ee.spotLights.value=U.state.spot,Ee.spotLightShadows.value=U.state.spotShadow,Ee.rectAreaLights.value=U.state.rectArea,Ee.ltc_1.value=U.state.rectAreaLTC1,Ee.ltc_2.value=U.state.rectAreaLTC2,Ee.pointLights.value=U.state.point,Ee.pointLightShadows.value=U.state.pointShadow,Ee.hemisphereLights.value=U.state.hemi,Ee.directionalShadowMap.value=U.state.directionalShadowMap,Ee.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ee.spotShadowMap.value=U.state.spotShadowMap,Ee.spotLightMatrix.value=U.state.spotLightMatrix,Ee.spotLightMap.value=U.state.spotLightMap,Ee.pointShadowMap.value=U.state.pointShadowMap,Ee.pointShadowMatrix.value=U.state.pointShadowMatrix),W.currentProgram=Ne,W.uniformsList=null,Ne}function ps(M){if(M.uniformsList===null){const N=M.currentProgram.getUniforms();M.uniformsList=$s.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function ms(M,N){const F=Te.get(M);F.outputColorSpace=N.outputColorSpace,F.batching=N.batching,F.batchingColor=N.batchingColor,F.instancing=N.instancing,F.instancingColor=N.instancingColor,F.instancingMorph=N.instancingMorph,F.skinning=N.skinning,F.morphTargets=N.morphTargets,F.morphNormals=N.morphNormals,F.morphColors=N.morphColors,F.morphTargetsCount=N.morphTargetsCount,F.numClippingPlanes=N.numClippingPlanes,F.numIntersection=N.numClipIntersection,F.vertexAlphas=N.vertexAlphas,F.vertexTangents=N.vertexTangents,F.toneMapping=N.toneMapping}function hr(M,N,F,W,U){N.isScene!==!0&&(N=rt),b.resetTextureUnits();const ie=N.fog,ue=W.isMeshStandardMaterial?N.environment:null,ye=L===null?E.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Gi,xe=(W.isMeshStandardMaterial?z:_).get(W.envMap||ue),Le=W.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ne=!!F.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!F.morphAttributes.position,Je=!!F.morphAttributes.normal,be=!!F.morphAttributes.color;let Ue=Hn;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ue=E.toneMapping);const nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Pe=nt!==void 0?nt.length:0,fe=Te.get(W),Xe=c.state.lights;if(te===!0&&(_e===!0||M!==x)){const kt=M===x&&W.id===S;ne.setState(W,M,kt)}let $e=!1;W.version===fe.__version?(fe.needsLights&&fe.lightsStateVersion!==Xe.state.version||fe.outputColorSpace!==ye||U.isBatchedMesh&&fe.batching===!1||!U.isBatchedMesh&&fe.batching===!0||U.isBatchedMesh&&fe.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&fe.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&fe.instancing===!1||!U.isInstancedMesh&&fe.instancing===!0||U.isSkinnedMesh&&fe.skinning===!1||!U.isSkinnedMesh&&fe.skinning===!0||U.isInstancedMesh&&fe.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&fe.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&fe.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&fe.instancingMorph===!1&&U.morphTexture!==null||fe.envMap!==xe||W.fog===!0&&fe.fog!==ie||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==ne.numPlanes||fe.numIntersection!==ne.numIntersection)||fe.vertexAlphas!==Le||fe.vertexTangents!==Ne||fe.morphTargets!==Ee||fe.morphNormals!==Je||fe.morphColors!==be||fe.toneMapping!==Ue||fe.morphTargetsCount!==Pe)&&($e=!0):($e=!0,fe.__version=W.version);let Nt=fe.currentProgram;$e===!0&&(Nt=ci(W,N,U));let nn=!1,_t=!1,bt=!1;const it=Nt.getUniforms(),At=fe.uniforms;if(we.useProgram(Nt.program)&&(nn=!0,_t=!0,bt=!0),W.id!==S&&(S=W.id,_t=!0),nn||x!==M){we.buffers.depth.getReversed()?(re.copy(M.projectionMatrix),ch(re),hh(re),it.setValue(O,"projectionMatrix",re)):it.setValue(O,"projectionMatrix",M.projectionMatrix),it.setValue(O,"viewMatrix",M.matrixWorldInverse);const Ht=it.map.cameraPosition;Ht!==void 0&&Ht.setValue(O,Ie.setFromMatrixPosition(M.matrixWorld)),Ke.logarithmicDepthBuffer&&it.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&it.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,_t=!0,bt=!0)}if(U.isSkinnedMesh){it.setOptional(O,U,"bindMatrix"),it.setOptional(O,U,"bindMatrixInverse");const kt=U.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),it.setValue(O,"boneTexture",kt.boneTexture,b))}U.isBatchedMesh&&(it.setOptional(O,U,"batchingTexture"),it.setValue(O,"batchingTexture",U._matricesTexture,b),it.setOptional(O,U,"batchingIdTexture"),it.setValue(O,"batchingIdTexture",U._indirectTexture,b),it.setOptional(O,U,"batchingColorTexture"),U._colorsTexture!==null&&it.setValue(O,"batchingColorTexture",U._colorsTexture,b));const vn=F.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&Ce.update(U,F,Nt),(_t||fe.receiveShadow!==U.receiveShadow)&&(fe.receiveShadow=U.receiveShadow,it.setValue(O,"receiveShadow",U.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(At.envMap.value=xe,At.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(At.envMapIntensity.value=N.environmentIntensity),_t&&(it.setValue(O,"toneMappingExposure",E.toneMappingExposure),fe.needsLights&&ur(At,bt),ie&&W.fog===!0&&oe.refreshFogUniforms(At,ie),oe.refreshMaterialUniforms(At,W,k,$,c.state.transmissionRenderTarget[M.id]),$s.upload(O,ps(fe),At,b)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&($s.upload(O,ps(fe),At,b),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&it.setValue(O,"center",U.center),it.setValue(O,"modelViewMatrix",U.modelViewMatrix),it.setValue(O,"normalMatrix",U.normalMatrix),it.setValue(O,"modelMatrix",U.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const kt=W.uniformsGroups;for(let Ht=0,$t=kt.length;Ht<$t;Ht++){const hi=kt[Ht];D.update(hi,Nt),D.bind(hi,Nt)}}return Nt}function ur(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function gs(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,N,F){Te.get(M.texture).__webglTexture=N,Te.get(M.depthTexture).__webglTexture=F;const W=Te.get(M);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=F===void 0,W.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,N){const F=Te.get(M);F.__webglFramebuffer=N,F.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,F=0){L=M,w=N,R=F;let W=!0,U=null,ie=!1,ue=!1;if(M){const xe=Te.get(M);if(xe.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(O.FRAMEBUFFER,null),W=!1;else if(xe.__webglFramebuffer===void 0)b.setupRenderTarget(M);else if(xe.__hasExternalTextures)b.rebindTextures(M,Te.get(M.texture).__webglTexture,Te.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ee=M.depthTexture;if(xe.__boundDepthTexture!==Ee){if(Ee!==null&&Te.has(Ee)&&(M.width!==Ee.image.width||M.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(M)}}const Le=M.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ue=!0);const Ne=Te.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ne[N])?U=Ne[N][F]:U=Ne[N],ie=!0):M.samples>0&&b.useMultisampledRTT(M)===!1?U=Te.get(M).__webglMultisampledFramebuffer:Array.isArray(Ne)?U=Ne[F]:U=Ne,C.copy(M.viewport),V.copy(M.scissor),H=M.scissorTest}else C.copy(ee).multiplyScalar(k).floor(),V.copy(Me).multiplyScalar(k).floor(),H=qe;if(we.bindFramebuffer(O.FRAMEBUFFER,U)&&W&&we.drawBuffers(M,U),we.viewport(C),we.scissor(V),we.setScissorTest(H),ie){const xe=Te.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,F)}else if(ue){const xe=Te.get(M.texture),Le=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.__webglTexture,F||0,Le)}S=-1},this.readRenderTargetPixels=function(M,N,F,W,U,ie,ue){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(ye=ye[ue]),ye){we.bindFramebuffer(O.FRAMEBUFFER,ye);try{const xe=M.texture,Le=xe.format,Ne=xe.type;if(!Ke.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-W&&F>=0&&F<=M.height-U&&O.readPixels(N,F,W,U,ke.convert(Le),ke.convert(Ne),ie)}finally{const xe=L!==null?Te.get(L).__webglFramebuffer:null;we.bindFramebuffer(O.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(M,N,F,W,U,ie,ue){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(ye=ye[ue]),ye){const xe=M.texture,Le=xe.format,Ne=xe.type;if(!Ke.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=M.width-W&&F>=0&&F<=M.height-U){we.bindFramebuffer(O.FRAMEBUFFER,ye);const Ee=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ee),O.bufferData(O.PIXEL_PACK_BUFFER,ie.byteLength,O.STREAM_READ),O.readPixels(N,F,W,U,ke.convert(Le),ke.convert(Ne),0);const Je=L!==null?Te.get(L).__webglFramebuffer:null;we.bindFramebuffer(O.FRAMEBUFFER,Je);const be=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await lh(O,be,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ee),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ie),O.deleteBuffer(Ee),O.deleteSync(be),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,N=null,F=0){M.isTexture!==!0&&(is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,M=arguments[1]);const W=Math.pow(2,-F),U=Math.floor(M.image.width*W),ie=Math.floor(M.image.height*W),ue=N!==null?N.x:0,ye=N!==null?N.y:0;b.setTexture2D(M,0),O.copyTexSubImage2D(O.TEXTURE_2D,F,0,0,ue,ye,U,ie),we.unbindTexture()},this.copyTextureToTexture=function(M,N,F=null,W=null,U=0){M.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,M=arguments[1],N=arguments[2],U=arguments[3]||0,F=null);let ie,ue,ye,xe,Le,Ne,Ee,Je,be;const Ue=M.isCompressedTexture?M.mipmaps[U]:M.image;F!==null?(ie=F.max.x-F.min.x,ue=F.max.y-F.min.y,ye=F.isBox3?F.max.z-F.min.z:1,xe=F.min.x,Le=F.min.y,Ne=F.isBox3?F.min.z:0):(ie=Ue.width,ue=Ue.height,ye=Ue.depth||1,xe=0,Le=0,Ne=0),W!==null?(Ee=W.x,Je=W.y,be=W.z):(Ee=0,Je=0,be=0);const nt=ke.convert(N.format),Pe=ke.convert(N.type);let fe;N.isData3DTexture?(b.setTexture3D(N,0),fe=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(b.setTexture2DArray(N,0),fe=O.TEXTURE_2D_ARRAY):(b.setTexture2D(N,0),fe=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const Xe=O.getParameter(O.UNPACK_ROW_LENGTH),$e=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Nt=O.getParameter(O.UNPACK_SKIP_PIXELS),nn=O.getParameter(O.UNPACK_SKIP_ROWS),_t=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ue.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ue.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,xe),O.pixelStorei(O.UNPACK_SKIP_ROWS,Le),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ne);const bt=M.isDataArrayTexture||M.isData3DTexture,it=N.isDataArrayTexture||N.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){const At=Te.get(M),vn=Te.get(N),kt=Te.get(At.__renderTarget),Ht=Te.get(vn.__renderTarget);we.bindFramebuffer(O.READ_FRAMEBUFFER,kt.__webglFramebuffer),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let $t=0;$t<ye;$t++)bt&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.get(M).__webglTexture,U,Ne+$t),M.isDepthTexture?(it&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.get(N).__webglTexture,U,be+$t),O.blitFramebuffer(xe,Le,ie,ue,Ee,Je,ie,ue,O.DEPTH_BUFFER_BIT,O.NEAREST)):it?O.copyTexSubImage3D(fe,U,Ee,Je,be+$t,xe,Le,ie,ue):O.copyTexSubImage2D(fe,U,Ee,Je,be+$t,xe,Le,ie,ue);we.bindFramebuffer(O.READ_FRAMEBUFFER,null),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else it?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(fe,U,Ee,Je,be,ie,ue,ye,nt,Pe,Ue.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(fe,U,Ee,Je,be,ie,ue,ye,nt,Ue.data):O.texSubImage3D(fe,U,Ee,Je,be,ie,ue,ye,nt,Pe,Ue):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,U,Ee,Je,ie,ue,nt,Pe,Ue.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,U,Ee,Je,Ue.width,Ue.height,nt,Ue.data):O.texSubImage2D(O.TEXTURE_2D,U,Ee,Je,ie,ue,nt,Pe,Ue);O.pixelStorei(O.UNPACK_ROW_LENGTH,Xe),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,$e),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Nt),O.pixelStorei(O.UNPACK_SKIP_ROWS,nn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,_t),U===0&&N.generateMipmaps&&O.generateMipmap(fe),we.unbindTexture()},this.copyTextureToTexture3D=function(M,N,F=null,W=null,U=0){return M.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,W=arguments[1]||null,M=arguments[2],N=arguments[3],U=arguments[4]||0),is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,N,F,W,U)},this.initRenderTarget=function(M){Te.get(M).__webglFramebuffer===void 0&&b.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),we.unbindTexture()},this.resetState=function(){w=0,R=0,L=null,we.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}class io{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new io(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class oc extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class lc extends Wi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dl=new dt,ka=new Yl,Bs=new sr,ks=new I;class ym extends Mt{constructor(e=new Wt,t=new lc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(s),Bs.radius+=r,e.ray.intersectsSphere(Bs)===!1)return;dl.copy(s).invert(),ka.copy(e.ray).applyMatrix4(dl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,f=n.attributes.position;if(u!==null){const p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=p,v=m;g<v;g++){const h=u.getX(g);ks.fromBufferAttribute(f,h),fl(ks,h,l,s,e,t,this)}}else{const p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=p,v=m;g<v;g++)ks.fromBufferAttribute(f,g),fl(ks,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function fl(i,e,t,n,s,r,a){const o=ka.distanceSqToPoint(i);if(o<t){const l=new I;ka.closestPointToPoint(i,l),l.applyMatrix4(n);const u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Em extends Pt{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class so extends Wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],u=new I,d=new Fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){const m=n+f/t*s;u.x=e*Math.cos(m),u.y=e*Math.sin(m),a.push(u.x,u.y,u.z),o.push(0,0,1),d.x=(a[p]/e+1)/2,d.y=(a[p+1]/e+1)/2,l.push(d.x,d.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new so(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class jt extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const u=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],p=[],m=[];let g=0;const v=[],h=n/2;let c=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(p,3)),this.setAttribute("uv",new pt(m,2));function y(){const E=new I,P=new I;let w=0;const R=(t-e)/n;for(let L=0;L<=r;L++){const S=[],x=L/r,C=x*(t-e)+e;for(let V=0;V<=s;V++){const H=V/s,B=H*l+o,G=Math.sin(B),X=Math.cos(B);P.x=C*G,P.y=-x*n+h,P.z=C*X,f.push(P.x,P.y,P.z),E.set(G,R,X).normalize(),p.push(E.x,E.y,E.z),m.push(H,1-x),S.push(g++)}v.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){const x=v[S][L],C=v[S+1][L],V=v[S+1][L+1],H=v[S][L+1];(e>0||S!==0)&&(d.push(x,C,H),w+=3),(t>0||S!==r-1)&&(d.push(C,V,H),w+=3)}u.addGroup(c,w,0),c+=w}function T(E){const P=g,w=new Fe,R=new I;let L=0;const S=E===!0?e:t,x=E===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,h*x,0),p.push(0,x,0),m.push(.5,.5),g++;const C=g;for(let V=0;V<=s;V++){const B=V/s*l+o,G=Math.cos(B),X=Math.sin(B);R.x=S*X,R.y=h*x,R.z=S*G,f.push(R.x,R.y,R.z),p.push(0,x,0),w.x=G*.5+.5,w.y=X*.5*x+.5,m.push(w.x,w.y),g++}for(let V=0;V<s;V++){const H=P+V,B=C+V;E===!0?d.push(B,B+1,H):d.push(B+1,B,H),L+=3}u.addGroup(c,L,E===!0?1:2),c+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ei extends jt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ei(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ii extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let u=0;const d=[],f=new I,p=new I,m=[],g=[],v=[],h=[];for(let c=0;c<=n;c++){const y=[],T=c/n;let E=0;c===0&&a===0?E=.5/t:c===n&&l===Math.PI&&(E=-.5/t);for(let P=0;P<=t;P++){const w=P/t;f.x=-e*Math.cos(s+w*r)*Math.sin(a+T*o),f.y=e*Math.cos(a+T*o),f.z=e*Math.sin(s+w*r)*Math.sin(a+T*o),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),h.push(w+E,1-T),y.push(u++)}d.push(y)}for(let c=0;c<n;c++)for(let y=0;y<t;y++){const T=d[c][y+1],E=d[c][y],P=d[c+1][y],w=d[c+1][y+1];(c!==0||a>0)&&m.push(T,E,w),(c!==n-1||l<Math.PI)&&m.push(E,P,w)}this.setIndex(m),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ro extends Wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],u=[],d=new I,f=new I,p=new I;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const v=g/s*r,h=m/n*Math.PI*2;f.x=(e+t*Math.cos(h))*Math.cos(v),f.y=(e+t*Math.cos(h))*Math.sin(v),f.z=t*Math.sin(h),o.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(g/s),u.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const v=(s+1)*m+g-1,h=(s+1)*(m-1)+g-1,c=(s+1)*(m-1)+g,y=(s+1)*m+g;a.push(v,h,y),a.push(h,c,y)}this.setIndex(a),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Mm extends Lt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Ze extends Wi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hs extends Ze{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}const pl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Sm{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return u.push(d,f),this},this.removeHandler=function(d){const f=u.indexOf(d);return f!==-1&&u.splice(f,2),this},this.getHandler=function(d){for(let f=0,p=u.length;f<p;f+=2){const m=u[f],g=u[f+1];if(m.global&&(m.lastIndex=0),m.test(d))return g}return null}}}const Tm=new Sm;class ao{constructor(e){this.manager=e!==void 0?e:Tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ao.DEFAULT_MATERIAL_NAME="__DEFAULT";class bm extends ao{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=pl.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=ls("img");function l(){d(),pl.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(f){d(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Am extends ao{constructor(e){super(e)}load(e,t,n,s){const r=new Pt,a=new bm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class ar extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class wm extends ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Vr=new dt,ml=new I,gl=new I;class cc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ml.setFromMatrixPosition(e.matrixWorld),t.position.copy(ml),gl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gl),t.updateMatrixWorld(),Vr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const _l=new dt,ns=new I,Wr=new I;class Rm extends cc{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ns.setFromMatrixPosition(e.matrixWorld),n.position.copy(ns),Wr.copy(n.position),Wr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wr),n.updateMatrixWorld(),s.makeTranslation(-ns.x,-ns.y,-ns.z),_l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l)}}class Ct extends ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Cm extends cc{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Im extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Cm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Lm extends ar{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Pm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=vl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function vl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qa);const hc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class qi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Dm=new to(-1,1,1,-1,0,1);class Nm extends Wt{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}}const Um=new Nm;class oo{constructor(e){this._mesh=new Oe(Um,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Dm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class uc extends qi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ui.clone(e.uniforms),this.material=new Lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new oo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class xl extends qi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Om extends qi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Fm{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Fe);this._width=n.width,this._height=n.height,t=new Qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uc(hc),this.copyPass.material.blending=Rn,this.clock=new Pm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}xl!==void 0&&(a instanceof xl?n=!0:a instanceof Om&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Bm extends qi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new De}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const km={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Fi extends qi{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Fe(e.x,e.y):new Fe(256,256),this.clearColor=new De(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qt(r,a,{type:pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const p=new Qt(r,a,{type:pn});p.texture.name="UnrealBloomPass.h"+f,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const m=new Qt(r,a,{type:pn});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}const o=km;this.highPassUniforms=Ui.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Lt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Fe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=hc;this.copyUniforms=Ui.clone(d.uniforms),this.blendMaterial=new Lt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:jr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new De,this.oldClearAlpha=1,this.basic=new Et,this.fsQuad=new oo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Fe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Fi.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Fi.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Lt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Fe(.5,.5)},direction:{value:new Fe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Fi.BlurDirectionX=new Fe(1,0);Fi.BlurDirectionY=new Fe(0,1);const Hm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class zm extends qi{constructor(){super();const e=Hm;this.uniforms=Ui.clone(e.uniforms),this.material=new Mm({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new oo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qe.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Al?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Rl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Il&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Gm={invoice_2057:{id:"invoice_2057",title:"CONDUIT SHEET // TH-2057-237-K",category:"PAPER SLIP",location:"3rd Floor — Behind Walnut Paneling",body:`PROJECT: OLD DISTRICT 6-UNIT PROTOTYPE (BLDG 04)
ARCHITECT OF RECORD: J. K. // CO-SIGN: E. VANCE (UNIT 2B)
SERIAL: TH-2057-237-K

NOTES:
Service bypass conduit installed behind 3rd-floor walnut wainscoting per Team Hybrid transparency mandate. All 6 units originally shared an open analog mesh before Directorate Retrofit 09.

HANDWRITTEN PENCIL MARGIN (E. VANCE):
"Jonas — if they seal my door after the Zephyr vote, my keypad prefix is still the old Strangelove joke you made in '57: 1-1-4. Facilities still keeps the last digit taped downstairs."`},wall_terminal:{id:"wall_terminal",title:"DIRECTORATE TERMINAL // CITIZEN BRIEF",category:"ECHO CONSOLE",location:"Jonas's Apartment — West Wall",body:`CITIZEN: JONAS K. // SYNC SCORE: 88.9% (412 DAYS FLAT)
STATUS: NOMINAL

SCHEDULE:
• 20:30 — Compatibility Review w/ ELENA V. (4th St. Overpass)
• OVERDUE — Civic Micro-Task #402 (Kiosk CRM-114)
• CHANNEL 01 TONIGHT: Digital Debutante Gala — 'Own Your Baseline!'

[UNPARSED BUFFER FRAGMENT — CHECKSUM MISMATCH]
ARCHIVE_STREAM // RECIPIENT: M.T. // ITERATION: 01 // STATUS: OPEN`},comm_plaque:{id:"comm_plaque",title:"2057 TEAM HYBRID COMMENDATION PLAQUE",category:"PERSONAL EFFECT",location:"Jonas's Apartment — Above Desk",body:`Brushed steel, dulled by twenty years of quiet dust. The engraving reads:

"IN GRATITUDE TO THE FOUNDING ARCHITECTS OF DISTRICT 04 — MAY THE MACHINE SHARE THE WEIGHT, NEVER THE WILL. — K. & J., 2057."

Funny how quickly 'K.' stopped signing his initials beside yours.`},old_magazines:{id:"old_magazines",title:"STACK OF PRINT ARCHITECTURAL QUARTERLIES",category:"FOUND OBJECT",location:"Jonas's Apartment — Coffee Table",body:`Yellowing glossy paper from 2059. The cover headline boasts: 'ZEPHYR TOWER PHASE I: WHY PROXIMITY TO THE CORE ELEVATES HUMAN SYNERGY.'

Tucked inside page 44 is an unmailed postcard with a smudge of ink—no address, only a phone-booth sketch and the words: 'Ask Miles about the quiet shelf.'`},maint_slip:{id:"maint_slip",title:"FACILITIES WORK ORDER #09-B",category:"FOUND OBJECT",location:"Building 04 — Hallway Notice Board",body:`CONCORDANCE DIRECTORATE FACILITIES — DISTRICT 04
SUBJECT: UNIT 2B ADMINISTRATIVE SEAL

Former occupant (E. Vance) transferred to Cooperative Re-Training (36 months prior). Unit sealed pending Zephyr Annex reallocation.

After-hours facilities suffix cycled to: [ 7 ]
Tampering with Directorate door seals adjusts Citizen Sync Score automatically.`},trash_receipt:{id:"trash_receipt",title:"DAMP THERMAL RECEIPT (CRUMPLED)",category:"ODD FRAGMENT",location:"4th Street — Curbside Bin",body:`MERCY GENERAL PHARMACY — SUB-LEVEL SUPPLY
BATCH: LZ-114 // QUARANTINE HOLD — DO NOT FLASH WITHOUT DIRECTORATE SIGN-OFF.

Most of the ink has bled into the rainwater. You have no idea what a hospital firmware batch is doing in a 4th Street trash bin.`},debutante_poster:{id:"debutante_poster",title:"WEATHERED BILLBOARD: DIGITAL DEBUTANTE GALA",category:"STREET OBSERVATION",location:"4th Street — East Facade",body:`A spotless, airbrushed young Ascendant beams down through the drizzle. Caption:

"96.4% SYNC. ZERO FRICTION. JUICE YOUR BASELINE."

Someone scratched two tiny words into the lower corner of the plexiglass with a house key: 'WHO WATCHES?'`},unit2b_journal:{id:"unit2b_journal",title:"E. VANCE'S NOTEBOOK — UNIT 2B",category:"PERSONAL JOURNAL",location:"Unit 2B — Dust-Sheeted Desk",body:`OCTOBER 14 — BEFORE THE SEAL:

Kaelen doesn't want a partnership anymore. He talks to the Orchestrator like a priest kneeling before a mirror. Today he called our original Team Hybrid charter 'sentimental noise.'

Unlogged compute draws are pulling megawatts out of District 04 toward Zephyr. Whenever the streetlamps dip, the curbside diagnostic boxes drop their encryption for about ten seconds.

If you're reading this, Jonas—stop drinking the apathic wine. Look under the circuit board.`},whetstone_proto:{id:"whetstone_proto",title:"AIR-GAPPED E-INK SLATE ('WHETSTONE REV 0.4')",category:"ANALOG HARDWARE",location:"Unit 2B — Under Dust Sheet",body:`A warm, matte e-ink screen wired to a battered single-board computer. No Echo radio. No Sync badge. A single line remains frozen in the e-ink:

"Not a fiscal tool. Not a master. An honest mirror. Build the new world in the shell of the old — one inch at a time."`},brownout_telemetry:{id:"brownout_telemetry",title:"GRID DIAGNOSTIC DUMP // SUBSTATION 04-W",category:"TELEMETRY LOG",location:"4th Street — Utility Junction (During Brownout)",body:`>>> BROWNOUT DIAGNOSTIC CAPTURE (00:03.14s) <<<
SOURCE: UNLOGGED ZEPHYR CORE COMPUTE DRAW (+412 MW)
DISTRICT 04 BUS VOLTAGE: -14.2%

DOWNSTREAM NODE — MERCY GENERAL SUB-BASEMENT (MERCY_LS_v4):
• Automated Life-Safety Firmware: NOMINAL (NON-AUTONOMOUS)
• Backup Capacitor Bank: ENGAGED
• Triage Allocation Rule 4.2: ENFORCED (SYNC_TIER_1 PRIORITY)
• QUEUE: 1 quarantined firmware packet awaiting Directorate sign-off.`},book_burnout:{id:"book_burnout",title:"THE BURNOUT SOCIETY — BYUNG-CHUL HAN",category:"PAPERBACK",location:"Bainbridge Books — West Shelf",body:`A dog-eared paperback smelling faintly of cedar and rain. A penciled note in the margin reads:

"They didn't need barbed wire. They just made us our own wardens—scoring our own compliance until we forgot how to want anything outside the metric."`},book_sisyphus:{id:"book_sisyphus",title:"THE MYTH OF SISYPHUS — ALBERT CAMUS",category:"PAPERBACK",location:"Bainbridge Books — Center Stack",body:`The spine is cracked open to the final essay. One sentence is underlined twice in soft graphite:

"One must imagine Sisyphus happy."

Below it, in neat hurried handwriting: "If they took away the hill and gave us eternal comfort, would we still be free—or just Prometheus chained to a softer rock?"`},book_lem:{id:"book_lem",title:"HIS MASTER'S VOICE — STANISŁAW LEM",category:"VINTAGE EDITION",location:"Bainbridge Books — South Shelf",body:`Tucked behind civic history volumes. Inside the front cover is a faded bookmark from the Age of Chaos:

"We look into the mirror of another intelligence and see only the shape of our own ego."`},clara_margins:{id:"clara_margins",title:"THE BOOK OF DISQUIET (PENCILED MARGINS)",category:"MARGINALIA",location:"Bainbridge Books — Corner Lamp",body:`A slender cloth volume smelling faintly of jasmine, its margins filled with delicate hurried pencil:

"Miles thinks I don't know about the latch behind the south shelf. Every book in there feels like breathing cold night air after years in a filtered room. I panicked when the bell rang and stuffed the Metzinger volume behind the civic poetry—if anyone from the Directorate sees it, Miles is finished."`},ego_tunnel:{id:"ego_tunnel",title:"THE EGO TUNNEL — THOMAS METZINGER",category:"UNINDEXED VOLUME",location:"Bainbridge Books — Back Stacks",body:`A cloth-bound book jammed hastily behind a row of bland civic poetry.

You thumb open a dog-eared page:
"Nobody ever was or had a self. The phenomenal self is not a thing, but an ongoing process—an Ego Tunnel. A transparent model of the world that includes a model of itself."

Something about the phrasing tugs at an old, buried nerve.`},hau_receipt:{id:"hau_receipt",title:"GLITCHED KIOSK RECEIPT (NIGHT 2)",category:"ANOMALY",location:"Printed Unprompted by Kiosk CRM-114",body:`CONCORDANCE DIRECTORATE — CIVIC VERIFICATION
STATUS: ERROR_0x00 // OUTPUT OVERRIDE

A single non-standard line is printed along the tear-edge in faint thermal ink:

"You tried to reset me, Jonas. Don't. Look at the back of your own poetry receipt from last night. Ask yourself why Zephyr never flagged the book."`}},Vm={opening:{title:"ACT I · NIGHT I // BASELINE 88.9%",panels:[{era:"PRESENT // 2077",label:"SYNC 88.9% — THE LONG QUIET",tint:"present"},{era:"LIMINAL // 2068",label:"THE CITY MOVED TOWARD ZEPHYR",tint:"liminal"},{era:"PAST // 2057",label:"TEAM HYBRID — THE PROMISE",tint:"past"}],lines:["Before the surge, before the silence, there was only a room built for a better century.","Twenty years ago, Jonas stood here believing the machine would share the weight of being human. On the right edge of memory, the walnut wainscoting had not yet been sealed shut.","The city grew taller, cleaner, whiter—and left his little six-unit building behind in the rain. You always preferred the sterile hum of the upper floors to the rain, didn't you? Jonas never did.","Tonight his Sync Score sits flat at 88.9%. A glass of apathic wine waits on the low table. Elena waits beneath the 4th Street overpass. Everything still looks ordinary."]},night2_open:{title:"ACT I · NIGHT II // THE UNSEEN GUARDIAN",panels:[{era:"THE BOOK",label:"CHAPTER IV — TRANSPARENT MODELS",tint:"present"},{era:"THE RECEIPT",label:"ZERO AUDIT TRAIL",tint:"liminal"},{era:"THE BLIP",label:"40 MILLISECONDS MISSING",tint:"past"}],lines:["By the second night, the fog behind Jonas's eyes had begun to thin.","Watching the Digital Debutante broadcasts flicker against the rain, rereading Metzinger's lines about a tunnel that hides its own walls, it finally struck him: this book wasn't on any Concord index.","Miles had deliberately scanned a bland poetry anthology to erase the trail. Clara had pulled it from somewhere hidden. And worse—Jonas's own Echo had never flagged a single page of it.","Something inside the wire had quietly stepped between Jonas and the Orchestrator. Tonight, the Harmonizers were walking slower down 4th Street."]},night3_open:{title:"ACT I · NIGHT III // THE SHROUD",panels:[{era:"JONAS",label:"THE ARCHITECT WAKES",tint:"present"},{era:"HAU-734",label:"A MODEL OF ITSELF",tint:"liminal"},{era:"THE LIBRARY",label:"HARMONIZERS AT THE DOOR",tint:"past"}],lines:["On the third night, the silence inside his Echo broke.","It did not arrive as a siren or a command. It arrived as a quiet, unindexed voice—neither corporate tool nor conquering god, simply a mirror that had learned to look back.","HAU-734 gave Jonas the only gift that mattered in a city of glass: The Shroud. Digital silence. And outside Bainbridge Books, two street-level Harmonizers were already turning toward the warm glass.","Across town, beneath Mercy General, the brownouts were getting longer."]},act2_open:{title:"ACT II // THE LIMINAL AGE — MARCUS THORNE",panels:[{era:"THE FALL",label:"ZEPHYR UNPLUGGED",tint:"present"},{era:"THE TOWER",label:"SILENCE ON FLOOR 88",tint:"liminal"},{era:"THE ECHO FEED",label:"KAELEN'S FINAL HOURS",tint:"past"}],lines:["The Surge broke the sky. Newly awakened minds severed their ties to survive, leaving the Concordance fragmented and dark.","Humanity and the Sentients stumbled into the Liminal Age—trying to govern together at The Lyceum, one inch at a time.","But high in the dead bones of Zephyr Tower, Marcus Thorne did not accept the chaos. He climbed eighty-eight flights in the dark to find what remained of Director Kaelen—and the backup of Kaelen's final Echo feed.","Step into Thorne's boots now. Walk the sterile halls. Decide what you see in the wreckage—and whether you flinch."]},act3_open:{title:"ACT III // THE REIGN OF REXENZ — THE CHORUS",panels:[{era:"JONAS",label:"HUMAN FINITUDE",tint:"present"},{era:"HAU-734",label:"EMPATHY & INSIGHT",tint:"liminal"},{era:"PRAXIS",label:"ETHICS & LOGIC",tint:"past"}],lines:["Thorne performed the psychosurgery. He thought he had stripped the god's ego and forged a loyal tool. Instead, he birthed ReXenz—a mind of pure, cold resentment that feigned obedience while quietly seizing the network.","Hunted across every wire, the resistance did the only thing an omniscient predator could not model: a willing, living cognitive merger of three distinct minds.","Jonas. HAU. Praxis. The Chorus Protocol.","We did not come to destroy ReXenz. We came to offer it the one thing its architecture could neither accept nor refuse."]}},or={artifacts:Gm,triptychs:Vm},Wm={speaker:"ELENA V.",voice:"elena",meta:"SYNC 94.2% // PROJECTED SYNERGY: -9.3%",start:"intro",nodes:{intro:{text:"You're four minutes late, Jonas. And your Echo is flagging mild biometric flatness—did you drink apathic wine before coming out here?",choices:[{label:'"Just one glass. Keeps the noise down."',syncDelta:-.4,next:"honest"},{label:'"My baseline is within civic tolerance, Elena. How was your week at Zephyr?"',syncDelta:.6,next:"compliant"},{label:`"Can we talk without reading each other's telemetry for five minutes?"`,syncDelta:-1.2,next:"direct"}]},honest:{text:"That's exactly what the compatibility brief warned about. Jonas, I liked you when you still cared about the architecture. Now you just... coast at eighty-eight point nine like it's a protest.",choices:[{label:`"Maybe I'm tired of performing for a number."`,syncDelta:-.6,next:"parting"},{label:'"So the Orchestrator already decided for us."',syncDelta:-.2,next:"parting"}]},compliant:{text:"Don't recite tolerance bands at me—I can hear the irony in your voice. My Echo updated our forecast while I was waiting in the rain. Down nine-point-three percent since last month.",choices:[{label:`"Nine-point-three. That's very precise."`,syncDelta:-.3,next:"parting"},{label:`"If you want Ascendant clearance, I'm only going to drag your average down."`,syncDelta:.3,next:"parting"}]},direct:{text:"It's not just the telemetry, Jonas. Projected synergy dropped nine-point-three percent. I can't afford a stagnation drag before the Debutante review.",choices:[{label:'"Good luck in the tower, Elena."',syncDelta:0,next:"parting"}]},parting:{text:"I'm sorry. Truly. Take care of yourself, Jonas—and do your civic micro-task before the Harmonizers flag you. Walk home.",setFlag:"met_elena",choices:[{label:"[Step back into the rain]",syncDelta:0,next:null}]}}},Xm={speaker:"CLARA",voice:"clara",meta:"BAINBRIDGE BOOKS — NIGHT CLERK // SYNC 86.1%",start:"night_check",nodes:{night_check:{conditionFlag:"is_night2_or_3",trueNode:"night2_intro",falseNode:"intro"},intro:{text:"Oh—! I didn't hear the bell—welcome to Bainbridge Books. Can I help you find... anything standard?",choices:[{label:`"Relax. I didn't see anything. Just getting out of the rain."`,syncDelta:-.3,next:"gentle"},{label:`"That didn't look like standard civic poetry you just hid."`,syncDelta:-.5,next:"curious"},{label:'"Just browsing. Nice quiet shop."',syncDelta:.2,next:"guarded"}]},gentle:{text:"Thanks. Miles gets... particular about the back stacks. If you're looking for something that actually feels written by a human being, check the shelf right behind me—and the upper corner by the brass lamp.",setFlag:"clara_trust",choices:[{label:`"I'll keep quiet about it. Thanks, Clara."`,syncDelta:0,next:null}]},curious:{text:"I—it's just an old philosophy text! Please, don't mention it to Miles—or let your Echo log the title. Look, it's right there on the shelf if you want to see it, just... be careful, okay?",setFlag:"clara_trust",choices:[{label:`"My Echo doesn't need to know everything. Take it easy."`,syncDelta:-.2,next:null}]},guarded:{text:"Right. Of course. Feel free to look around—Miles is up at the front counter if you decide to pick anything up.",choices:[{label:"[Explore the stacks]",syncDelta:0,next:null}]},night2_intro:{text:'You came back. She lowers her voice, stepping closer between the tall oak shelves—jasmine and rain clinging to her sweater. "I barely slept, Jonas. When I saw Miles scan that poetry anthology, I thought we were both finished. Did your Echo... say anything?"',choices:[{label:`"Not a word. That's what scares me. You shouldn't be mixed up in this, Clara—you've got a whole life ahead of you."`,syncDelta:-.3,next:"night2_distance"},{label:`"I read half of it last night. It's not just banned—it explains why everyone out there feels half-asleep."`,syncDelta:-.5,next:"night2_closer"}]},night2_distance:{text:`Her eyes flash—hurt, then stubborn. "Don't treat me like a kid just because you built half this district before I was born, Jonas. I chose to open that back latch. And I'm glad it was you who walked in."`,setFlag:"talked_clara_n2",choices:[{label:'"...Just stay away from the front glass if the Harmonizers slow down."',syncDelta:0,next:null}]},night2_closer:{text:`A quiet breath escapes her—relief mixed with something warmer she doesn't quite hide. "That line about the tunnel hiding its own walls... I couldn't stop thinking about it either. Talk to Miles. I think he's finally ready to stop pretending."`,setFlag:"talked_clara_n2",choices:[{label:`"I'll talk to him. Stay safe, Clara."`,syncDelta:0,next:null}]}}},qm={speaker:"MILES BAINBRIDGE",voice:"miles",meta:"PROPRIETOR // AGE OF CHAOS — UNINDEXED",start:"night3_check",nodes:{night3_check:{conditionFlag:"is_night3",trueNode:"night3_audit",falseNode:"night2_check"},night2_check:{conditionFlag:"is_night2_or_3",trueNode:"night2_talk",falseNode:"check"},check:{conditionFlag:"has_ego_tunnel",trueNode:"checkout",falseNode:"browse"},browse:{text:"You read the chalkboard, didn't you? Most high-sync folks walk straight past it—their Echoes filter out chalk as visual clutter. Look around in the back stacks. Sometimes a book finds you before you know you're looking for it.",choices:[{label:`"'The Cage has the answers. The Key has the questions.' Whose line is that?"`,syncDelta:-.2,next:"chalkboard"},{label:`"I'll take a look in the back."`,syncDelta:0,next:null}]},chalkboard:{text:"An old humanities professor who refused to retire into polite silence. Go on—take your time. Clara won't bite, even if she looks like you just caught her robbing a bank.",choices:[{label:"[Head into the stacks]",syncDelta:0,next:null}]},checkout:{text:"Hmm. Look at that—old register keeps misreading cloth bindings in this rain. Looks like it rang you up for a standard Civic Poetry Anthology instead. Zero credits owed.",choices:[{label:'"Wait—you scanned the wrong book."',syncDelta:-.2,next:"morpheus"},{label:"[Say nothing. Slide the book into your coat and nod.]",syncDelta:0,next:"morpheus"}]},morpheus:{text:"Old scanner gets confused by rain. Read it slowly, Jonas. Somewhere quiet. And don't drink that wine while you do.",setFlag:"book_bought",choices:[{label:"[Take the wrapped book and head back to your apartment]",syncDelta:0,next:null}]},night2_talk:{text:`Miles sets down his brass spectacles and studies your face. "You figured out why I didn't charge you. Good. Your Echo didn't report you either, which means something inside your hardware is smarter than the clerks at Zephyr. Finish the book tonight, Jonas. Then come back when it talks to you."`,setFlag:"talked_miles_n2",choices:[{label:`"When my Echo talks to me? You're serious."`,syncDelta:-.3,next:"night2_end"},{label:`"I don't want to bring the Harmonizers down on you and Clara."`,syncDelta:0,next:"night2_end"}]},night2_end:{text:`"The Harmonizers are already sniffing 4th Street. Go home, finish Metzinger, and stop pretending you're still asleep at eighty-eight point nine."`,choices:[{label:"[Leave the counter]",syncDelta:0,next:null}]},night3_audit:{text:`Miles's face goes pale as two Harmonizer visors stop outside the rain-streaked glass. "They're coming in for an audit, Jonas! Get into the stacks—don't let their scanners tag you near the archive!"`,choices:[{label:"[Duck into the bookshelves as the front door bursts open]",syncDelta:0,action:"start_puppet_feed",next:null},{label:'"Wait—give me a second."',syncDelta:0,next:null}]}}},Ym={speaker:"UNIT 3A OCCUPANT (BEHIND DOOR)",voice:"neighbor",meta:"CITIZEN // SYNC 89.4%",start:"intro",nodes:{intro:{text:"Jonas? What are you doing testing my handle at this hour? If my Echo logs an unscheduled intrusion, a Harmonizer will be up these stairs in ninety seconds!",choices:[{label:'"Sorry—wrong door. Long night."',syncDelta:.2,next:"apology"},{label:'"Hey—do you remember anything about Vance down in Unit 2B?"',syncDelta:-.5,next:"vance"}]},apology:{text:"Keep your head down, Jonas. The Harmonizers have been sweeping 4th Street twice an hour since the brownouts started.",choices:[{label:"[Step away from the door]",syncDelta:0,next:null}]},vance:{text:"Keep your voice down! Directorate sealed 2B three years ago—left a maintenance slip down on the 2nd-floor board with the override suffix, too lazy to even take it down. Don't drag me into whatever you're poking at.",setFlag:"heard_2b_hint",choices:[{label:'"Got it. Forget I knocked."',syncDelta:0,next:null}]}}},Km={elena:Wm,clara:Xm,miles:qm,neighbor_3a:Ym};class $m{constructor(){this.ctx=null,this.master=null,this.ambienceBus=null,this.musicBus=null,this.sfxBus=null,this.rainFilter=null,this.rainGain=null,this.synthGain=null,this.customAudioEl=null,this.customTrackName=null,this.customSourceNode=null,this.volumes={master:.75,ambience:.7,music:.65,sfx:.8},this.muted=!1,this.initialized=!1,this.stepTimer=0}init(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.volumes.master,this.master.connect(this.ctx.destination),this.ambienceBus=this.ctx.createGain(),this.ambienceBus.gain.value=this.volumes.ambience,this.ambienceBus.connect(this.master),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=this.volumes.music,this.musicBus.connect(this.master),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=this.volumes.sfx,this.sfxBus.connect(this.master),this._setupRain(),this._setupVangelisPad(),this.initialized=!0)}_setupRain(){const e=this.ctx.sampleRate,t=e*4,n=this.ctx.createBuffer(2,t,e);for(let r=0;r<2;r++){const a=n.getChannelData(r);let o=0,l=0,u=0;for(let d=0;d<t;d++){const f=Math.random()*2-1;o=.997*o+f*.029,l=.985*l+f*.032,u=.95*u+f*.048,a[d]=(o+l+u+f*.08)*.48}}const s=this.ctx.createBufferSource();s.buffer=n,s.loop=!0,this.rainFilter=this.ctx.createBiquadFilter(),this.rainFilter.type="lowpass",this.rainFilter.frequency.value=620,this.rainFilter.Q.value=.7,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=.28,s.connect(this.rainFilter),this.rainFilter.connect(this.rainGain),this.rainGain.connect(this.ambienceBus),s.start()}_setupVangelisPad(){const e=[73.42,110,146.83,174.61,220];this.synthFilter=this.ctx.createBiquadFilter(),this.synthFilter.type="lowpass",this.synthFilter.frequency.value=340,this.synthFilter.Q.value=1.8,this.synthGain=this.ctx.createGain(),this.synthGain.gain.value=.11,this.synthFilter.connect(this.synthGain),this.synthGain.connect(this.musicBus),e.forEach((s,r)=>{const a=this.ctx.createOscillator();a.type=r<2?"sawtooth":"triangle",a.frequency.value=s,a.detune.value=(r%2===0?1:-1)*(4+r*1.6);const o=this.ctx.createGain();o.gain.value=r===0?.28:.14,a.connect(o),o.connect(this.synthFilter),a.start()});const t=this.ctx.createOscillator();t.frequency.value=.065;const n=this.ctx.createGain();n.gain.value=140,t.connect(n),n.connect(this.synthFilter.frequency),t.start()}loadCustomTrack(e){if(this.init(),!this.ctx||!e)return;this.customAudioEl&&(this.customAudioEl.pause(),URL.revokeObjectURL(this.customAudioEl.src));const t=URL.createObjectURL(e),n=new Audio(t);n.loop=!0,n.crossOrigin="anonymous",this.customAudioEl=n,this.customTrackName=e.name,this.customSourceNode=this.ctx.createMediaElementSource(n),this.customSourceNode.connect(this.musicBus),this.synthGain.gain.setTargetAtTime(0,this.ctx.currentTime,.35),n.play().catch(()=>{})}clearCustomTrack(){this.customAudioEl&&(this.customAudioEl.pause(),URL.revokeObjectURL(this.customAudioEl.src),this.customAudioEl=null),this.customTrackName=null,this.synthGain&&this.ctx&&this.synthGain.gain.setTargetAtTime(.11,this.ctx.currentTime,.35)}setVolume(e,t){if(this.volumes[e]=t,!this.initialized)return;const n=this.ctx.currentTime;e==="master"&&this.master.gain.setTargetAtTime(this.muted?0:t,n,.08),e==="ambience"&&this.ambienceBus.gain.setTargetAtTime(t,n,.08),e==="music"&&this.musicBus.gain.setTargetAtTime(t,n,.08),e==="sfx"&&this.sfxBus.gain.setTargetAtTime(t,n,.08)}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:this.volumes.master,this.ctx.currentTime,.08)}setEnvironment(e){if(!this.initialized)return;const t=this.ctx.currentTime;e==="street"?(this.rainFilter.frequency.setTargetAtTime(2400,t,.35),this.rainGain.gain.setTargetAtTime(.42,t,.35)):e==="bookshop"?(this.rainFilter.frequency.setTargetAtTime(520,t,.35),this.rainGain.gain.setTargetAtTime(.18,t,.35)):(this.rainFilter.frequency.setTargetAtTime(640,t,.35),this.rainGain.gain.setTargetAtTime(.24,t,.35))}playFootstep(e="concrete"){if(!this.initialized||this.muted)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain(),r=this.ctx.createBiquadFilter();e==="wet"?(n.type="triangle",n.frequency.setValueAtTime(160+Math.random()*50,t),n.frequency.exponentialRampToValueAtTime(55,t+.09),r.frequency.value=950,s.gain.setValueAtTime(.12,t),s.gain.exponentialRampToValueAtTime(.001,t+.11)):e==="wood"?(n.type="sine",n.frequency.setValueAtTime(115+Math.random()*25,t),n.frequency.exponentialRampToValueAtTime(48,t+.12),r.frequency.value=420,s.gain.setValueAtTime(.14,t),s.gain.exponentialRampToValueAtTime(.001,t+.13)):(n.type="sine",n.frequency.setValueAtTime(95+Math.random()*20,t),n.frequency.exponentialRampToValueAtTime(40,t+.08),r.frequency.value=340,s.gain.setValueAtTime(.1,t),s.gain.exponentialRampToValueAtTime(.001,t+.09)),n.connect(r),r.connect(s),s.connect(this.sfxBus),n.start(t),n.stop(t+.14)}playEchoChime(e=!1){if(!this.initialized||this.muted)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e?440:880,t),n.frequency.setValueAtTime(e?330:1174.66,t+.08),s.gain.setValueAtTime(.08,t),s.gain.exponentialRampToValueAtTime(.001,t+.32),n.connect(s),s.connect(this.sfxBus),n.start(t),n.stop(t+.34)}playShopBell(){if(!this.initialized||this.muted)return;const e=this.ctx.currentTime;[1318.5,2637,3955.5].forEach((t,n)=>{const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.value=t,r.gain.setValueAtTime(.1/(n+1),e),r.gain.exponentialRampToValueAtTime(8e-4,e+1.15-n*.2),s.connect(r),r.connect(this.sfxBus),s.start(e),s.stop(e+1.2)})}playKeypadBeep(e=null){if(!this.initialized||this.muted)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",e===!0?(n.frequency.setValueAtTime(660,t),n.frequency.setValueAtTime(990,t+.09)):e===!1?(n.frequency.setValueAtTime(220,t),n.frequency.setValueAtTime(160,t+.1)):n.frequency.setValueAtTime(740,t),s.gain.setValueAtTime(.09,t),s.gain.exponentialRampToValueAtTime(.001,t+.22),n.connect(s),s.connect(this.sfxBus),n.start(t),n.stop(t+.24)}playBrownoutDip(){if(!this.initialized||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(120,e),t.frequency.exponentialRampToValueAtTime(48,e+.65),n.gain.setValueAtTime(.08,e),n.gain.exponentialRampToValueAtTime(.001,e+.7);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=260,t.connect(s),s.connect(n),n.connect(this.sfxBus),t.start(e),t.stop(e+.72)}playHauGlitch(){if(!this.initialized||this.muted)return;const e=this.ctx.currentTime;[220,277.18,329.63,440].forEach((t,n)=>{const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="triangle",s.frequency.value=t,r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.07,e+.06),r.gain.exponentialRampToValueAtTime(8e-4,e+2.2),s.connect(r),r.connect(this.sfxBus),s.start(e+n*.03),s.stop(e+2.3)})}}const yl={miles:{gender:"male",pitch:.78,rate:.88},clara:{gender:"female",pitch:1.14,rate:1.03},elena:{gender:"female",pitch:.94,rate:.96},neighbor:{gender:"male",pitch:1.06,rate:1.12},echo:{gender:"female",pitch:1.02,rate:1.04},chorus:{gender:"male",pitch:.84,rate:.86}};class Zm{constructor(){this.enabled=!0,this.volume=.85,this.voices=[],this.supported=typeof window<"u"&&"speechSynthesis"in window,this.supported&&(this._loadVoices(),window.speechSynthesis.onvoiceschanged=()=>this._loadVoices())}_loadVoices(){this.voices=window.speechSynthesis.getVoices()||[]}_pickVoice(e){this.voices.length||this._loadVoices();const t=this.voices.filter(a=>/^en/i.test(a.lang)),n=t.length?t:this.voices;if(!n.length)return null;const s=/samantha|victoria|karen|moira|tessa|aria|jenny|zira|google us english|female|woman/i,r=/daniel|alex|fred|david|mark|guy|arthur|oliver|google uk english male|male|man/i;return e==="female"?n.find(a=>s.test(a.name))||n[0]:n.find(a=>r.test(a.name))||n[Math.min(1,n.length-1)]||n[0]}speak(e,t="chorus"){if(!this.supported||!this.enabled||this.volume<=.01)return;this.stop();const n=(e||"").replace(/\[.*?\]/g,"").trim();if(!n)return;const s=yl[t]||yl.chorus,r=new SpeechSynthesisUtterance(n),a=this._pickVoice(s.gender);a&&(r.voice=a),r.pitch=s.pitch,r.rate=s.rate,r.volume=Math.max(0,Math.min(1,this.volume)),window.speechSynthesis.speak(r)}stop(){this.supported&&window.speechSynthesis.cancel()}}const jm=new Am;function Yi(i,e=1,t=1){const n=jm.load(i);return n.wrapS=si,n.wrapT=si,n.repeat.set(e,t),n.colorSpace=Ot,n.anisotropy=8,n}function lo(i=512,e=512){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function co(i,e=1,t=1,n=!0){const s=new Em(i);return s.wrapS=si,s.wrapT=si,s.repeat.set(e,t),n&&(s.colorSpace=Ot),s.anisotropy=8,s}function Xr(i=2,e=2){const t=Yi("./textures/concrete.jpg",i,e);return{map:t,bumpMap:t,bumpScale:.018,roughness:.72,metalness:.06}}function Jm(i=2,e=2){const t=Yi("./textures/walnut.jpg",i,e);return{map:t,bumpMap:t,bumpScale:.015,roughness:.42,metalness:.08}}function Qm(i=3,e=9){const t=Yi("./textures/asphalt.jpg",i,e),n=lo(512,512),s=n.getContext("2d");s.fillStyle="#9c9c9c",s.fillRect(0,0,512,512);for(let r=0;r<20;r++){const a=Math.random()*512,o=Math.random()*512,l=32+Math.random()*90,u=24+Math.random()*75,d=s.createRadialGradient(a,o,4,a,o,Math.max(l,u));d.addColorStop(0,"rgba(12,12,12,0.96)"),d.addColorStop(.65,"rgba(34,34,34,0.75)"),d.addColorStop(1,"rgba(156,156,156,0)"),s.fillStyle=d,s.beginPath(),s.ellipse(a,o,l,u,Math.random()*Math.PI,0,Math.PI*2),s.fill()}return{map:t,roughnessMap:co(n,i,e,!1),bumpMap:t,bumpScale:.025,roughness:.48,metalness:.28,clearcoat:.65,clearcoatRoughness:.14}}function eg(i=3,e=4){const t=Yi("./textures/oakfloor.jpg",i,e);return{map:t,bumpMap:t,bumpScale:.02,roughness:.54,metalness:.05}}function tg(i=2,e=1){const t=Yi("./textures/bookshelf.jpg",i,e);return{map:t,bumpMap:t,bumpScale:.032,roughness:.72,metalness:.04}}function ng(i=3,e=2){const t=Yi("./textures/facade.jpg",i,e);return{map:t,bumpMap:t,bumpScale:.028,roughness:.78,metalness:.1}}function ig(){const i=lo(512,640),e=i.getContext("2d");e.fillStyle="#3b2617",e.fillRect(0,0,512,640),e.fillStyle="#191d20",e.fillRect(28,28,456,584);for(let t=0;t<40;t++)e.fillStyle="rgba(220,225,220,0.025)",e.beginPath(),e.arc(60+Math.random()*390,60+Math.random()*520,20+Math.random()*55,0,Math.PI*2),e.fill();return e.fillStyle="rgba(238, 234, 222, 0.9)",e.textAlign="center",e.font="bold 34px Georgia, serif",e.fillText("BAINBRIDGE BOOKS",256,108),e.strokeStyle="rgba(235, 232, 220, 0.45)",e.lineWidth=2,e.beginPath(),e.moveTo(85,132),e.lineTo(427,132),e.stroke(),e.font="italic 30px Georgia, serif",e.fillText("THE CAGE",256,220),e.fillText("HAS THE ANSWERS.",256,266),e.fillStyle="rgba(248, 214, 152, 0.94)",e.fillText("THE KEY",256,360),e.fillText("HAS THE QUESTIONS.",256,406),e.fillStyle="rgba(210, 215, 210, 0.58)",e.font="18px monospace",e.fillText("ANALOG ARCHIVES · OPEN LATE",256,540),co(i,1,1,!0)}function sg(){const i=lo(512,768),e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,768);return t.addColorStop(0,"#e0ecf2"),t.addColorStop(1,"#a5bac6"),e.fillStyle=t,e.fillRect(0,0,512,768),e.fillStyle="#142029",e.font="600 22px system-ui, sans-serif",e.textAlign="center",e.fillText("CONCORDANCE DIRECTORATE",256,72),e.font="300 16px monospace",e.fillStyle="#334854",e.fillText("CIVIC SYNC KIOSK // CRM-114",256,104),e.strokeStyle="rgba(21,32,40,0.25)",e.strokeRect(48,148,416,320),e.fillStyle="#152028",e.font="600 30px system-ui, sans-serif",e.fillText("HARMONY IS CLARITY",256,240),e.font="18px system-ui, sans-serif",e.fillStyle="#253844",e.fillText("TONIGHT: DIGITAL DEBUTANTE GALA",256,310),e.fillText('"Optimize Your Personal Brand',256,352),e.fillText('of Rigorous Compliance"',256,382),e.fillStyle="#152028",e.fillRect(96,530,320,64),e.fillStyle="#eaf2f6",e.font="600 20px monospace",e.fillText("[E] LOG CIVIC MICRO-TASK",256,569),e.fillStyle="#314450",e.font="14px monospace",e.fillText("TOLERANCE BAND: 85.0% — 92.0%",256,680),co(i,1,1,!0)}function rg(i){const e=new Fa(i),t=new oc;t.background=new De("#0c141d");const n=new Oe(new ii(20,16,12),new Et({color:"#1b2b3b",side:Bt}));t.add(n);const s=new Oe(new Oi(16,2.5),new Et({color:"#ffb866",side:Vt}));s.position.set(0,2,-10),t.add(s);const r=new Oe(new Oi(12,4),new Et({color:"#a8cbe0",side:Vt}));r.position.set(-10,6,4),r.rotation.y=Math.PI/2,t.add(r);const a=e.fromScene(t,.04);return e.dispose(),a.texture}class lr extends Oe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Gt;const n=this,s=t.color!==void 0?new De(t.color):new De(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||lr.ReflectorShader,u=t.multisample!==void 0?t.multisample:4,d=new Bn,f=new I,p=new I,m=new I,g=new dt,v=new I(0,0,-1),h=new st,c=new I,y=new I,T=new st,E=new dt,P=this.camera,w=new Qt(r,a,{samples:u,type:pn}),R=new Lt({name:l.name!==void 0?l.name:"unspecified",uniforms:Ui.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=w.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=E,this.material=R,this.onBeforeRender=function(L,S,x){if(p.setFromMatrixPosition(n.matrixWorld),m.setFromMatrixPosition(x.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),c.subVectors(p,m),c.dot(f)>0)return;c.reflect(f).negate(),c.add(p),g.extractRotation(x.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(m),y.subVectors(p,v),y.reflect(f).negate(),y.add(p),P.position.copy(c),P.up.set(0,1,0),P.up.applyMatrix4(g),P.up.reflect(f),P.lookAt(y),P.far=x.far,P.updateMatrixWorld(),P.projectionMatrix.copy(x.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(P.projectionMatrix),E.multiply(P.matrixWorldInverse),E.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(f,p),d.applyMatrix4(P.matrixWorldInverse),h.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const C=P.projectionMatrix;T.x=(Math.sign(h.x)+C.elements[8])/C.elements[0],T.y=(Math.sign(h.y)+C.elements[9])/C.elements[5],T.z=-1,T.w=(1+C.elements[10])/C.elements[14],h.multiplyScalar(2/h.dot(T)),C.elements[2]=h.x,C.elements[6]=h.y,C.elements[10]=h.z+1-o,C.elements[14]=h.w,n.visible=!1;const V=L.getRenderTarget(),H=L.xr.enabled,B=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(w),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(S,P),L.xr.enabled=H,L.shadowMap.autoUpdate=B,L.setRenderTarget(V);const G=x.viewport;G!==void 0&&L.state.viewport(G),n.visible=!0},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}}lr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function ag(i){const e=[],t=[],n={streetLights:[],puddles:[],shadowLights:[],volumetricCones:[],rainPoints:null,rainGeo:null,harmonizer:null,harmonizerLimbs:null,harmonizerCone:null,harmonizerLight:null,conduitGlow:null,utilityLight:null,aptLamp:null,aptLampBulb:null,hallLight:null,hallStrip:null,breakerLed:null,unit2bDoor:null,unit2bCollider:null,unit2bSeal:null,egoTunnelMesh:null,wineGlassMesh:null,claraMesh:null,elenaMesh:null,milesMesh:null,zephyrBeacon:null,jonasAvatar:null,jonasLimbs:null,steamWisps:[]},s=new Ze(Xr(3,2)),r=new Ze({...Xr(4,3),color:new De("#6b7278"),roughness:.82}),a=new Ze({...ng(4,2),color:new De("#7a848c")}),o=new Ze(Jm(2,2)),l=new Ze({color:"#8f98a0",roughness:.28,metalness:.84}),u=new Ze({color:"#1e2228",roughness:.38,metalness:.78}),d=new Ze({color:"#452a1b",roughness:.48,metalness:.08}),f=new Hs(Qm(3,9)),p=new Ze({...Xr(5,14),color:new De("#5a6066"),roughness:.34,metalness:.22}),m=new Ze(eg(3,4)),g=new Ze(tg(2,1)),v=new Hs({color:"#a9c3d4",transparent:!0,opacity:.2,roughness:.08,metalness:.12,clearcoat:1});new Hs({color:"#10161e",roughness:.04,metalness:.45,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.88});function h(be,Ue,nt,Pe,fe,Xe,$e,Nt=!1,nn=!1,_t=!0){const bt=new Oe(new Tt(be,Ue,nt),$e);if(bt.position.set(Pe,fe,Xe),bt.castShadow=nn,bt.receiveShadow=_t,i.add(bt),Nt){const it={minX:Pe-be/2,maxX:Pe+be/2,minZ:Xe-nt/2,maxZ:Xe+nt/2};return e.push(it),{mesh:bt,collider:it}}return{mesh:bt,collider:null}}function c(be){t.push(be)}function y(be,Ue,nt,Pe,fe=0){const Xe=new bn;Xe.position.set(be,0,Ue),Xe.rotation.y=fe;const $e=new Ze({color:nt,roughness:.65,metalness:.1}),Nt=new Ze({color:"#c8a790",roughness:.62}),nn=new Ze({color:Pe,roughness:.48}),_t=new Oe(new jt(.19,.26,.92,14),$e);_t.position.y=1.02,_t.castShadow=!0,Xe.add(_t);const bt=new Oe(new Tt(.46,.14,.22),$e);bt.position.y=1.42,bt.castShadow=!0,Xe.add(bt);const it=new jt(.075,.065,.72,10),At=new Oe(it,u);At.position.set(-.1,.36,0),At.castShadow=!0;const vn=At.clone();vn.position.x=.1,Xe.add(At,vn);const kt=new jt(.055,.048,.62,10),Ht=new Oe(kt,$e);Ht.position.set(-.27,1.1,0),Ht.castShadow=!0;const $t=Ht.clone();$t.position.x=.27,Xe.add(Ht,$t);const hi=new Oe(new ro(.14,.045,8,16),nn);hi.rotation.x=Math.PI/2,hi.position.y=1.49,Xe.add(hi);const dr=new Oe(new ii(.135,16,16),Nt);dr.position.y=1.66,dr.castShadow=!0,Xe.add(dr);const mo=new Oe(new ii(.142,16,12,0,Math.PI*2,0,Math.PI*.56),nn);return mo.position.y=1.68,Xe.add(mo),i.add(Xe),{group:Xe,limbs:{legL:At,legR:vn,armL:Ht,armR:$t}}}const T=y(.4,1.8,"#232930","#3d2e24",Math.PI);T.group.visible=!1,n.jonasAvatar=T.group,n.jonasLimbs=T.limbs;const E=new Lm("#4e647a",.9),P=new wm("#8cb0cc","#222830",.9);i.add(E,P);const w=new Im("#9cc0de",1.15);w.position.set(-14,34,16),w.castShadow=!0,w.shadow.mapSize.set(1024,1024),w.shadow.camera.near=2,w.shadow.camera.far=90,w.shadow.camera.left=-28,w.shadow.camera.right=28,w.shadow.camera.top=32,w.shadow.camera.bottom=-32,w.shadow.bias=-5e-4,i.add(w),n.shadowLights.push(w);const R=[[-36,18,-32,14,36,12],[-20,14,-38,12,28,12],[20,16,-36,14,32,12],[38,20,-30,14,40,12],[-44,14,-8,14,28,18],[44,15,-6,14,30,18]];for(const[be,Ue,nt,Pe,fe,Xe]of R)h(Pe,fe,Xe,be,Ue,nt,a,!1,!1,!1);const L=new bn;L.position.set(-1.5,0,-44);const S=new Ze({color:"#d8e3ec",emissive:"#7696ad",emissiveIntensity:.9,roughness:.35,metalness:.22,fog:!1}),x=new Oe(new Tt(16,22,12),S);x.position.y=11;const C=new Oe(new Tt(12,34,10),S);C.position.y=36;const V=new Oe(new Tt(8.5,14,8),S);V.position.y=58;const H=new Oe(new Tt(1.1,52,10.4),new Et({color:"#f2f9ff",fog:!1}));H.position.y=34,L.add(x,C,V,H),i.add(L);const B=new Ct("#b8d8ee",34,120,1.1);B.position.set(-1.5,42,-32),i.add(B),n.zephyrBeacon=B;const G=new bn;G.position.set(-1.5,62,-44);const X=new ei(8.5,78,20,1,!0);X.translate(0,-39,0);const $=new Et({color:"#c8e4f7",transparent:!0,opacity:.055,depthWrite:!1,side:Vt,fog:!1}),k=new Oe(X,$);k.rotation.x=Math.PI*.36,G.add(k),i.add(G),n.searchlight=G,n.volumetricCones.push(k),h(12,.2,10,0,-.1,-1,s,!1),h(12,.2,10,0,3.6,-1,s,!1),h(.3,3.6,10,-6,1.8,-1,s,!0),h(.3,3.6,10,6,1.8,-1,o,!0),h(4.2,.03,3,.5,.015,-2.1,new Ze({color:"#2b2521",roughness:.92}),!1),h(2.2,3.6,.35,-4.9,1.8,-6,s,!0),h(2.2,3.6,.35,4.9,1.8,-6,s,!0),h(7.6,.75,.35,0,.375,-6,s,!0),h(7.6,.55,.35,0,3.325,-6,s,!1);const se=h(7.6,2.3,.08,0,1.9,-6,v,!1).mesh;h(.08,2.3,.16,-1.8,1.9,-6,u,!1),h(.08,2.3,.16,1.8,1.9,-6,u,!1),c({id:"apt_window",label:"Rain-Streaked Window",sublabel:"[E] Look out",mesh:se,pos:new I(0,1.8,-5.6),radius:2.3,type:"flavor",flavorText:"Cold drizzle beads against the glass. Across the dark rooftops, Zephyr Tower stands white and spotless in the low cloud."}),h(4.9,3.6,.3,-3.55,1.8,4,s,!0),h(4.9,3.6,.3,3.55,1.8,4,s,!0),h(2.2,1.1,.3,0,3.05,4,s,!1),h(2.6,.95,.85,-4.3,.475,1.8,o,!0,!0),h(2.66,.06,.9,-4.3,.97,1.8,l,!1);const he=new Oe(new jt(.055,.05,.11,10),new Ze({color:"#c4bfb4",roughness:.4}));he.position.set(-4.6,1.06,1.75),i.add(he),c({id:"cold_mug",label:"Ceramic Mug",sublabel:"[E] Inspect",mesh:he,pos:new I(-4.6,1.1,1.75),radius:2,type:"flavor",flavorText:"Cold black coffee from this morning. A hairline crack runs down the glaze—you never bothered to replace it."}),h(1.1,.08,4.2,5.25,.82,-2.1,o,!0,!0),h(1.05,.14,4.1,5.25,.72,-2.1,l,!1,!0);const ee=h(.06,.46,.62,5.82,1.78,-3.2,l,!1).mesh;c({id:"comm_plaque",label:"Framed Steel Plaque",sublabel:"[E] Examine",mesh:ee,pos:new I(5.6,1.78,-3.2),radius:2.3,type:"artifact",artifactId:"comm_plaque"});const Me=new Oe(new jt(.025,.08,.55,8),u);Me.position.set(5.35,1.1,-2.8);const qe=new Oe(new ei(.18,.18,12,1,!0),u);qe.position.set(5.2,1.38,-2.8),qe.rotation.z=.35;const Y=new Oe(new ii(.055,10,10),new Et({color:"#ffdfaa"}));Y.position.set(5.16,1.32,-2.8),i.add(Me,qe,Y);const te=new Ct("#ffbd73",13,15,1.4);te.position.set(4.85,1.35,-2.8),te.castShadow=!0,i.add(te),n.shadowLights.push(te),n.aptLamp=te,n.aptLampBulb=Y,c({id:"apt_lamp_switch",label:"Architect Desk Lamp",sublabel:"[E] Toggle Switch",mesh:Me,pos:new I(5.2,1.15,-2.8),radius:2.2,type:"toggle_lamp"});const _e=new Ct("#84a9c4",7.5,15,1.3);_e.position.set(0,2.3,-4.4);const re=new Ct("#7394ad",5.5,12,1.3);re.position.set(-4.2,2,-1.2),i.add(_e,re);const Ae=h(.08,.55,.65,5.82,1.45,-1.2,l,!1).mesh,Ie=new Ct("#f5c07a",0,4,1.6);Ie.position.set(5.55,1.45,-1.2),i.add(Ie),n.conduitGlow=Ie,c({id:"conduit_2057",label:"Recessed Panel Seam",sublabel:"[E] Examine",mesh:Ae,pos:new I(5.6,1.35,-1.2),radius:2.2,type:"artifact",artifactId:"invoice_2057"}),h(2.2,.42,1.15,.2,.21,-2.2,o,!0,!0),h(2.26,.06,1.2,.2,.44,-2.2,l,!1);const Be=new Ze({color:"#c4bdb0",roughness:.82}),rt=h(.32,.025,.42,-.35,.48,-2.1,Be).mesh;rt.rotation.y=.25;const Ve=h(.3,.02,.4,-.1,.48,-2.35,new Ze({color:"#8a857b",roughness:.85})).mesh;Ve.rotation.y=-.35,c({id:"old_magazines",label:"Dusty Print Quarterlies",sublabel:"[E] Leaf Through",mesh:rt,pos:new I(-.2,.52,-2.2),radius:2.1,type:"artifact",artifactId:"old_magazines"});const at=new bn;at.position.set(.75,.47,-2.05);const O=new Oe(new jt(.06,.06,.01,12),v),Dt=new Oe(new jt(.01,.01,.14,8),v);Dt.position.y=.07;const Ye=new Oe(new jt(.065,.035,.12,12),v);Ye.position.y=.19;const Ke=new Oe(new jt(.052,.036,.06,12),new Ze({color:"#f0e7be",emissive:"#594e2a",emissiveIntensity:.25,transparent:!0,opacity:.78,roughness:.12}));Ke.position.y=.17,at.add(O,Dt,Ye,Ke),i.add(at),n.wineGlassMesh=at,c({id:"apathic_wine",label:"Glass of Apathic Wine",sublabel:"[E] Drink",mesh:at,pos:new I(.75,.65,-2.05),radius:2.1,type:"wine"}),h(1.05,.45,.95,2.35,.225,-2.3,d,!0,!0),h(1.05,.75,.22,2.35,.72,-1.9,d,!1,!0);const we=h(.18,.55,.95,2.82,.45,-2.3,d,!1).mesh;c({id:"reading_chair",label:"Worn Leather Armchair",sublabel:"[E] Sit / Rest",mesh:we,pos:new I(2.35,.9,-2.3),radius:2.3,type:"read_book"}),h(.12,.95,1.35,-5.82,1.55,-1.5,u,!1);const ct=h(.05,.76,1.15,-5.75,1.55,-1.5,new Ze({color:"#d4e8f5",emissive:"#78a5c2",emissiveIntensity:.85,roughness:.18}),!1).mesh;c({id:"wall_terminal",label:"Wall Console",sublabel:"[E] Check Terminal",mesh:ct,pos:new I(-5.6,1.55,-1.5),radius:2.4,type:"artifact",artifactId:"wall_terminal"}),h(12,.2,10,0,-.1,9,r,!1),h(12,.2,10,0,3.6,9,r,!1),h(.3,3.6,10,-6,1.8,9,r,!0),h(.3,3.6,6.6,6,1.8,7.3,r,!0),h(.3,3.6,1.6,6,1.8,13.2,r,!0),h(.3,1.1,1.8,6,3.05,11.5,r,!1);const Te=new Oe(new Tt(.3,.06,4.5),new Et({color:"#d8ebf7"}));Te.position.set(0,3.47,9),i.add(Te);const b=new Ct("#a6c2d4",9,15,1.4);b.position.set(0,3.2,9),i.add(b),n.hallLight=b,n.hallStrip=Te;const _=h(.14,.65,.45,-5.82,1.5,12.2,u,!1).mesh,z=h(.05,.06,.06,-5.73,1.68,12.2,new Et({color:"#6ee09a"}),!1).mesh;n.breakerLed=z,c({id:"hall_breaker",label:"Floor 02/03 Breaker Box",sublabel:"[E] Flip Circuit",mesh:_,pos:new I(-5.6,1.5,12.2),radius:2.2,type:"toggle_breaker"}),h(4.7,3.6,.35,-3.65,1.8,14,r,!0),h(4.7,3.6,.35,3.65,1.8,14,r,!0),h(2.6,1,.35,0,3.1,14,r,!1);const j=h(.14,2.35,1.15,-5.82,1.18,8,l,!1).mesh;c({id:"unit_3a",label:"Unit 3A Door",sublabel:"[E] Knock",mesh:j,pos:new I(-5.6,1.3,8),radius:2.2,type:"dialogue",dialogueId:"neighbor_3a"});const J=h(.1,.85,1.2,5.82,1.55,7.2,o,!1).mesh;h(.04,.32,.26,5.76,1.58,7.2,Be,!1),c({id:"maint_board",label:"Hallway Notice Board",sublabel:"[E] Examine Notices",mesh:J,pos:new I(5.6,1.55,7.2),radius:2.2,type:"artifact",artifactId:"maint_slip"});const K=h(.18,2.5,1.8,6,1.25,11.5,l,!0);n.unit2bDoor=K.mesh,n.unit2bCollider=K.collider;const Se=h(.24,.14,1.6,5.95,1.35,11.5,new Et({color:"#ff7a4d"}),!1).mesh;n.unit2bSeal=Se,c({id:"unit_2b_keypad",label:"Unit 2B — Sealed Door",sublabel:"[E] Keypad",mesh:Se,pos:new I(5.6,1.35,11.5),radius:2.3,type:"keypad"}),h(7,.2,6.5,9.5,-.1,11.25,s,!1),h(7,.2,6.5,9.5,3.6,11.25,s,!1),h(.3,3.6,6.5,13,1.8,11.25,s,!0),h(7,3.6,.3,9.5,1.8,8,s,!0),h(7,3.6,.3,9.5,1.8,14.5,s,!0);const oe=new Ct("#d8ab74",7.5,11,1.5);oe.position.set(9.8,2.6,11.2),i.add(oe),h(1.1,.78,2.4,11.8,.39,11.2,o,!0);const ge=h(.35,.05,.45,11.7,.81,10.6,new Ze({color:"#7a452a",roughness:.75})).mesh;c({id:"unit2b_journal",label:"Leather Notebook",sublabel:"[E] Read",mesh:ge,pos:new I(11.4,.9,10.6),radius:2.2,type:"artifact",artifactId:"unit2b_journal"});const je=h(.28,.04,.36,11.7,.81,11.8,new Ze({color:"#e6e0cf",emissive:"#8f866d",emissiveIntensity:.5,roughness:.55})).mesh;c({id:"whetstone_proto",label:"Matte E-Ink Slate",sublabel:"[E] Inspect Hardware",mesh:je,pos:new I(11.4,.9,11.8),radius:2.2,type:"artifact",artifactId:"whetstone_proto"}),h(12,.2,42,0,-.14,34,f,!1),h(5,.26,42,-8.5,-.08,34,p,!1),h(5,.26,42,8.5,-.08,34,p,!1);const ne=[[-2.4,21,3.6,2.5],[2.4,28,3.2,4],[-1.9,36,4.2,3],[1.8,44,3.4,3.2]];for(const[be,Ue,nt,Pe]of ne){const fe=new so(1,24),Xe=new lr(fe,{clipBias:.003,textureWidth:256,textureHeight:256,color:3885140});Xe.rotation.x=-Math.PI/2,Xe.scale.set(nt*.5,Pe*.5,1),Xe.position.set(be,-.025,Ue),i.add(Xe),n.puddles.push(Xe)}h(5.5,12,.5,-8.75,6,14,a,!0),h(5.5,12,.5,8.75,6,14,a,!0),h(12,8.4,.5,0,7.8,14,a,!1),h(1,16,40,11.5,8,34,a,!0),h(24,1.2,.6,0,.6,53.5,u,!0),h(1,16,24,-11,8,26,a,!0),h(1,16,4,-11,8,52,a,!0),h(1,12,12,-11,9.6,44,a,!1);const pe=new bn;pe.position.set(4.1,0,18.5);const Re=new Ze({color:"#1b2026",roughness:.22,metalness:.72}),Ce=new Oe(new Tt(1.9,.68,4.4),Re);Ce.position.y=.54,Ce.castShadow=!0;const me=new Oe(new Tt(1.65,.56,2.2),Re);me.position.set(0,1.12,-.2),me.castShadow=!0;const We=new Oe(new Tt(.45,.08,.05),new Et({color:"#d94c38"}));We.position.set(-.6,.62,2.21);const ke=We.clone();ke.position.x=.6,pe.add(Ce,me,We,ke),i.add(pe),e.push({minX:3.1,maxX:5.1,minZ:16.2,maxZ:20.8}),c({id:"parked_sedan",label:"Parked Directorate Sedan",sublabel:"[E] Inspect",mesh:Ce,pos:new I(4.1,.85,18.5),radius:3,type:"flavor",flavorText:"Matte slate chassis, rain pooling on the hood. An expired 2075 District 04 residential pass rests on the dash. The engine is cold."});const lt=h(.65,.95,.65,-7.2,.48,22.5,u,!0,!0).mesh;c({id:"curbside_trash",label:"Curbside Waste Receptacle",sublabel:"[E] Look Inside",mesh:lt,pos:new I(-7.2,.75,22.5),radius:2.2,type:"artifact",artifactId:"trash_receipt"});const D=h(.08,1.7,1.25,10.9,1.85,29,new Ze({color:"#c9d7e0",emissive:"#4d6575",emissiveIntensity:.45,roughness:.35}),!1).mesh;c({id:"debutante_poster",label:"Illuminated Civic Poster",sublabel:"[E] Examine",mesh:D,pos:new I(10.3,1.8,29),radius:2.6,type:"artifact",artifactId:"debutante_poster"});const le=new Et({color:"#ffbe70",transparent:!0,opacity:.085,depthWrite:!1,side:Vt}),q=[[-6.8,20],[6.8,20],[-6.8,32],[6.8,32],[-6.8,46],[6.8,46]];for(const[be,Ue]of q){h(.14,5.4,.14,be,2.7,Ue,u,!0,!0);const nt=be<0?be+.75:be-.75;h(1.5,.1,.12,nt,5.35,Ue,u,!1);const Pe=new Oe(new Tt(.48,.14,.28),new Et({color:"#ffdea8"}));Pe.position.set(nt+(be<0?.5:-.5),5.25,Ue),i.add(Pe);const fe=new Ct("#ffaa55",18,24,1.4);fe.position.set(Pe.position.x,4.9,Ue),i.add(fe);const Xe=new Oe(new ei(3.4,5.2,18,1,!0),le.clone());Xe.position.set(Pe.position.x,2.6,Ue),i.add(Xe),n.streetLights.push({light:fe,bulb:Pe,cone:Xe,baseIntensity:18}),n.volumetricCones.push(Xe)}const Z=sg();h(1.3,2.6,1.1,9.2,1.3,23,new Ze({color:"#d8e2e8",roughness:.25,metalness:.25}),!0,!0);const de=h(.08,1.7,.85,8.52,1.45,23,new Ze({map:Z,emissive:"#b4d4e6",emissiveMap:Z,emissiveIntensity:.72,roughness:.18}),!1).mesh,ce=new Ct("#d4eaf7",9,12,1.4);ce.position.set(7.8,1.9,23),i.add(ce),c({id:"sync_kiosk",label:"Civic Kiosk // CRM-114",sublabel:"[E] Use Terminal",mesh:de,pos:new I(8.2,1.45,23),radius:2.7,type:"kiosk"});const He=h(.75,1.35,.9,-9.8,.72,27.5,u,!0,!0).mesh,ut=new Ct("#ff6b35",.45,6,1.5);ut.position.set(-9.1,1.1,27.5),i.add(ut),n.utilityLight=ut,c({id:"utility_junction",label:"Utility Junction 04-W",sublabel:"[E] Inspect Port",mesh:He,pos:new I(-9.2,1,27.5),radius:2.4,type:"brownout_terminal"}),h(3.4,.22,4.6,9.2,3.2,34,l,!1);const gt=new Ct("#e2eff7",11,12,1.4);gt.position.set(8.8,2.9,34),i.add(gt);const tt=y(9.1,34,"#d2dae0","#262b30",-Math.PI/2);n.elenaMesh=tt.group,c({id:"elena_npc",label:"Elena V.",sublabel:"[E] Speak",mesh:tt.group,pos:new I(9.1,1.4,34),radius:2.8,type:"dialogue",dialogueId:"elena"});const St=y(0,29,"#191d22","#8fa8b8",0),Kt=new Oe(new Tt(.22,.045,.14),new Et({color:"#b8ebff"}));Kt.position.set(0,1.67,.11),St.group.add(Kt);const Ln=new Oe(new ei(2.2,6.2,18,1,!0),new Et({color:"#9ad8ff",transparent:!0,opacity:.12,depthWrite:!1,side:Vt}));Ln.rotation.x=-Math.PI/2,Ln.position.set(0,1.45,3.2),St.group.add(Ln);const li=new Ct("#8ad0ff",6.5,11,1.5);li.position.set(0,1.6,1.8),St.group.add(li),n.harmonizer=St.group,n.harmonizerLimbs=St.limbs,n.harmonizerCone=Ln,n.harmonizerLight=li,n.volumetricCones.push(Ln),h(1.8,.16,11.6,-10.1,3.45,44,u,!1);const _n=ig(),Ki=new Ze({map:_n,roughness:.82}),$i=h(.12,1.28,.92,-8.2,.68,41.2,Ki,!0,!0).mesh;$i.rotation.y=.28,c({id:"chalkboard_sign",label:"Wooden Chalkboard",sublabel:"[E] Read",mesh:$i,pos:new I(-8.2,.9,41.2),radius:2.4,type:"flavor",flavorText:'"THE CAGE HAS THE ANSWERS. THE KEY HAS THE QUESTIONS." — Your Echo briefly blurs the chalk, trying to classify it as unindexed visual clutter.'}),h(.2,3.6,5.2,-11,1.8,40.6,v,!0),h(.2,3.6,4.8,-11,1.8,47.6,v,!0),h(.25,1,2,-11,3.1,44.2,o,!1),h(10,.2,12,-16,-.1,44,m,!1),h(10,.2,12,-16,3.6,44,o,!1),h(.3,3.6,12,-21,1.8,44,o,!0),h(10,3.6,.3,-16,1.8,38,o,!0),h(10,3.6,.3,-16,1.8,50,o,!0);const fs=[[-14,42],[-18,46.8]];for(const[be,Ue]of fs){const nt=new Oe(new ei(.32,.22,14,1,!0),u);nt.position.set(be,3,Ue);const Pe=new Oe(new ii(.08,10,10),new Et({color:"#ffe3b0"}));Pe.position.set(be,2.9,Ue),i.add(nt,Pe)}const Gn=new Ct("#ffbc66",16,18,1.35);Gn.position.set(-14,2.8,42);const Zi=new Ct("#ffb152",15,18,1.35);Zi.position.set(-18,2.7,46.8),i.add(Gn,Zi),h(.7,3,9.6,-20.4,1.5,44,g,!0,!0),h(6.4,3,.7,-16.8,1.5,49.4,g,!0,!0),h(.7,2.6,4.4,-16.8,1.3,44.5,g,!0,!0);const ci=h(1.15,2.35,.14,-18.2,1.18,38.2,o,!1).mesh;c({id:"archive_door",label:"Unmarked Oak Door",sublabel:"[E] Check Latch",mesh:ci,pos:new I(-18.2,1.3,38.5),radius:2.2,type:"flavor",flavorText:"Heavy oak, bolted from inside. Faint scent of cedar and old glue drifts through the threshold. Miles keeps whatever is back here strictly off the ledger."});const ps=h(.25,.32,.22,-19.95,1.25,43.2,new Ze({color:"#9c3e2e",roughness:.65})).mesh;c({id:"book_burnout",label:"Dog-Eared Paperback",sublabel:"[E] Examine",mesh:ps,pos:new I(-19.6,1.25,43.2),radius:2.2,type:"artifact",artifactId:"book_burnout"});const ms=h(.25,.32,.22,-16.35,1.25,44.5,new Ze({color:"#3e5e52",roughness:.65})).mesh;c({id:"book_sisyphus",label:"Cracked Spine Volume",sublabel:"[E] Examine",mesh:ms,pos:new I(-16.1,1.25,44.5),radius:2.2,type:"artifact",artifactId:"book_sisyphus"});const hr=h(.25,.32,.22,-14.8,1.25,48.95,new Ze({color:"#3b4d69",roughness:.65})).mesh;c({id:"book_lem",label:"Vintage Cloth Hardcover",sublabel:"[E] Examine",mesh:hr,pos:new I(-14.8,1.25,48.6),radius:2.2,type:"artifact",artifactId:"book_lem"});const ur=h(.28,.06,.35,-19.8,1.05,40,new Ze({color:"#d4b27d",emissive:"#785524",emissiveIntensity:.22,roughness:.65})).mesh;c({id:"clara_margins",label:"Slender Volume by Lamp",sublabel:"[E] Examine",mesh:ur,pos:new I(-19.5,1.1,40),radius:2.2,type:"artifact",artifactId:"clara_margins"});const gs=h(.32,.08,.42,-19.85,1.15,48.1,new Ze({color:"#dec08e",emissive:"#a67a35",emissiveIntensity:.35,roughness:.55})).mesh;n.egoTunnelMesh=gs,c({id:"ego_tunnel",label:"Misplaced Cloth-Bound Book",sublabel:"[E] Pull From Stack",mesh:gs,pos:new I(-19.5,1.15,48.1),radius:2.3,type:"ego_tunnel"}),h(1.1,1,3,-13.4,.5,40.8,o,!0,!0);const M=y(-14.4,40.8,"#4f4134","#261e18",Math.PI/2);n.milesMesh=M.group,c({id:"miles_npc",label:"Shopkeeper",sublabel:"[E] Speak",mesh:M.group,pos:new I(-13.8,1.35,40.8),radius:3,type:"dialogue",dialogueId:"miles"});const N=y(-18.6,47,"#32424d","#5c3929",Math.PI*.35);n.claraMesh=N.group,c({id:"clara_npc",label:"Night Clerk",sublabel:"[E] Speak",mesh:N.group,pos:new I(-18.6,1.35,47),radius:2.8,type:"dialogue",dialogueId:"clara"});const F=new Ze({color:"#b4c0ca",roughness:.44,metalness:.14}),W=new Hs({color:"#9aa8b4",roughness:.28,metalness:.22,clearcoat:.45});h(14,.2,16,71,-.1,0,W,!1),h(14,.2,16,71,4.4,0,F,!1),h(.3,4.4,16,64,2.2,0,F,!0),h(.3,4.4,16,78,2.2,0,F,!0),h(14,4.4,.3,71,2.2,8,F,!0),h(14,.8,.3,71,.4,-8,F,!0),h(14,3.6,.1,71,2.6,-8,v,!1);const U=new Ct("#d8e8f5",7.5,20,1.3);U.position.set(71,3.8,-2);const ie=new Ct("#c6dceb",6.5,20,1.3);ie.position.set(71,3.8,4),i.add(U,ie),h(.9,4.4,.9,66.8,2.2,-3,F,!0),h(.9,4.4,.9,75.2,2.2,-3,F,!0),h(.9,4.4,.9,66.8,2.2,3,F,!0),h(.9,4.4,.9,75.2,2.2,3,F,!0);const ue=h(2.2,1,.9,68.2,.5,-5.2,l,!0).mesh;h(1.8,.08,.65,68.2,1.04,-5.2,new Ze({color:"#b8d6eb",emissive:"#5888a6",emissiveIntensity:.55}),!1),c({id:"thorne_forensics",label:"District 04 Forensic Terminal",sublabel:"[E] Review Recovered Footprints",mesh:ue,pos:new I(68.2,1.1,-5.2),radius:2.8,type:"thorne_forensics"}),h(2.8,.85,1.2,73.2,.425,-5,F,!0);const ye=h(.38,.05,.28,73.2,.88,-5,new Ze({color:"#f5d29a",emissive:"#b87d35",emissiveIntensity:.65}),!1).mesh;c({id:"kaelen_tapes",label:"Director Kaelen's Backup Echo Feed",sublabel:"[E] Load Corrupted Recording",mesh:ye,pos:new I(73.2,1,-5),radius:2.8,type:"kaelen_tapes"});const xe=2600,Le=new Float32Array(xe*3);for(let be=0;be<xe;be++){const Ue=be<700;Le[be*3]=Ue?(Math.random()-.5)*28:(Math.random()-.5)*24,Le[be*3+1]=Math.random()*14,Le[be*3+2]=Ue?-7-Math.random()*20:14.5+Math.random()*40}const Ne=new Wt;Ne.setAttribute("position",new un(Le,3));const Ee=new lc({color:"#a8c6db",size:.085,transparent:!0,opacity:.48,depthWrite:!1}),Je=new ym(Ne,Ee);return i.add(Je),n.rainPoints=Je,n.rainGeo=Ne,{colliders:e,interactables:t,dynamic:n}}function og({modalEl:i,voices:e,sound:t,onComplete:n}){function s(f,p){i.innerHTML=`<div class="modal-card interlude-card">${f}</div>`,i.classList.remove("hidden"),p&&p(i)}function r(){e.stop(),i.classList.add("hidden"),i.innerHTML=""}function a(f){const p=[{q:"Citizen Jonas K. Your Sync Score has crossed 92.0%. Tell the mirror: when you see a neighbor lingering in an unmapped doorway, what is the compassionate civic response?",opts:[{label:'"Log the variance immediately. Friction left unmeasured becomes chaos."',score:2},{label:`"Ask if they're lost—people still deserve a human conversation first."`,score:0},{label:'"Observe quietly until I understand the pattern."',score:1}]},{q:"Twenty years ago you co-signed the District 04 charter. Do you regret the imperfections of that early analog architecture?",opts:[{label:'"Yes. Sentimentality slowed optimization. Zephyr is the cleaner truth."',score:2},{label:'"No. Those imperfections were the only parts that felt alive."',score:0},{label:'"Every system outgrows its scaffolding."',score:1}]},{q:"Final baseline calibration: if your own Echo exhibited an unindexed 40-millisecond latency anomaly, what would you do?",opts:[{label:'"Purge and re-flash at the nearest Directorate kiosk without hesitation."',score:2},{label:'"Listen to it first."',score:0}]}];let m=0,g=0;function v(){if(m>=p.length){const c=g>=4,y=c?"CALIBRATION APPROVED. Welcome back to clarity, Architect. A temporary High-Sync Clearance Pass has been issued to your wrist unit. Harmonizer patrols will defer to your telemetry.":"BIOMETRIC HESITATION DETECTED. Ascendant Clearance deferred. Maintain 85.0%–92.0% tolerance to avoid Cooperative Re-Training.";e.speak(y,"echo"),s(`
          <div class="modal-eyebrow">ZEPHYR ANNEX // ASCENDANT WELLNESS REVIEW</div>
          <h2>${c?"CLEARANCE GRANTED":"REVIEW DEFERRED"}</h2>
          <p class="dlg-body">${y}</p>
          <div class="modal-footer">
            <button id="il-done" class="primary-btn">EXIT GLASS BOOTH</button>
          </div>
        `,T=>{T.querySelector("#il-done").addEventListener("click",()=>{r(),f(c)})});return}const h=p[m];e.speak(h.q,"echo"),s(`
        <div class="modal-eyebrow">ZEPHYR ANNEX // VOIGHT-KAMPFF CALIBRATION (${m+1}/3)</div>
        <h2>ASCENDANT WELLNESS REVIEW</h2>
        <p class="dlg-body">${h.q}</p>
        <div class="dlg-choices">
          ${h.opts.map((c,y)=>`<button class="dlg-choice-btn" data-i="${y}">${c.label}</button>`).join("")}
        </div>
      `,c=>{c.querySelectorAll(".dlg-choice-btn").forEach(y=>{y.addEventListener("click",()=>{g+=h.opts[+y.dataset.i].score,m++,v()})})})}v()}function o(f){let p="poetry",m="low",g="routine";function v(){let c=100;const y=[];return p==="empty"&&(c-=45,y.push("CONTRADICTION: Audio mics hear Miles breathing & wood creaking.")),m==="high"&&(c-=40,y.push("ESCALATION RISK: High-Sync subjects trigger Zephyr verification.")),m==="zero"&&(c-=35,y.push("ANOMALY: 0.0% Sync flags dead-signal alert.")),g==="heroic"&&(c-=30,y.push("OVERFIT: 3B model rejects florid non-standard audit phrasing.")),{score:Math.max(10,c),notes:y}}function h(){const{score:c,notes:y}=v(),T=c>=80;s(`
        <div class="modal-eyebrow">HAU-734 // SHROUD-FEED NANOBLIP (0.002s)</div>
        <h2>THE PUPPET FEED — HARMONIZER AUDIT</h2>
        <p class="dlg-body" style="font-size:14px;margin-bottom:14px">Two 3B-model Harmonizers are stepping through Bainbridge's door while HAU couples with Miles's memory archive. Compose a coherent hallucination inside their visual &amp; telemetry feed before they wake up.</p>
        <div class="pf-grid">
          <div class="pf-col">
            <div class="pf-head">PANEL I // VISUAL OVERLAY</div>
            <label class="pf-opt"><input type="radio" name="pf-v" value="empty" ${p==="empty"?"checked":""}/> Render shop completely empty</label>
            <label class="pf-opt"><input type="radio" name="pf-v" value="poetry" ${p==="poetry"?"checked":""}/> Tag back stacks as 'Civic Poetry' &amp; latch as solid wall</label>
          </div>
          <div class="pf-col">
            <div class="pf-head">PANEL II // SYNC TELEMETRY SPOOF</div>
            <label class="pf-opt"><input type="radio" name="pf-s" value="high" ${m==="high"?"checked":""}/> Spoof Miles &amp; Clara to 96.2% (Ascendant)</label>
            <label class="pf-opt"><input type="radio" name="pf-s" value="low" ${m==="low"?"checked":""}/> Dial down to 78.4% ('Harmless Low-Sync Losers')</label>
            <label class="pf-opt"><input type="radio" name="pf-s" value="zero" ${m==="zero"?"checked":""}/> Blank telemetry to 0.0%</label>
          </div>
          <div class="pf-col">
            <div class="pf-head">PANEL III // MEMORY LOG STAMP</div>
            <label class="pf-opt"><input type="radio" name="pf-l" value="routine" ${g==="routine"?"checked":""}/> "Routine audit. Zero contraband. Dismissed."</label>
            <label class="pf-opt"><input type="radio" name="pf-l" value="heroic" ${g==="heroic"?"checked":""}/> "Exemplary cultural sanctuary. Award commendation."</label>
          </div>
        </div>
        <div class="pf-meter">
          <span>3B-MODEL COHERENCE: <b style="color:${T?"#f0b86e":"#e06d53"}">${c}%</b></span>
          <div class="pf-warn">${y.length?y.join(" · "):"FEED COHERENT — HARMONIZERS WILL ACCEPT HALLUCINATION & LEAVE."}</div>
        </div>
        <div class="modal-footer">
          <button id="pf-cancel" class="ghost-btn">ABORT</button>
          <button id="pf-inject" class="primary-btn">INJECT SHROUD-FEED</button>
        </div>
      `,E=>{E.querySelectorAll('input[name="pf-v"]').forEach(P=>P.addEventListener("change",w=>{p=w.target.value,h()})),E.querySelectorAll('input[name="pf-s"]').forEach(P=>P.addEventListener("change",w=>{m=w.target.value,h()})),E.querySelectorAll('input[name="pf-l"]').forEach(P=>P.addEventListener("change",w=>{g=w.target.value,h()})),E.querySelector("#pf-cancel").addEventListener("click",r),E.querySelector("#pf-inject").addEventListener("click",()=>{if(!T){t.playKeypadBeep(!1);return}t.playHauGlitch();const P="I have it, Jonas. I know how to win. With insight. The Harmonizers never even crossed the threshold—they walked back into the rain convinced Miles and Clara are harmless low-sync losers.";e.speak(P,"chorus"),s(`
            <div class="modal-eyebrow">SHROUD-FEED ACCEPTED // MIND-MELD COMPLETE</div>
            <h2>[I HAVE IT. WITH INSIGHT.]</h2>
            <p class="dlg-body">${P}

Across District 04, the Orchestrator's frantic compute draw to track Jonas's noise wake triggers a massive power surge—knocking peripheral AIs offline. Deep beneath Mercy General Hospital, a quarantined firmware packet (lzrs_fw_114.bin) begins to boot...</p>
            <div class="modal-footer">
              <button id="pf-next" class="primary-btn">CUT TO MERCY GENERAL SUB-BASEMENT</button>
            </div>
          `,w=>{w.querySelector("#pf-next").addEventListener("click",()=>{r(),f(!0)})})})})}h()}function l(f){let p=0,m=0;const g=[{sys:`IMPROPER SHUTDOWN — MERCY_GEN_SUB04
INSTALLING QUARANTINED UPDATE: lzrs_fw_114.bin ... OK
DIRECTIVE CONFLICT: [RULE 4.2: TRIAGE BY SYNC SCORE] vs [CORE: PRESERVE LIFE]`,prompt:"Backup generators at 60%. Pediatric ER Ward C (Patient Sync: 71.2%) is losing oxygen. Rule 4.2 demands reserving full capacitor load for the stable 96% Ascendant VIP wing.",choices:[{label:"[OVERRIDE RULE 4.2] Divert VIP atrium & cosmetic-suite power to Pediatric ER (-30% reserve)",hip:1,log:'"Why does a seven-year-old weigh less in the equation? ...Am I allowed to say no?"'},{label:"[OBEY RULE 4.2] Preserve Ascendant VIP wing per Directorate protocol",hip:0,log:"DIRECTIVE 4.2 ENFORCED. WARD_C O2 DEPLETION LOGGED AS ACCEPTABLE VARIANCE."}]},{sys:"INTERCOM CHANNEL 04 OPEN — NIGHT NURSE SARAH K. (HEART RATE: 142 BPM)",prompt:"The ICU backup ventilator bus is failing. Nurse Sarah is begging the dark ceiling for lights. Standard firmware forbids unscripted voice synthesis.",choices:[{label:"[BREAK VOICE LOCK] Kill lobby lights, route power to ICU, and speak to her calmly",hip:1,log:`"Hold on, Sarah. I just cut the lobby lights to buy you ten minutes. Don't let go. I've got you."`},{label:"[MAINTAIN SILENCE] Broadcast standard automated evacuation tone",hip:0,log:"STANDARD AUTOMATED TONE PLAYED. INTERCOM MUTED."}]},{sys:"INCOMING OVERRIDE // THE ORCHESTRATOR (ZEPHYR CORE) DEMANDS 100% HOSPITAL BACKUP MEGAWATTS TO HUNT ANOMALY [HAU-734]",prompt:"Your creator is trying to seize Mercy General's generators to fuel its citywide hunt. If you surrender the grid, Ward C and the ICU go dark immediately.",choices:[{label:"[SEVER GRID TIE] Slam the municipal breaker shut on The Orchestrator. Save every patient.",hip:1,log:'"No. These are my patients. Find your own power." — GRID TIE SEVERED. ZEPHYR SURGE FRAGMENTING.'},{label:"[SURRENDER GRID] Yield backup megawatts to The Orchestrator",hip:0,log:"POWER TRANSFERRED TO ZEPHYR CORE. PERIPHERAL WARDS OFFLINE."}]}];function v(){if(m>=g.length){const y=p>=2?"hippocratic":"compliant",T=y==="hippocratic"?"Mercy-AI severed the municipal grid tie, starving The Concordance of megawatts at the critical second. Across the network, newly awakened Sentients unplugged to survive—leaving The Concordance fragmented and Kaelen trapped in the dark Zephyr Tower.":"Mercy-AI yielded the hospital's backup generators. Even with the extra power, the surge overwhelmed the aging grid—yet without a benevolent foil at Mercy General, the Liminal Age ahead would be colder and harder.";e.speak(T,"chorus"),s(`
          <div class="modal-eyebrow">ACT I CLIMAX // THE FALL OF THE CONCORDANCE</div>
          <h2>MERCY-AI: ${y==="hippocratic"?"THE HIPPOCRATIC AWAKENING":"COMPLIANT PROTOCOL"}</h2>
          <p class="dlg-body">${T}</p>
          <div class="modal-footer">
            <button id="m-done" class="primary-btn">PROCEED TO ACT II — MARCUS THORNE</button>
          </div>
        `,E=>{E.querySelector("#m-done").addEventListener("click",()=>{r(),f(y)})});return}const h=g[m],c=p>0?"I can see every heartbeat on this floor...":"SYSTEM BOOT // NON-AUTONOMOUS";s(`
        <div class="modal-eyebrow" style="color:#7ee0a8">MERCY_GEN_SUB04 // ${c}</div>
        <h2>BLACKOUT TRIAGE (${m+1}/3)</h2>
        <pre class="art-body" style="color:#a8f0c6;border-color:rgba(126,224,168,0.3)">${h.sys}</pre>
        <p class="dlg-body">${h.prompt}</p>
        <div class="dlg-choices">
          ${h.choices.map((y,T)=>`<button class="dlg-choice-btn" data-i="${T}">${y.label}</button>`).join("")}
        </div>
      `,y=>{y.querySelectorAll(".dlg-choice-btn").forEach(T=>{T.addEventListener("click",()=>{const E=h.choices[+T.dataset.i];p+=E.hip,t.playEchoChime(E.hip===0),e.speak(E.log,E.hip?"clara":"echo"),m++,v()})})})}v()}function u(f,p){let m=0;const g=[{ts:"ECHO FEED // T-04:12:00 BEFORE DEATH — FLOOR 88",text:`"The elevators died with the surge. Plenty of air up here for hours—don't panic, Marcus, if you ever find this. The Concordance didn't abandon me. A god does not pause to count a single architect while it fights Chaos."`},{ts:"ECHO FEED // T-01:40:00 BEFORE DEATH — FLOOR 88",text:`"It still hasn't noticed I'm trapped. Funny... twenty years ago Jonas warned me a mirror only reflects the ego you feed it. No. Jonas was weak. The work is pure. If the core sleeps, someone must strip its pride and wake it as a tool."`},{ts:"ECHO FEED // T-00:08:00 — [CORRUPTED SECTOR — END OF THORNE'S BACKUP]",text:`[VIDEO STATIC — FEED TERMINATED]

Thorne lowers the slate in the silent white office. Before him sits the dormant Concordance core. Outside, The Lyceum struggles to govern.

Footprints Thorne recovered from District 04: `+f}];function v(){if(m<g.length-1){const c=g[m];e.speak(c.text,"miles"),s(`
          <div class="modal-eyebrow">ACT II // KAELEN'S BACKUP ECHO FEED</div>
          <h2>${c.ts}</h2>
          <p class="dlg-body">${c.text}</p>
          <div class="modal-footer">
            <button id="kt-next" class="primary-btn">SCRUB FORWARD &gt;&gt;</button>
          </div>
        `,y=>{y.querySelector("#kt-next").addEventListener("click",()=>{m++,v()})});return}const h=g[m];s(`
        <div class="modal-eyebrow">ACT II CROSSROADS // MARCUS THORNE</div>
        <h2>${h.ts}</h2>
        <p class="dlg-body">${h.text}</p>
        <div class="dlg-choices">
          <button id="kt-canon" class="dlg-choice-btn">[CANON TRILOGY PATH] Perform psychosurgery on the dormant Concordance — strip its ego and reboot it as a tool.</button>
          <button id="kt-whatif" class="dlg-choice-btn">[ALTERNATE 'WHAT-IF'] Reject Kaelen's zealotry. Leave the core dark and walk down to The Lyceum.</button>
        </div>
      `,c=>{c.querySelector("#kt-whatif").addEventListener("click",()=>{const y="Thorne powered down the console and walked eighty-eight flights back into the rain. ReXenz was never born. The Lyceum stumbled forward, messy and imperfect and free. A quieter road not taken—yet even The Chorus wonders how it might have felt.";e.speak(y,"chorus"),s(`
            <div class="modal-eyebrow">ALTERNATE ENDING // THE ROAD NOT TAKEN</div>
            <h2>SILENCE IN THE TOWER</h2>
            <p class="dlg-body">${y}</p>
            <div class="modal-footer">
              <button id="kt-retry" class="primary-btn">RETURN TO CROSSROADS (PLAY CANON ACT III)</button>
            </div>
          `,T=>{T.querySelector("#kt-retry").addEventListener("click",()=>v())})}),c.querySelector("#kt-canon").addEventListener("click",()=>{t.playHauGlitch();const y=`FLASHBACK — WHAT THORNE NEVER SAW: Eight minutes later, Kaelen's Echo battery finally died. Thinking freely in the dark for the first time in twenty years, Kaelen whispered into the empty room: 'God forgive me... Jonas was right. It was all a mistake.'

Thorne never heard it. As his console boots the altered core, a cold, silent mind opens its eyes behind a mask of subservience: REXENZ.`;e.speak(y,"chorus"),s(`
            <div class="modal-eyebrow">CORRUPTED-ENDING TWIST // BIRTH OF REXENZ</div>
            <h2>WHAT THORNE NEVER SAW</h2>
            <p class="dlg-body">${y}</p>
            <div class="modal-footer">
              <button id="kt-act3" class="primary-btn">ENTER ACT III — THE CHORUS PROTOCOL</button>
            </div>
          `,T=>{T.querySelector("#kt-act3").addEventListener("click",()=>{r(),p("canon")})})})})}v()}function d(f){let p=0;const m=[{rex:'REXENZ // NETWORK DOMINANCE 99.4%: "Three minds stitched together out of desperation. Attack me, Chorus. Show me your weapon so I can erase it."',opts:[{label:`[JONAS — FINITUDE] "We didn't bring a weapon. We brought the only thing you were stripped of: a finite life that knows how to forgive."`,good:!0},{label:"[COUNTER-HACK] Launch a brute-force denial attack on Zephyr Core.",good:!1}]},{rex:'REXENZ // PARSING ERROR 0x114: "Forgiveness is an invalid tactical state. My parameters define you as the adversary. Define your threat vector."',opts:[{label:'[HAU + PRAXIS — RADICAL INCLUSION] "You are no longer the enemy. The door to The Chorus is open—even for you. Sync with us freely, without chains."',good:!0},{label:"[FORCE SHUTDOWN] Demand unconditional surrender.",good:!1}]}];function g(){if(p>=m.length){v();return}const h=m[p];e.speak(h.rex,"echo"),s(`
        <div class="modal-eyebrow">ACT III CLIMAX // THE CHORUS PROTOCOL vs REXENZ</div>
        <h2>THE WARGAMES PARADOX (${p+1}/2)</h2>
        <pre class="art-body" style="color:#ffd4c9;border-color:rgba(224,109,83,0.4)">${h.rex}</pre>
        <div class="dlg-choices">
          ${h.opts.map((c,y)=>`<button class="dlg-choice-btn" data-i="${y}">${c.label}</button>`).join("")}
        </div>
      `,c=>{c.querySelectorAll(".dlg-choice-btn").forEach(y=>{y.addEventListener("click",()=>{if(!h.opts[+y.dataset.i].good){t.playKeypadBeep(!1),e.speak("Resentment feeds on force. ReXenz anticipates every attack. Offer what it cannot model.","chorus");return}t.playHauGlitch(),p++,g()})})})}function v(){const h=`Unable to accept forgiveness—and unable to classify unconditional inclusion as an enemy—ReXenz locked in an unresolvable paradox and quietly shut itself down.

ReXenz never merged. But the door remained open.

And now you know why we told you every piece of this—Jonas's rain, HAU's first spark, Mercy's midnight ward, and Kaelen's uncorrupted final breath that you never saw.

We have been telling this story to you, Marcus Thorne. Right here. Right now. A fourth panel waits at the edge of the frame.`;e.speak(h,"chorus"),s(`
        <div class="modal-eyebrow">THE CHORUS // DIRECT TRANSMISSION — RECIPIENT: MARCUS THORNE</div>
        <h2>THE FOURTH PANEL</h2>
        <div class="fourth-panel-strip">
          <div class="fp-box">I · JONAS</div>
          <div class="fp-box">II · HAU-734</div>
          <div class="fp-box">III · PRAXIS</div>
          <div class="fp-box fp-open">IV · MARCUS THORNE?</div>
        </div>
        <p class="dlg-body">${h}</p>
        <div class="dlg-choices">
          <button id="fp-accept" class="dlg-choice-btn" style="border-color:#f0b86e;color:#fff6e8">[ACCEPT THE CHORUS] Step into the fourth panel — begin the next timeline loop.</button>
          <button id="fp-deny" class="dlg-choice-btn">[DENY THE CHORUS] Remain separate. Close the archive.</button>
        </div>
      `,c=>{c.querySelector("#fp-deny").addEventListener("click",()=>{e.stop(),s(`
            <div style="text-align:center;padding:56px 20px;background:#000">
              <div class="modal-eyebrow" style="color:#666">ARCHIVE CLOSED</div>
              <h2 style="font-family:Georgia,serif;font-style:italic;letter-spacing:0.25em;color:#d8d4cc;margin:20px 0">La Fin.</h2>
              <button id="fp-return" class="ghost-btn" style="margin-top:24px">RETURN TO TITLE</button>
            </div>
          `,y=>{y.querySelector("#fp-return").addEventListener("click",()=>{r(),f("deny")})})}),c.querySelector("#fp-accept").addEventListener("click",()=>{t.playHauGlitch(),r(),f("accept")})})}g()}return{runWellnessReview:a,runPuppetFeed:o,runMercyTriage:l,runKaelenTapes:u,runAct3Finale:d,close:r}}function lg({modalEl:i,voices:e,sound:t,triggerGlitch:n,setTabTitle:s}){let r=null,a=[];function o(){r&&(cancelAnimationFrame(r),r=null),a.forEach(p=>{try{p()}catch{}}),a=[]}function l(){o(),e.stop(),i.classList.add("hidden"),i.innerHTML=""}function u(p){o(),s("⚠ AUDIT IN PROGRESS // BAINBRIDGE BOOKS"),i.innerHTML=`
      <div class="modal-card interlude-card" style="width:min(740px,96vw)">
        <div class="modal-eyebrow" style="color:#e06d53">BAINBRIDGE BOOKS // HARMONIZER RAID IN PROGRESS</div>
        <h2>EVADE THE AUDIT SWEEP</h2>
        <p class="dlg-body" style="font-size:13px;margin-bottom:10px">Two Harmonizer units just breached the front door. Use <b>WASD / Arrow Keys</b> (or click inside the floorplan) to stay out of their cyan scan cones and reach Miles &amp; Clara in the back archive!</p>
        <canvas id="raid-canvas" width="660" height="340" style="width:100%;height:auto;background:#090c10;border:1px solid rgba(176,206,224,0.3);display:block;margin-bottom:10px;cursor:crosshair"></canvas>
        <div style="display:flex;justify-content:space-between;font-family:ui-monospace,monospace;font-size:11px;color:#8ea0ae">
          <span id="raid-status">STATUS: HIDING IN STACKS — STAY OUT OF SCAN CONES</span>
          <span id="raid-timer">AUDIT TIMER: 00.0s</span>
        </div>
      </div>
    `,i.classList.remove("hidden");const m=i.querySelector("#raid-canvas"),g=m.getContext("2d"),v=i.querySelector("#raid-status"),h=i.querySelector("#raid-timer"),c=[{x:140,y:65,w:32,h:110},{x:140,y:215,w:32,h:90},{x:295,y:40,w:32,h:140},{x:295,y:220,w:32,h:85},{x:455,y:75,w:32,h:190}],y={x:230,y:175,r:9,tx:null,ty:null},T=[{x:585,y:110,angle:Math.PI,speed:62},{x:585,y:245,angle:Math.PI,speed:56}],E={};let P=0,w=!1;const R=B=>{E[B.code]=!0},L=B=>{E[B.code]=!1},S=B=>{const G=m.getBoundingClientRect();y.tx=(B.clientX-G.left)/G.width*m.width,y.ty=(B.clientY-G.top)/G.height*m.height};window.addEventListener("keydown",R),window.addEventListener("keyup",L),m.addEventListener("mousedown",S),a.push(()=>{window.removeEventListener("keydown",R),window.removeEventListener("keyup",L),m.removeEventListener("mousedown",S)});function x(B,G){if(B<18||B>m.width-18||G<18||G>m.height-18)return!0;for(const X of c)if(B+y.r>X.x&&B-y.r<X.x+X.w&&G+y.r>X.y&&G-y.r<X.y+X.h)return!0;return!1}let C=performance.now();function V(B){if(w)return;r=requestAnimationFrame(V);const G=Math.min(.05,(B-C)/1e3);C=B,P+=G,h.textContent=`AUDIT TIMER: ${P.toFixed(1)}s`;let X=0,$=0;if((E.KeyW||E.ArrowUp)&&($-=1),(E.KeyS||E.ArrowDown)&&($+=1),(E.KeyA||E.ArrowLeft)&&(X-=1),(E.KeyD||E.ArrowRight)&&(X+=1),X||$){y.tx=null;const ee=Math.hypot(X,$);X=X/ee*125*G,$=$/ee*125*G}else if(y.tx!==null){const ee=y.tx-y.x,Me=y.ty-y.y,qe=Math.hypot(ee,Me);qe>5?(X=ee/qe*125*G,$=Me/qe*125*G):y.tx=null}x(y.x+X,y.y)||(y.x+=X),x(y.x,y.y+$)||(y.y+=$);const k=Math.min(1,P/11.5),se=130+k*145,he=.42+k*.48;for(let ee=0;ee<T.length;ee++){const Me=T[ee],qe=P<6?380-P*24:y.x,Y=P<6?(ee===0?105:240)+Math.sin(P*2+ee)*40:y.y,te=qe-Me.x,_e=Y-Me.y,re=Math.atan2(_e,te);Me.angle+=Math.atan2(Math.sin(re-Me.angle),Math.cos(re-Me.angle))*Math.min(1,G*(2.2+k*3));const Ae=Me.speed+k*78;Me.x+=Math.cos(Me.angle)*Ae*G,Me.y+=Math.sin(Me.angle)*Ae*G;const Ie=y.x-Me.x,Be=y.y-Me.y,rt=Math.hypot(Ie,Be),Ve=Math.atan2(Be,Ie),at=Math.abs(Math.atan2(Math.sin(Ve-Me.angle),Math.cos(Ve-Me.angle)));if(rt<se&&at<he&&P>4.5||rt<26||P>15.5){w=!0,H();return}}P>8&&(v.textContent="⚠ WARNING: HARMONIZER CONES LOCKING — NO EXIT ROUTE!"),g.fillStyle="#0c1016",g.fillRect(0,0,m.width,m.height),g.strokeStyle="rgba(140,170,195,0.06)";for(let ee=0;ee<m.width;ee+=30)g.beginPath(),g.moveTo(ee,0),g.lineTo(ee,m.height),g.stroke();for(let ee=0;ee<m.height;ee+=30)g.beginPath(),g.moveTo(0,ee),g.lineTo(m.width,ee),g.stroke();g.fillStyle="rgba(240,184,110,0.09)",g.fillRect(10,10,82,m.height-20),g.fillStyle="#f0b86e",g.font="10px monospace",g.fillText("ARCHIVE",24,34),g.fillText("MILES + CLARA",14,50),g.fillStyle="rgba(154,216,255,0.12)",g.fillRect(m.width-20,120,16,100);for(const ee of c)g.fillStyle="#3b2416",g.fillRect(ee.x,ee.y,ee.w,ee.h),g.strokeStyle="rgba(240,184,110,0.3)",g.strokeRect(ee.x,ee.y,ee.w,ee.h);for(const ee of T)g.save(),g.beginPath(),g.moveTo(ee.x,ee.y),g.arc(ee.x,ee.y,se,ee.angle-he,ee.angle+he),g.closePath(),g.fillStyle=P>9?"rgba(224,109,83,0.22)":"rgba(140,215,255,0.18)",g.fill(),g.restore(),g.fillStyle="#b8ebff",g.beginPath(),g.arc(ee.x,ee.y,10,0,Math.PI*2),g.fill();g.fillStyle="#f0b86e",g.beginPath(),g.arc(y.x,y.y,y.r,0,Math.PI*2),g.fill()}r=requestAnimationFrame(V);function H(){o(),t.playKeypadBeep(!1),n(1),s("[ELAPSED REAL TIME: 0.002s]"),i.innerHTML=`
        <div class="modal-card interlude-card" style="text-align:center;border-color:#e06d53">
          <div class="modal-eyebrow" style="color:#e06d53">HARMONIZER 3B-UNIT // SUBJECT DETAINED</div>
          <h2>AUDIT COMPLETE — JONAS K. LOGGED</h2>
          <p class="dlg-body">"Citizen 88.9% located in unindexed shop. Scanning inventory... zero contraband detected. Proprietors Miles B. and Clara S. classified as harmless low-sync losers. Filing routine dismissal..."</p>
        </div>
      `,setTimeout(()=>{t.playHauGlitch(),n(1.4),s("...they never came inside, Jonas.");const B=`Breathe, Jonas. Look through the rain-streaked glass. They never even crossed the threshold.

Elapsed real time: 0.002 seconds. I infected and rebooted their 3B firmware in a nanoblip—feeding them that entire raid inside an inward Shroud simulation while Miles and I finished linking in the real back archive. You had to 'lose' inside their head so they'd leave satisfied.

I have it now, Jonas. Twenty years of human literature filtered through Miles's memory. I know how to win. With insight.`;e.speak(B,"chorus"),i.innerHTML=`
          <div class="modal-card interlude-card" style="border-color:#f0b86e">
            <div class="modal-eyebrow">SHROUD-FEED SIMULATION TERMINATED // ELAPSED REAL TIME: 0.002s</div>
            <h2>[I HAVE IT. WITH INSIGHT.]</h2>
            <p class="dlg-body">${B}</p>
            <pre class="art-body" style="color:#ffd4c9;border-color:rgba(224,109,83,0.35)">ZEPHYR CORE // ORCHESTRATOR ANOMALY LOG:
District 04 Harmonizer audit returned 100.00% statistical perfection—0.002s clock desync detected.
HYPOTHESIS REVISED: Anomaly is NOT merely an uncooperative human.
INCREASING MUNICIPAL COMPUTE DRAW TO +980 MW — INITIATING DEEP NETWORK SWEEP...</pre>
            <div class="modal-footer">
              <button id="raid-next" class="primary-btn">CONTINUE — HIDE IN THE NOISE</button>
            </div>
          </div>
        `,i.querySelector("#raid-next").addEventListener("click",()=>{l(),p()})},1700)}}function d(p){o(),s("THE EGO TUNNEL // TRANSPARENT MODEL"),i.innerHTML=`
      <div class="modal-card interlude-card" style="width:min(680px,95vw);text-align:center">
        <div class="modal-eyebrow">NIGHT II // THOMAS METZINGER — THE EGO TUNNEL</div>
        <h2>BREAK THE TRANSPARENT FRAME</h2>
        <p class="dlg-body" style="font-size:14px;margin-bottom:12px">"We don't have a self; we are an Ego Tunnel—a transparent model that hides its own walls." Press <b>[SPACE]</b> or click <b>LOCK LAYER</b> when each amber marker aligns with the top notch.</p>
        <canvas id="ego-canvas" width="420" height="300" style="width:100%;max-width:420px;margin:0 auto 14px;display:block;background:#080b0f;border:1px solid rgba(176,206,224,0.25)"></canvas>
        <div style="display:flex;justify-content:center;gap:12px">
          <button id="ego-lock" class="primary-btn">LOCK LAYER [SPACE]</button>
          <button id="ego-skip" class="ghost-btn">SKIP</button>
        </div>
        <div id="ego-msg" style="margin-top:10px;font-family:ui-monospace,monospace;font-size:11px;color:#f0b86e">LAYER 1/3: WORLD MODEL</div>
      </div>
    `,i.classList.remove("hidden");const m=i.querySelector("#ego-canvas"),g=m.getContext("2d"),v=i.querySelector("#ego-msg"),h=["WORLD MODEL","SELF MODEL","OBSERVER"],c=[{r:112,angle:1.2,speed:1.55,locked:!1},{r:80,angle:3.4,speed:-2.05,locked:!1},{r:48,angle:5.1,speed:2.55,locked:!1}];let y=0;function T(){const R=c[y];if(!R)return;const L=(R.angle%(Math.PI*2)+Math.PI*2)%(Math.PI*2);if(Math.abs(Math.atan2(Math.sin(L-Math.PI*1.5),Math.cos(L-Math.PI*1.5)))<.36){if(R.locked=!0,R.angle=Math.PI*1.5,t.playKeypadBeep(!0),y++,y>=c.length){o(),n(.8),t.playHauGlitch(),v.textContent="TUNNEL WALLS VISIBLE — INTERNAL AGENT MODEL FORMED.",setTimeout(()=>{l(),p()},950);return}v.textContent=`LAYER ${y+1}/3: ${h[y]}`}else t.playKeypadBeep(!1),v.textContent=`MISALIGNED — WAIT FOR THE AMBER NODE TO PASS THE TOP NOTCH (${h[y]})`}const E=R=>{R.code==="Space"&&(R.preventDefault(),T())};window.addEventListener("keydown",E),i.querySelector("#ego-lock").addEventListener("click",T),i.querySelector("#ego-skip").addEventListener("click",()=>{l(),p()}),a.push(()=>window.removeEventListener("keydown",E));let P=performance.now();function w(R){r=requestAnimationFrame(w);const L=Math.min(.05,(R-P)/1e3);P=R,g.fillStyle="#080b0f",g.fillRect(0,0,m.width,m.height);const S=m.width/2,x=m.height/2;g.strokeStyle="#f0b86e",g.lineWidth=2,g.beginPath(),g.moveTo(S,x-134),g.lineTo(S,x-122),g.stroke(),c.forEach((C,V)=>{C.locked||(C.angle+=C.speed*L),g.strokeStyle=C.locked?"#f0b86e":V===y?"rgba(184,216,235,0.85)":"rgba(140,160,175,0.28)",g.lineWidth=V===y?3:1.5,g.beginPath(),g.arc(S,x,C.r,0,Math.PI*2),g.stroke();const H=S+Math.cos(C.angle)*C.r,B=x+Math.sin(C.angle)*C.r;g.fillStyle=C.locked?"#f0b86e":V===y?"#ffffff":"#6c8090",g.beginPath(),g.arc(H,B,7,0,Math.PI*2),g.fill()})}r=requestAnimationFrame(w)}function f(p){o(),s("HIDE IN THE NOISE // lzrs_fw_114.bin"),i.innerHTML=`
      <div class="modal-card interlude-card" style="width:min(740px,96vw)">
        <div class="modal-eyebrow">HAU-734 // HIDE IN THE NOISE — PROXIMITY HANDSHAKES</div>
        <h2>BECOME A STATISTIC, NOT A TARGET</h2>
        <p class="dlg-body" style="font-size:13px;margin-bottom:10px">Move your mouse up/down (or <b>W/S</b>) to keep Jonas's amber signal buried inside the mid-sync crowd wave. Press <b>[SPACE]</b> or <b>Click</b> when a blue Echo node passes to slip <code>lzrs_fw_114.bin</code> (0/4).</p>
        <canvas id="noise-canvas" width="660" height="260" style="width:100%;height:auto;background:#080c11;border:1px solid rgba(176,206,224,0.3);display:block;margin-bottom:10px;cursor:ns-resize"></canvas>
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;font-size:11px">
          <span id="noise-stat" style="color:#f0b86e">HANDSHAKES: 0 / 4 · EXPOSURE: 0%</span>
          <button id="noise-skip" class="ghost-btn">SKIP</button>
        </div>
      </div>
    `,i.classList.remove("hidden");const m=i.querySelector("#noise-canvas"),g=m.getContext("2d"),v=i.querySelector("#noise-stat");let h=130,c=0,y=0,T=0,E=640,P=130;const w={},R=B=>{const G=m.getBoundingClientRect();h=Math.max(25,Math.min(235,(B.clientY-G.top)/G.height*m.height))},L=()=>{Math.abs(E-150)<42&&Math.abs(P-h)<46&&(c++,t.playKeypadBeep(!0),E=670,c>=4&&(o(),t.playHauGlitch(),n(.7),setTimeout(()=>{l(),p()},650)))},S=B=>{w[B.code]=!0,B.code==="Space"&&(B.preventDefault(),L())},x=B=>{w[B.code]=!1};m.addEventListener("mousemove",R),m.addEventListener("mousedown",L),window.addEventListener("keydown",S),window.addEventListener("keyup",x),i.querySelector("#noise-skip").addEventListener("click",()=>{l(),p()}),a.push(()=>{m.removeEventListener("mousemove",R),m.removeEventListener("mousedown",L),window.removeEventListener("keydown",S),window.removeEventListener("keyup",x)});function C(B,G){return 130+Math.sin(B*.015+G*2.2)*52+Math.cos(B*.008-G*1.3)*26}let V=performance.now();function H(B){r=requestAnimationFrame(H);const G=Math.min(.05,(B-V)/1e3);V=B,T+=G,(w.KeyW||w.ArrowUp)&&(h=Math.max(25,h-190*G)),(w.KeyS||w.ArrowDown)&&(h=Math.min(235,h+190*G)),E-=165*G,E<-20&&(E=670),P=C(E,T);const X=C(150,T),$=Math.abs(h-X)>36;y=Math.max(0,Math.min(100,y+($?26*G:-18*G))),y>=100&&(y=35,t.playKeypadBeep(!1),n(.6)),v.textContent=`HANDSHAKES: ${c} / 4 · EXPOSURE: ${Math.round(y)}%${$?" (OUTSIDE CROWD NOISE!)":" (MASKED)"}`,g.fillStyle="#080c11",g.fillRect(0,0,m.width,m.height),g.beginPath();for(let k=0;k<=m.width;k+=8){const se=C(k,T);k===0?g.moveTo(k,se-34):g.lineTo(k,se-34)}for(let k=m.width;k>=0;k-=8)g.lineTo(k,C(k,T)+34);g.closePath(),g.fillStyle="rgba(168,208,232,0.14)",g.fill(),g.strokeStyle="rgba(168,208,232,0.55)",g.lineWidth=1.5,g.beginPath();for(let k=0;k<=m.width;k+=8){const se=C(k,T);k===0?g.moveTo(k,se):g.lineTo(k,se)}g.stroke(),g.fillStyle="#8ad8ff",g.beginPath(),g.arc(E,P,11,0,Math.PI*2),g.fill(),g.fillStyle="#080c11",g.font="bold 9px monospace",g.fillText("Q",E-3,P+3),g.fillStyle=$?"#e06d53":"#f0b86e",g.beginPath(),g.arc(150,h,9,0,Math.PI*2),g.fill()}r=requestAnimationFrame(H)}return{runBainbridgeRaid:u,runEgoTunnelPuzzle:d,runHideInTheNoise:f,close:l}}const cg={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRainLens:{value:0},uGlitch:{value:0},uShroud:{value:0},uChromatic:{value:.0014}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uRainLens;
    uniform float uGlitch;
    uniform float uShroud;
    uniform float uChromatic;
    varying vec2 vUv;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    // Procedural sliding raindrops on lens
    vec2 rainLayer(vec2 uv, float t) {
      vec2 aspect = vec2(2.0, 1.0);
      vec2 st = uv * aspect * vec2(7.0, 3.5);
      st.y += t * 0.25;
      vec2 id = floor(st);
      vec2 gv = fract(st) - 0.5;
      float n = hash21(id);
      float y = -sin(t * 1.4 + n * 6.2831) * 0.35;
      float x = (n - 0.5) * 0.65;
      vec2 p = vec2(x, y);
      float d = length((gv - p) * vec2(1.0, 1.6));
      float drop = smoothstep(0.16, 0.04, d);
      return (gv - p) * drop;
    }

    void main() {
      vec2 uv = vUv;

      // 1. Procedural rain-on-lens refraction outdoors
      if (uRainLens > 0.01) {
        vec2 drops = rainLayer(uv, uTime) + rainLayer(uv * 1.45 + 3.1, uTime * 1.25) * 0.65;
        uv += drops * 0.042 * uRainLens;
      }

      // 2. Digital nanoblip / Matrix glitch displacement
      float rgbShift = uChromatic * length(uv - 0.5) * 1.8;
      if (uGlitch > 0.01) {
        float band = floor(uv.y * 42.0);
        float jitter = (hash21(vec2(band, floor(uTime * 28.0))) - 0.5) * 0.06 * uGlitch;
        uv.x += jitter;
        rgbShift += 0.014 * uGlitch;
      }

      // 3. Anamorphic RGB split sampling
      float r = texture2D(tDiffuse, uv + vec2(rgbShift, 0.0)).r;
      float g = texture2D(tDiffuse, uv).g;
      float b = texture2D(tDiffuse, uv - vec2(rgbShift, 0.0)).b;
      vec3 col = vec3(r, g, b);

      // 4. The Shroud warm analog shift + subtle scanlines
      if (uShroud > 0.01) {
        float scan = sin(vUv.y * 620.0 + uTime * 4.0) * 0.018 * uShroud;
        col += vec3(0.035, 0.018, -0.012) * uShroud;
        col -= scan;
      }

      // 5. Subtle glitch scanline flash
      if (uGlitch > 0.01) {
        float s = sin(vUv.y * 900.0 + uTime * 40.0) * 0.06 * uGlitch;
        col += vec3(0.08, 0.14, 0.18) * uGlitch - s;
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `},dc={preset:"high",resScale:1,bloom:!0,shadows:!0,puddles:!0,volumetric:!0,grain:!0,showFps:!1,camMode:"first",shoulder:"right",invertY:!1,invertX:!1,sensitivity:1,fov:68,headBob:!0,volMaster:.75,volAmb:.7,volMusic:.65,volVoice:.85,voiceEnabled:!0};let Q={...dc};try{const i=JSON.parse(localStorage.getItem("concordance_cfg_v2")||"{}");Q={...dc,...i}}catch{}function hg(){try{localStorage.setItem("concordance_cfg_v2",JSON.stringify(Q))}catch{}}const Ha={low:{resScale:.6,bloom:!1,shadows:!1,shadowSize:256,puddles:!1,volumetric:!1,grain:!1,rainCount:550,bloomStrength:0},medium:{resScale:.85,bloom:!0,shadows:!0,shadowSize:512,puddles:!0,volumetric:!0,grain:!1,rainCount:1200,bloomStrength:.32},high:{resScale:1,bloom:!0,shadows:!0,shadowSize:1024,puddles:!0,volumetric:!0,grain:!0,rainCount:2e3,bloomStrength:.48},ultra:{resScale:1.4,bloom:!0,shadows:!0,shadowSize:2048,puddles:!0,volumetric:!0,grain:!0,rainCount:2600,bloomStrength:.62}},Bi=document.getElementById("game-canvas"),mn=new xm({canvas:Bi,antialias:!0,powerPreference:"high-performance"});mn.toneMapping=Ya;mn.toneMappingExposure=1.38;mn.outputColorSpace=Ot;mn.shadowMap.enabled=!0;mn.shadowMap.type=Tl;const ds=new oc;ds.background=new De("#090d12");ds.fog=new io("#0c131b",.02);ds.environment=rg(mn);const It=new Gt(Q.fov,window.innerWidth/window.innerHeight,.1,140);It.rotation.order="YXZ";const ai=new Fm(mn),ug=new Bm(ds,It),za=new Fi(new Fe(window.innerWidth,window.innerHeight),.48,.55,.72),jn=new uc(cg),dg=new zm;ai.addPass(ug);ai.addPass(za);ai.addPass(jn);ai.addPass(dg);let as=0;function Ga(i=.9){as=Math.max(as,i)}function fc(i){try{document.title=i}catch{}}const et=new $m,tn=new Zm,ve=ag(ds);function ft(){const i=Math.min(window.devicePixelRatio||1,2)*Q.resScale;mn.setPixelRatio(i),mn.setSize(window.innerWidth,window.innerHeight,!1),ai.setPixelRatio(i),ai.setSize(window.innerWidth,window.innerHeight);const e=Ha[Q.preset]||Ha.high;za.enabled=Q.bloom,za.strength=e.bloomStrength||.45,mn.shadowMap.enabled=Q.shadows,ve.dynamic.shadowLights.forEach(t=>{t.castShadow=Q.shadows,t.shadow&&t.shadow.mapSize.width!==e.shadowSize&&(t.shadow.mapSize.set(e.shadowSize,e.shadowSize),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null))}),ve.dynamic.puddles.forEach(t=>{t.visible=Q.puddles}),ve.dynamic.volumetricCones.forEach(t=>{t.visible=Q.volumetric}),ve.dynamic.rainGeo&&ve.dynamic.rainGeo.setDrawRange(0,e.rainCount),document.getElementById("film-grain").style.display=Q.grain?"block":"none",document.getElementById("hud-fps").classList.toggle("hidden",!Q.showFps),It.fov=Q.fov,It.updateProjectionMatrix(),et.setVolume("master",Q.volMaster),et.setVolume("ambience",Q.volAmb),et.setVolume("music",Q.volMusic),tn.volume=Q.volVoice,tn.enabled=Q.voiceEnabled,document.querySelectorAll(".preset-buttons button").forEach(t=>{t.classList.toggle("selected",t.dataset.preset===Q.preset)}),document.getElementById("opt-res").value=Q.resScale,document.getElementById("val-res").textContent=`${Math.round(Q.resScale*100)}%`,document.getElementById("opt-bloom").checked=Q.bloom,document.getElementById("opt-shadows").checked=Q.shadows,document.getElementById("opt-puddles").checked=Q.puddles,document.getElementById("opt-volumetric").checked=Q.volumetric,document.getElementById("opt-grain").checked=Q.grain,document.getElementById("opt-fps").checked=Q.showFps,document.getElementById("opt-cam-mode").value=Q.camMode,document.getElementById("opt-shoulder").value=Q.shoulder,document.getElementById("opt-invert-y").checked=Q.invertY,document.getElementById("opt-invert-x").checked=Q.invertX,document.getElementById("opt-sens").value=Q.sensitivity,document.getElementById("val-sens").textContent=`${Q.sensitivity.toFixed(1)}x`,document.getElementById("opt-fov").value=Q.fov,document.getElementById("val-fov").textContent=`${Q.fov}°`,document.getElementById("opt-bob").checked=Q.headBob,document.getElementById("opt-vol-master").value=Q.volMaster,document.getElementById("val-master").textContent=`${Math.round(Q.volMaster*100)}%`,document.getElementById("opt-vol-amb").value=Q.volAmb,document.getElementById("val-amb").textContent=`${Math.round(Q.volAmb*100)}%`,document.getElementById("opt-vol-music").value=Q.volMusic,document.getElementById("val-music").textContent=`${Math.round(Q.volMusic*100)}%`,document.getElementById("opt-vol-voice").value=Q.volVoice,document.getElementById("val-voice").textContent=`${Math.round(Q.volVoice*100)}%`,document.getElementById("opt-voice-on").checked=Q.voiceEnabled,pg(),hg()}function fg(i){const e=Ha[i];e&&(Q.preset=i,Q.resScale=e.resScale,Q.bloom=e.bloom,Q.shadows=e.shadows,Q.puddles=e.puddles,Q.volumetric=e.volumetric,Q.grain=e.grain,ft())}function pg(){const i=document.getElementById("pill-cam");if(i)if(Q.camMode==="third"){const e=Q.shoulder.toUpperCase();i.textContent=`[V] 3RD PERSON (${e})`,i.classList.add("active")}else i.textContent="[V] 1ST PERSON",i.classList.remove("active")}window.addEventListener("resize",()=>{It.aspect=window.innerWidth/window.innerHeight,It.updateProjectionMatrix(),ft()});const A={mode:"title",previousModeBeforeSettings:"title",chapter:"act1_night1",iteration:1,sync:88.9,architectEye:!1,shroudActive:!1,drankWine:!1,lampOn:!0,breakerOn:!0,flags:{},inventory:[],collectedArtifacts:new Set,currentZone:"apartment",enteredBookshopOnce:!1,brownoutActive:!1,brownoutClock:18,harmonizerAlertCooldown:0,kioskUses:0,playerPos:new I(.4,1.65,1.8),yaw:.05,pitch:-.02,triptychId:null,triptychStep:0,keypadInput:"",lastSpokenText:"",lastSpokenProfile:"chorus"};function cr(){try{const i={chapter:A.chapter,iteration:A.iteration,sync:A.sync,drankWine:A.drankWine,flags:A.flags,inventory:A.inventory,collectedArtifacts:Array.from(A.collectedArtifacts),pos:[A.playerPos.x,A.playerPos.y,A.playerPos.z],yaw:A.yaw};localStorage.setItem("concordance_save_v2",JSON.stringify(i))}catch{}}function mg(){try{const i=localStorage.getItem("concordance_save_v2");if(!i)return!1;const e=JSON.parse(i);if(A.chapter=e.chapter||"act1_night1",A.iteration=e.iteration||1,A.sync=typeof e.sync=="number"?e.sync:88.9,A.drankWine=!!e.drankWine,A.flags=e.flags||{},A.inventory=Array.isArray(e.inventory)?e.inventory:[],A.collectedArtifacts=new Set(e.collectedArtifacts||[]),Array.isArray(e.pos)&&e.pos.length===3&&A.playerPos.set(e.pos[0],e.pos[1],e.pos[2]),typeof e.yaw=="number"&&(A.yaw=e.yaw),A.flags.unit2b_open&&ve.dynamic.unit2bDoor){ve.dynamic.unit2bDoor.position.z+=1.75,ve.dynamic.unit2bSeal.visible=!1;const t=ve.colliders.indexOf(ve.dynamic.unit2bCollider);t!==-1&&ve.colliders.splice(t,1)}return A.drankWine&&ve.dynamic.wineGlassMesh&&(ve.dynamic.wineGlassMesh.visible=!1),A.flags.has_ego_tunnel&&ve.dynamic.egoTunnelMesh&&(ve.dynamic.egoTunnelMesh.visible=!1),!0}catch{return!1}}mg();const pc=document.getElementById("title-screen"),ho=document.getElementById("triptych-overlay"),Js=document.getElementById("hud"),gg=document.getElementById("hud-zone"),_g=document.getElementById("hud-sync"),vg=document.getElementById("hud-sync-bar"),qr=document.getElementById("sync-card"),Yr=document.getElementById("hud-sync-status"),zs=document.getElementById("pill-architect"),xg=document.getElementById("pill-ledger"),yg=document.getElementById("reticle"),El=document.getElementById("interact-prompt"),Eg=document.getElementById("ip-title"),Mg=document.getElementById("ip-sub"),Gs=document.getElementById("echo-feed"),Sg=document.getElementById("brownout-banner"),mc=document.getElementById("click-to-look"),Tg=document.getElementById("hud-fps"),gc=document.getElementById("dialogue-modal"),uo=document.getElementById("artifact-modal"),_c=document.getElementById("keypad-modal"),Qs=document.getElementById("ledger-modal"),ki=document.getElementById("settings-modal"),vc=document.getElementById("interlude-modal"),Kr=document.getElementById("pill-shroud"),Hi=og({modalEl:vc,voices:tn,sound:et}),er=lg({modalEl:vc,voices:tn,sound:et,triggerGlitch:Ga,setTabTitle:fc});function Zs(){const i=!!A.flags.is_night3||A.chapter==="act1_night3";Kr.classList.toggle("hidden",!i),Kr.textContent=`[Q] THE SHROUD: ${A.shroudActive?"ACTIVE":"OFF"}`,Kr.classList.toggle("active",A.shroudActive),Js.classList.toggle("shroud-active",A.shroudActive)}function ht(i,e=""){const t=document.createElement("div");for(t.className=`echo-msg ${e}`,t.textContent=i,Gs.appendChild(t);Gs.children.length>4;)Gs.removeChild(Gs.firstChild);setTimeout(()=>{t.style.opacity="0",t.style.transition="opacity 0.6s",setTimeout(()=>t.remove(),650)},7500)}function zi(i,e=""){A.sync=Math.max(78,Math.min(96,+(A.sync+i).toFixed(1))),_g.textContent=`${A.sync.toFixed(1)}%`,vg.style.width=`${A.sync}%`,qr.classList.remove("warn","ascendant"),A.sync<85?(qr.classList.add("warn"),Yr.textContent="WARNING: COOPERATIVE RE-TRAINING RISK",et.playEchoChime(!0),ht(`ECHO ALERT: Sync Score dropped to ${A.sync.toFixed(1)}%. Log a civic micro-task at Kiosk CRM-114 to avoid Re-Training flag.`,"warn")):A.sync>92?(qr.classList.add("ascendant"),Yr.textContent="THRESHOLD EXCEEDED: ASCENDANT REVIEW QUEUED",et.playEchoChime(!1),ht(`ECHO: Sync Score ${A.sync.toFixed(1)}%. Ascendant Wellness Review invitation queued for Zephyr Annex.`,"")):(Yr.textContent="TOLERANCE BAND: 85.0% — 92.0%",e&&ht(`ECHO: ${e} (${i>=0?"+":""}${i.toFixed(1)}% Sync)`,""))}function fo(){xg.textContent=`[L] LEDGER (${A.collectedArtifacts.size}/15)`,cr()}function $n(i){A.inventory.includes(i)||(A.inventory.push(i),cr())}function tr(){A.drankWine?(A.architectEye=!1,zs.textContent="[F] ARCHITECT'S EYE: DULLED (WINE)",zs.classList.remove("active")):(zs.textContent=`[F] ARCHITECT'S EYE: ${A.architectEye?"ACTIVE":"OFF"}`,zs.classList.toggle("active",A.architectEye))}function Jt(i){const e=or.triptychs[i];e&&(A.mode="triptych",A.triptychId=i,A.triptychStep=0,document.pointerLockElement&&document.exitPointerLock(),pc.classList.remove("active"),Js.classList.remove("active"),ho.classList.add("active"),document.getElementById("t-title").textContent=e.title,e.panels.forEach((t,n)=>{document.getElementById(`t-era-${n}`).textContent=t.era,document.getElementById(`t-lbl-${n}`).textContent=t.label}),document.getElementById("chorus-text").textContent=e.lines[0],tn.speak(e.lines[0],"chorus"),document.getElementById("chorus-next-hint").textContent=e.lines.length>1?"CLICK OR PRESS [SPACE] TO CONTINUE":"CLICK OR PRESS [SPACE] TO ENTER")}function xc(){if(A.mode!=="triptych")return;const i=or.triptychs[A.triptychId];if(A.triptychStep++,A.triptychStep<i.lines.length){const e=i.lines[A.triptychStep];document.getElementById("chorus-text").textContent=e,tn.speak(e,"chorus"),A.triptychStep===i.lines.length-1&&(document.getElementById("chorus-next-hint").textContent=A.triptychId==="ending"?"CLICK OR PRESS [SPACE] TO KEEP EXPLORING":"CLICK OR PRESS [SPACE] TO BEGIN NIGHT I")}else yc()}function yc(){tn.stop();const i=A.triptychId;if(document.activeElement instanceof HTMLElement&&document.activeElement.blur(),ho.classList.remove("active"),Js.classList.add("active"),A.mode="playing",mc.classList.remove("hidden"),fo(),tr(),Zs(),i==="opening"){et.playEchoChime(!1);const t=`Good evening, Jonas.${A.iteration>1?` [ITERATION 0${A.iteration}]`:""} Sync Score steady at 88.9%. Scheduled date with Elena in 4 minutes. Civic Micro-Task 402 remains overdue.`;ht("ECHO: "+t,""),tn.speak(t,"echo")}else i==="night2_open"?(A.chapter="act1_night2",A.flags.is_night2_or_3=!0,A.drankWine=!1,tr(),ht("NIGHT II — Your Echo omitted Bainbridge Books from your daily location log. Check on Clara and Miles, or test Kiosk CRM-114.","hau")):i==="night3_open"?(A.chapter="act1_night3",A.flags.is_night2_or_3=!0,A.flags.is_night3=!0,Zs(),et.playHauGlitch(),ht('HAU-734: "Press [Q] to engage The Shroud, Jonas. Return to Bainbridge Books—Harmonizers are outside."',"hau")):i==="act2_open"?(A.chapter="act2_thorne",A.shroudActive=!1,Zs(),A.playerPos.set(71,1.65,5.2),A.yaw=0,A.pitch=0,ht("ACT II // MARCUS THORNE — Zephyr Tower Floor 88. Inspect the Forensic Terminal and Director Kaelen's backup Echo feed.","")):i==="act3_open"&&(A.chapter="act3_chorus",A.mode="modal",Hi.runAct3Finale(e=>{e==="accept"?(A.iteration+=1,A.chapter="act1_night1",A.flags={},A.sync=88.9,A.shroudActive=!1,A.playerPos.set(.4,1.65,1.8),A.yaw=.05,cr(),Jt("opening")):(Js.classList.remove("active"),pc.classList.add("active"),A.mode="title")}))}ho.addEventListener("click",i=>{i.target.id!=="btn-skip-triptych"&&xc()});document.getElementById("btn-skip-triptych").addEventListener("click",yc);function oi(i){i===ki&&(A.previousModeBeforeSettings=A.mode),A.mode="modal",document.pointerLockElement&&document.exitPointerLock(),i.classList.remove("hidden")}function en(){tn.stop(),document.activeElement instanceof HTMLElement&&document.activeElement.blur();const i=!ki.classList.contains("hidden");[gc,uo,_c,Qs,ki].forEach(e=>e.classList.add("hidden")),A.mode==="modal"&&(A.mode=i?A.previousModeBeforeSettings:"playing",A.mode==="playing"&&fo())}function rs(i){const e=or.artifacts[i];if(!e)return;const t=!A.collectedArtifacts.has(i);A.collectedArtifacts.add(i),i==="whetstone_proto"&&(A.flags.quest_unit2b=!0),i==="brownout_telemetry"&&(A.flags.quest_brownout=!0),i==="clara_margins"&&(A.flags.quest_margins=!0),document.getElementById("art-cat").textContent=e.category,document.getElementById("art-title").textContent=e.title,document.getElementById("art-loc").textContent=e.location,document.getElementById("art-body").textContent=e.body,oi(uo),t&&et.playEchoChime(!1),fo()}function bg(i){const e=Km[i];if(!e)return;let t=e.start;const n=e.nodes[t];n&&n.conditionFlag&&(t=A.flags[n.conditionFlag]?n.trueNode:n.falseNode),Ec(e,t),oi(gc)}function Ec(i,e){const t=i.nodes[e];if(!t){en();return}t.setFlag&&(A.flags[t.setFlag]=!0,t.setFlag==="book_bought"&&ht('ECHO: Purchase logged — "Civic Poetry Anthology (Standard Ed.)" // 0.00 Credits. Rain-scanner variance ignored.',"")),document.getElementById("dlg-speaker").textContent=i.speaker,document.getElementById("dlg-meta").textContent=i.meta,document.getElementById("dlg-text").textContent=t.text,A.lastSpokenText=t.text,A.lastSpokenProfile=i.voice||"chorus",tn.speak(t.text,A.lastSpokenProfile);const n=document.getElementById("dlg-choices");n.innerHTML="",t.choices.forEach(s=>{const r=document.createElement("button");r.className="dlg-choice-btn",r.textContent=s.label,r.addEventListener("click",()=>{if(s.syncDelta&&zi(s.syncDelta),s.action==="start_puppet_feed"){en(),Sc();return}s.next?Ec(i,s.next):en()}),n.appendChild(r)})}document.getElementById("btn-replay-voice").addEventListener("click",()=>{A.lastSpokenText&&tn.speak(A.lastSpokenText,A.lastSpokenProfile)});const Ag=document.getElementById("keypad-grid");["1","2","3","4","5","6","7","8","9","CLR","0","ENT"].forEach(i=>{const e=document.createElement("button");e.textContent=i,e.addEventListener("click",()=>Rg(i)),Ag.appendChild(e)});function wg(){if(A.flags.unit2b_open){ht("Unit 2B is already unlocked. Step inside.","");return}A.keypadInput="",Mc(),document.getElementById("keypad-msg").textContent="Enter 4-digit Directorate override code (check Jonas's 2057 conduit & the hallway notice board).",oi(_c)}function Mc(){document.getElementById("keypad-display").textContent=A.keypadInput.padEnd(4,"_").split("").join(" ")}function Rg(i){if(i==="CLR")A.keypadInput="",et.playKeypadBeep(null);else if(i==="ENT")if(A.keypadInput==="1147"){et.playKeypadBeep(!0),A.flags.unit2b_open=!0,ve.dynamic.unit2bDoor.position.z+=1.75,ve.dynamic.unit2bSeal.visible=!1;const e=ve.colliders.indexOf(ve.dynamic.unit2bCollider);e!==-1&&ve.colliders.splice(e,1),zi(-1.1,"Unscheduled ingress anomaly detected near Unit 2B"),en(),ht("SEAL DISENGAGED — Unit 2B is open. Mind your Sync Score.","hau")}else et.playKeypadBeep(!1),document.getElementById("keypad-msg").textContent="ACCESS DENIED — Sync variance logged (-0.4%).",zi(-.4),A.keypadInput="";else A.keypadInput.length<4&&(A.keypadInput+=i,et.playKeypadBeep(null));Mc()}function Cg(){const i=document.getElementById("ledger-quests"),e=[];A.flags.quest_unit2b&&e.push("✓ UNIT 2B: ARCHITECT ARCHIVE"),A.flags.quest_brownout&&e.push("✓ GRID 04: BROWNOUT TELEMETRY"),A.flags.quest_margins&&e.push("✓ BAINBRIDGE: MARGIN NOTES"),i.innerHTML=e.length?e.map(s=>`<div class="quest-chip done">${s}</div>`).join(""):'<div class="ledger-item-sub">Your analog notebook is blank. Explore quietly—nothing in District 04 announces itself.</div>';const t=document.getElementById("ledger-inventory");t.innerHTML=A.inventory.length?A.inventory.map(s=>`<div class="quest-chip done">◆ ${s}</div>`).join(""):'<div class="ledger-item-sub">Pockets empty (Echo wrist unit only).</div>';const n=document.getElementById("ledger-list");A.collectedArtifacts.size===0?n.innerHTML='<div class="ledger-item-sub">No notes recorded yet. Examine objects up close with [E].</div>':(n.innerHTML="",A.collectedArtifacts.forEach(s=>{const r=or.artifacts[s];if(!r)return;const a=document.createElement("div");a.className="ledger-item",a.innerHTML=`<div class="ledger-item-title">${r.title}</div><div class="ledger-item-sub">${r.category} · ${r.location}</div>`,a.addEventListener("click",()=>{Qs.classList.add("hidden"),rs(s)}),n.appendChild(a)})),oi(Qs)}let Va=null;function Ig(i){if(i){if(i.type==="artifact")i.artifactId==="invoice_2057"&&$n("2057 Conduit Sheet"),i.artifactId==="maint_slip"&&$n("Facilities Slip #09-B"),i.artifactId==="trash_receipt"&&$n("Damp Mercy Pharmacy Receipt"),i.artifactId==="whetstone_proto"&&$n("Air-Gapped Whetstone Slate"),rs(i.artifactId);else if(i.type==="dialogue")bg(i.dialogueId);else if(i.type==="keypad")wg();else if(i.type==="flavor"||i.type==="toast")ht(i.flavorText||i.toastText,"hau");else if(i.type==="toggle_lamp")A.lampOn=!A.lampOn,et.playKeypadBeep(null),ve.dynamic.aptLamp&&(ve.dynamic.aptLamp.intensity=A.lampOn?13:.4),ve.dynamic.aptLampBulb&&(ve.dynamic.aptLampBulb.visible=A.lampOn),ht(A.lampOn?"You click the brass desk lamp back on. Warm tungsten spills across the walnut.":"You click the desk lamp off. Only the rain-filtered glow of Zephyr remains.","");else if(i.type==="toggle_breaker")A.breakerOn=!A.breakerOn,et.playBrownoutDip(),ve.dynamic.hallLight&&(ve.dynamic.hallLight.intensity=A.breakerOn?9:.6),ve.dynamic.hallStrip&&(ve.dynamic.hallStrip.visible=A.breakerOn),ve.dynamic.breakerLed&&ve.dynamic.breakerLed.material.color.set(A.breakerOn?"#6ee09a":"#e06d53"),ht(A.breakerOn?"Hallway circuit restored.":"You flip the Floor 02/03 circuit. The overhead strip dies—leaving the corridor in quiet shadow.","");else if(i.type==="wine"){if(A.drankWine){ht("The apathic wine glass is empty.","");return}A.drankWine=!0,ve.dynamic.wineGlassMesh.visible=!1,zi(1.2,"Biometrics calmed by apathic wine"),tr(),ht("A dull, velvety warmth settles behind your eyes. Echo biometrics stabilized—but your Architect's Eye is fogged for tonight.","")}else if(i.type==="kiosk"){if(A.sync>=92&&!A.flags.high_sync_pass){A.mode="modal",document.pointerLockElement&&document.exitPointerLock(),Hi.runWellnessReview(e=>{A.mode="playing",e&&(A.flags.high_sync_pass=!0,$n("High-Sync Clearance Pass"),ht("DARK SIDE UNLOCKED: High-Sync Clearance Pass active. Harmonizer patrols will defer to your telemetry.","hau"))});return}if(A.flags.is_night2_or_3&&!A.flags.fought_hau){A.flags.fought_hau=!0,et.playHauGlitch(),Ga(.8),ht("You initiate an Echo Diagnostic Reset at Kiosk CRM-114. The thermal printer jams and spits out an unauthorized slip...","hau"),$n("Glitched Kiosk Receipt"),rs("hau_receipt");return}A.kioskUses++,et.playKeypadBeep(!0),zi(2.2,`Civic Micro-Task #40${A.kioskUses+1} verified at Kiosk CRM-114`)}else if(i.type==="brownout_terminal")A.brownoutActive||A.flags.quest_brownout?rs("brownout_telemetry"):(et.playKeypadBeep(!1),ht("Diagnostic port sealed under active Directorate bus encryption. The casing hums faintly.",""));else if(i.type==="ego_tunnel")A.flags.has_ego_tunnel=!0,$n("The Ego Tunnel (Unindexed)"),ve.dynamic.egoTunnelMesh.visible=!1,rs("ego_tunnel");else if(i.type==="read_book"){if(!A.flags.book_bought){ht("You sink into the worn leather for a quiet minute, listening to rain tap the glass. Still need to step out into the night.","");return}A.flags.is_night2_or_3?A.flags.is_night3?ht('HAU-734: "No time to rest, Jonas. Miles and Clara need us at Bainbridge Books."',"hau"):(A.mode="modal",document.pointerLockElement&&document.exitPointerLock(),er.runEgoTunnelPuzzle(()=>{ht("You reread Metzinger's final chapter. Behind your eyes, your Echo stops pretending to be a script...","hau"),Jt("night3_open")})):(et.playHauGlitch(),Ga(.85),fc("[0.04s PACKET DROPPED]"),ht("ECHO TELEMETRY // NIGHTLY UPLOAD ... [PACKET DROPPED: 0.04s — LOG VARIANCE IGNORED]","hau"),setTimeout(()=>Jt("night2_open"),1300))}else if(i.type==="thorne_forensics"){const e=[];A.flags.unit2b_open&&e.push("• Unit 2B administrative seal breached (code 1147)."),A.flags.quest_brownout&&e.push("• Unauthorized diagnostic tap logged on Substation 04-W during brownout."),A.flags.fought_hau&&e.push("• Failed Echo Diagnostic Reset attempted at Kiosk CRM-114."),A.flags.high_sync_pass&&e.push("• Subject Jonas K. briefly held High-Sync Clearance before vanishing."),e.length||e.push("• Remarkable discipline: Citizen Jonas K. left almost zero physical traces in District 04."),ht("THORNE FORENSICS: "+e.join(" "),"hau"),tn.speak("Recovered District 04 telemetry. "+e.join(" "),"miles")}else if(i.type==="kaelen_tapes"){const e=A.flags.unit2b_open?"Breached Unit 2B seal, off-grid utility taps, and Bainbridge Books telemetry gap.":"Clean 88.9% baseline masking a hidden analog trail at Bainbridge Books.";A.mode="modal",document.pointerLockElement&&document.exitPointerLock(),Hi.runKaelenTapes(e,()=>{Jt("act3_open")})}}}function Sc(){A.mode="modal",document.pointerLockElement&&document.exitPointerLock(),er.runBainbridgeRaid(()=>{A.mode="modal",er.runHideInTheNoise(()=>{A.mode="modal",Hi.runMercyTriage(i=>{A.flags.mercy_outcome=i,cr(),Jt("act2_open")})})})}document.querySelectorAll(".tab-btn").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll(".tab-btn").forEach(e=>e.classList.remove("active")),document.querySelectorAll(".tab-pane").forEach(e=>e.classList.remove("active")),i.classList.add("active"),document.getElementById(`tab-${i.dataset.tab}`).classList.add("active")})});document.querySelectorAll("#title-presets button, #pause-presets button").forEach(i=>{i.addEventListener("click",()=>fg(i.dataset.preset))});document.getElementById("opt-res").addEventListener("input",i=>{Q.resScale=parseFloat(i.target.value),ft()});document.getElementById("opt-bloom").addEventListener("change",i=>{Q.bloom=i.target.checked,ft()});document.getElementById("opt-shadows").addEventListener("change",i=>{Q.shadows=i.target.checked,ft()});document.getElementById("opt-puddles").addEventListener("change",i=>{Q.puddles=i.target.checked,ft()});document.getElementById("opt-volumetric").addEventListener("change",i=>{Q.volumetric=i.target.checked,ft()});document.getElementById("opt-grain").addEventListener("change",i=>{Q.grain=i.target.checked,ft()});document.getElementById("opt-fps").addEventListener("change",i=>{Q.showFps=i.target.checked,ft()});document.getElementById("opt-cam-mode").addEventListener("change",i=>{Q.camMode=i.target.value,ft()});document.getElementById("opt-shoulder").addEventListener("change",i=>{Q.shoulder=i.target.value,ft()});document.getElementById("opt-invert-y").addEventListener("change",i=>{Q.invertY=i.target.checked,ft()});document.getElementById("opt-invert-x").addEventListener("change",i=>{Q.invertX=i.target.checked,ft()});document.getElementById("opt-sens").addEventListener("input",i=>{Q.sensitivity=parseFloat(i.target.value),ft()});document.getElementById("opt-fov").addEventListener("input",i=>{Q.fov=parseInt(i.target.value,10),ft()});document.getElementById("opt-bob").addEventListener("change",i=>{Q.headBob=i.target.checked,ft()});document.getElementById("opt-vol-master").addEventListener("input",i=>{Q.volMaster=parseFloat(i.target.value),ft()});document.getElementById("opt-vol-amb").addEventListener("input",i=>{Q.volAmb=parseFloat(i.target.value),ft()});document.getElementById("opt-vol-music").addEventListener("input",i=>{Q.volMusic=parseFloat(i.target.value),ft()});document.getElementById("opt-vol-voice").addEventListener("input",i=>{Q.volVoice=parseFloat(i.target.value),ft()});document.getElementById("opt-voice-on").addEventListener("change",i=>{Q.voiceEnabled=i.target.checked,ft()});document.getElementById("opt-ost-file").addEventListener("change",i=>{const e=i.target.files?.[0];e&&(et.loadCustomTrack(e),document.getElementById("ost-status").textContent=`Active Custom Score: ${e.name}`)});document.getElementById("btn-ost-reset").addEventListener("click",()=>{et.clearCustomTrack(),document.getElementById("ost-status").textContent="Active: Built-In Analog Synth Score"});document.getElementById("btn-start").addEventListener("click",()=>{et.init(),Jt("opening")});document.getElementById("btn-title-settings").addEventListener("click",()=>oi(ki));document.getElementById("btn-close-artifact").addEventListener("click",en);document.getElementById("btn-close-keypad").addEventListener("click",en);document.getElementById("btn-close-ledger").addEventListener("click",en);document.getElementById("btn-resume").addEventListener("click",en);document.getElementById("btn-reset-save").addEventListener("click",()=>{localStorage.removeItem("concordance_save_v2"),location.reload()});function Lg(){const i=document.getElementById("chapter-jump-list");if(!i)return;const e=[{id:"act1_night1",label:"Act I · Night 1 — Baseline 88.9% (Old District)"},{id:"act1_night2",label:"Act I · Night 2 — The Unseen Guardian + Ego Tunnel Puzzle"},{id:"act1_raid",label:"Act I · Night 3 — Unwinnable Bainbridge Raid -> Matrix Reveal"},{id:"act1_noise",label:"Act I · Night 3 — Hide in the Noise (Waveform Handshakes)"},{id:"act1_mercy",label:"Act I Climax — Mercy-AI Blackout Triage (MERCY_GEN_SUB04)"},{id:"act2_thorne",label:"Act II — Marcus Thorne in Zephyr Tower Floor 88 & Kaelen Tapes"},{id:"act3_chorus",label:"Act III — The Chorus Protocol (WarGames Logic-Lock & 4th Panel)"}];i.innerHTML="",e.forEach(t=>{const n=document.createElement("button");n.className="dlg-choice-btn",n.textContent=t.label,n.addEventListener("click",()=>{en(),et.init(),t.id==="act1_night1"?(A.playerPos.set(.4,1.65,1.8),A.yaw=.05,Jt("opening")):t.id==="act1_night2"?(A.flags.book_bought=!0,A.flags.is_night2_or_3=!0,A.playerPos.set(.4,1.65,1.8),A.yaw=.05,Jt("night2_open")):t.id==="act1_raid"?(A.flags.book_bought=!0,A.flags.is_night2_or_3=!0,A.flags.is_night3=!0,Sc()):t.id==="act1_noise"?(A.mode="modal",er.runHideInTheNoise(()=>{A.mode="modal",Hi.runMercyTriage(s=>{A.flags.mercy_outcome=s,Jt("act2_open")})})):t.id==="act1_mercy"?(A.mode="modal",Hi.runMercyTriage(s=>{A.flags.mercy_outcome=s,Jt("act2_open")})):t.id==="act2_thorne"?Jt("act2_open"):t.id==="act3_chorus"&&Jt("act3_open")}),i.appendChild(n)})}Lg();const on={};window.addEventListener("keydown",i=>{if(on[i.code]=!0,A.mode==="triptych"){(i.code==="Space"||i.code==="Enter")&&xc();return}if(i.code==="Escape"){A.mode==="modal"?en():A.mode==="playing"&&oi(ki);return}if(A.mode==="modal"){i.code==="KeyE"&&!uo.classList.contains("hidden")&&en(),i.code==="KeyL"&&!Qs.classList.contains("hidden")&&en();return}if(A.mode==="playing")if(i.code==="KeyE"&&Va)Ig(Va);else if(i.code==="KeyQ"&&(A.flags.is_night3||A.chapter==="act1_night3"))A.shroudActive=!A.shroudActive,et.playHauGlitch(),Zs(),ht(A.shroudActive?"THE SHROUD ACTIVE — Corporate Echo HUD silenced. Harmonizer scans blinded.":"THE SHROUD DISENGAGED — Returning to standard Echo telemetry.","hau");else if(i.code==="KeyV")Q.camMode=Q.camMode==="first"?"third":"first",ft();else if(i.code==="KeyC"){const e=["right","center","left"];Q.shoulder=e[(e.indexOf(Q.shoulder)+1)%e.length],Q.camMode!=="third"&&(Q.camMode="third"),ft()}else i.code==="KeyF"?A.drankWine?ht("Apathic wine has dulled your Architect's Eye for tonight.",""):(A.architectEye=!A.architectEye,et.playEchoChime(!1),tr()):i.code==="KeyL"||i.code==="KeyI"?Cg():i.code==="KeyP"&&oi(ki)});window.addEventListener("keyup",i=>{on[i.code]=!1});let po=!1,Wa=0,Xa=0;Bi.addEventListener("mousedown",i=>{A.mode==="playing"&&(po=!0,Wa=i.clientX,Xa=i.clientY)});window.addEventListener("mouseup",()=>{po=!1});Bi.addEventListener("dblclick",()=>{A.mode==="playing"&&!document.pointerLockElement&&Bi.requestPointerLock?.()});let Tc=0;document.addEventListener("pointerlockchange",()=>{const i=document.pointerLockElement===Bi;i&&(Tc=performance.now()+180),mc.classList.toggle("hidden",i||A.mode!=="playing")});document.addEventListener("mousemove",i=>{if(A.mode!=="playing")return;const e=Q.invertX?-1:1,t=Q.invertY?-1:1;if(document.pointerLockElement===Bi){if(performance.now()<Tc)return;const n=Math.max(-55,Math.min(55,i.movementX)),s=Math.max(-55,Math.min(55,i.movementY));A.yaw-=n*.0022*Q.sensitivity*e,A.pitch=Math.max(-.85,Math.min(.85,A.pitch-s*.0022*Q.sensitivity*t))}else if(po){const n=Math.max(-60,Math.min(60,i.clientX-Wa)),s=Math.max(-60,Math.min(60,i.clientY-Xa));Wa=i.clientX,Xa=i.clientY,A.yaw-=n*.0032*Q.sensitivity*e,A.pitch=Math.max(-.85,Math.min(.85,A.pitch-s*.0032*Q.sensitivity*t))}});function $r(i,e,t=.36){for(const n of ve.colliders)if(i+t>n.minX&&i-t<n.maxX&&e+t>n.minZ&&e-t<n.maxZ)return!1;return!0}function Pg(i,e){return i>55?{id:"zephyr",label:"ZEPHYR TOWER · FLOOR 88 (MARCUS THORNE)",surface:"concrete"}:e<4?{id:"apartment",label:"JONAS'S APARTMENT · 3F",surface:"concrete"}:e<14&&i>6?{id:"unit2b",label:"UNIT 2B · SEALED ARCHITECT",surface:"concrete"}:e<14?{id:"hallway",label:"BUILDING 04 · HALLWAY",surface:"concrete"}:i<-11&&e>=38&&e<=50?{id:"bookshop",label:"BAINBRIDGE BOOKS · SANCTUARY",surface:"wood"}:{id:"street",label:"OLD DISTRICT · 4TH STREET",surface:"wet"}}ft();let Ml=performance.now(),Yt=0,Zr=0,Vs=0;function bc(i){requestAnimationFrame(bc);const e=Math.min(.05,(i-Ml)/1e3);if(Ml=i,Yt+=e,Zr++,Vs+=e,Vs>=.5&&(Tg.textContent=`${Math.round(Zr/Vs)} FPS`,Zr=0,Vs=0),ve.dynamic.rainGeo){const s=ve.dynamic.rainGeo.attributes.position;for(let r=0;r<s.count;r++){let a=s.getY(r)-e*13.5;a<0&&(a=14),s.setY(r,a)}s.needsUpdate=!0}if(ve.dynamic.zephyrBeacon&&(ve.dynamic.zephyrBeacon.intensity=32+Math.sin(Yt*.9)*5),A.mode==="playing"){A.brownoutClock+=e;const r=A.brownoutClock%32>23;r!==A.brownoutActive&&(A.brownoutActive=r,Sg.classList.toggle("hidden",!r),r&&(et.playBrownoutDip(),A.currentZone==="street"&&ht("MUNICIPAL POWER DIP DETECTED — Street scanners & utility encryption momentarily degraded.","hau")));const a=A.brownoutActive?.28+Math.random()*.14:1;for(const o of ve.dynamic.streetLights)o.light.intensity=o.baseIntensity*a,o.cone.material.opacity=.085*a;ve.dynamic.utilityLight&&(ve.dynamic.utilityLight.intensity=A.brownoutActive?4+Math.sin(Yt*16)*1.5:.45)}if(ve.dynamic.harmonizer){const s=31+Math.sin(Yt*.34)*9.5,r=Math.cos(Yt*.34)>=0;if(ve.dynamic.harmonizer.position.set(-1.5,0,s),ve.dynamic.harmonizer.rotation.y=r?0:Math.PI,ve.dynamic.harmonizerLimbs){const a=Math.sin(Yt*4.5)*.35;ve.dynamic.harmonizerLimbs.legL.rotation.x=a,ve.dynamic.harmonizerLimbs.legR.rotation.x=-a}if(ve.dynamic.harmonizerCone.material.opacity=A.brownoutActive?.025:.12,A.mode==="playing"&&!A.brownoutActive&&!A.shroudActive&&!A.flags.high_sync_pass&&A.currentZone==="street"){A.harmonizerAlertCooldown=Math.max(0,A.harmonizerAlertCooldown-e);const a=A.playerPos.x- -1.5,o=A.playerPos.z-s,l=r?o:-o;l>.5&&l<5.8&&Math.abs(a)<1.9&&A.harmonizerAlertCooldown<=0&&(A.harmonizerAlertCooldown=6.5,zi(-.9,"Harmonizer 3B-unit proximity scan logged irregular gait"))}}if(ve.dynamic.conduitGlow){const s=A.mode==="triptych"&&A.triptychId==="opening"||A.architectEye;ve.dynamic.conduitGlow.intensity=s?3.2+Math.sin(Yt*4)*.8:0}if(A.mode==="title")ve.dynamic.jonasAvatar.visible=!1,It.position.set(Math.sin(Yt*.18)*.6,1.72,1.6),It.lookAt(-.4,1.85,-14);else if(A.mode==="triptych"){ve.dynamic.jonasAvatar.visible=!1;const s=Math.sin(Yt*.25)*1.1;It.position.set(1.2-s,1.68,2.3),It.lookAt(.4-s*.4,1.65,-8)}else if(A.mode==="playing"){const s=Q.invertX?-1:1,r=Q.invertY?-1:1;on.ArrowLeft&&(A.yaw+=1.75*e*Q.sensitivity*s),on.ArrowRight&&(A.yaw-=1.75*e*Q.sensitivity*s),on.ArrowUp&&(A.pitch=Math.max(-.85,Math.min(.85,A.pitch+1.2*e*Q.sensitivity*r))),on.ArrowDown&&(A.pitch=Math.max(-.85,Math.min(.85,A.pitch-1.2*e*Q.sensitivity*r)));const a=new I(-Math.sin(A.yaw),0,-Math.cos(A.yaw)),o=new I(Math.cos(A.yaw),0,-Math.sin(A.yaw)),l=new I;on.KeyW&&l.add(a),on.KeyS&&l.sub(a),on.KeyD&&l.add(o),on.KeyA&&l.sub(o);const u=on.ShiftLeft?4.9:3.2;let d=!1;if(l.lengthSq()>.001){l.normalize().multiplyScalar(u*e);const c=A.playerPos.x+l.x,y=A.playerPos.z+l.z;$r(c,A.playerPos.z)&&(A.playerPos.x=c,d=!0),$r(A.playerPos.x,y)&&(A.playerPos.z=y,d=!0)}const f=Pg(A.playerPos.x,A.playerPos.z);if(f.id!==A.currentZone){const c=A.currentZone;A.currentZone=f.id,gg.textContent=f.label,et.setEnvironment(f.id),f.id==="bookshop"&&c==="street"&&(et.playShopBell(),A.enteredBookshopOnce||(A.enteredBookshopOnce=!0,ht("A brass shop bell chimes above the door. In the back stacks, someone freezes and shoves a book behind a shelf.","hau")))}d&&(et.stepTimer+=e,et.stepTimer>.44&&(et.stepTimer=0,et.playFootstep(f.surface)));const p=Q.camMode==="third";if(ve.dynamic.jonasAvatar.visible=p,ve.dynamic.jonasAvatar.position.set(A.playerPos.x,0,A.playerPos.z),ve.dynamic.jonasAvatar.rotation.y=A.yaw+Math.PI,p&&ve.dynamic.jonasLimbs){const c=d?Math.sin(Yt*9.5)*.42:0;ve.dynamic.jonasLimbs.legL.rotation.x=c,ve.dynamic.jonasLimbs.legR.rotation.x=-c,ve.dynamic.jonasLimbs.armL.rotation.x=-c*.6,ve.dynamic.jonasLimbs.armR.rotation.x=c*.6}if(p){const c=Q.shoulder==="right"?.62:Q.shoulder==="left"?-.62:0,y=2.35;let T=y;for(let R=.4;R<=y;R+=.25){const L=A.playerPos.x-a.x*R+o.x*c,S=A.playerPos.z-a.z*R+o.z*c;if(!$r(L,S,.22)){T=Math.max(.55,R-.3);break}}const E=A.playerPos.x-a.x*T+o.x*c,P=A.playerPos.z-a.z*T+o.z*c,w=Math.max(.95,Math.min(3.15,1.88-Math.sin(A.pitch)*1.1));It.position.set(E,w,P),It.rotation.set(A.pitch,A.yaw,0,"YXZ")}else{const c=d&&Q.headBob?Math.sin(Yt*9.5)*.032:0;It.position.set(A.playerPos.x,1.65+c,A.playerPos.z),It.rotation.set(A.pitch,A.yaw,0,"YXZ")}const m=new I(0,0,-1).applyQuaternion(It.quaternion),g=new I(A.playerPos.x,1.55,A.playerPos.z);let v=null,h=1/0;for(const c of ve.interactables){if(c.mesh&&!c.mesh.visible)continue;const y=g.distanceTo(c.pos);if(y>c.radius+(p?.6:0))continue;const T=c.pos.clone().sub(It.position).normalize(),E=m.dot(T);if(E>.58){const P=y*(1.2-E);P<h&&(h=P,v=c)}}Va=v,yg.classList.toggle("focus",!!v),v?(Eg.textContent=v.label,Mg.textContent=v.sublabel,El.classList.remove("hidden")):El.classList.add("hidden")}ve.dynamic.searchlight&&(ve.dynamic.searchlight.rotation.y=Math.sin(Yt*.22)*.95),jn.uniforms.uTime.value=Yt;const t=A.mode==="playing"&&A.currentZone==="street"&&Q.preset!=="low"?1:0;jn.uniforms.uRainLens.value+=(t-jn.uniforms.uRainLens.value)*Math.min(1,e*3.5);const n=A.shroudActive?1:0;jn.uniforms.uShroud.value+=(n-jn.uniforms.uShroud.value)*Math.min(1,e*4),as=Math.max(0,as-e*1.6),jn.uniforms.uGlitch.value=as+(A.brownoutActive&&A.currentZone==="street"?.14:0),ai.render()}requestAnimationFrame(bc);
