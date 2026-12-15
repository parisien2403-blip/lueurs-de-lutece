(()=>{var Bu=Object.defineProperty;var zu=(i,t)=>{for(var e in t)Bu(i,e,{get:t[e],enumerable:!0})};var Hu=0,Hc=1,Vu=2;var Zh=1,nc=2,Wn=3,hi=0,en=1,qe=2,li=0,os=1,us=2,Vc=3,Gc=4,ic=5,wi=100,Gu=101,Wu=102,Xu=103,qu=104,Yu=200,sc=201,$u=202,Zu=203,Uo=204,$s=205,Ju=206,ju=207,Ku=208,Qu=209,td=210,ed=211,nd=212,id=213,sd=214,No=0,Zs=1,Fo=2,ds=3,Oo=4,ko=5,Bo=6,zo=7,Jh=0,rd=1,ad=2,ci=0,od=1,ld=2,cd=3,hd=4,rc=5,ud=6,dd=7;var jh=300,fs=301,ps=302,Ho=303,Vo=304,Aa=306,Go=1e3,Ai=1001,Wo=1002,hn=1003,fd=1004;var _r=1005;var mn=1006,Ka=1007;var Ri=1008;var Zn=1009,Kh=1010,Qh=1011,Js=1012,ac=1013,Ci=1014,qn=1015,Fi=1016,oc=1017,lc=1018,ms=1020,tu=35902,eu=1021,nu=1022,wn=1023,iu=1024,su=1025,ls=1026,gs=1027,ru=1028,cc=1029,au=1030,hc=1031;var uc=1033,Xr=33776,qr=33777,Yr=33778,$r=33779,Xo=35840,qo=35841,Yo=35842,$o=35843,Zo=36196,Jo=37492,jo=37496,Ko=37808,Qo=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,Zr=36492,dl=36494,fl=36495,ou=36283,pl=36284,ml=36285,gl=36286;var Jr=2300,xl=2301,Qa=2302,Wc=2400,Xc=2401,qc=2402;var pd=3200,md=3201;var lu=0,gd=1,In="",tn="srgb",bs="srgb-linear",Ra="linear",de="srgb";var Xi=7680;var Yc=519,xd=512,_d=513,vd=514,cu=515,yd=516,Md=517,bd=518,Sd=519,$c=35044;var Zc="300 es",Yn=2e3,jr=2001,ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var to=Math.PI/180,_l=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function wd(i,t){return(i%t+t)%t}function eo(i,t,e){return(1-e)*i+e*t}function Fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var at=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],v=s[4],x=s[7],R=s[2],E=s[5],A=s[8];return r[0]=a*_+o*y+l*R,r[3]=a*m+o*v+l*E,r[6]=a*p+o*x+l*A,r[1]=c*_+u*y+d*R,r[4]=c*m+u*v+d*E,r[7]=c*p+u*x+d*A,r[2]=h*_+f*y+g*R,r[5]=h*m+f*v+g*E,r[8]=h*p+f*x+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=e*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=h*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(no.makeScale(t,e)),this}rotate(t){return this.premultiply(no.makeRotation(-t)),this}translate(t,e){return this.premultiply(no.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},no=new Yt;function hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=Kr("canvas");return i.style.display="block",i}var Jc={};function Vs(i){i in Jc||(Jc[i]=!0,console.warn(i))}function Td(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ad(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===In?Ra:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jc=[.64,.33,.3,.6,.15,.06],Kc=[.2126,.7152,.0722],Qc=[.3127,.329],th=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[bs]:{primaries:jc,whitePoint:Qc,transfer:Ra,toXYZ:th,fromXYZ:eh,luminanceCoefficients:Kc,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:jc,whitePoint:Qc,transfer:de,toXYZ:th,fromXYZ:eh,luminanceCoefficients:Kc,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}});var qi,vl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qi===void 0&&(qi=Kr("canvas")),qi.width=t.width,qi.height=t.height;let n=qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cd=0,Qr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(io(s[a].image)):r.push(io(s[a]))}else r=io(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pd=0,Ze=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=mn,a=Ri,o=wn,l=Zn,c=i.DEFAULT_ANISOTROPY,u=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Ss(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Go:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Go:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=jh;Ze.DEFAULT_ANISOTROPY=1;var oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(f+1)/2,R=(p+1)/2,E=(u+h)/4,A=(d+_)/4,P=(g+m)/4;return v>x&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=A/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-_)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==h||c!==f||u!==g){let m=1-o,p=l*h+c*f+u*g+d*_,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),E=Math.atan2(R,p*y);m=Math.sin(m*E)/R,o=Math.sin(o*E)/R}let x=o*y;if(l=l*m+h*x,c=c*m+f*x,u=u*m+g*x,d=d*m+_*x,m===1-o){let R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*d+l*f-c*h,t[e+1]=l*g+u*h+c*d-o*f,t[e+2]=c*g+u*f+o*h-l*d,t[e+3]=u*g-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return so.copy(this).projectOnVector(t),this.sub(so)}reflect(t){return this.sub(so.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},so=new L,nh=new Ln,Pi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),yr.subVectors(this.max,Os),Yi.subVectors(t.a,Os),$i.subVectors(t.b,Os),Zi.subVectors(t.c,Os),ni.subVectors($i,Yi),ii.subVectors(Zi,$i),xi.subVectors(Yi,Zi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-xi.z,xi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,xi.z,0,-xi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-xi.y,xi.x,0];return!ro(e,Yi,$i,Zi,yr)||(e=[1,0,0,0,1,0,0,0,1],!ro(e,Yi,$i,Zi,yr))?!1:(Mr.crossVectors(ni,ii),e=[Mr.x,Mr.y,Mr.z],ro(e,Yi,$i,Zi,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bn=[new L,new L,new L,new L,new L,new L,new L,new L],Mn=new L,vr=new Pi,Yi=new L,$i=new L,Zi=new L,ni=new L,ii=new L,xi=new L,Os=new L,yr=new L,Mr=new L,_i=new L;function ro(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_i.fromArray(i,r);let o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),u=n.dot(_i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Id=new Pi,ks=new L,ao=new L,di=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Id.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(ao)),this.expandByPoint(ks.copy(t.center).sub(ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new L,oo=new L,br=new L,si=new L,lo=new L,Sr=new L,co=new L,ea=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oo.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),si.copy(this.origin).sub(oo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(br),o=si.dot(this.direction),l=-si.dot(br),c=si.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(oo).addScaledVector(br,h),f}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){lo.subVectors(e,t),Sr.subVectors(n,t),co.crossVectors(lo,Sr);let a=this.direction.dot(co),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,t);let l=o*this.direction.dot(Sr.crossVectors(si,Sr));if(l<0)return null;let c=o*this.direction.dot(lo.cross(si));if(c<0||l+c>a)return null;let u=-o*si.dot(co);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class i{constructor(t,e,n,s,r,a,o,l,c,u,d,h,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,h,f,g,_,m)}set(t,e,n,s,r,a,o,l,c,u,d,h,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),a=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,g=o*u,_=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,g=c*u,_=c*d;e[0]=h+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,g=c*u,_=c*d;e[0]=h-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,g=o*u,_=o*d;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+_,e[1]=l*d,e[5]=_*c+h,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*u,e[4]=_-h*d,e[8]=g*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+g,e[10]=h-_*d}else if(t.order==="XZY"){let h=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+_,e[5]=a*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ri.crossVectors(n,ln),ri.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ri.crossVectors(n,ln)),ri.normalize(),wr.crossVectors(ln,ri),s[0]=ri.x,s[4]=wr.x,s[8]=ln.x,s[1]=ri.y,s[5]=wr.y,s[9]=ln.y,s[2]=ri.z,s[6]=wr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],v=n[7],x=n[11],R=n[15],E=s[0],A=s[4],P=s[8],w=s[12],M=s[1],I=s[5],V=s[9],k=s[13],H=s[2],$=s[6],G=s[10],Q=s[14],W=s[3],ct=s[7],vt=s[11],Et=s[15];return r[0]=a*E+o*M+l*H+c*W,r[4]=a*A+o*I+l*$+c*ct,r[8]=a*P+o*V+l*G+c*vt,r[12]=a*w+o*k+l*Q+c*Et,r[1]=u*E+d*M+h*H+f*W,r[5]=u*A+d*I+h*$+f*ct,r[9]=u*P+d*V+h*G+f*vt,r[13]=u*w+d*k+h*Q+f*Et,r[2]=g*E+_*M+m*H+p*W,r[6]=g*A+_*I+m*$+p*ct,r[10]=g*P+_*V+m*G+p*vt,r[14]=g*w+_*k+m*Q+p*Et,r[3]=y*E+v*M+x*H+R*W,r[7]=y*A+v*I+x*$+R*ct,r[11]=y*P+v*V+x*G+R*vt,r[15]=y*w+v*k+x*Q+R*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*o*h+n*c*h+s*o*f-n*l*f)+_*(+e*l*f-e*c*h+r*a*h-s*a*f+s*c*u-r*l*u)+m*(+e*c*d-e*o*f-r*a*d+n*a*f+r*o*u-n*c*u)+p*(-s*o*u-e*l*d+e*o*h+s*a*d-n*a*h+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=d*m*c-_*h*c+_*l*f-o*m*f-d*l*p+o*h*p,v=g*h*c-u*m*c-g*l*f+a*m*f+u*l*p-a*h*p,x=u*_*c-g*d*c+g*o*f-a*_*f-u*o*p+a*d*p,R=g*d*l-u*_*l-g*o*h+a*_*h+u*o*m-a*d*m,E=e*y+n*v+s*x+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=y*A,t[1]=(_*h*r-d*m*r-_*s*f+n*m*f+d*s*p-n*h*p)*A,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*A,t[3]=(d*l*r-o*h*r-d*s*c+n*h*c+o*s*f-n*l*f)*A,t[4]=v*A,t[5]=(u*m*r-g*h*r+g*s*f-e*m*f-u*s*p+e*h*p)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*A,t[7]=(a*h*r-u*l*r+u*s*c-e*h*c-a*s*f+e*l*f)*A,t[8]=x*A,t[9]=(g*d*r-u*_*r-g*n*f+e*_*f+u*n*p-e*d*p)*A,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*A,t[11]=(u*o*r-a*d*r-u*n*c+e*d*c+a*n*f-e*o*f)*A,t[12]=R*A,t[13]=(u*_*s-g*d*s+g*n*h-e*_*h-u*n*m+e*d*m)*A,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*A,t[15]=(a*d*s-u*o*s+u*n*l-e*d*l-a*n*h+e*o*h)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,_=a*u,m=a*d,p=o*d,y=l*c,v=l*u,x=l*d,R=n.x,E=n.y,A=n.z;return s[0]=(1-(_+p))*R,s[1]=(f+x)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(h+p))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+v)*A,s[9]=(m-y)*A,s[10]=(1-(h+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ji.set(s[0],s[1],s[2]).length(),a=Ji.set(s[4],s[5],s[6]).length(),o=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let c=1/r,u=1/a,d=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),f,g;if(o===Yn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===jr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn){let l=this.elements,c=1/(e-t),u=1/(n-s),d=1/(a-r),h=(e+t)*c,f=(n+s)*u,g,_;if(o===Yn)g=(a+r)*d,_=-2*d;else if(o===jr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ji=new L,bn=new _e,Ld=new L(0,0,0),Dd=new L(1,1,1),ri=new L,wr=new L,ln=new L,ih=new _e,sh=new Ln,gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sh.setFromEuler(this),this.setFromQuaternion(sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ud=0,rh=new L,ji=new Ln,Hn=new _e,Er=new L,Bs=new L,Nd=new L,Fd=new Ln,ah=new L(1,0,0),oh=new L(0,1,0),lh=new L(0,0,1),ch={type:"added"},Od={type:"removed"},Ki={type:"childadded",child:null},ho={type:"childremoved",child:null},Se=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new gn,n=new Ln,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Yt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(ah,t)}rotateY(t){return this.rotateOnAxis(oh,t)}rotateZ(t){return this.rotateOnAxis(lh,t)}translateOnAxis(t,e){return rh.copy(t).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ah,t)}translateY(t){return this.translateOnAxis(oh,t)}translateZ(t){return this.translateOnAxis(lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Er.copy(t):Er.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Bs,Er,this.up):Hn.lookAt(Er,Bs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Hn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ch),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),ho.child=t,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ch),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Se.DEFAULT_UP=new L(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new L,Vn=new L,uo=new L,Gn=new L,Qi=new L,ts=new L,hh=new L,fo=new L,po=new L,mo=new L,go=new oe,xo=new oe,_o=new oe,Ei=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Vn.subVectors(n,e),uo.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot(Vn),l=Sn.dot(uo),c=Vn.dot(Vn),u=Vn.dot(uo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return go.setScalar(0),xo.setScalar(0),_o.setScalar(0),go.fromBufferAttribute(t,e),xo.fromBufferAttribute(t,n),_o.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(go,r.x),a.addScaledVector(xo,r.y),a.addScaledVector(_o,r.z),a}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Vn.subVectors(t,e),Sn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Sn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qi.subVectors(s,n),ts.subVectors(r,n),fo.subVectors(t,n);let l=Qi.dot(fo),c=ts.dot(fo);if(l<=0&&c<=0)return e.copy(n);po.subVectors(t,s);let u=Qi.dot(po),d=ts.dot(po);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Qi,a);mo.subVectors(t,r);let f=Qi.dot(mo),g=ts.dot(mo);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ts,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return hh.subVectors(r,s),o=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(hh,o);let p=1/(m+_+h);return a=_*p,o=h*p,e.copy(n).addScaledVector(Qi,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=wd(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vo(a,r,t+1/3),this.g=vo(a,r,t),this.b=vo(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ee.fromWorkingColorSpace(Ge.copy(this),t),Math.round(We(Ge.r*255,0,255))*65536+Math.round(We(Ge.g*255,0,255))*256+Math.round(We(Ge.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=tn){ee.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Tr);let n=eo(ai.h,Tr.h,e),s=eo(ai.s,Tr.s,e),r=eo(ai.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Ft;Ft.NAMES=uu;var kd=0,Jn=class extends ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ss(),this.name="",this.blending=os,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=$s,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uo&&(n.blendSrc=this.blendSrc),this.blendDst!==$s&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ye=class extends Jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new L,Ar=new at,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$c&&(t.usage=this.usage),t}};var ia=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bd=0,pn=new _e,yo=new Se,es=new L,cn=new Pi,zs=new Pi,Fe=new L,Te=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return yo.lookAt(t),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(cn.min,zs.min),cn.expandByPoint(Fe),Fe.addVectors(cn.max,zs.max),cn.expandByPoint(Fe)):(cn.expandByPoint(zs.min),cn.expandByPoint(zs.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Fe.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(t,c),Fe.add(es)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;let c=new L,u=new L,d=new L,h=new at,f=new at,g=new at,_=new L,m=new L;function p(P,w,M){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,M),h.fromBufferAttribute(r,P),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),u.sub(c),d.sub(c),f.sub(h),g.sub(h);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),o[P].add(_),o[w].add(_),o[M].add(_),l[P].add(m),l[w].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,w=y.length;P<w;++P){let M=y[P],I=M.start,V=M.count;for(let k=I,H=I+V;k<H;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new L,x=new L,R=new L,E=new L;function A(P){R.fromBufferAttribute(s,P),E.copy(R);let w=o[P];v.copy(w),v.sub(R.multiplyScalar(R.dot(w))).normalize(),x.crossVectors(E,w);let I=x.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,I)}for(let P=0,w=y.length;P<w;++P){let M=y[P],I=M.start,V=M.count;for(let k=I,H=I+V;k<H;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,d=new L;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Ee(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uh=new _e,vi=new ea,Rr=new di,dh=new L,Cr=new L,Pr=new L,Ir=new L,Mo=new L,Lr=new L,fh=new L,Dr=new L,Zt=class extends Se{constructor(t=new Te,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Mo.fromBufferAttribute(d,t),a?Lr.addScaledVector(Mo,u):Lr.addScaledVector(Mo.sub(e),u))}e.add(Lr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(Rr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(Rr,dh)===null||vi.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(uh.copy(r).invert(),vi.copy(t.ray).applyMatrix4(uh),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,R=v;x<R;x+=3){let E=o.getX(x),A=o.getX(x+1),P=o.getX(x+2);s=Ur(this,p,t,n,c,u,d,E,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=Ur(this,a,t,n,c,u,d,y,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,R=v;x<R;x+=3){let E=x,A=x+1,P=x+2;s=Ur(this,p,t,n,c,u,d,E,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=m,v=m+1,x=m+2;s=Ur(this,a,t,n,c,u,d,y,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function zd(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hi,o),l===null)return null;Dr.copy(o),Dr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Dr);return c<e.near||c>e.far?null:{distance:c,point:Dr.clone(),object:i}}function Ur(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Cr),i.getVertexPosition(l,Pr),i.getVertexPosition(c,Ir);let u=zd(i,t,e,n,Cr,Pr,Ir,fh);if(u){let d=new L;Ei.getBarycoord(fh,Cr,Pr,Ir,d),s&&(u.uv=Ei.getInterpolatedAttribute(s,o,l,c,d,new at)),r&&(u.uv1=Ei.getInterpolatedAttribute(r,o,l,c,d,new at)),a&&(u.normal=Ei.getInterpolatedAttribute(a,o,l,c,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new L,materialIndex:0};Ei.getNormal(Cr,Pr,Ir,h.normal),u.face=h,u.barycoord=d}return u}var Ii=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(d,2));function g(_,m,p,y,v,x,R,E,A,P,w){let M=x/A,I=R/P,V=x/2,k=R/2,H=E/2,$=A+1,G=P+1,Q=0,W=0,ct=new L;for(let vt=0;vt<G;vt++){let Et=vt*I-k;for(let Wt=0;Wt<$;Wt++){let se=Wt*M-V;ct[_]=se*y,ct[m]=Et*v,ct[p]=H,c.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[p]=E>0?1:-1,u.push(ct.x,ct.y,ct.z),d.push(Wt/A),d.push(1-vt/P),Q+=1}}for(let vt=0;vt<P;vt++)for(let Et=0;Et<A;Et++){let Wt=h+Et+$*vt,se=h+Et+$*(vt+1),Z=h+(Et+1)+$*(vt+1),st=h+(Et+1)+$*vt;l.push(Wt,se,st),l.push(se,Z,st),W+=6}o.addGroup(f,W,w),f+=W,h+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Hd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Vd={clone:xs,merge:$e},Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ra=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new L,ph=new at,mh=new at,Xe=class extends ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,ph,mh),e.subVectors(mh,ph)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(to*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,is=1,bl=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(ns,is,t,e);s.layers=this.layers,this.add(s);let r=new Xe(ns,is,t,e);r.layers=this.layers,this.add(r);let a=new Xe(ns,is,t,e);a.layers=this.layers,this.add(a);let o=new Xe(ns,is,t,e);o.layers=this.layers,this.add(o);let l=new Xe(ns,is,t,e);l.layers=this.layers,this.add(l);let c=new Xe(ns,is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},aa=class extends Ze{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sl=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ii(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:li});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=mn),new bl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},bo=new L,Xd=new L,qd=new Yt,Xn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bo.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(bo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qd.getNormalMatrix(t),s=this.coplanarPoint(bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new di,Nr=new L,js=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],y=s[13],v=s[14],x=s[15];if(n[0].setComponents(l-r,h-c,m-f,x-p).normalize(),n[1].setComponents(l+r,h+c,m+f,x+p).normalize(),n[2].setComponents(l+a,h+u,m+g,x+y).normalize(),n[3].setComponents(l-a,h-u,m-g,x-y).normalize(),n[4].setComponents(l-o,h-d,m-_,x-v).normalize(),e===Yn)n[5].setComponents(l+o,h+d,m+_,x+v).normalize();else if(e===jr)n[5].setComponents(o,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nr.x=s.normal.x>0?t.max.x:t.min.x,Nr.y=s.normal.y>0?t.max.y:t.min.y,Nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yd(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Dn=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let y=p*h-a;for(let v=0;v<c;v++){let x=v*d-r;g.push(x,-y,0),_.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+c*p,x=y+c*(p+1),R=y+1+c*(p+1),E=y+1+c*p;f.push(v,x,E),f.push(x,R,E)}this.setIndex(f),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_f=`#define PI 3.141592653589793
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
} // validated`,vf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yf=`vec3 transformedNormal = objectNormal;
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
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ff=`#ifdef USE_GRADIENTMAP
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
}`,Of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zf=`uniform bool receiveShadow;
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
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qf=`PhysicalMaterial material;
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
#endif`,Yf=`struct PhysicalMaterial {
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
}`,$f=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xp=`#ifdef USE_NORMALMAP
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
#endif`,_p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`#include <common>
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
}`,em=`#if DEPTH_PACKING == 3200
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
}`,nm=`#define DISTANCE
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
}`,im=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,fm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,_m=`#define STANDARD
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
}`,vm=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,Mm=`#define TOON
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
}`,bm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:$d,alphahash_pars_fragment:Zd,alphamap_fragment:Jd,alphamap_pars_fragment:jd,alphatest_fragment:Kd,alphatest_pars_fragment:Qd,aomap_fragment:tf,aomap_pars_fragment:ef,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:df,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:xf,common:_f,cube_uv_reflection_fragment:vf,defaultnormal_vertex:yf,displacementmap_pars_vertex:Mf,displacementmap_vertex:bf,emissivemap_fragment:Sf,emissivemap_pars_fragment:wf,colorspace_fragment:Ef,colorspace_pars_fragment:Tf,envmap_fragment:Af,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Cf,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Hf,envmap_vertex:If,fog_vertex:Lf,fog_pars_vertex:Df,fog_fragment:Uf,fog_pars_fragment:Nf,gradientmap_pars_fragment:Ff,lightmap_pars_fragment:Of,lights_lambert_fragment:kf,lights_lambert_pars_fragment:Bf,lights_pars_begin:zf,lights_toon_fragment:Vf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Wf,lights_phong_pars_fragment:Xf,lights_physical_fragment:qf,lights_physical_pars_fragment:Yf,lights_fragment_begin:$f,lights_fragment_maps:Zf,lights_fragment_end:Jf,logdepthbuf_fragment:jf,logdepthbuf_pars_fragment:Kf,logdepthbuf_pars_vertex:Qf,logdepthbuf_vertex:tp,map_fragment:ep,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphinstance_vertex:op,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:hp,morphtarget_vertex:up,normal_fragment_begin:dp,normal_fragment_maps:fp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:xp,clearcoat_normal_fragment_begin:_p,clearcoat_normal_fragment_maps:vp,clearcoat_pars_fragment:yp,iridescence_pars_fragment:Mp,opaque_fragment:bp,packing:Sp,premultiplied_alpha_fragment:wp,project_vertex:Ep,dithering_fragment:Tp,dithering_pars_fragment:Ap,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Lp,shadowmask_pars_fragment:Dp,skinbase_vertex:Up,skinning_pars_vertex:Np,skinning_vertex:Fp,skinnormal_vertex:Op,specularmap_fragment:kp,specularmap_pars_fragment:Bp,tonemapping_fragment:zp,tonemapping_pars_fragment:Hp,transmission_fragment:Vp,transmission_pars_fragment:Gp,uv_pars_fragment:Wp,uv_pars_vertex:Xp,uv_vertex:qp,worldpos_vertex:Yp,background_vert:$p,background_frag:Zp,backgroundCube_vert:Jp,backgroundCube_frag:jp,cube_vert:Kp,cube_frag:Qp,depth_vert:tm,depth_frag:em,distanceRGBA_vert:nm,distanceRGBA_frag:im,equirect_vert:sm,equirect_frag:rm,linedashed_vert:am,linedashed_frag:om,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:dm,meshmatcap_frag:fm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:xm,meshphysical_vert:_m,meshphysical_frag:vm,meshtoon_vert:ym,meshtoon_frag:Mm,points_vert:bm,points_frag:Sm,shadow_vert:wm,shadow_frag:Em,sprite_vert:Tm,sprite_frag:Am},dt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Pn={basic:{uniforms:$e([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:$e([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:$e([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:$e([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:$e([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:$e([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:$e([dt.points,dt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:$e([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:$e([dt.common,dt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:$e([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:$e([dt.sprite,dt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:$e([dt.common,dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:$e([dt.lights,dt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Pn.physical={uniforms:$e([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Fr={r:0,b:0,g:0},Mi=new gn,Rm=new _e;function Cm(i,t,e,n,s,r,a){let o=new Ft(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1,x=g(y);x===null?p(o,l):x&&x.isColor&&(p(x,1),v=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===Aa)?(u===void 0&&(u=new Zt(new Ii(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:xs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Mi.copy(v.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(Mi)),u.material.toneMapped=ee.getTransfer(x.colorSpace)!==de,(d!==x||h!==x.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Zt(new Dn(2,2),new ze({name:"BackgroundMaterial",uniforms:xs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ee.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Fr,du(i)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:_,addToRenderList:m}}function Pm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(M,I,V,k,H){let $=!1,G=d(k,V,I);r!==G&&(r=G,c(r.object)),$=f(M,k,V,H),$&&g(M,k,V,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,x(M,I,V,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function d(M,I,V){let k=V.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let $=H[I.id];$===void 0&&($={},H[I.id]=$);let G=$[k];return G===void 0&&(G=h(l()),$[k]=G),G}function h(M){let I=[],V=[],k=[];for(let H=0;H<e;H++)I[H]=0,V[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,I,V,k){let H=r.attributes,$=I.attributes,G=0,Q=V.getAttributes();for(let W in Q)if(Q[W].location>=0){let vt=H[W],Et=$[W];if(Et===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Et=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Et=M.instanceColor)),vt===void 0||vt.attribute!==Et||Et&&vt.data!==Et.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function g(M,I,V,k){let H={},$=I.attributes,G=0,Q=V.getAttributes();for(let W in Q)if(Q[W].location>=0){let vt=$[W];vt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor));let Et={};Et.attribute=vt,vt&&vt.data&&(Et.data=vt.data),H[W]=Et,G++}r.attributes=H,r.attributesNum=G,r.index=k}function _(){let M=r.newAttributes;for(let I=0,V=M.length;I<V;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let V=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;V[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),H[M]!==I&&(i.vertexAttribDivisor(M,I),H[M]=I)}function y(){let M=r.newAttributes,I=r.enabledAttributes;for(let V=0,k=I.length;V<k;V++)I[V]!==M[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function v(M,I,V,k,H,$,G){G===!0?i.vertexAttribIPointer(M,I,V,H,$):i.vertexAttribPointer(M,I,V,k,H,$)}function x(M,I,V,k){_();let H=k.attributes,$=V.getAttributes(),G=I.defaultAttributeValues;for(let Q in $){let W=$[Q];if(W.location>=0){let ct=H[Q];if(ct===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){let vt=ct.normalized,Et=ct.itemSize,Wt=t.get(ct);if(Wt===void 0)continue;let se=Wt.buffer,Z=Wt.type,st=Wt.bytesPerElement,Tt=Z===i.INT||Z===i.UNSIGNED_INT||ct.gpuType===ac;if(ct.isInterleavedBufferAttribute){let ot=ct.data,Nt=ot.stride,Ht=ct.offset;if(ot.isInstancedInterleavedBuffer){for(let Bt=0;Bt<W.locationSize;Bt++)p(W.location+Bt,ot.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Bt=0;Bt<W.locationSize;Bt++)m(W.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Bt=0;Bt<W.locationSize;Bt++)v(W.location+Bt,Et/W.locationSize,Z,vt,Nt*st,(Ht+Et/W.locationSize*Bt)*st,Tt)}else{if(ct.isInstancedBufferAttribute){for(let ot=0;ot<W.locationSize;ot++)p(W.location+ot,ct.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ot=0;ot<W.locationSize;ot++)m(W.location+ot);i.bindBuffer(i.ARRAY_BUFFER,se);for(let ot=0;ot<W.locationSize;ot++)v(W.location+ot,Et/W.locationSize,Z,vt,Et*st,Et/W.locationSize*ot*st,Tt)}}else if(G!==void 0){let vt=G[Q];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(W.location,vt);break;case 3:i.vertexAttrib3fv(W.location,vt);break;case 4:i.vertexAttrib4fv(W.location,vt);break;default:i.vertexAttrib1fv(W.location,vt)}}}}y()}function R(){P();for(let M in n){let I=n[M];for(let V in I){let k=I[V];for(let H in k)u(k[H].object),delete k[H];delete I[V]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let V in I){let k=I[V];for(let H in k)u(k[H].object),delete k[H];delete I[V]}delete n[M.id]}function A(M){for(let I in n){let V=n[I];if(V[M.id]===void 0)continue;let k=V[M.id];for(let H in k)u(k[H].object),delete k[H];delete V[M.id]}}function P(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Im(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function o(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];e.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*h[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Lm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==qn&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:R,maxSamples:E}}function Dm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,v=y*4,x=p.clippingState||null;l.value=x,x=u(g,h,v,f);for(let R=0;R!==v;++R)x[R]=e[R];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)a.copy(d[v]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Um(i){let t=new WeakMap;function e(a,o){return o===Ho?a.mapping=fs:o===Vo&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ho||o===Vo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Sl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var oa=class extends ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rs=4,gh=[.125,.215,.35,.446,.526,.582],Ti=20,So=new oa,xh=new Ft,wo=null,Eo=0,To=0,Ao=!1,Si=(1+Math.sqrt(5))/2,ss=1/Si,_h=[new L(-Si,ss,0),new L(Si,ss,0),new L(-ss,0,Si),new L(ss,0,Si),new L(0,Si,-ss),new L(0,Si,ss),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],la=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){wo=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wo,Eo,To),this._renderer.xr.enabled=Ao,t.scissorTest=!1,Or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wo=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Fi,format:wn,colorSpace:bs,depthBuffer:!1},s=vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nm(r)),this._blurMaterial=Fm(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,So)}_sceneToCubeUV(t,e,n,s){let o=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(xh),u.toneMapping=ci,u.autoClear=!1;let f=new Ye({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new Zt(new Ii,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(xh),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;Or(s,y*v,p>2?v:0,v,v),u.setRenderTarget(s),_&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===fs||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Or(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,So)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_h[(s-r-1)%_h.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Zt(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ti-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Ti;m>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ti}`);let p=[],y=0;for(let A=0;A<Ti;++A){let P=A/_,w=Math.exp(-P*P/2);p.push(w),A===0?y+=w:A<m&&(y+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;let x=this._sizeLods[s],R=3*x*(s>v-rs?s-v+rs:0),E=4*(this._cubeSize-x);Or(e,R,E,3*x,2*x),l.setRenderTarget(e),l.render(d,So)}};function Nm(i){let t=[],e=[],n=[],s=i,r=i-rs+1+gh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-rs?l=gh[a-i+rs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),v=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,P=E>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(w,_*g*E),v.set(h,m*g*E);let M=[E,E,E,E,E,E];x.set(M,p*g*E)}let R=new Te;R.setAttribute("position",new Ee(y,_)),R.setAttribute("uv",new Ee(v,m)),R.setAttribute("faceIndex",new Ee(x,p)),t.push(R),s>rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vh(i,t,e){let n=new En(i,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fm(i,t,e){let n=new Float32Array(Ti),s=new L(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function yh(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Mh(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function Om(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ho||l===Vo,u=l===fs||l===ps;if(c||u){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new la(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new la(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function km(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,t,e,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);for(let g in h.morphAttributes){let _=h.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(d){let h=d.attributes;for(let g in h)t.update(h[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(d){let h=[],f=d.index,g=d.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let v=0,x=y.length;v<x;v+=3){let R=y[v+0],E=y[v+1],A=y[v+2];h.push(R,E,E,A,A,R)}}else if(g!==void 0){let y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let R=v+0,E=v+1,A=v+2;h.push(R,E,E,A,A,R)}}else return;let m=new(hu(h)?sa:ia)(h,1);m.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function zm(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*a,g),e.update(f,n,g))}function u(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(h,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Hm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vm(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=o.attributes.position.count*v,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*R*4*d),A=new ta(E,x,R,d);A.type=qn,A.needsUpdate=!0;let P=v*4;for(let M=0;M<d;M++){let I=m[M],V=p[M],k=y[M],H=x*R*4*M;for(let $=0;$<I.count;$++){let G=$*P;f===!0&&(s.fromBufferAttribute(I,$),E[H+G+0]=s.x,E[H+G+1]=s.y,E[H+G+2]=s.z,E[H+G+3]=0),g===!0&&(s.fromBufferAttribute(V,$),E[H+G+4]=s.x,E[H+G+5]=s.y,E[H+G+6]=s.z,E[H+G+7]=0),_===!0&&(s.fromBufferAttribute(k,$),E[H+G+8]=s.x,E[H+G+9]=s.y,E[H+G+10]=s.z,E[H+G+11]=k.itemSize===4?s.w:1)}}h={count:d,texture:A,size:new at(x,R)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Gm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ca=class extends Ze{constructor(t,e,n,s,r,a,o,l,c,u=ls){if(u!==ls&&u!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ls&&(n=Ci),n===void 0&&u===gs&&(n=ms),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pu=new Ze,bh=new ca(1,1),mu=new ta,gu=new Ml,xu=new aa,Sh=[],wh=[],Eh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sh[s];if(r===void 0&&(r=new Float32Array(s),Sh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ca(i,t){let e=wh[t];e===void 0&&(e=new Int32Array(t),wh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Ah.set(n),i.uniformMatrix2fv(this.addr,!1,Ah),Ne(e,n)}}function Zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),Ne(e,n)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Eh.set(n),i.uniformMatrix4fv(this.addr,!1,Eh),Ne(e,n)}}function jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function e0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function n0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function i0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function s0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function r0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bh.compareFunction=cu,r=bh):r=pu,e.setTexture2D(t||r,s)}function a0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gu,s)}function o0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xu,s)}function l0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mu,s)}function c0(i){switch(i){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return $m;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return jm;case 35667:case 35671:return Km;case 35668:case 35672:return Qm;case 35669:case 35673:return t0;case 5125:return e0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}function h0(i,t){i.uniform1fv(this.addr,t)}function u0(i,t){let e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function d0(i,t){let e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function f0(i,t){let e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function p0(i,t){let e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function m0(i,t){let e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function g0(i,t){let e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function x0(i,t){i.uniform1iv(this.addr,t)}function _0(i,t){i.uniform2iv(this.addr,t)}function v0(i,t){i.uniform3iv(this.addr,t)}function y0(i,t){i.uniform4iv(this.addr,t)}function M0(i,t){i.uniform1uiv(this.addr,t)}function b0(i,t){i.uniform2uiv(this.addr,t)}function S0(i,t){i.uniform3uiv(this.addr,t)}function w0(i,t){i.uniform4uiv(this.addr,t)}function E0(i,t,e){let n=this.cache,s=t.length,r=Ca(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||pu,r[a])}function T0(i,t,e){let n=this.cache,s=t.length,r=Ca(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gu,r[a])}function A0(i,t,e){let n=this.cache,s=t.length,r=Ca(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||xu,r[a])}function R0(i,t,e){let n=this.cache,s=t.length,r=Ca(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mu,r[a])}function C0(i){switch(i){case 5126:return h0;case 35664:return u0;case 35665:return d0;case 35666:return f0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return x0;case 35667:case 35671:return _0;case 35668:case 35672:return v0;case 35669:case 35673:return y0;case 5125:return M0;case 36294:return b0;case 36295:return S0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return R0}}var wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c0(e.type)}},El=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C0(e.type)}},Tl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ro=/(\w+)(\])?(\[|\.)?/g;function Rh(i,t){i.seq.push(t),i.map[t.id]=t}function P0(i,t,e){let n=i.name,s=n.length;for(Ro.lastIndex=0;;){let r=Ro.exec(n),a=Ro.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rh(e,c===void 0?new wl(o,i,t):new El(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Tl(o),Rh(e,d)),e=d}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);P0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ch(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var I0=37297,L0=0;function D0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ph=new Yt;function U0(i){ee._getMatrix(Ph,ee.workingColorSpace,i);let t=`mat3( ${Ph.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Ra:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ih(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+D0(i.getShaderSource(t),a)}else return s}function N0(i,t){let e=U0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F0(i,t){let e;switch(t){case od:e="Linear";break;case ld:e="Reinhard";break;case cd:e="Cineon";break;case hd:e="ACESFilmic";break;case ud:e="AgX";break;case dd:e="Neutral";break;case rc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kr=new L;function O0(){ee.getLuminanceCoefficients(kr);let i=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function B0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function z0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gs(i){return i!==""}function Lh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(i){return i.replace(H0,G0)}var V0=new Map;function G0(i,t){let e=Gt[t];if(e===void 0){let n=V0.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Al(e)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(W0,X0)}function X0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function q0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Y0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fs:case ps:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ps&&(t="ENVMAP_MODE_REFRACTION"),t}function Z0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jh:t="ENVMAP_BLENDING_MULTIPLY";break;case rd:t="ENVMAP_BLENDING_MIX";break;case ad:t="ENVMAP_BLENDING_ADD";break}return t}function J0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function j0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=q0(e),c=Y0(e),u=$0(e),d=Z0(e),h=J0(e),f=k0(e),g=B0(r),_=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gs).join(`
`),p.length>0&&(p+=`
`)):(m=[Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),p=[Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Gt.tonemapping_pars_fragment:"",e.toneMapping!==ci?F0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,N0("linearToOutputTexel",e.outputColorSpace),O0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a=Al(a),a=Lh(a,e),a=Dh(a,e),o=Al(o),o=Lh(o,e),o=Dh(o,e),a=Uh(a),o=Uh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+a,x=y+p+o,R=Ch(s,s.VERTEX_SHADER,v),E=Ch(s,s.FRAGMENT_SHADER,x);s.attachShader(_,R),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(I){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(R).trim(),H=s.getShaderInfoLog(E).trim(),$=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,E);else{let Q=Ih(s,R,"vertex"),W=Ih(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+Q+`
`+W)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||H==="")&&(G=!1);G&&(I.diagnostics={runnable:$,programLog:V,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(R),s.deleteShader(E),P=new hs(s,_),w=z0(s,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,I0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}var K0=0,Rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cl(t),e.set(t,n)),n}},Cl=class{constructor(t){this.id=K0++,this.code=t,this.usedTimes=0}};function Q0(i,t,e,n,s,r,a){let o=new na,l=new Rl,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,I,V,k){let H=V.fog,$=k.geometry,G=w.isMeshStandardMaterial?V.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),W=Q&&Q.mapping===Aa?Q.image.height:null,ct=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let vt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Et=vt!==void 0?vt.length:0,Wt=0;$.morphAttributes.position!==void 0&&(Wt=1),$.morphAttributes.normal!==void 0&&(Wt=2),$.morphAttributes.color!==void 0&&(Wt=3);let se,Z,st,Tt;if(ct){let ce=Pn[ct];se=ce.vertexShader,Z=ce.fragmentShader}else se=w.vertexShader,Z=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),Tt=l.getFragmentShaderID(w);let ot=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),Ht=k.isInstancedMesh===!0,Bt=k.isBatchedMesh===!0,te=!!w.map,j=!!w.matcap,it=!!Q,C=!!w.aoMap,It=!!w.lightMap,et=!!w.bumpMap,bt=!!w.normalMap,ht=!!w.displacementMap,Ot=!!w.emissiveMap,yt=!!w.metalnessMap,T=!!w.roughnessMap,b=w.anisotropy>0,O=w.clearcoat>0,q=w.dispersion>0,K=w.iridescence>0,Y=w.sheen>0,At=w.transmission>0,pt=b&&!!w.anisotropyMap,Mt=O&&!!w.clearcoatMap,jt=O&&!!w.clearcoatNormalMap,nt=O&&!!w.clearcoatRoughnessMap,St=K&&!!w.iridescenceMap,kt=K&&!!w.iridescenceThicknessMap,zt=Y&&!!w.sheenColorMap,wt=Y&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,$t=!!w.specularColorMap,ge=!!w.specularIntensityMap,D=At&&!!w.transmissionMap,mt=At&&!!w.thicknessMap,X=!!w.gradientMap,J=!!w.alphaMap,_t=w.alphaTest>0,gt=!!w.alphaHash,Xt=!!w.extensions,Ce=ci;w.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let He={shaderID:ct,shaderType:w.type,shaderName:w.name,vertexShader:se,fragmentShader:Z,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:Tt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Bt,batchingColor:Bt&&k._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&k.instanceColor!==null,instancingMorph:Ht&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:bs,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:j,envMap:it,envMapMode:it&&Q.mapping,envMapCubeUVHeight:W,aoMap:C,lightMap:It,bumpMap:et,normalMap:bt,displacementMap:h&&ht,emissiveMap:Ot,normalMapObjectSpace:bt&&w.normalMapType===gd,normalMapTangentSpace:bt&&w.normalMapType===lu,metalnessMap:yt,roughnessMap:T,anisotropy:b,anisotropyMap:pt,clearcoat:O,clearcoatMap:Mt,clearcoatNormalMap:jt,clearcoatRoughnessMap:nt,dispersion:q,iridescence:K,iridescenceMap:St,iridescenceThicknessMap:kt,sheen:Y,sheenColorMap:zt,sheenRoughnessMap:wt,specularMap:Kt,specularColorMap:$t,specularIntensityMap:ge,transmission:At,transmissionMap:D,thicknessMap:mt,gradientMap:X,opaque:w.transparent===!1&&w.blending===os&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:_t,alphaHash:gt,combine:w.combine,mapUv:te&&_(w.map.channel),aoMapUv:C&&_(w.aoMap.channel),lightMapUv:It&&_(w.lightMap.channel),bumpMapUv:et&&_(w.bumpMap.channel),normalMapUv:bt&&_(w.normalMap.channel),displacementMapUv:ht&&_(w.displacementMap.channel),emissiveMapUv:Ot&&_(w.emissiveMap.channel),metalnessMapUv:yt&&_(w.metalnessMap.channel),roughnessMapUv:T&&_(w.roughnessMap.channel),anisotropyMapUv:pt&&_(w.anisotropyMap.channel),clearcoatMapUv:Mt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:wt&&_(w.sheenRoughnessMap.channel),specularMapUv:Kt&&_(w.specularMap.channel),specularColorMapUv:$t&&_(w.specularColorMap.channel),specularIntensityMapUv:ge&&_(w.specularIntensityMap.channel),transmissionMapUv:D&&_(w.transmissionMap.channel),thicknessMapUv:mt&&_(w.thicknessMap.channel),alphaMapUv:J&&_(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(bt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(te||J),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Nt,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===de,decodeVideoTextureEmissive:Ot&&w.emissiveMap.isVideoTexture===!0&&ee.getTransfer(w.emissiveMap.colorSpace)===de,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===qe,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&w.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(y(M,w),v(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let M=g[w.type],I;if(M){let V=Pn[M];I=Vd.clone(V.uniforms)}else I=w.uniforms;return I}function R(w,M){let I;for(let V=0,k=u.length;V<k;V++){let H=u[V];if(H.cacheKey===M){I=H,++I.usedTimes;break}}return I===void 0&&(I=new j0(i,M,w,r),u.push(I)),I}function E(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:P}}function tg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Oh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,h,f,g,_,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function o(d,h,f,g,_,m){let p=a(d,h,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,h,f,g,_,m){let p=a(d,h,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,h){e.length>1&&e.sort(d||eg),n.length>1&&n.sort(h||Fh),s.length>1&&s.sort(h||Fh)}function u(){for(let d=t,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function ng(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Oh,i.set(n,[a])):s>=r.length?(a=new Oh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ft};break;case"SpotLight":e={position:new L,direction:new L,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function sg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var rg=0;function ag(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function og(i){let t=new ig,e=sg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new _e,a=new _e;function o(c){let u=0,d=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,v=0,x=0,R=0,E=0,A=0;c.sort(ag);for(let w=0,M=c.length;w<M;w++){let I=c[w],V=I.color,k=I.intensity,H=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=V.r*k,d+=V.g*k,h+=V.b*k;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],k);A++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,W=e.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=G,f++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(V).multiplyScalar(k),G.distance=H,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;let Q=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,Q.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=Q.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=$,x++}_++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(V).multiplyScalar(k),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let Q=I.shadow,W=e.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(k),G.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==R||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=R,P.numLightProbes=A,n.version=rg++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function kh(i){let t=new og(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function lg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kh(i),t.set(s,[o])):r>=a.length?(o=new kh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Pl=class extends Jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Il=class extends Jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hg=`uniform sampler2D shadow_pass;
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
}`;function ug(i,t,e){let n=new js,s=new at,r=new at,a=new oe,o=new Pl({depthPacking:md}),l=new Il,c={},u=e.maxTextureSize,d={[hi]:en,[en]:hi,[qe]:qe},h=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:cg,fragmentShader:hg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Te;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Zt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zh;let p=this.type;this.render=function(E,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),V=i.state;V.setBlending(li),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let k=p!==Wn&&this.type===Wn,H=p===Wn&&this.type!==Wn;for(let $=0,G=E.length;$<G;$++){let Q=E[$],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ct=W.getFrameExtents();if(s.multiply(ct),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ct.x),s.x=r.x*ct.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ct.y),s.y=r.y*ct.y,W.mapSize.y=r.y)),W.map===null||k===!0||H===!0){let Et=this.type!==Wn?{minFilter:hn,magFilter:hn}:{};W.map!==null&&W.map.dispose(),W.map=new En(s.x,s.y,Et),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let vt=W.getViewportCount();for(let Et=0;Et<vt;Et++){let Wt=W.getViewport(Et);a.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),V.viewport(a),W.updateMatrices(Q,Et),n=W.getFrustum(),x(A,P,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===Wn&&y(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,I)};function y(E,A){let P=t.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new En(s.x,s.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,P,h,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,P,f,_,null)}function v(E,A,P,w){let M=null,I=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let V=M.uuid,k=A.uuid,H=c[V];H===void 0&&(H={},c[V]=H);let $=H[k];$===void 0&&($=M.clone(),H[k]=$,A.addEventListener("dispose",R)),M=$}if(M.visible=A.visible,M.wireframe=A.wireframe,w===Wn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let V=i.properties.get(M);V.light=P}return M}function x(E,A,P,w,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Wn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let k=t.update(E),H=E.material;if(Array.isArray(H)){let $=k.groups;for(let G=0,Q=$.length;G<Q;G++){let W=$[G],ct=H[W.materialIndex];if(ct&&ct.visible){let vt=v(E,ct,w,M);E.onBeforeShadow(i,E,A,P,k,vt,W),i.renderBufferDirect(P,null,k,vt,E,W),E.onAfterShadow(i,E,A,P,k,vt,W)}}}else if(H.visible){let $=v(E,H,w,M);E.onBeforeShadow(i,E,A,P,k,$,null),i.renderBufferDirect(P,null,k,$,E,null),E.onAfterShadow(i,E,A,P,k,$,null)}}let V=E.children;for(let k=0,H=V.length;k<H;k++)x(V[k],A,P,w,M)}function R(E){E.target.removeEventListener("dispose",R);for(let P in c){let w=c[P],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var dg={[No]:Zs,[Fo]:Bo,[Oo]:zo,[ds]:ko,[Zs]:No,[Bo]:Fo,[zo]:Oo,[ko]:ds};function fg(i,t){function e(){let D=!1,mt=new oe,X=null,J=new oe(0,0,0,0);return{setMask:function(_t){X!==_t&&!D&&(i.colorMask(_t,_t,_t,_t),X=_t)},setLocked:function(_t){D=_t},setClear:function(_t,gt,Xt,Ce,He){He===!0&&(_t*=Ce,gt*=Ce,Xt*=Ce),mt.set(_t,gt,Xt,Ce),J.equals(mt)===!1&&(i.clearColor(_t,gt,Xt,Ce),J.copy(mt))},reset:function(){D=!1,X=null,J.set(-1,0,0,0)}}}function n(){let D=!1,mt=!1,X=null,J=null,_t=null;return{setReversed:function(gt){if(mt!==gt){let Xt=t.get("EXT_clip_control");mt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Ce=_t;_t=null,this.setClear(Ce)}mt=gt},getReversed:function(){return mt},setTest:function(gt){gt?ot(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(gt){X!==gt&&!D&&(i.depthMask(gt),X=gt)},setFunc:function(gt){if(mt&&(gt=dg[gt]),J!==gt){switch(gt){case No:i.depthFunc(i.NEVER);break;case Zs:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=gt}},setLocked:function(gt){D=gt},setClear:function(gt){_t!==gt&&(mt&&(gt=1-gt),i.clearDepth(gt),_t=gt)},reset:function(){D=!1,X=null,J=null,_t=null,mt=!1}}}function s(){let D=!1,mt=null,X=null,J=null,_t=null,gt=null,Xt=null,Ce=null,He=null;return{setTest:function(ce){D||(ce?ot(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(ce){mt!==ce&&!D&&(i.stencilMask(ce),mt=ce)},setFunc:function(ce,vn,On){(X!==ce||J!==vn||_t!==On)&&(i.stencilFunc(ce,vn,On),X=ce,J=vn,_t=On)},setOp:function(ce,vn,On){(gt!==ce||Xt!==vn||Ce!==On)&&(i.stencilOp(ce,vn,On),gt=ce,Xt=vn,Ce=On)},setLocked:function(ce){D=ce},setClear:function(ce){He!==ce&&(i.clearStencil(ce),He=ce)},reset:function(){D=!1,mt=null,X=null,J=null,_t=null,gt=null,Xt=null,Ce=null,He=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,v=null,x=null,R=null,E=null,A=new Ft(0,0,0),P=0,w=!1,M=null,I=null,V=null,k=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=Q>=2);let ct=null,vt={},Et=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),se=new oe().fromArray(Et),Z=new oe().fromArray(Wt);function st(D,mt,X,J){let _t=new Uint8Array(4),gt=i.createTexture();i.bindTexture(D,gt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<X;Xt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(mt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return gt}let Tt={};Tt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(ds),et(!1),bt(Hc),ot(i.CULL_FACE),C(li);function ot(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Nt(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ht(D,mt){return d[D]!==mt?(i.bindFramebuffer(D,mt),d[D]=mt,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Bt(D,mt){let X=f,J=!1;if(D){X=h.get(mt),X===void 0&&(X=[],h.set(mt,X));let _t=D.textures;if(X.length!==_t.length||X[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Xt=_t.length;gt<Xt;gt++)X[gt]=i.COLOR_ATTACHMENT0+gt;X.length=_t.length,J=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,J=!0);J&&i.drawBuffers(X)}function te(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let j={[wi]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};j[Xu]=i.MIN,j[qu]=i.MAX;let it={[Yu]:i.ZERO,[sc]:i.ONE,[$u]:i.SRC_COLOR,[Uo]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[$s]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function C(D,mt,X,J,_t,gt,Xt,Ce,He,ce){if(D===li){_===!0&&(Nt(i.BLEND),_=!1);return}if(_===!1&&(ot(i.BLEND),_=!0),D!==ic){if(D!==m||ce!==w){if((p!==wi||x!==wi)&&(i.blendEquation(i.FUNC_ADD),p=wi,x=wi),ce)switch(D){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,v=null,R=null,E=null,A.set(0,0,0),P=0,m=D,w=ce}return}_t=_t||mt,gt=gt||X,Xt=Xt||J,(mt!==p||_t!==x)&&(i.blendEquationSeparate(j[mt],j[_t]),p=mt,x=_t),(X!==y||J!==v||gt!==R||Xt!==E)&&(i.blendFuncSeparate(it[X],it[J],it[gt],it[Xt]),y=X,v=J,R=gt,E=Xt),(Ce.equals(A)===!1||He!==P)&&(i.blendColor(Ce.r,Ce.g,Ce.b,He),A.copy(Ce),P=He),m=D,w=!1}function It(D,mt){D.side===qe?Nt(i.CULL_FACE):ot(i.CULL_FACE);let X=D.side===en;mt&&(X=!X),et(X),D.blending===os&&D.transparent===!1?C(li):C(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let J=D.stencilWrite;o.setTest(J),J&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function bt(D){D!==Hu?(ot(i.CULL_FACE),D!==I&&(D===Hc?i.cullFace(i.BACK):D===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),I=D}function ht(D){D!==V&&(G&&i.lineWidth(D),V=D)}function Ot(D,mt,X){D?(ot(i.POLYGON_OFFSET_FILL),(k!==mt||H!==X)&&(i.polygonOffset(mt,X),k=mt,H=X)):Nt(i.POLYGON_OFFSET_FILL)}function yt(D){D?ot(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function T(D){D===void 0&&(D=i.TEXTURE0+$-1),ct!==D&&(i.activeTexture(D),ct=D)}function b(D,mt,X){X===void 0&&(ct===null?X=i.TEXTURE0+$-1:X=ct);let J=vt[X];J===void 0&&(J={type:void 0,texture:void 0},vt[X]=J),(J.type!==D||J.texture!==mt)&&(ct!==X&&(i.activeTexture(X),ct=X),i.bindTexture(D,mt||Tt[D]),J.type=D,J.texture=mt)}function O(){let D=vt[ct];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function zt(D){se.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),se.copy(D))}function wt(D){Z.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function Kt(D,mt){let X=c.get(mt);X===void 0&&(X=new WeakMap,c.set(mt,X));let J=X.get(D);J===void 0&&(J=i.getUniformBlockIndex(mt,D.name),X.set(D,J))}function $t(D,mt){let J=c.get(mt).get(D);l.get(mt)!==J&&(i.uniformBlockBinding(mt,J,D.__bindingPointIndex),l.set(mt,J))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ct=null,vt={},d={},h=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,v=null,x=null,R=null,E=null,A=new Ft(0,0,0),P=0,w=!1,M=null,I=null,V=null,k=null,H=null,se.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Nt,bindFramebuffer:Ht,drawBuffers:Bt,useProgram:te,setBlending:C,setMaterial:It,setFlipSided:et,setCullFace:bt,setLineWidth:ht,setPolygonOffset:Ot,setScissorTest:yt,activeTexture:T,bindTexture:b,unbindTexture:O,compressedTexImage2D:q,compressedTexImage3D:K,texImage2D:St,texImage3D:kt,updateUBOMapping:Kt,uniformBlockBinding:$t,texStorage2D:jt,texStorage3D:nt,texSubImage2D:Y,texSubImage3D:At,compressedTexSubImage2D:pt,compressedTexSubImage3D:Mt,scissor:zt,viewport:wt,reset:ge}}function Bh(i,t,e,n){let s=pg(n);switch(e){case eu:return i*t;case iu:return i*t;case su:return i*t*2;case ru:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case au:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case nu:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case uc:return i*t*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:case $o:return Math.max(i,16)*Math.max(t,8)/4;case Xo:case Yo:return Math.max(i,8)*Math.max(t,8)/2;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zr:case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ou:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pg(i){switch(i){case Zn:case Kh:return{byteLength:1,components:1};case Js:case Qh:case Fi:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case Ci:case ac:case qn:return{byteLength:4,components:1};case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function mg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return f?new OffscreenCanvas(T,b):Kr("canvas")}function _(T,b,O){let q=1,K=yt(T);if((K.width>O||K.height>O)&&(q=O/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(q*K.width),At=Math.floor(q*K.height);d===void 0&&(d=g(Y,At));let pt=b?g(Y,At):d;return pt.width=Y,pt.height=At,pt.getContext("2d").drawImage(T,0,0,Y,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+At+")."),pt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(T,b,O,q,K=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=b;if(b===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),b===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),b===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),b===i.RGBA){let At=K?Ra:ee.getTransfer(q);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=At===de?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(T,b){let O;return T?b===null||b===Ci||b===ms?O=i.DEPTH24_STENCIL8:b===qn?O=i.DEPTH32F_STENCIL8:b===Js&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ci||b===ms?O=i.DEPTH_COMPONENT24:b===qn?O=i.DEPTH_COMPONENT32F:b===Js&&(O=i.DEPTH_COMPONENT16),O}function R(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==hn&&T.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function E(T){let b=T.target;b.removeEventListener("dispose",E),P(b),b.isVideoTexture&&u.delete(b)}function A(T){let b=T.target;b.removeEventListener("dispose",A),M(b)}function P(T){let b=n.get(T);if(b.__webglInit===void 0)return;let O=T.source,q=h.get(O);if(q){let K=q[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(T),Object.keys(q).length===0&&h.delete(O)}n.remove(T)}function w(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let O=T.source,q=h.get(O);delete q[b.__cacheKey],a.memory.textures--}function M(T){let b=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let K=0;K<b.__webglFramebuffer[q].length;K++)i.deleteFramebuffer(b.__webglFramebuffer[q][K]);else i.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)i.deleteFramebuffer(b.__webglFramebuffer[q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let O=T.textures;for(let q=0,K=O.length;q<K;q++){let Y=n.get(O[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(O[q])}n.remove(T)}let I=0;function V(){I=0}function k(){let T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function H(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function $(T,b){let O=n.get(T);if(T.isVideoTexture&&ht(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){let q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,T,b);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function G(T,b){let O=n.get(T);if(T.version>0&&O.__version!==T.version){Z(O,T,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function Q(T,b){let O=n.get(T);if(T.version>0&&O.__version!==T.version){Z(O,T,b);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function W(T,b){let O=n.get(T);if(T.version>0&&O.__version!==T.version){st(O,T,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}let ct={[Go]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},vt={[hn]:i.NEAREST,[fd]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},Et={[xd]:i.NEVER,[Sd]:i.ALWAYS,[_d]:i.LESS,[cu]:i.LEQUAL,[vd]:i.EQUAL,[bd]:i.GEQUAL,[yd]:i.GREATER,[Md]:i.NOTEQUAL};function Wt(T,b){if(b.type===qn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===Ka||b.magFilter===_r||b.magFilter===Ri||b.minFilter===mn||b.minFilter===Ka||b.minFilter===_r||b.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ct[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ct[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ct[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,vt[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,vt[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hn||b.minFilter!==_r&&b.minFilter!==Ri||b.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function se(T,b){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",E));let q=b.source,K=h.get(q);K===void 0&&(K={},h.set(q,K));let Y=H(b);if(Y!==T.__cacheKey){K[Y]===void 0&&(K[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),K[Y].usedTimes++;let At=K[T.__cacheKey];At!==void 0&&(K[T.__cacheKey].usedTimes--,At.usedTimes===0&&w(b)),T.__cacheKey=Y,T.__webglTexture=K[Y].texture}return O}function Z(T,b,O){let q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=i.TEXTURE_3D);let K=se(T,b),Y=b.source;e.bindTexture(q,T.__webglTexture,i.TEXTURE0+O);let At=n.get(Y);if(Y.version!==At.__version||K===!0){e.activeTexture(i.TEXTURE0+O);let pt=ee.getPrimaries(ee.workingColorSpace),Mt=b.colorSpace===In?null:ee.getPrimaries(b.colorSpace),jt=b.colorSpace===In||pt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let nt=_(b.image,!1,s.maxTextureSize);nt=Ot(b,nt);let St=r.convert(b.format,b.colorSpace),kt=r.convert(b.type),zt=v(b.internalFormat,St,kt,b.colorSpace,b.isVideoTexture);Wt(q,b);let wt,Kt=b.mipmaps,$t=b.isVideoTexture!==!0,ge=At.__version===void 0||K===!0,D=Y.dataReady,mt=R(b,nt);if(b.isDepthTexture)zt=x(b.format===gs,b.type),ge&&($t?e.texStorage2D(i.TEXTURE_2D,1,zt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,zt,nt.width,nt.height,0,St,kt,null));else if(b.isDataTexture)if(Kt.length>0){$t&&ge&&e.texStorage2D(i.TEXTURE_2D,mt,zt,Kt[0].width,Kt[0].height);for(let X=0,J=Kt.length;X<J;X++)wt=Kt[X],$t?D&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,wt.width,wt.height,St,kt,wt.data):e.texImage2D(i.TEXTURE_2D,X,zt,wt.width,wt.height,0,St,kt,wt.data);b.generateMipmaps=!1}else $t?(ge&&e.texStorage2D(i.TEXTURE_2D,mt,zt,nt.width,nt.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,St,kt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,zt,nt.width,nt.height,0,St,kt,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){$t&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,zt,Kt[0].width,Kt[0].height,nt.depth);for(let X=0,J=Kt.length;X<J;X++)if(wt=Kt[X],b.format!==wn)if(St!==null)if($t){if(D)if(b.layerUpdates.size>0){let _t=Bh(wt.width,wt.height,b.format,b.type);for(let gt of b.layerUpdates){let Xt=wt.data.subarray(gt*_t/wt.data.BYTES_PER_ELEMENT,(gt+1)*_t/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,gt,wt.width,wt.height,1,St,Xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,wt.width,wt.height,nt.depth,St,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,zt,wt.width,wt.height,nt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,wt.width,wt.height,nt.depth,St,kt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,zt,wt.width,wt.height,nt.depth,0,St,kt,wt.data)}else{$t&&ge&&e.texStorage2D(i.TEXTURE_2D,mt,zt,Kt[0].width,Kt[0].height);for(let X=0,J=Kt.length;X<J;X++)wt=Kt[X],b.format!==wn?St!==null?$t?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,wt.width,wt.height,St,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,zt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?D&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,wt.width,wt.height,St,kt,wt.data):e.texImage2D(i.TEXTURE_2D,X,zt,wt.width,wt.height,0,St,kt,wt.data)}else if(b.isDataArrayTexture)if($t){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,zt,nt.width,nt.height,nt.depth),D)if(b.layerUpdates.size>0){let X=Bh(nt.width,nt.height,b.format,b.type);for(let J of b.layerUpdates){let _t=nt.data.subarray(J*X/nt.data.BYTES_PER_ELEMENT,(J+1)*X/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,St,kt,_t)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,St,kt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,nt.width,nt.height,nt.depth,0,St,kt,nt.data);else if(b.isData3DTexture)$t?(ge&&e.texStorage3D(i.TEXTURE_3D,mt,zt,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,St,kt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,zt,nt.width,nt.height,nt.depth,0,St,kt,nt.data);else if(b.isFramebufferTexture){if(ge)if($t)e.texStorage2D(i.TEXTURE_2D,mt,zt,nt.width,nt.height);else{let X=nt.width,J=nt.height;for(let _t=0;_t<mt;_t++)e.texImage2D(i.TEXTURE_2D,_t,zt,X,J,0,St,kt,null),X>>=1,J>>=1}}else if(Kt.length>0){if($t&&ge){let X=yt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,mt,zt,X.width,X.height)}for(let X=0,J=Kt.length;X<J;X++)wt=Kt[X],$t?D&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,St,kt,wt):e.texImage2D(i.TEXTURE_2D,X,zt,St,kt,wt);b.generateMipmaps=!1}else if($t){if(ge){let X=yt(nt);e.texStorage2D(i.TEXTURE_2D,mt,zt,X.width,X.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,kt,nt)}else e.texImage2D(i.TEXTURE_2D,0,zt,St,kt,nt);m(b)&&p(q),At.__version=Y.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function st(T,b,O){if(b.image.length!==6)return;let q=se(T,b),K=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let Y=n.get(K);if(K.version!==Y.__version||q===!0){e.activeTexture(i.TEXTURE0+O);let At=ee.getPrimaries(ee.workingColorSpace),pt=b.colorSpace===In?null:ee.getPrimaries(b.colorSpace),Mt=b.colorSpace===In||At===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let jt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,St=[];for(let J=0;J<6;J++)!jt&&!nt?St[J]=_(b.image[J],!0,s.maxCubemapSize):St[J]=nt?b.image[J].image:b.image[J],St[J]=Ot(b,St[J]);let kt=St[0],zt=r.convert(b.format,b.colorSpace),wt=r.convert(b.type),Kt=v(b.internalFormat,zt,wt,b.colorSpace),$t=b.isVideoTexture!==!0,ge=Y.__version===void 0||q===!0,D=K.dataReady,mt=R(b,kt);Wt(i.TEXTURE_CUBE_MAP,b);let X;if(jt){$t&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Kt,kt.width,kt.height);for(let J=0;J<6;J++){X=St[J].mipmaps;for(let _t=0;_t<X.length;_t++){let gt=X[_t];b.format!==wn?zt!==null?$t?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,0,0,gt.width,gt.height,zt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,Kt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,0,0,gt.width,gt.height,zt,wt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,Kt,gt.width,gt.height,0,zt,wt,gt.data)}}}else{if(X=b.mipmaps,$t&&ge){X.length>0&&mt++;let J=yt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Kt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,St[J].width,St[J].height,zt,wt,St[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,St[J].width,St[J].height,0,zt,wt,St[J].data);for(let _t=0;_t<X.length;_t++){let Xt=X[_t].image[J].image;$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,0,0,Xt.width,Xt.height,zt,wt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,Kt,Xt.width,Xt.height,0,zt,wt,Xt.data)}}else{$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,zt,wt,St[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,zt,wt,St[J]);for(let _t=0;_t<X.length;_t++){let gt=X[_t];$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,0,0,zt,wt,gt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,Kt,zt,wt,gt.image[J])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Y.__version=K.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Tt(T,b,O,q,K,Y){let At=r.convert(O.format,O.colorSpace),pt=r.convert(O.type),Mt=v(O.internalFormat,At,pt,O.colorSpace),jt=n.get(b),nt=n.get(O);if(nt.__renderTarget=b,!jt.__hasExternalTextures){let St=Math.max(1,b.width>>Y),kt=Math.max(1,b.height>>Y);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,Y,Mt,St,kt,b.depth,0,At,pt,null):e.texImage2D(K,Y,Mt,St,kt,0,At,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,K,nt.__webglTexture,0,et(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,K,nt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(T,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){let q=b.depthTexture,K=q&&q.isDepthTexture?q.type:null,Y=x(b.stencilBuffer,K),At=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=et(b);bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Y,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Y,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Y,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,T)}else{let q=b.textures;for(let K=0;K<q.length;K++){let Y=q[K],At=r.convert(Y.format,Y.colorSpace),pt=r.convert(Y.type),Mt=v(Y.internalFormat,At,pt,Y.colorSpace),jt=et(b);O&&bt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Mt,b.width,b.height):bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,Mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);let K=q.__webglTexture,Y=et(b);if(b.depthTexture.format===ls)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(b.depthTexture.format===gs)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ht(T){let b=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let q=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){let K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=q}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Nt(b.__webglFramebuffer,T)}else if(O){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=i.createRenderbuffer(),ot(b.__webglDepthbuffer[q],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ot(b.__webglDepthbuffer,T,!1);else{let q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(T,b,O){let q=n.get(T);b!==void 0&&Tt(q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ht(T)}function te(T){let b=T.texture,O=n.get(T),q=n.get(b);T.addEventListener("dispose",A);let K=T.textures,Y=T.isWebGLCubeRenderTarget===!0,At=K.length>1;if(At||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=b.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[pt]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)O.__webglFramebuffer[pt][Mt]=i.createFramebuffer()}else O.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let pt=0;pt<b.mipmaps.length;pt++)O.__webglFramebuffer[pt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(At)for(let pt=0,Mt=K.length;pt<Mt;pt++){let jt=n.get(K[pt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&bt(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let pt=0;pt<K.length;pt++){let Mt=K[pt];O.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[pt]);let jt=r.convert(Mt.format,Mt.colorSpace),nt=r.convert(Mt.type),St=v(Mt.internalFormat,jt,nt,Mt.colorSpace,T.isXRRenderTarget===!0),kt=et(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,St,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,O.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,b);for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)Tt(O.__webglFramebuffer[pt][Mt],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Mt);else Tt(O.__webglFramebuffer[pt],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let pt=0,Mt=K.length;pt<Mt;pt++){let jt=K[pt],nt=n.get(jt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Wt(i.TEXTURE_2D,jt),Tt(O.__webglFramebuffer,T,jt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,q.__webglTexture),Wt(pt,b),b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)Tt(O.__webglFramebuffer[Mt],T,b,i.COLOR_ATTACHMENT0,pt,Mt);else Tt(O.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,pt,0);m(b)&&p(pt),e.unbindTexture()}T.depthBuffer&&Ht(T)}function j(T){let b=T.textures;for(let O=0,q=b.length;O<q;O++){let K=b[O];if(m(K)){let Y=y(T),At=n.get(K).__webglTexture;e.bindTexture(Y,At),p(Y),e.unbindTexture()}}}let it=[],C=[];function It(T){if(T.samples>0){if(bt(T)===!1){let b=T.textures,O=T.width,q=T.height,K=i.COLOR_BUFFER_BIT,Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(T),pt=b.length>1;if(pt)for(let Mt=0;Mt<b.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Mt=0;Mt<b.length;Mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Mt]);let jt=n.get(b[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,K,i.NEAREST),l===!0&&(it.length=0,C.length=0,it.push(i.COLOR_ATTACHMENT0+Mt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(it.push(Y),C.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Mt=0;Mt<b.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Mt]);let jt=n.get(b[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function et(T){return Math.min(s.maxSamples,T.samples)}function bt(T){let b=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ht(T){let b=a.render.frame;u.get(T)!==b&&(u.set(T,b),T.update())}function Ot(T,b){let O=T.colorSpace,q=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==bs&&O!==In&&(ee.getTransfer(O)===de?(q!==wn||K!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function yt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=V,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=Bt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=bt}function gg(i,t){function e(n,s=In){let r,a=ee.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===Fi)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===nu)return i.RGB;if(n===wn)return i.RGBA;if(n===iu)return i.LUMINANCE;if(n===su)return i.LUMINANCE_ALPHA;if(n===ls)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===ru)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===au)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===$r)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===Yo||n===$o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Jo||n===jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===Jo)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ko||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zr||n===dl||n===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zr)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ou||n===pl||n===ml||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ll=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oe=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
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

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:_g,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ul=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,_=new Dl,m=e.getContextAttributes(),p=null,y=null,v=[],x=[],R=new at,E=null,A=new Xe;A.viewport=new oe;let P=new Xe;P.viewport=new oe;let w=[A,P],M=new Ll,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=v[Z];return st===void 0&&(st=new Ws,v[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=v[Z];return st===void 0&&(st=new Ws,v[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=v[Z];return st===void 0&&(st=new Ws,v[Z]=st),st.getHandSpace()};function k(Z){let st=x.indexOf(Z.inputSource);if(st===-1)return;let Tt=v[st];Tt!==void 0&&(Tt.update(Z.inputSource,Z.frame,c||a),Tt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<v.length;Z++){let st=x[Z];st!==null&&(x[Z]=null,v[Z].disconnect(st))}I=null,V=null,_.reset(),t.setRenderTarget(p),f=null,h=null,d=null,s=null,y=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new En(f.framebufferWidth,f.framebufferHeight,{format:wn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,Tt=null,ot=null;m.depth&&(ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?gs:ls,Tt=m.stencil?ms:Ci);let Nt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=new XRWebGLBinding(s,e),h=d.createProjectionLayer(Nt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new En(h.textureWidth,h.textureHeight,{format:wn,type:Zn,depthTexture:new ca(h.textureWidth,h.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Z){for(let st=0;st<Z.removed.length;st++){let Tt=Z.removed[st],ot=x.indexOf(Tt);ot>=0&&(x[ot]=null,v[ot].disconnect(Tt))}for(let st=0;st<Z.added.length;st++){let Tt=Z.added[st],ot=x.indexOf(Tt);if(ot===-1){for(let Ht=0;Ht<v.length;Ht++)if(Ht>=x.length){x.push(Tt),ot=Ht;break}else if(x[Ht]===null){x[Ht]=Tt,ot=Ht;break}if(ot===-1)break}let Nt=v[ot];Nt&&Nt.connect(Tt)}}let G=new L,Q=new L;function W(Z,st,Tt){G.setFromMatrixPosition(st.matrixWorld),Q.setFromMatrixPosition(Tt.matrixWorld);let ot=G.distanceTo(Q),Nt=st.projectionMatrix.elements,Ht=Tt.projectionMatrix.elements,Bt=Nt[14]/(Nt[10]-1),te=Nt[14]/(Nt[10]+1),j=(Nt[9]+1)/Nt[5],it=(Nt[9]-1)/Nt[5],C=(Nt[8]-1)/Nt[0],It=(Ht[8]+1)/Ht[0],et=Bt*C,bt=Bt*It,ht=ot/(-C+It),Ot=ht*-C;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ot),Z.translateZ(ht),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Nt[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let yt=Bt+ht,T=te+ht,b=et-Ot,O=bt+(ot-Ot),q=j*te/T*yt,K=it*te/T*yt;Z.projectionMatrix.makePerspective(b,O,q,K,yt,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ct(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let st=Z.near,Tt=Z.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(Tt=_.depthFar)),M.near=P.near=A.near=st,M.far=P.far=A.far=Tt,(I!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,V=M.far),A.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;let ot=Z.parent,Nt=M.cameras;ct(M,ot);for(let Ht=0;Ht<Nt.length;Ht++)ct(Nt[Ht],ot);Nt.length===2?W(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),vt(Z,M,ot)};function vt(Z,st,Tt){Tt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(Tt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=_l*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Et=null;function Wt(Z,st){if(u=st.getViewerPose(c||a),g=st,u!==null){let Tt=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ot=!1;Tt.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let Ht=0;Ht<Tt.length;Ht++){let Bt=Tt[Ht],te=null;if(f!==null)te=f.getViewport(Bt);else{let it=d.getViewSubImage(h,Bt);te=it.viewport,Ht===0&&(t.setRenderTargetTextures(y,it.colorTexture,h.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(y))}let j=w[Ht];j===void 0&&(j=new Xe,j.layers.enable(Ht),j.viewport=new oe,w[Ht]=j),j.matrix.fromArray(Bt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Bt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(te.x,te.y,te.width,te.height),Ht===0&&(M.matrix.copy(j.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(j)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let Ht=d.getDepthInformation(Tt[0]);Ht&&Ht.isValid&&Ht.texture&&_.init(t,Ht,s.renderState)}}for(let Tt=0;Tt<v.length;Tt++){let ot=x[Tt],Nt=v[Tt];ot!==null&&Nt!==void 0&&Nt.update(ot,st,c||a)}Et&&Et(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let se=new fu;se.setAnimationLoop(Wt),this.setAnimationLoop=function(Z){Et=Z},this.dispose=function(){}}},bi=new gn,yg=new _e;function Mg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,du(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,x=y.envMapRotation;v&&(m.envMap.value=v,bi.copy(x),bi.x*=-1,bi.y*=-1,bi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),m.envMapRotation.value.setFromMatrix4(yg.makeRotationFromEuler(bi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=s[y.id];x===void 0&&(g(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));let R=v.program;n.updateUBOMapping(y,R);let E=t.render.frame;r[y.id]!==E&&(h(y),r[y.id]=E)}function u(y){let v=d();y.__bindingPointIndex=v;let x=i.createBuffer(),R=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let v=s[y.id],x=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,A=x.length;E<A;E++){let P=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,M=P.length;w<M;w++){let I=P[w];if(f(I,E,w,R)===!0){let V=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],H=0;for(let $=0;$<k.length;$++){let G=k[$],Q=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,V+H,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,v,x,R){let E=y.value,A=v+"_"+x;if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:R[A]=E.clone(),!0;{let P=R[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return R[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(y){let v=y.uniforms,x=0,R=16;for(let A=0,P=v.length;A<P;A++){let w=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,I=w.length;M<I;M++){let V=w[M],k=Array.isArray(V.value)?V.value:[V.value];for(let H=0,$=k.length;H<$;H++){let G=k[H],Q=_(G),W=x%R,ct=W%Q.boundary,vt=W+ct;x+=ct,vt!==0&&R-vt<Q.storage&&(x+=R-vt),V.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=Q.storage}}}let E=x%R;return E>0&&(x+=R-E),y.__size=x,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ha=class{constructor(t={}){let{canvas:e=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=ci,this.toneMappingExposure=1;let x=this,R=!1,E=0,A=0,P=null,w=-1,M=null,I=new oe,V=new oe,k=null,H=new Ft(0),$=0,G=e.width,Q=e.height,W=1,ct=null,vt=null,Et=new oe(0,0,G,Q),Wt=new oe(0,0,G,Q),se=!1,Z=new js,st=!1,Tt=!1,ot=new _e,Nt=new _e,Ht=new L,Bt=new oe,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function it(){return P===null?W:1}let C=n;function It(S,U){return e.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),C===null){let U="webgl2";if(C=It(U,S),C===null)throw It(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let et,bt,ht,Ot,yt,T,b,O,q,K,Y,At,pt,Mt,jt,nt,St,kt,zt,wt,Kt,$t,ge,D;function mt(){et=new km(C),et.init(),$t=new gg(C,et),bt=new Lm(C,et,t,$t),ht=new fg(C,et),bt.reverseDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),Ot=new Hm(C),yt=new tg,T=new mg(C,et,ht,yt,bt,$t,Ot),b=new Um(x),O=new Om(x),q=new Yd(C),ge=new Pm(C,q),K=new Bm(C,q,Ot,ge),Y=new Gm(C,K,q,Ot),zt=new Vm(C,bt,T),nt=new Dm(yt),At=new Q0(x,b,O,et,bt,ge,nt),pt=new Mg(x,yt),Mt=new ng,jt=new lg(et),kt=new Cm(x,b,O,ht,Y,f,l),St=new ug(x,Y,bt),D=new bg(C,Ot,bt,ht),wt=new Im(C,et,Ot),Kt=new zm(C,et,Ot),Ot.programs=At.programs,x.capabilities=bt,x.extensions=et,x.properties=yt,x.renderLists=Mt,x.shadowMap=St,x.state=ht,x.info=Ot}mt();let X=new Ul(x,C);this.xr=X,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(G,Q,!1))},this.getSize=function(S){return S.set(G,Q)},this.setSize=function(S,U,B=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,Q=U,e.width=Math.floor(S*W),e.height=Math.floor(U*W),B===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(G*W,Q*W).floor()},this.setDrawingBufferSize=function(S,U,B){G=S,Q=U,W=B,e.width=Math.floor(S*B),e.height=Math.floor(U*B),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Et)},this.setViewport=function(S,U,B,z){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,U,B,z),ht.viewport(I.copy(Et).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(Wt)},this.setScissor=function(S,U,B,z){S.isVector4?Wt.set(S.x,S.y,S.z,S.w):Wt.set(S,U,B,z),ht.scissor(V.copy(Wt).multiplyScalar(W).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(S){ht.setScissorTest(se=S)},this.setOpaqueSort=function(S){ct=S},this.setTransparentSort=function(S){vt=S},this.getClearColor=function(S){return S.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(S=!0,U=!0,B=!0){let z=0;if(S){let N=!1;if(P!==null){let rt=P.texture.format;N=rt===uc||rt===hc||rt===cc}if(N){let rt=P.texture.type,xt=rt===Zn||rt===Ci||rt===Js||rt===ms||rt===oc||rt===lc,Rt=kt.getClearColor(),Ct=kt.getClearAlpha(),Vt=Rt.r,qt=Rt.g,Pt=Rt.b;xt?(g[0]=Vt,g[1]=qt,g[2]=Pt,g[3]=Ct,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Vt,_[1]=qt,_[2]=Pt,_[3]=Ct,C.clearBufferiv(C.COLOR,0,_))}else z|=C.COLOR_BUFFER_BIT}U&&(z|=C.DEPTH_BUFFER_BIT),B&&(z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Mt.dispose(),jt.dispose(),yt.dispose(),b.dispose(),O.dispose(),Y.dispose(),ge.dispose(),D.dispose(),At.dispose(),X.dispose(),X.removeEventListener("sessionstart",Dc),X.removeEventListener("sessionend",Uc),gi.stop()};function J(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let S=Ot.autoReset,U=St.enabled,B=St.autoUpdate,z=St.needsUpdate,N=St.type;mt(),Ot.autoReset=S,St.enabled=U,St.autoUpdate=B,St.needsUpdate=z,St.type=N}function gt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xt(S){let U=S.target;U.removeEventListener("dispose",Xt),Ce(U)}function Ce(S){He(S),yt.remove(S)}function He(S){let U=yt.get(S).programs;U!==void 0&&(U.forEach(function(B){At.releaseProgram(B)}),S.isShaderMaterial&&At.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,B,z,N,rt){U===null&&(U=te);let xt=N.isMesh&&N.matrixWorld.determinant()<0,Rt=Fu(S,U,B,z,N);ht.setMaterial(z,xt);let Ct=B.index,Vt=1;if(z.wireframe===!0){if(Ct=K.getWireframeAttribute(B),Ct===void 0)return;Vt=2}let qt=B.drawRange,Pt=B.attributes.position,ne=qt.start*Vt,xe=(qt.start+qt.count)*Vt;rt!==null&&(ne=Math.max(ne,rt.start*Vt),xe=Math.min(xe,(rt.start+rt.count)*Vt)),Ct!==null?(ne=Math.max(ne,0),xe=Math.min(xe,Ct.count)):Pt!=null&&(ne=Math.max(ne,0),xe=Math.min(xe,Pt.count));let Me=xe-ne;if(Me<0||Me===1/0)return;ge.setup(N,z,Rt,B,Ct);let Ke,re=wt;if(Ct!==null&&(Ke=q.get(Ct),re=Kt,re.setIndex(Ke)),N.isMesh)z.wireframe===!0?(ht.setLineWidth(z.wireframeLinewidth*it()),re.setMode(C.LINES)):re.setMode(C.TRIANGLES);else if(N.isLine){let Lt=z.linewidth;Lt===void 0&&(Lt=1),ht.setLineWidth(Lt*it()),N.isLineSegments?re.setMode(C.LINES):N.isLineLoop?re.setMode(C.LINE_LOOP):re.setMode(C.LINE_STRIP)}else N.isPoints?re.setMode(C.POINTS):N.isSprite&&re.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)re.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))re.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Lt=N._multiDrawStarts,kn=N._multiDrawCounts,ae=N._multiDrawCount,yn=Ct?q.get(Ct).bytesPerElement:1,Wi=yt.get(z).currentProgram.getUniforms();for(let on=0;on<ae;on++)Wi.setValue(C,"_gl_DrawID",on),re.render(Lt[on]/yn,kn[on])}else if(N.isInstancedMesh)re.renderInstances(ne,Me,N.count);else if(B.isInstancedBufferGeometry){let Lt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,kn=Math.min(B.instanceCount,Lt);re.renderInstances(ne,Me,kn)}else re.render(ne,Me)};function ce(S,U,B){S.transparent===!0&&S.side===qe&&S.forceSinglePass===!1?(S.side=en,S.needsUpdate=!0,xr(S,U,B),S.side=hi,S.needsUpdate=!0,xr(S,U,B),S.side=qe):xr(S,U,B)}this.compile=function(S,U,B=null){B===null&&(B=S),p=jt.get(B),p.init(U),v.push(p),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==B&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let z=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let rt=N.material;if(rt)if(Array.isArray(rt))for(let xt=0;xt<rt.length;xt++){let Rt=rt[xt];ce(Rt,B,N),z.add(Rt)}else ce(rt,B,N),z.add(rt)}),v.pop(),p=null,z},this.compileAsync=function(S,U,B=null){let z=this.compile(S,U,B);return new Promise(N=>{function rt(){if(z.forEach(function(xt){yt.get(xt).currentProgram.isReady()&&z.delete(xt)}),z.size===0){N(S);return}setTimeout(rt,10)}et.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let vn=null;function On(S){vn&&vn(S)}function Dc(){gi.stop()}function Uc(){gi.start()}let gi=new fu;gi.setAnimationLoop(On),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(S){vn=S,X.setAnimationLoop(S),S===null?gi.stop():gi.start()},X.addEventListener("sessionstart",Dc),X.addEventListener("sessionend",Uc),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,U,P),p=jt.get(S,v.length),p.init(U),v.push(p),Nt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(Nt),Tt=this.localClippingEnabled,st=nt.init(this.clippingPlanes,Tt),m=Mt.get(S,y.length),m.init(),y.push(m),X.enabled===!0&&X.isPresenting===!0){let rt=x.xr.getDepthSensingMesh();rt!==null&&ja(rt,U,-1/0,x.sortObjects)}ja(S,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ct,vt),j=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,j&&kt.addToRenderList(m,S),this.info.render.frame++,st===!0&&nt.beginShadows();let B=p.state.shadowsArray;St.render(B,S,U),st===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let rt=U.cameras;if(N.length>0)for(let xt=0,Rt=rt.length;xt<Rt;xt++){let Ct=rt[xt];Fc(z,N,S,Ct)}j&&kt.render(S);for(let xt=0,Rt=rt.length;xt<Rt;xt++){let Ct=rt[xt];Nc(m,S,Ct,Ct.viewport)}}else N.length>0&&Fc(z,N,S,U),j&&kt.render(S),Nc(m,S,U);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,U),ge.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],st===!0&&nt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ja(S,U,B,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Z.intersectsSprite(S)){z&&Bt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Nt);let xt=Y.update(S),Rt=S.material;Rt.visible&&m.push(S,xt,Rt,B,Bt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Z.intersectsObject(S))){let xt=Y.update(S),Rt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Bt.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Bt.copy(xt.boundingSphere.center)),Bt.applyMatrix4(S.matrixWorld).applyMatrix4(Nt)),Array.isArray(Rt)){let Ct=xt.groups;for(let Vt=0,qt=Ct.length;Vt<qt;Vt++){let Pt=Ct[Vt],ne=Rt[Pt.materialIndex];ne&&ne.visible&&m.push(S,xt,ne,B,Bt.z,Pt)}}else Rt.visible&&m.push(S,xt,Rt,B,Bt.z,null)}}let rt=S.children;for(let xt=0,Rt=rt.length;xt<Rt;xt++)ja(rt[xt],U,B,z)}function Nc(S,U,B,z){let N=S.opaque,rt=S.transmissive,xt=S.transparent;p.setupLightsView(B),st===!0&&nt.setGlobalState(x.clippingPlanes,B),z&&ht.viewport(I.copy(z)),N.length>0&&gr(N,U,B),rt.length>0&&gr(rt,U,B),xt.length>0&&gr(xt,U,B),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Fc(S,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new En(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Fi:Zn,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let rt=p.state.transmissionRenderTarget[z.id],xt=z.viewport||I;rt.setSize(xt.z,xt.w);let Rt=x.getRenderTarget();x.setRenderTarget(rt),x.getClearColor(H),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),j&&kt.render(B);let Ct=x.toneMapping;x.toneMapping=ci;let Vt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),st===!0&&nt.setGlobalState(x.clippingPlanes,z),gr(S,B,z),T.updateMultisampleRenderTarget(rt),T.updateRenderTargetMipmap(rt),et.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Pt=0,ne=U.length;Pt<ne;Pt++){let xe=U[Pt],Me=xe.object,Ke=xe.geometry,re=xe.material,Lt=xe.group;if(re.side===qe&&Me.layers.test(z.layers)){let kn=re.side;re.side=en,re.needsUpdate=!0,Oc(Me,B,z,Ke,re,Lt),re.side=kn,re.needsUpdate=!0,qt=!0}}qt===!0&&(T.updateMultisampleRenderTarget(rt),T.updateRenderTargetMipmap(rt))}x.setRenderTarget(Rt),x.setClearColor(H,$),Vt!==void 0&&(z.viewport=Vt),x.toneMapping=Ct}function gr(S,U,B){let z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,rt=S.length;N<rt;N++){let xt=S[N],Rt=xt.object,Ct=xt.geometry,Vt=z===null?xt.material:z,qt=xt.group;Rt.layers.test(B.layers)&&Oc(Rt,U,B,Ct,Vt,qt)}}function Oc(S,U,B,z,N,rt){S.onBeforeRender(x,U,B,z,N,rt),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(x,U,B,z,S,rt),N.transparent===!0&&N.side===qe&&N.forceSinglePass===!1?(N.side=en,N.needsUpdate=!0,x.renderBufferDirect(B,U,z,N,S,rt),N.side=hi,N.needsUpdate=!0,x.renderBufferDirect(B,U,z,N,S,rt),N.side=qe):x.renderBufferDirect(B,U,z,N,S,rt),S.onAfterRender(x,U,B,z,N,rt)}function xr(S,U,B){U.isScene!==!0&&(U=te);let z=yt.get(S),N=p.state.lights,rt=p.state.shadowsArray,xt=N.state.version,Rt=At.getParameters(S,N.state,rt,U,B),Ct=At.getProgramCacheKey(Rt),Vt=z.programs;z.environment=S.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(S.isMeshStandardMaterial?O:b).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Vt===void 0&&(S.addEventListener("dispose",Xt),Vt=new Map,z.programs=Vt);let qt=Vt.get(Ct);if(qt!==void 0){if(z.currentProgram===qt&&z.lightsStateVersion===xt)return Bc(S,Rt),qt}else Rt.uniforms=At.getUniforms(S),S.onBeforeCompile(Rt,x),qt=At.acquireProgram(Rt,Ct),Vt.set(Ct,qt),z.uniforms=Rt.uniforms;let Pt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=nt.uniform),Bc(S,Rt),z.needsLights=ku(S),z.lightsStateVersion=xt,z.needsLights&&(Pt.ambientLightColor.value=N.state.ambient,Pt.lightProbe.value=N.state.probe,Pt.directionalLights.value=N.state.directional,Pt.directionalLightShadows.value=N.state.directionalShadow,Pt.spotLights.value=N.state.spot,Pt.spotLightShadows.value=N.state.spotShadow,Pt.rectAreaLights.value=N.state.rectArea,Pt.ltc_1.value=N.state.rectAreaLTC1,Pt.ltc_2.value=N.state.rectAreaLTC2,Pt.pointLights.value=N.state.point,Pt.pointLightShadows.value=N.state.pointShadow,Pt.hemisphereLights.value=N.state.hemi,Pt.directionalShadowMap.value=N.state.directionalShadowMap,Pt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Pt.spotShadowMap.value=N.state.spotShadowMap,Pt.spotLightMatrix.value=N.state.spotLightMatrix,Pt.spotLightMap.value=N.state.spotLightMap,Pt.pointShadowMap.value=N.state.pointShadowMap,Pt.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=qt,z.uniformsList=null,qt}function kc(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=hs.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Bc(S,U){let B=yt.get(S);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function Fu(S,U,B,z,N){U.isScene!==!0&&(U=te),T.resetTextureUnits();let rt=U.fog,xt=z.isMeshStandardMaterial?U.environment:null,Rt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:bs,Ct=(z.isMeshStandardMaterial?O:b).get(z.envMap||xt),Vt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,qt=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Pt=!!B.morphAttributes.position,ne=!!B.morphAttributes.normal,xe=!!B.morphAttributes.color,Me=ci;z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Me=x.toneMapping);let Ke=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,re=Ke!==void 0?Ke.length:0,Lt=yt.get(z),kn=p.state.lights;if(st===!0&&(Tt===!0||S!==M)){let fn=S===M&&z.id===w;nt.setState(z,S,fn)}let ae=!1;z.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==kn.state.version||Lt.outputColorSpace!==Rt||N.isBatchedMesh&&Lt.batching===!1||!N.isBatchedMesh&&Lt.batching===!0||N.isBatchedMesh&&Lt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Lt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Lt.instancing===!1||!N.isInstancedMesh&&Lt.instancing===!0||N.isSkinnedMesh&&Lt.skinning===!1||!N.isSkinnedMesh&&Lt.skinning===!0||N.isInstancedMesh&&Lt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Lt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Lt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Lt.instancingMorph===!1&&N.morphTexture!==null||Lt.envMap!==Ct||z.fog===!0&&Lt.fog!==rt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==nt.numPlanes||Lt.numIntersection!==nt.numIntersection)||Lt.vertexAlphas!==Vt||Lt.vertexTangents!==qt||Lt.morphTargets!==Pt||Lt.morphNormals!==ne||Lt.morphColors!==xe||Lt.toneMapping!==Me||Lt.morphTargetsCount!==re)&&(ae=!0):(ae=!0,Lt.__version=z.version);let yn=Lt.currentProgram;ae===!0&&(yn=xr(z,U,N));let Wi=!1,on=!1,Us=!1,be=yn.getUniforms(),Cn=Lt.uniforms;if(ht.useProgram(yn.program)&&(Wi=!0,on=!0,Us=!0),z.id!==w&&(w=z.id,on=!0),Wi||M!==S){ht.buffers.depth.getReversed()?(ot.copy(S.projectionMatrix),Ad(ot),Rd(ot),be.setValue(C,"projectionMatrix",ot)):be.setValue(C,"projectionMatrix",S.projectionMatrix),be.setValue(C,"viewMatrix",S.matrixWorldInverse);let ti=be.map.cameraPosition;ti!==void 0&&ti.setValue(C,Ht.setFromMatrixPosition(S.matrixWorld)),bt.logarithmicDepthBuffer&&be.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&be.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,on=!0,Us=!0)}if(N.isSkinnedMesh){be.setOptional(C,N,"bindMatrix"),be.setOptional(C,N,"bindMatrixInverse");let fn=N.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),be.setValue(C,"boneTexture",fn.boneTexture,T))}N.isBatchedMesh&&(be.setOptional(C,N,"batchingTexture"),be.setValue(C,"batchingTexture",N._matricesTexture,T),be.setOptional(C,N,"batchingIdTexture"),be.setValue(C,"batchingIdTexture",N._indirectTexture,T),be.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&be.setValue(C,"batchingColorTexture",N._colorsTexture,T));let Ns=B.morphAttributes;if((Ns.position!==void 0||Ns.normal!==void 0||Ns.color!==void 0)&&zt.update(N,B,yn),(on||Lt.receiveShadow!==N.receiveShadow)&&(Lt.receiveShadow=N.receiveShadow,be.setValue(C,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Cn.envMap.value=Ct,Cn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(Cn.envMapIntensity.value=U.environmentIntensity),on&&(be.setValue(C,"toneMappingExposure",x.toneMappingExposure),Lt.needsLights&&Ou(Cn,Us),rt&&z.fog===!0&&pt.refreshFogUniforms(Cn,rt),pt.refreshMaterialUniforms(Cn,z,W,Q,p.state.transmissionRenderTarget[S.id]),hs.upload(C,kc(Lt),Cn,T)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(hs.upload(C,kc(Lt),Cn,T),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&be.setValue(C,"center",N.center),be.setValue(C,"modelViewMatrix",N.modelViewMatrix),be.setValue(C,"normalMatrix",N.normalMatrix),be.setValue(C,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let fn=z.uniformsGroups;for(let ti=0,ei=fn.length;ti<ei;ti++){let zc=fn[ti];D.update(zc,yn),D.bind(zc,yn)}}return yn}function Ou(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function ku(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,U,B){yt.get(S.texture).__webglTexture=U,yt.get(S.depthTexture).__webglTexture=B;let z=yt.get(S);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){let B=yt.get(S);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,B=0){P=S,E=U,A=B;let z=!0,N=null,rt=!1,xt=!1;if(S){let Ct=yt.get(S);if(Ct.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(C.FRAMEBUFFER,null),z=!1;else if(Ct.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(Ct.__hasExternalTextures)T.rebindTextures(S,yt.get(S.texture).__webglTexture,yt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Pt=S.depthTexture;if(Ct.__boundDepthTexture!==Pt){if(Pt!==null&&yt.has(Pt)&&(S.width!==Pt.image.width||S.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let Vt=S.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(xt=!0);let qt=yt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qt[U])?N=qt[U][B]:N=qt[U],rt=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?N=yt.get(S).__webglMultisampledFramebuffer:Array.isArray(qt)?N=qt[B]:N=qt,I.copy(S.viewport),V.copy(S.scissor),k=S.scissorTest}else I.copy(Et).multiplyScalar(W).floor(),V.copy(Wt).multiplyScalar(W).floor(),k=se;if(ht.bindFramebuffer(C.FRAMEBUFFER,N)&&z&&ht.drawBuffers(S,N),ht.viewport(I),ht.scissor(V),ht.setScissorTest(k),rt){let Ct=yt.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ct.__webglTexture,B)}else if(xt){let Ct=yt.get(S.texture),Vt=U||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ct.__webglTexture,B||0,Vt)}w=-1},this.readRenderTargetPixels=function(S,U,B,z,N,rt,xt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=yt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Rt=Rt[xt]),Rt){ht.bindFramebuffer(C.FRAMEBUFFER,Rt);try{let Ct=S.texture,Vt=Ct.format,qt=Ct.type;if(!bt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&B>=0&&B<=S.height-N&&C.readPixels(U,B,z,N,$t.convert(Vt),$t.convert(qt),rt)}finally{let Ct=P!==null?yt.get(P).__webglFramebuffer:null;ht.bindFramebuffer(C.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(S,U,B,z,N,rt,xt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=yt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Rt=Rt[xt]),Rt){let Ct=S.texture,Vt=Ct.format,qt=Ct.type;if(!bt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-z&&B>=0&&B<=S.height-N){ht.bindFramebuffer(C.FRAMEBUFFER,Rt);let Pt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Pt),C.bufferData(C.PIXEL_PACK_BUFFER,rt.byteLength,C.STREAM_READ),C.readPixels(U,B,z,N,$t.convert(Vt),$t.convert(qt),0);let ne=P!==null?yt.get(P).__webglFramebuffer:null;ht.bindFramebuffer(C.FRAMEBUFFER,ne);let xe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Td(C,xe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Pt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,rt),C.deleteBuffer(Pt),C.deleteSync(xe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,B=0){S.isTexture!==!0&&(Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);let z=Math.pow(2,-B),N=Math.floor(S.image.width*z),rt=Math.floor(S.image.height*z),xt=U!==null?U.x:0,Rt=U!==null?U.y:0;T.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,B,0,0,xt,Rt,N,rt),ht.unbindTexture()},this.copyTextureToTexture=function(S,U,B=null,z=null,N=0){S.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1],U=arguments[2],N=arguments[3]||0,B=null);let rt,xt,Rt,Ct,Vt,qt,Pt,ne,xe,Me=S.isCompressedTexture?S.mipmaps[N]:S.image;B!==null?(rt=B.max.x-B.min.x,xt=B.max.y-B.min.y,Rt=B.isBox3?B.max.z-B.min.z:1,Ct=B.min.x,Vt=B.min.y,qt=B.isBox3?B.min.z:0):(rt=Me.width,xt=Me.height,Rt=Me.depth||1,Ct=0,Vt=0,qt=0),z!==null?(Pt=z.x,ne=z.y,xe=z.z):(Pt=0,ne=0,xe=0);let Ke=$t.convert(U.format),re=$t.convert(U.type),Lt;U.isData3DTexture?(T.setTexture3D(U,0),Lt=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),Lt=C.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),Lt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let kn=C.getParameter(C.UNPACK_ROW_LENGTH),ae=C.getParameter(C.UNPACK_IMAGE_HEIGHT),yn=C.getParameter(C.UNPACK_SKIP_PIXELS),Wi=C.getParameter(C.UNPACK_SKIP_ROWS),on=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Me.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Me.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ct),C.pixelStorei(C.UNPACK_SKIP_ROWS,Vt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,qt);let Us=S.isDataArrayTexture||S.isData3DTexture,be=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Cn=yt.get(S),Ns=yt.get(U),fn=yt.get(Cn.__renderTarget),ti=yt.get(Ns.__renderTarget);ht.bindFramebuffer(C.READ_FRAMEBUFFER,fn.__webglFramebuffer),ht.bindFramebuffer(C.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<Rt;ei++)Us&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yt.get(S).__webglTexture,N,qt+ei),S.isDepthTexture?(be&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yt.get(U).__webglTexture,N,xe+ei),C.blitFramebuffer(Ct,Vt,rt,xt,Pt,ne,rt,xt,C.DEPTH_BUFFER_BIT,C.NEAREST)):be?C.copyTexSubImage3D(Lt,N,Pt,ne,xe+ei,Ct,Vt,rt,xt):C.copyTexSubImage2D(Lt,N,Pt,ne,xe+ei,Ct,Vt,rt,xt);ht.bindFramebuffer(C.READ_FRAMEBUFFER,null),ht.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else be?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Lt,N,Pt,ne,xe,rt,xt,Rt,Ke,re,Me.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(Lt,N,Pt,ne,xe,rt,xt,Rt,Ke,Me.data):C.texSubImage3D(Lt,N,Pt,ne,xe,rt,xt,Rt,Ke,re,Me):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,N,Pt,ne,rt,xt,Ke,re,Me.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,N,Pt,ne,Me.width,Me.height,Ke,Me.data):C.texSubImage2D(C.TEXTURE_2D,N,Pt,ne,rt,xt,Ke,re,Me);C.pixelStorei(C.UNPACK_ROW_LENGTH,kn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ae),C.pixelStorei(C.UNPACK_SKIP_PIXELS,yn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,on),N===0&&U.generateMipmaps&&C.generateMipmap(Lt),ht.unbindTexture()},this.copyTextureToTexture3D=function(S,U,B=null,z=null,N=0){return S.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,S=arguments[2],U=arguments[3],N=arguments[4]||0),Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,B,z,N)},this.initRenderTarget=function(S){yt.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),ht.unbindTexture()},this.resetState=function(){E=0,A=0,P=null,ht.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Ks=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Nl=class extends Jn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zh=new _e,Fl=new ea,Br=new di,zr=new L,ua=class extends Se{constructor(t=new Te,e=new Nl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;zh.copy(s).invert(),Fl.copy(t.ray).applyMatrix4(zh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,_=f;g<_;g++){let m=c.getX(g);zr.fromBufferAttribute(d,m),Hh(zr,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)zr.fromBufferAttribute(d,g),Hh(zr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hh(i,t,e,n,s,r,a){let o=Fl.distanceSqToPoint(i);if(o<e){let l=new L;Fl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var _s=class extends Ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new at:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],a=[],o=new L,l=new _e;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(We(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(We(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qs=class extends xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ol=class extends Qs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Hr=new L,Co=new fc,Po=new fc,Io=new fc,Li=class extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Hr.subVectors(s[0],s[1]).add(s[0]),c=Hr);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Hr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Hr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Co.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,_,m),Po.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,_,m),Io.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Po.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Io.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Co.calc(l),Po.calc(l),Io.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Sg(i,t){let e=1-i;return e*e*t}function wg(i,t){return 2*(1-i)*i*t}function Eg(i,t){return i*i*t}function Xs(i,t,e,n){return Sg(i,t)+wg(i,e)+Eg(i,n)}function Tg(i,t){let e=1-i;return e*e*e*t}function Ag(i,t){let e=1-i;return 3*e*e*i*t}function Rg(i,t){return 3*(1-i)*i*i*t}function Cg(i,t){return i*i*i*t}function qs(i,t,e,n,s){return Tg(i,t)+Ag(i,e)+Rg(i,n)+Cg(i,s)}var da=class extends xn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(t,s.x,r.x,a.x,o.x),qs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kl=class extends xn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(t,s.x,r.x,a.x,o.x),qs(t,s.y,r.y,a.y,o.y),qs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends xn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends xn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends xn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(t,s.x,r.x,a.x),Xs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends xn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(t,s.x,r.x,a.x),Xs(t,s.y,r.y,a.y),Xs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Vh(o,l.x,c.x,u.x,d.x),Vh(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},xa=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:Li,CubicBezierCurve:da,CubicBezierCurve3:kl,EllipseCurve:Qs,LineCurve:fa,LineCurve3:Bl,QuadraticBezierCurve:pa,QuadraticBezierCurve3:ma,SplineCurve:ga}),zl=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xa[s.type]().fromJSON(s))}return this}},_a=class extends zl{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pa(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new da(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Qs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Hl=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new L,x=new L,R=new L;for(let E=0;E<e.length;E+=3)f(e[E+0],v),f(e[E+1],x),f(e[E+2],R),l(v,x,R,y)}function l(y,v,x,R){let E=R+1,A=[];for(let P=0;P<=E;P++){A[P]=[];let w=y.clone().lerp(x,P/E),M=v.clone().lerp(x,P/E),I=E-P;for(let V=0;V<=I;V++)V===0&&P===E?A[P][V]=w:A[P][V]=w.clone().lerp(M,V/I)}for(let P=0;P<E;P++)for(let w=0;w<2*(E-P)-1;w++){let M=Math.floor(w/2);w%2===0?(h(A[P][M+1]),h(A[P+1][M]),h(A[P][M])):(h(A[P][M+1]),h(A[P+1][M+1]),h(A[P+1][M]))}}function c(y){let v=new L;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){let y=new L;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let x=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;a.push(x,1-R)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let v=a[y+0],x=a[y+2],R=a[y+4],E=Math.max(v,x,R),A=Math.min(v,x,R);E>.9&&A<.1&&(v<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function f(y,v){let x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let y=new L,v=new L,x=new L,R=new L,E=new at,A=new at,P=new at;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),E.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),R.copy(y).add(v).add(x).divideScalar(3);let I=m(R);_(E,M+0,y,I),_(A,M+2,v,I),_(P,M+4,x,I)}}function _(y,v,x,R){R<0&&y.x===1&&(a[v]=y.x-1),x.x===0&&x.z===0&&(a[v]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},tr=class i extends Hl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var er=class extends _a{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _a().fromJSON(s))}return this}},Pg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_u(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,d,h,f;if(n&&(r=Ng(i,t,r,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let g=e;g<s;g+=e)d=i[g],h=i[g+1],d<o&&(o=d),h<l&&(l=h),d>c&&(c=d),h>u&&(u=h);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return nr(r,a,e,o,l,f,0),a}};function _u(i,t,e,n,s){let r,a;if(s===qg(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Gh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Gh(r,i[r],i[r+1],a);return a&&Pa(a,a.next)&&(sr(a),a=a.next),a}function Di(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pa(e,e.next)||Ae(e.prev,e,e.next)===0)){if(sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function nr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&zg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Lg(i,n,s,r):Ig(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),sr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Dg(Di(i),t,e),nr(i,t,e,n,s,r,2)):a===2&&Ug(i,t,e,n,s,r):nr(Di(i),t,e,n,s,r,1);break}}}function Ig(i){let t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,h=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&as(s,o,r,l,a,c,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ae(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=o<l?o<c?o:c:l<c?l:c,g=u<d?u<h?u:h:d<h?d:h,_=o>l?o>c?o:c:l>c?l:c,m=u>d?u>h?u:h:d>h?d:h,p=Vl(f,g,t,e,n),y=Vl(_,m,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&as(o,u,l,d,c,h,v.x,v.y)&&Ae(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&as(o,u,l,d,c,h,x.x,x.y)&&Ae(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&as(o,u,l,d,c,h,v.x,v.y)&&Ae(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&as(o,u,l,d,c,h,x.x,x.y)&&Ae(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Dg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Pa(s,r)&&vu(s,n,n.next,r)&&ir(s,r)&&ir(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),sr(n),sr(n.next),n=i=r),n=n.next}while(n!==i);return Di(n)}function Ug(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gg(a,o)){let l=yu(a,o);a=Di(a,a.next),l=Di(l,l.next),nr(a,t,e,n,s,r,0),nr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ng(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=_u(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Vg(c));for(s.sort(Fg),r=0;r<s.length;r++)e=Og(s[r],e);return e}function Fg(i,t){return i.x-t.x}function Og(i,t){let e=kg(i,t);if(!e)return t;let n=yu(e,i);return Di(n,n.next),Di(e,e.next)}function kg(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&as(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),ir(e,i)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&Bg(s,e)))&&(s=e,u=d)),e=e.next;while(e!==o);return s}function Bg(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function zg(i,t,e,n){let s=i;do s.z===0&&(s.z=Vl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hg(s)}function Hg(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Vl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function as(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Gg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wg(i,t)&&(ir(i,t)&&ir(t,i)&&Xg(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||Pa(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pa(i,t){return i.x===t.x&&i.y===t.y}function vu(i,t,e,n){let s=Gr(Ae(i,t,e)),r=Gr(Ae(i,t,n)),a=Gr(Ae(e,n,i)),o=Gr(Ae(e,n,t));return!!(s!==r&&a!==o||s===0&&Vr(i,e,t)||r===0&&Vr(i,n,t)||a===0&&Vr(e,i,n)||o===0&&Vr(e,t,n))}function Vr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Gr(i){return i>0?1:i<0?-1:0}function Wg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ir(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function Xg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yu(i,t){let e=new Gl(i.i,i.x,i.y),n=new Gl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gh(i,t,e,n){let s=new Gl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ys=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wh(t),Xh(n,t);let a=t.length;e.forEach(Wh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Xh(n,e[l]);let o=Pg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var va=class i extends Te{constructor(t=new er([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Yg,v,x=!1,R,E,A,P;p&&(v=p.getSpacedPoints(u),x=!0,h=!1,R=p.computeFrenetFrames(u,!1),E=new L,A=new L,P=new L),h||(m=0,f=0,g=0,_=0);let w=o.extractPoints(c),M=w.shape,I=w.holes;if(!Ys.isClockWise(M)){M=M.reverse();for(let j=0,it=I.length;j<it;j++){let C=I[j];Ys.isClockWise(C)&&(I[j]=C.reverse())}}let k=Ys.triangulateShape(M,I),H=M;for(let j=0,it=I.length;j<it;j++){let C=I[j];M=M.concat(C)}function $(j,it,C){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(it,C)}let G=M.length,Q=k.length;function W(j,it,C){let It,et,bt,ht=j.x-it.x,Ot=j.y-it.y,yt=C.x-j.x,T=C.y-j.y,b=ht*ht+Ot*Ot,O=ht*T-Ot*yt;if(Math.abs(O)>Number.EPSILON){let q=Math.sqrt(b),K=Math.sqrt(yt*yt+T*T),Y=it.x-Ot/q,At=it.y+ht/q,pt=C.x-T/K,Mt=C.y+yt/K,jt=((pt-Y)*T-(Mt-At)*yt)/(ht*T-Ot*yt);It=Y+ht*jt-j.x,et=At+Ot*jt-j.y;let nt=It*It+et*et;if(nt<=2)return new at(It,et);bt=Math.sqrt(nt/2)}else{let q=!1;ht>Number.EPSILON?yt>Number.EPSILON&&(q=!0):ht<-Number.EPSILON?yt<-Number.EPSILON&&(q=!0):Math.sign(Ot)===Math.sign(T)&&(q=!0),q?(It=-Ot,et=ht,bt=Math.sqrt(b)):(It=ht,et=Ot,bt=Math.sqrt(b/2))}return new at(It/bt,et/bt)}let ct=[];for(let j=0,it=H.length,C=it-1,It=j+1;j<it;j++,C++,It++)C===it&&(C=0),It===it&&(It=0),ct[j]=W(H[j],H[C],H[It]);let vt=[],Et,Wt=ct.concat();for(let j=0,it=I.length;j<it;j++){let C=I[j];Et=[];for(let It=0,et=C.length,bt=et-1,ht=It+1;It<et;It++,bt++,ht++)bt===et&&(bt=0),ht===et&&(ht=0),Et[It]=W(C[It],C[bt],C[ht]);vt.push(Et),Wt=Wt.concat(Et)}for(let j=0;j<m;j++){let it=j/m,C=f*Math.cos(it*Math.PI/2),It=g*Math.sin(it*Math.PI/2)+_;for(let et=0,bt=H.length;et<bt;et++){let ht=$(H[et],ct[et],It);ot(ht.x,ht.y,-C)}for(let et=0,bt=I.length;et<bt;et++){let ht=I[et];Et=vt[et];for(let Ot=0,yt=ht.length;Ot<yt;Ot++){let T=$(ht[Ot],Et[Ot],It);ot(T.x,T.y,-C)}}}let se=g+_;for(let j=0;j<G;j++){let it=h?$(M[j],Wt[j],se):M[j];x?(A.copy(R.normals[0]).multiplyScalar(it.x),E.copy(R.binormals[0]).multiplyScalar(it.y),P.copy(v[0]).add(A).add(E),ot(P.x,P.y,P.z)):ot(it.x,it.y,0)}for(let j=1;j<=u;j++)for(let it=0;it<G;it++){let C=h?$(M[it],Wt[it],se):M[it];x?(A.copy(R.normals[j]).multiplyScalar(C.x),E.copy(R.binormals[j]).multiplyScalar(C.y),P.copy(v[j]).add(A).add(E),ot(P.x,P.y,P.z)):ot(C.x,C.y,d/u*j)}for(let j=m-1;j>=0;j--){let it=j/m,C=f*Math.cos(it*Math.PI/2),It=g*Math.sin(it*Math.PI/2)+_;for(let et=0,bt=H.length;et<bt;et++){let ht=$(H[et],ct[et],It);ot(ht.x,ht.y,d+C)}for(let et=0,bt=I.length;et<bt;et++){let ht=I[et];Et=vt[et];for(let Ot=0,yt=ht.length;Ot<yt;Ot++){let T=$(ht[Ot],Et[Ot],It);x?ot(T.x,T.y+v[u-1].y,v[u-1].x+C):ot(T.x,T.y,d+C)}}}Z(),st();function Z(){let j=s.length/3;if(h){let it=0,C=G*it;for(let It=0;It<Q;It++){let et=k[It];Nt(et[2]+C,et[1]+C,et[0]+C)}it=u+m*2,C=G*it;for(let It=0;It<Q;It++){let et=k[It];Nt(et[0]+C,et[1]+C,et[2]+C)}}else{for(let it=0;it<Q;it++){let C=k[it];Nt(C[2],C[1],C[0])}for(let it=0;it<Q;it++){let C=k[it];Nt(C[0]+G*u,C[1]+G*u,C[2]+G*u)}}n.addGroup(j,s.length/3-j,0)}function st(){let j=s.length/3,it=0;Tt(H,it),it+=H.length;for(let C=0,It=I.length;C<It;C++){let et=I[C];Tt(et,it),it+=et.length}n.addGroup(j,s.length/3-j,1)}function Tt(j,it){let C=j.length;for(;--C>=0;){let It=C,et=C-1;et<0&&(et=j.length-1);for(let bt=0,ht=u+m*2;bt<ht;bt++){let Ot=G*bt,yt=G*(bt+1),T=it+It+Ot,b=it+et+Ot,O=it+et+yt,q=it+It+yt;Ht(T,b,O,q)}}}function ot(j,it,C){l.push(j),l.push(it),l.push(C)}function Nt(j,it,C){Bt(j),Bt(it),Bt(C);let It=s.length/3,et=y.generateTopUV(n,s,It-3,It-2,It-1);te(et[0]),te(et[1]),te(et[2])}function Ht(j,it,C,It){Bt(j),Bt(it),Bt(It),Bt(it),Bt(C),Bt(It);let et=s.length/3,bt=y.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);te(bt[0]),te(bt[1]),te(bt[3]),te(bt[1]),te(bt[2]),te(bt[3])}function Bt(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function te(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $g(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xa[s.type]().fromJSON(s)),new i(n,t.options)}},Yg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new at(r,a),new at(o,l),new at(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-d),new at(h,1-g),new at(_,1-p)]:[new at(o,1-l),new at(u,1-d),new at(f,1-g),new at(m,1-p)]}};function $g(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var rr=class i extends Te{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=t,h=(e-t)/s,f=new L,g=new at;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}d+=h}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let y=p+m,v=y,x=y+n+1,R=y+n+2,E=y+1;o.push(v,x,E),o.push(x,R,E)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vs=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new L,h=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){let E=R/e;d.x=-t*Math.cos(s+E*r)*Math.sin(a+v*o),d.y=t*Math.cos(a+v*o),d.z=t*Math.sin(s+E*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(E+x,1-v),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=u[p][y+1],x=u[p][y],R=u[p+1][y],E=u[p+1][y+1];(p!==0||a>0)&&f.push(v,x,E),(p!==n-1||l<Math.PI)&&f.push(x,R,E)}this.setIndex(f),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ys=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new L,d=new L,h=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;a.push(_,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ya=class i extends Te{constructor(t=new ma(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new at,u=new L,d=[],h=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(f,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),y(),p()}function m(v){u=t.getPointAt(v/e,u);let x=a.normals[v],R=a.binormals[v];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,P=Math.sin(A),w=-Math.cos(A);l.x=w*x.x+P*R.x,l.y=w*x.y+P*R.y,l.z=w*x.z+P*R.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let R=(s+1)*(v-1)+(x-1),E=(s+1)*v+(x-1),A=(s+1)*v+x,P=(s+1)*(v-1)+x;g.push(R,E,P),g.push(E,A,P)}}function y(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)c.x=v/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new xa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ma=class extends Jn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Ft(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var _n=class extends Jn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,o=2*e-n;break;case qc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:a=t,l=2*n-e;break;case qc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,y=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,v=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+y*a[c+R]+v*a[l+R]+x*a[d+R];return r}},Xl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},ql=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case xl:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Zg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[h+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=xl;var Ui=class extends Tn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Jr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Tn{};Yl.prototype.ValueTypeName="color";var $l=class extends Tn{};$l.prototype.ValueTypeName="number";var Zl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},ba=class extends Tn{InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Tn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Jr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Tn{};Jl.prototype.ValueTypeName="vector";var jl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},Jg=new jl,Kl=class{constructor(t){this.manager=t!==void 0?t:Jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Sa=class extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lo=new _e,qh=new L,Yh=new L,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),Lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $h=new _e,Hs=new L,Do=new L,Ql=class extends wa{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Hs),Do.copy(n.position),Do.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Do),n.updateMatrixWorld(),s.makeTranslation(-Hs.x,-Hs.y,-Hs.z),$h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h)}},Ea=class extends ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ql}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},tc=class extends wa{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ta=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new tc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var pc="\\[\\]\\.:\\/",jg=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",Kg="[^"+pc.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",mc),t1=/(WCOD+)?/.source.replace("WCOD",Kg),e1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),n1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),i1=new RegExp("^"+Qg+t1+e1+n1+"$"),s1=["material","materials","bones","map"],ec=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jg,"")}static parseTrackName(t){let e=i1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);s1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=ec;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var gc={butte:{cam:{pos:[0,-21.5,10.6],look:[0,3.2,3.6],fov:36},lamps:[{g:"L0",p:[-2.9,5.2,3.3]},{g:"L1",p:[3,-2.6,3.3]},{g:"L2",p:[-1.9,15.2,6.7]}],groups:["L0","L1","L2"],fog:["#d88f8c",30,120,.7,0],walk:[[[-5.6,-8,0],[5.6,-8,0],[6.4,0,0],[-6.2,0,0]],[[-6.2,0,0],[6.4,0,0],[7.6,6,0],[-7.4,6,0]],[[-1.9,6,0],[1.9,6,0],[1.9,13.2,3.6],[-1.9,13.2,3.6]],[[-7,13.2,3.6],[7,13.2,3.6],[7,17.3,3.6],[-7,17.3,3.6]],[[-7.4,6,0],[-2.8,6,0],[-2.8,7.8,0],[-7.4,7.8,0]],[[2.8,6,0],[7.6,6,0],[7.6,7.8,0],[2.8,7.8,0]],[[-2.4,-9.6,0],[3,-9.6,0],[3,-8,0],[-2.4,-8,0]]],block:[[-7.241,-1.381,.75],[-5.892,-.01,.75],[-4.998,-1.51,.75],[9.038,-1.155,.6],[-3.6,2.9,1.15],[4.1,3.1,1.25],[-6.2,4.8,.5],[-5.5,5.1,.5],[6.6,5.6,.85],[5.6,6.6,.5],[4.5,7.2,.6],[-3.5,7.2,.45],[-4.5,7.2,.55],[-2.9,5.2,.32],[3,-2.6,.32],[-1.9,15.2,.32]],pts:{porte:[6.615,2.028,0],moulin:[4.6,18.95,9.6],fontaine:[4.1,3.1,1.6],start:[0,0,0],coffre:[5.6,16.4,3.6],mere:[4.9,-.4,0],pnj1:[-4.2,-1.6,0],pnj2:[.9,4,0],pnj3:[-5,15.6,3.6]},exits:{quais:[.3,-9.2,1.6]},sun:[-.75,.35,.42]},quais:{cam:{pos:[0,-21,10.4],look:[0,3.6,3.1],fov:37},lamps:[{g:"L0",p:[-3.6,4.7,3.4]},{g:"L1",p:[5.9,4.6,3.4]},{g:"L2",p:[1.9,-4.8,3.4]}],groups:["L0","L1","L2"],fog:["#75669c",32,95,.6],walk:[[[-5.2,-8.4,0],[6.2,-8.4,0],[7.6,-2,0],[-7.6,-2,0]],[[-7.6,-2,0],[7.6,-2,0],[8.6,5.2,0],[-10.2,5.2,0]]],block:[[-11.402,-4.021,.75],[-11.847,-4.686,.75],[-10.956,-3.357,.75],[-10.009,-1.945,.75],[-10.455,-2.609,.75],[-9.564,-1.281,.75],[-8.617,.131,.75],[-9.062,-.533,.75],[-8.171,.796,.75],[-7.224,2.207,.75],[-7.67,1.543,.75],[-6.778,2.872,.75],[-4.751,3.92,1.1],[-6.84,.625,.35],[7.027,3.181,.9],[-3.6,4.7,.32],[5.9,4.6,.32],[1.9,-4.8,.32],[2.6,4.5,.8],[-5.7,4.5,.7],[3.6,4.2,.4]],pts:{libraire:[-7.537,-.593,0],start:[0,-6.4,0],seraphine:[-1.4,4.4,0],pecheur:[4.6,5.1,0],bateau:[-2.2,5,0],coffre:[-8.6,4.4,0],enfant:[-4.6,-4.2,0],passage:[8,4.7,0]},exits:{cata:[8.671,.317,1],butte:[-.5,-8.6,1.5]},sun:[.55,.5,.5]},atelier:{cam:{pos:[0,-14.6,7.6],look:[0,1,1.55],fov:31},lamps:[{g:"L0",p:[-3.2,3.9,.75]}],groups:["L0"],fog:null,walk:[[[-4.2,-5.6,0],[4.2,-5.6,0],[5.6,0,0],[-5.6,0,0]],[[-5.6,0,0],[5.6,0,0],[5.9,3.6,0],[-5.9,3.6,0]]],block:[[-3.2,4.2,1.4],[1,4.3,.9],[2,4.3,.9],[3,4.3,.9],[4,4.3,.9],[4.8,4.3,.9],[-5.662,1.589,.85],[5.93,1.043,.7],[6.886,-1.802,.7],[5.586,2.193,.7],[6.303,-.202,.7],[2.9,-1.4,1],[3.9,-1.3,.4],[-4.9,1.9,.85],[5.3,2.6,.6]],pts:{start:[-3.9,-.9,0],mere:[1.6,1.9,0],coffre:[-4.6,3.6,0]},exits:{butte:[-6.388,-1.534,1]},sun:null},galerie:{cam:{pos:[0,-20,9.6],look:[0,3.6,2.6],fov:37},lamps:[{g:"L0",p:[-5.6,1.8,1.85]},{g:"L1",p:[0,3.9,1.85]},{g:"L2",p:[5.6,1.8,1.85]}],groups:["L0","L1","L2"],fog:["#a0689a",34,170,.85,0],walk:[[[-5.8,-8.2,0],[5.8,-8.2,0],[7,-2,0],[-7,-2,0]],[[-7,-2,0],[7,-2,0],[8,4.4,0],[-8,4.4,0]]],block:[[-5.6,1.8,.62],[0,3.9,.62],[5.6,1.8,.62],[0,.6,1.3],[8.2,3,1.2],[-8.2,3.6,1.5]],pts:{socle:[0,.6,.72],start:[-5.6,-2.6,0],coffre:[6.8,3.6,0],plaque:[0,-1.2,0]},exits:{quais:[-6.9,-2.4,1.3]},sun:[-.5,-.35,.75]},cata:{cam:{pos:[0,-18.6,10.2],look:[0,1.6,1.4],fov:36},lamps:[{g:"L0",p:[-3.6,2.6,2.9]},{g:"L1",p:[3.6,2.6,2.9]},{g:"L2",p:[-3.4,-4.6,2.9]}],groups:["L0","L1","L2"],fog:["#0f3a40",20,45,.5],walk:[[[-5.6,-8.4,0],[5.6,-8.4,0],[6.9,-2,0],[-6.9,-2,0]],[[-6.9,-2,0],[6.9,-2,0],[7.7,5.1,0],[-7.7,5.1,0]]],block:[[3.4,-3.4,1.55],[4.6,-3.4,1.7],[5.8,-3.4,1.55],[-7.6,-6.6,1],[7.6,-6.6,1],[-8.2,3.9,.66],[7.6,-1.3,.55],[8.2,4.4,.715],[-7.2,-5.2,.44],[2.6,-5.2,.275],[0,7.1,.9],[-3.6,2.6,.32],[3.6,2.6,.32],[-3.4,-4.6,.32]],pts:{autel:[0,7.1,1.15],start:[-6.2,.6,0],coffre:[5.6,4.3,0],grille:[0,5.8,0],coffre2:[-6.4,4.2,0]},exits:{quais:[-8.425,.372,1.2]},sun:null},tour:{cam:{pos:[0,-20.5,9.4],look:[0,3.4,2.9],fov:37},lamps:[{g:"L0",p:[-6,-.4,1.6]},{g:"L1",p:[6,-.4,1.6]},{g:"L2",p:[0,-6.4,1.6]}],groups:["L0","L1","L2"],fog:["#5a3478",36,190,.8,0],walk:[[[-7.6,-7.6,0],[7.6,-7.6,0],[8.6,-1,0],[-8.6,-1,0]],[[-8.6,-1,0],[8.6,-1,0],[7.4,4.2,0],[-7.4,4.2,0]]],block:[[-8.8,4.6,1.9],[8.8,4.6,1.9],[0,5,2.4],[-3.6,5.6,1.1],[3.8,5.6,1.1],[-4.9,5.7,.7],[4.9,5.7,.7],[-6,-.4,.62],[6,-.4,.62],[0,-6.4,.62]],pts:{start:[0,-4.6,0],baron:[0,1.6,0],phare:[0,5,3.6]},exits:{descendre:[0,-8.2,1.2]},sun:[.4,-.5,.7]},b_butte:{cam:{pos:[7.2,-9.5,3.3],look:[-1.2,1.9,1.9],fov:40},lamps:[{g:"L0",p:[-2.9,5.2,3.3]},{g:"L1",p:[6.9,3.6,3.3]},{g:"L2",p:[-1.9,15.2,6.7]}],groups:["L0","L1","L2"],fog:["#d88f8c",22,110,.6,0],walk:[[[-5.6,-8,0],[5.6,-8,0],[6.4,0,0],[-6.2,0,0]],[[-6.2,0,0],[6.4,0,0],[7.6,6,0],[-7.4,6,0]],[[-1.9,6,0],[1.9,6,0],[1.9,13.2,3.6],[-1.9,13.2,3.6]],[[-7,13.2,3.6],[7,13.2,3.6],[7,17.3,3.6],[-7,17.3,3.6]],[[-7.4,6,0],[-2.8,6,0],[-2.8,7.8,0],[-7.4,7.8,0]],[[2.8,6,0],[7.6,6,0],[7.6,7.8,0],[2.8,7.8,0]],[[-2.4,-9.6,0],[3,-9.6,0],[3,-8,0],[-2.4,-8,0]]],block:[[-7.241,-1.381,.75],[-5.892,-.01,.75],[-4.998,-1.51,.75],[9.038,-1.155,.6],[-3.6,2.9,1.15],[4.1,3.1,1.25],[-6.2,4.8,.5],[-5.5,5.1,.5],[6.6,5.6,.85],[5.6,6.6,.5],[4.5,7.2,.6],[-3.5,7.2,.45],[-4.5,7.2,.55],[-2.9,5.2,.32],[6.9,3.6,.32],[-1.9,15.2,.32]],pts:{porte:[6.615,2.028,0],moulin:[4.6,18.95,9.6],fontaine:[4.1,3.1,1.6],start:[0,0,0],coffre:[5.6,16.4,3.6],mere:[4.9,-.4,0],pnj1:[-4.2,-1.6,0],pnj2:[.9,4,0],pnj3:[-5,15.6,3.6]},exits:{quais:[.3,-9.2,1.6]},sun:[-.75,.35,.42]},b_quais:{cam:{pos:[6.6,-10.2,3.2],look:[-1.6,3.2,2.5],fov:42},lamps:[{g:"L0",p:[-3.6,4.7,3.4]},{g:"L1",p:[5.9,4.6,3.4]},{g:"L2",p:[-6.3,-2.6,3.4]}],groups:["L0","L1","L2"],fog:["#75669c",25,90,.55],walk:[[[-5.2,-8.4,0],[6.2,-8.4,0],[7.6,-2,0],[-7.6,-2,0]],[[-7.6,-2,0],[7.6,-2,0],[8.6,5.2,0],[-10.2,5.2,0]]],block:[[-11.402,-4.021,.75],[-11.847,-4.686,.75],[-10.956,-3.357,.75],[-10.009,-1.945,.75],[-10.455,-2.609,.75],[-9.564,-1.281,.75],[-8.617,.131,.75],[-9.062,-.533,.75],[-8.171,.796,.75],[-7.224,2.207,.75],[-7.67,1.543,.75],[-6.778,2.872,.75],[-4.751,3.92,1.1],[-6.84,.625,.35],[7.027,3.181,.9],[-3.6,4.7,.32],[5.9,4.6,.32],[-6.3,-2.6,.32],[2.6,4.5,.8],[-5.7,4.5,.7],[3.6,4.2,.4]],pts:{libraire:[-7.537,-.593,0],start:[0,-6.4,0],seraphine:[-1.4,4.4,0],pecheur:[4.6,5.1,0],bateau:[-2.2,5,0],coffre:[-8.6,4.4,0],enfant:[-4.6,-4.2,0],passage:[8,4.7,0]},exits:{cata:[8.671,.317,1],butte:[-.5,-8.6,1.5]},sun:[.55,.5,.5]},b_galerie:{cam:{pos:[-5.8,-9.4,3.1],look:[1.4,3.4,2.4],fov:42},lamps:[{g:"L0",p:[-5.6,1.8,1.85]},{g:"L1",p:[0,3.9,1.85]},{g:"L2",p:[5.6,1.8,1.85]}],groups:["L0","L1","L2"],fog:["#a0689a",26,150,.85,0],walk:[[[-5.8,-8.2,0],[5.8,-8.2,0],[7,-2,0],[-7,-2,0]],[[-7,-2,0],[7,-2,0],[8,4.4,0],[-8,4.4,0]]],block:[[-5.6,1.8,.62],[0,3.9,.62],[5.6,1.8,.62],[0,.6,1.3],[8.2,3,1.2],[-8.2,3.6,1.5]],pts:{socle:[0,.6,.72],start:[-5.6,-2.6,0],coffre:[6.8,3.6,0],plaque:[0,-1.2,0]},exits:{quais:[-6.9,-2.4,1.3]},sun:[-.5,-.35,.75]},b_cata:{cam:{pos:[6.2,-8.6,2.9],look:[-1.6,3.4,2],fov:42},lamps:[{g:"L0",p:[-3.6,2.6,2.9]},{g:"L1",p:[3.6,2.6,2.9]},{g:"L2",p:[-6.6,-.8,2.9]}],groups:["L0","L1","L2"],fog:["#0f3a40",10,40,.5],walk:[[[-5.6,-8.4,0],[5.6,-8.4,0],[6.9,-2,0],[-6.9,-2,0]],[[-6.9,-2,0],[6.9,-2,0],[7.7,5.1,0],[-7.7,5.1,0]]],block:[[3.4,-3.4,1.55],[4.6,-3.4,1.7],[5.8,-3.4,1.55],[-7.6,-6.6,1],[7.6,-6.6,1],[-8.2,3.9,.66],[7.6,-1.3,.55],[8.2,4.4,.715],[-7.2,-5.2,.44],[2.6,-5.2,.275],[0,7.1,.9],[-3.6,2.6,.32],[3.6,2.6,.32],[-6.6,-.8,.32]],pts:{autel:[0,7.1,1.15],start:[-6.2,.6,0],coffre:[5.6,4.3,0],grille:[0,5.8,0],coffre2:[-6.4,4.2,0]},exits:{quais:[-8.425,.372,1.2]},sun:null},b_tour:{cam:{pos:[5.8,-10.4,2.9],look:[-1,3.6,2.9],fov:44},lamps:[{g:"L0",p:[-6,-.4,1.6]},{g:"L1",p:[6,-.4,1.6]},{g:"L2",p:[0,-6.4,1.6]}],groups:["L0","L1","L2"],fog:["#5a3478",30,170,.8,0],walk:[[[-7.6,-7.6,0],[7.6,-7.6,0],[8.6,-1,0],[-8.6,-1,0]],[[-8.6,-1,0],[8.6,-1,0],[7.4,4.2,0],[-7.4,4.2,0]]],block:[[-8.8,4.6,1.9],[8.8,4.6,1.9],[0,5,2.4],[-3.6,5.6,1.1],[3.8,5.6,1.1],[-4.9,5.7,.7],[4.9,5.7,.7],[-6,-.4,.62],[6,-.4,.62],[0,-6.4,.62]],pts:{start:[0,-4.6,0],baron:[0,1.6,0],phare:[0,5,3.6]},exits:{descendre:[0,-8.2,1.2]},sun:[.4,-.5,.7]},pano:{cam:{pos:[0,-24,22],look:[3,44,9.5],fov:36},lamps:[{g:"L0",p:[-16,42,3.2]},{g:"L0",p:[0,12,3.2]},{g:"L0",p:[-12,16,3.2]},{g:"L0",p:[12,12,3.2]},{g:"L0",p:[30,20,3.2]},{g:"L0",p:[-30,32,3.2]},{g:"L0",p:[-24,22,3.2]},{g:"L0",p:[40,38,3.2]},{g:"L0",p:[-6,32,3.2]},{g:"L0",p:[8,34,3.2]},{g:"L0",p:[20,8,3.2]},{g:"L0",p:[-20,6,3.2]},{g:"L0",p:[-38,18,3.2]},{g:"L0",p:[36,10,3.2]},{g:"L0",p:[0,48,3.2]},{g:"L0",p:[-30,58,3.2]},{g:"L0",p:[10,68,3.2]},{g:"L0",p:[22,70,13]}],groups:["L0"],fog:["#9a6a9c",60,230,.85,0],walk:[],block:[],pts:{},exits:{}},louvre:{cam:{pos:[0,-21.5,10.6],look:[0,3.6,3.3],fov:37},lamps:[{g:"L0",p:[-3.9,4.6,3.4]},{g:"L1",p:[3.9,4.6,3.4]},{g:"L2",p:[5.4,-5.2,3.4]}],groups:["L0","L1","L2"],fog:["#8a7aa8",34,100,.5,0],walk:[[[-6.6,-8.4,0],[6.6,-8.4,0],[8.2,-2,0],[-8.2,-2,0]],[[-8.2,-2,0],[8.2,-2,0],[9.2,7.2,0],[-9.2,7.2,0]]],block:[[0,1.6,2.9],[-1.9,-.3,1.2],[1.9,-.3,1.2],[-5.6,-1.6,1.9],[5.6,-1.6,1.9],[-3.9,4.6,.32],[3.9,4.6,.32],[5.4,-5.2,.32],[-8.6,-6,.55],[-7.396,4.8,.55],[8.6,-6,.55],[7.396,4.8,.55],[-3.4,-5.6,.75],[-7.4,2.2,.75]],pts:{pyramide:[0,1.6,2],start:[0,-6.6,0]},exits:{sortie:[0,-9,1]},sun:[.6,.45,.5]},opera:{cam:{pos:[0,-24,11.6],look:[0,4,5.9],fov:40},lamps:[{g:"L0",p:[-5.2,1.4,3.5]},{g:"L1",p:[5.2,1.4,3.5]},{g:"L2",p:[-3.4,-5,3.5]}],groups:["L0","L1","L2"],fog:["#8a7aa8",34,100,.45,0],walk:[[[-6.6,-8.4,0],[6.6,-8.4,0],[7.6,-2,0],[-7.6,-2,0]],[[-7.6,-2,0],[7.6,-2,0],[7.6,3,0],[-7.6,3,0]],[[-7.6,3,0],[7.6,3,0],[7.6,6.2,1.28],[-7.6,6.2,1.28]],[[-7.6,6.2,1.28],[7.6,6.2,1.28],[7.6,8.3,1.28],[-7.6,8.3,1.28]]],block:[[-8.2,2.7,.8],[8.2,2.7,.8],[-5.2,1.4,.32],[5.2,1.4,.32],[-3.4,-5,.32],[6.6,-4.6,.8],[-7.6,-1.2,.8]],pts:{start:[0,-6.6,0],porte:[0,7.9,1.28]},exits:{sortie:[0,-9,1]},sun:[-.55,.4,.55]},opint:{cam:{pos:[0,-20,11],look:[0,2.2,2.9],fov:36},lamps:[{g:"L0",p:[-2.6,-.5,2.75]},{g:"L1",p:[2.6,-.5,2.75]},{g:"L2",p:[0,7.2,3.95]}],groups:["L0","L1","L2"],fog:null,walk:[[[-6,-8.2,0],[6,-8.2,0],[6.8,-2,0],[-6.8,-2,0]],[[-6.8,-2,0],[6.8,-2,0],[6.8,0,0],[-6.8,0,0]],[[-6.8,0,0],[-2.9,0,0],[-2.9,3.8,0],[-6.8,3.8,0]],[[2.9,0,0],[6.8,0,0],[6.8,3.8,0],[2.9,3.8,0]],[[-2.25,0,0],[2.25,0,0],[2.25,4.4,2.2],[-2.25,4.4,2.2]],[[-6.4,4.4,2.2],[6.4,4.4,2.2],[6.4,7.6,2.2],[-6.4,7.6,2.2]]],block:[[-2.6,-.5,.6],[-2.6,.6,.35],[-2.6,1.6,.35],[-2.6,2.6,.35],[-2.6,3.6,.35],[2.6,-.5,.6],[2.6,.6,.35],[2.6,1.6,.35],[2.6,2.6,.35],[2.6,3.6,.35],[0,7.2,.45],[-5.6,-6.6,.55],[-5.4,1.6,.75],[5.6,-6.6,.55],[5.4,1.6,.75]],pts:{start:[0,-6.4,0]},exits:{sortie:[0,-8,1]},sun:null},arc:{cam:{pos:[0,-22,10.8],look:[0,4.2,4.4],fov:38},lamps:[{g:"L0",p:[-5.6,-3.4,3.5]},{g:"L1",p:[5.6,1.6,3.5]},{g:"L2",p:[-5.6,6.4,3.5]}],groups:["L0","L1","L2"],fog:["#9a80a8",36,110,.6,0],walk:[[[-6.3,-8.4,0],[6.3,-8.4,0],[6.5,-2,0],[-6.5,-2,0]],[[-6.5,-2,0],[6.5,-2,0],[6.5,9.5,0],[-6.5,9.5,0]]],block:[[-9.2,-7.5,.6],[-9.2,-2.5,.6],[-9.2,2.5,.6],[-9.2,7.5,.6],[9.2,-7.5,.6],[9.2,-2.5,.6],[9.2,2.5,.6],[9.2,7.5,.6],[-5.6,-3.4,.32],[5.6,1.6,.32],[-5.6,6.4,.32]],pts:{start:[0,-6.6,0]},exits:{sortie:[0,-9,1]},sun:[.5,.55,.5]},sacre:{cam:{pos:[0,-24,11.6],look:[0,4,6.2],fov:40},lamps:[{g:"L0",p:[-6.9,1.2,3.4]},{g:"L1",p:[6.9,1.2,3.4]},{g:"L2",p:[-3.4,-5,3.4]}],groups:["L0","L1","L2"],fog:["#d88f8c",34,120,.55,0],walk:[[[-6.6,-8.4,0],[6.6,-8.4,0],[8.4,-2,0],[-8.4,-2,0]],[[-8.4,-2,0],[8.4,-2,0],[8.4,3,0],[-8.4,3,0]],[[-5.2,3,0],[5.2,3,0],[5.2,7.94,2.34],[-5.2,7.94,2.34]],[[-8,7.94,2.34],[8,7.94,2.34],[8,10.6,2.34],[-8,10.6,2.34]]],block:[[-11.4,-3.6,1],[11.4,-3.6,1],[-6.9,1.2,.32],[6.9,1.2,.32],[-3.4,-5,.32],[4.6,-5.4,.75],[-8.2,-1.6,.75],[7.6,-6.2,.45]],pts:{start:[0,-6.6,0]},exits:{sortie:[0,-9,1]},sun:[-.7,.35,.45]},champ:{cam:{pos:[0,-22,10.8],look:[0,4.4,4.6],fov:38},lamps:[{g:"L0",p:[-3.5,-2.4,3.5]},{g:"L1",p:[3.5,3,3.5]},{g:"L2",p:[-3.5,7.6,3.5]}],groups:["L0","L1","L2"],fog:["#9a80ac",40,130,.6,0],walk:[[[-6.6,-8.4,0],[6.6,-8.4,0],[8.2,-2,0],[-8.2,-2,0]],[[-8.2,-2,0],[8.2,-2,0],[9,9,0],[-9,9,0]]],block:[[-7.4,-6.5,1.5],[-7.4,-1,1.5],[-7.4,4.5,1.5],[7.4,-6.5,1.5],[7.4,-1,1.5],[7.4,4.5,1.5],[-3.5,-2.4,.32],[3.5,3,.32],[-3.5,7.6,.32],[3.4,-4.6,.75],[-3.4,2.6,.75],[5.6,-7,.8]],pts:{start:[0,-6.6,0],tour:[0,8.4,0]},exits:{sortie:[0,-9,1]},sun:[-.5,.5,.5]}};var fi=(i,t,e)=>new L(i,t,e),Ia=new Ft;function xc(i,t){let e=new Te;return e.setAttribute("position",new ie(i,3)),e.setIndex(t),e.computeVertexNormals(),e}function lt(i,t={}){let e=t.seg||20,n=t.a0??0,s=t.a1??Math.PI*2,r=Math.abs(s-n-Math.PI*2)<1e-6,a=r?e:e+1,o=[],l=[];for(let[u,d,h=d,f=0,g=0,_=1]of i)for(let m=0;m<a;m++){let p=n+(s-n)*m/e,y=Math.cos(p),v=Math.sin(p),x=t.waveC?1+t.waveC[0]*Math.sin(p*t.waveC[1]):t.wave?1+t.wave[0]*Math.sin(p*t.wave[1])*Math.max(0,Math.min(1,(i[0][0]>u?i[0][0]-u:u-i[0][0])/Math.abs(i[i.length-1][0]-i[0][0]))):1;o.push(f+d*x*Math.sign(v)*Math.abs(v)**_,u,g+h*x*Math.sign(y)*Math.abs(y)**_)}let c=i[i.length-1][0]>i[0][0];for(let u=0;u<i.length-1;u++)for(let d=0;d<e;d++){let h=u*a+d,f=u*a+(d+1)%a,g=h+a,_=f+a;c?l.push(h,f,_,h,_,g):l.push(h,_,f,h,g,_)}if(r&&t.cap!==!1)for(let[u,d]of[[0,c],[i.length-1,!c]]){let h=i[u],f=o.length/3;o.push(h[3]||0,h[0],h[4]||0);let g=o.length/3;for(let _=0;_<e;_++)o.push(o[(u*a+_)*3],o[(u*a+_)*3+1],o[(u*a+_)*3+2]);for(let _=0;_<e;_++){let m=g+_,p=g+(_+1)%e;d?l.push(f,p,m):l.push(f,m,p)}}return xc(o,l)}function tt(i=1,t=1,e=1,n=1,s=null,r=24,a=18){let o=[],l=[];for(let c=0;c<=a;c++)for(let u=0;u<r;u++){let d=Math.PI*c/a,h=2*Math.PI*u/r,f=fi(Math.sin(d)*Math.sin(h),Math.cos(d),Math.sin(d)*Math.cos(h));s&&(f=s(f)||f),o.push(f.x*i*t,f.y*i*e,f.z*i*n)}for(let c=0;c<a;c++)for(let u=0;u<r;u++){let d=c*r+u,h=c*r+(u+1)%r,f=d+r,g=h+r;c&&l.push(d,g,h),c<a&&l.push(d,f,g)}return xc(o,l)}function ut(i,t,e={}){let n=e.seg||10,s=e.n||i.length*4,r=new Li(i.map(h=>h.isVector3?h:fi(...h))),a=[],o=[],l=e.flat||1,c=h=>{if(typeof t=="number")return t;let f=h*(t.length-1),g=Math.min(t.length-2,Math.floor(f));return t[g]+(t[g+1]-t[g])*(f-g)},u=r.getTangent(0),d=fi(...e.up||(Math.abs(u.y)<.9?[0,1,0]:[0,0,1]));for(let h=0;h<=s;h++){let f=h/s,g=r.getPoint(f);u=r.getTangent(f),d.addScaledVector(u,-d.dot(u)).normalize();let _=fi().crossVectors(u,d),m=c(f);for(let p=0;p<n;p++){let y=p/n*Math.PI*2,v=Math.cos(y)*m*l,x=Math.sin(y)*m;a.push(g.x+d.x*v+_.x*x,g.y+d.y*v+_.y*x,g.z+d.z*v+_.z*x)}}for(let h=0;h<s;h++)for(let f=0;f<n;f++){let g=h*n+f,_=h*n+(f+1)%n;o.push(g,_,_+n,g,_+n,g+n)}for(let[h,f]of[[0,1],[s,0]]){let g=a.length/3,_=r.getPoint(h/s);a.push(_.x,_.y,_.z);for(let m=0;m<n;m++){let p=h*n+m,y=h*n+(m+1)%n;f?o.push(g,y,p):o.push(g,p,y)}}return xc(a,o)}function Je(i,t,e,n=.15){let s=tt(1,1,1,1,r=>{let a=n<.3?.28:.5,o=c=>Math.sign(c)*Math.abs(c)**a;return fi(o(r.x),o(r.y),o(r.z))},20,12);return s.scale(i/2,t/2,e/2),s.computeVertexNormals(),s}var he=(i,t,e=24,n=1)=>{let s=new ys(i,t,8,e);return s.rotateX(Math.PI/2),s.scale(1,n,1),s.deleteAttribute("uv"),s};function ke(i,t){let e=new er(i.map(s=>new at(s[0],s[1]))),n=new va(e,{depth:t,bevelEnabled:!0,bevelSize:t*.35,bevelThickness:t*.35,bevelSegments:2,steps:1,curveSegments:6});return n.translate(0,0,-t/2),n.deleteAttribute("uv"),n}function F(i,t=0,e=0,n=0,s=0,r=0,a=0,o=1){let l=new _e().compose(fi(t,e,n),new Ln().setFromEuler(new gn(s,r,a)),typeof o=="number"?fi(o,o,o):fi(...o));return i.applyMatrix4(l),i}function Mu(i){let t=i.clone();if(t.scale(-1,1,1),t.index){let e=t.index.array;for(let n=0;n<e.length;n+=3){let s=e[n];e[n]=e[n+1],e[n+1]=s}}else{let e=t.attributes.position.array;for(let n=0;n<e.length;n+=9)for(let s=0;s<3;s++){let r=e[n+s];e[n+s]=e[n+3+s],e[n+3+s]=r}}return t.computeVertexNormals(),t}var a1=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`,_c={value:new Ft(.5,.6,1)};function o1(i="cloth",t={}){let e={cloth:[.85,0,24,.22,.5],skin:[.6,0,8,.05,.25],metal:[.3,.85,12,.18,.1],stone:[.9,0,9,.5,1.1],gloss:[.28,.05,10,.12,.15],hair:[.5,0,14,.2,.3],soot:[1,0,10,.6,1.2]}[i],n=new _n({vertexColors:!0,roughness:e[0],metalness:e[1],side:qe});return n.userData.u={uRim:_c,uFlash:{value:new Ft(0,0,0)},uStone:{value:0},uDis:{value:0}},n.onBeforeCompile=s=>{Object.assign(s.uniforms,n.userData.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform vec3 uRim;uniform vec3 uFlash;uniform float uStone;uniform float uDis;${a1}`).replace("#include <color_fragment>",`#include <color_fragment>
        float nz=n3(vO*${e[2].toFixed(1)})*.6+n3(vO*${(e[2]*3.1).toFixed(1)})*.4; diffuseColor.rgb*=1.+${e[3].toFixed(2)}*(nz-.5)*2.;
        if(uStone>0.){float l=dot(diffuseColor.rgb,vec3(.3,.6,.1));float q=n3(vO*13.)*.6+n3(vO*41.)*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.36,.37)*(.45+l*.9)*(.55+q*.9),uStone);}
        if(uDis>0.&&n3(vO*16.)<uDis)discard;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {float e=.012;vec3 q=vO*${(e[2]*1.7).toFixed(1)};float b=n3(q),bx=n3(q+vec3(.35,0,0)),by=n3(q+vec3(0,.35,0)),bz=n3(q+vec3(0,0,.35));normal=normalize(normal-${e[4].toFixed(2)}*.28*(vec3(bx,by,bz)-b));}`).replace("#include <opaque_fragment>",`{float f=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=uRim*f*(.25+.75*clamp(normal.y*.6+.5,0.,1.))*(.25+diffuseColor.rgb);outgoingLight+=uFlash;}
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>i,n}var nn=class{constructor(){this.g=new Oe,this.j={},this.parts=new Map,this.mats={},this.rest={}}joint(t,e,n=0,s=0,r=0){let a=new Oe;return a.position.set(n,s,r),(e?this.j[e]:this.g).add(a),this.j[t]=a,this.rest[t]=a.position.clone(),a}add(t,e,n,s="cloth",r=null){if(Array.isArray(e))return e.forEach(g=>this.add(t,g,n,s,r)),this;e=e.index?e:(()=>{let g=e.attributes.position.count;return e.setIndex([...Array(g).keys()]),e})(),e.computeBoundingBox();let a=e.attributes.position,o=a.count,l=new Float32Array(o*3),c=new Ft(n),u=new Ft(r||n),d=e.boundingBox.min.y,h=e.boundingBox.max.y-d||1;for(let g=0;g<o;g++){let _=(a.getY(g)-d)/h;Ia.copy(c).lerp(u,1-_),l[g*3]=Ia.r,l[g*3+1]=Ia.g,l[g*3+2]=Ia.b}e.setAttribute("color",new Ee(l,3));let f=t+"|"+s;return this.parts.has(f)||this.parts.set(f,[]),this.parts.get(f).push(e),this}both(t,e,n,s,r){return this.add(t+"R",Mu(e),n,s,r),this.add(t+"L",e,n,s,r),this}sym(t,e,n,s,r){return this.add(t,Mu(e),n,s,r),this.add(t,e,n,s,r),this}build(t=!0){for(let[e,n]of this.parts){let[s,r]=e.split("|"),a=0,o=0;n.forEach(m=>{a+=m.attributes.position.count,o+=m.index.count});let l=new Float32Array(a*3),c=new Float32Array(a*3),u=new Float32Array(a*3),d=new Uint32Array(o),h=0,f=0;for(let m of n){l.set(m.attributes.position.array,h*3),c.set(m.attributes.normal.array,h*3),u.set(m.attributes.color.array,h*3);let p=m.index.array;for(let y=0;y<p.length;y++)d[f++]=p[y]+h;h+=m.attributes.position.count}let g=new Te;g.setAttribute("position",new Ee(l,3)),g.setAttribute("normal",new Ee(c,3)),g.setAttribute("color",new Ee(u,3)),g.setIndex(new Ee(d,1));let _=new Zt(g,this.mats[r]||=o1(r));_.castShadow=t,_.frustumCulled=!1,this.j[s].add(_)}return this.parts.clear(),this}each(t){Object.values(this.mats).forEach(t),this.faceMat&&t(this.faceMat,!0)}flash(t,e,n){this.each(s=>s.userData.u?.uFlash.value.setRGB(t,e,n))}set stone(t){this.each(e=>{e.userData.u&&(e.userData.u.uStone.value=t)}),this.face&&(this.face.visible=t<.5)}set dissolve(t){this.each(e=>{e.userData.u&&(e.userData.u.uDis.value=t)}),this.face&&(this.face.visible=t<.1)}};var La=1400,Da=class{constructor(t){this.n=0,this.P=[];let e=this.geo=new Te;this.pos=new Float32Array(La*3),this.col=new Float32Array(La*4),this.sz=new Float32Array(La*2),e.setAttribute("position",new Ee(this.pos,3)),e.setAttribute("col",new Ee(this.col,4)),e.setAttribute("sz",new Ee(this.sz,2)),e.boundingSphere=new di(new L,1e4),this.mat=new ze({transparent:!0,depthWrite:!1,blending:ic,blendSrc:sc,blendDst:$s,uniforms:{H:{value:800}},vertexShader:"attribute vec4 col;attribute vec2 sz;varying vec4 c;varying float k;uniform float H;void main(){c=col;k=sz.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(512.,sz.x*H/-p.z);}",fragmentShader:`varying vec4 c;varying float k;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q),a;int s=int(k+.5);
        if(s==0)a=pow(max(0.,1.-r),2.2)*1.3+pow(max(0.,1.-r*2.6),2.)*1.2; else if(s==1)a=smoothstep(1.,.2,r)*.55; else if(s==2){float x=abs(q.x*q.y);a=max(0.,1.-r)*(smoothstep(.05,.0,x)+.35*pow(max(0.,1.-r),3.));} else if(s==3){a=smoothstep(1.,.75,r)*smoothstep(.45,.75,r);} else {vec2 l=vec2(q.x*.9+q.y*.5,q.y*.9-q.x*.5);a=step(abs(l.x)*1.7+l.y*l.y,.7);}
        if(a<.004)discard;float ad=(s==1||s==4)?1.:0.;vec3 o=c.rgb*a*c.a;gl_FragColor=vec4(o,a*c.a*ad);
        #include <colorspace_fragment>
        }`});let n=new ua(e,this.mat);n.frustumCulled=!1,n.renderOrder=20,t.add(n),this.mesh=n,this.meshes=[],this.scene=t,this.bolts=[]}emit(t){this.P.length>=La&&this.P.shift(),this.P.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,d:0,l:1,t:0,s:.2,s1:null,k:0,c:[1,1,1],a:1,w:0,...t})}burst(t,e){for(let n=0;n<t;n++)this.emit(e(n,n/t))}clear(){this.P.length=0;for(let t of this.meshes)this.scene.remove(t.o);this.meshes.length=0}mesh3(t,e,n){this.scene.add(t),this.meshes.push({o:t,t:0,dur:e,f:n})}update(t,e){this.mat.uniforms.H.value=e;let n=0,s=this.P;for(let a=0;a<s.length;a++){let o=s[a];if(o.t+=t,o.t>=o.l)continue;if(o.t<0){s[n++]=o;continue}o.vy+=o.g*t;let l=1-o.d*t;o.vx*=l,o.vy*=l,o.vz*=l;let c=o.w?Math.sin(o.t*3+o.x*9)*o.w*t:0;o.x+=o.vx*t+c,o.y+=o.vy*t,o.z+=o.vz*t,s[n++]=o}s.length=n;let r=0;for(let a of s){if(a.t<0)continue;let o=a.t/a.l,l=a.a*Math.min(1,o*8)*(1-o)**.8,c=r++;this.pos[c*3]=a.x,this.pos[c*3+1]=a.y,this.pos[c*3+2]=a.z,this.col[c*4]=a.c[0],this.col[c*4+1]=a.c[1],this.col[c*4+2]=a.c[2],this.col[c*4+3]=l,this.sz[c*2]=a.s1==null?a.s:a.s+(a.s1-a.s)*o,this.sz[c*2+1]=a.k}this.geo.setDrawRange(0,r);for(let a of["position","col","sz"])this.geo.attributes[a].needsUpdate=!0;this.meshes=this.meshes.filter(a=>{a.t+=t;let o=Math.min(1,a.t/a.dur);return a.f(a.o,o,a.t),o>=1?(this.scene.remove(a.o),a.o.geometry?.dispose(),!1):!0})}flame(t,e,n,s=1,r=null){let a=Math.random;this.emit({x:t+(a()-.5)*.16*s,y:e,z:n+(a()-.5)*.16*s,vx:(a()-.5)*.2*s,vy:(.7+a()*.9)*s,l:.35+a()*.35,s:(.34+a()*.2)*s,s1:.04*s,c:r||(a()<.4?[1,.72,.25]:[1,.36,.07]),a:.55})}smoke(t,e,n,s=1,r=[.05,.04,.06],a=.5){let o=Math.random;this.emit({x:t+(o()-.5)*.3*s,y:e,z:n+(o()-.5)*.3*s,vy:.4+o()*.5,vx:(o()-.5)*.3,l:.8+o(),s:.3*s,s1:1*s,c:r,a,k:1})}spark(t,e,n,s=[1,.75,.35],r=12,a=3){this.burst(r,()=>{let o=Math.random()*6.28,l=Math.random()*2-.6,c=a*(.4+Math.random()*.6);return{x:t,y:e,z:n,vx:Math.cos(o)*c,vy:l*c*.8+1,vz:Math.sin(o)*c*.7,g:-6,d:1.5,l:.35+Math.random()*.4,s:.16,s1:.03,c:s}})}impact(t,e,n,s){this.emit({x:t,y:e,z:n,s:s?2.6:1.5,s1:.3,l:.16,c:[1,.95,.8],k:2,a:1.2}),this.emit({x:t,y:e,z:n,s:.3,s1:s?2.6:1.5,l:.28,c:[1,.85,.6],k:3,a:.7}),this.spark(t,e,n,[1,.85,.5],s?26:14,s?5:3.4)}slash(t,e,n,s,r=[1,.9,.7],a){let o=new rr(.62,.95,30,1,-.5,2.3),l=new Zt(o,new ze({transparent:!0,depthWrite:!1,depthTest:!1,side:qe,blending:us,uniforms:{u:{value:0},c:{value:new Ft(...r)}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float u;uniform vec3 c;void main(){float a=(atan(p.y,p.x)+.5)/2.3,r=length(p);float h=1.-u*1.6;float k=smoothstep(h-.5,h,a)*smoothstep(h+.45,h,a);k*=smoothstep(.62,.9,r)*smoothstep(.96,.93,r)*(1.-u);gl_FragColor=vec4(c*k*2.6,k);}"}));l.position.set(t,e,n),l.quaternion.copy(a.quaternion),l.rotateZ(s),l.scale.setScalar(1.25),l.renderOrder=22,this.mesh3(l,.26,(c,u)=>{c.material.uniforms.u.value=u})}bolt(t,e,n,s=[.7,.85,1]){for(let r=0;r<4;r++){let a=[],o=t+(Math.random()-.5)*.8,l=n;for(let d=0;d<=14;d++){let h=d/14;a.push(new L(o*(1-h)+t*h+(d&&d<14?(Math.random()-.5)*.5:0),e+6.5*(1-h),l))}let c=new Li(a,!1,"catmullrom",0),u=new Zt(new ya(c,28,r?.018:.045,5),new Ye({color:new Ft(...s).multiplyScalar(r?2:5),transparent:!0,blending:us,depthWrite:!1}));u.renderOrder=21,this.mesh3(u,.12+r*.09,(d,h)=>{d.material.opacity=(1-h)*(Math.random()>.25?1:.3)})}this.emit({x:t,y:e+.2,z:n,s:4.5,s1:1,l:.3,c:s,a:1}),this.spark(t,e+.1,n,[.6,.8,1],24,4.5)}circle(t,e,n,s,r=1,a=.9){let o=new Zt(new rr(0,1,48),new ze({transparent:!0,depthWrite:!1,side:qe,blending:us,uniforms:{u:{value:0},c:{value:new Ft(...s)}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float u;uniform vec3 c;void main(){float r=length(p),a=atan(p.y,p.x)+u*2.;float k=smoothstep(.03,.0,abs(r-.95))+smoothstep(.02,.0,abs(r-.78))+smoothstep(.02,.0,abs(r-.4));float n=abs(fract(a*12./6.2832)-.5);k+=step(.8,r)*step(r,.93)*smoothstep(.42,.3,n)*.6;float s=cos(a*3.)*.5+.5;k+=smoothstep(.03,.0,abs(r-.4-.36*s))*.8;k+=.15*(1.-r);float e=smoothstep(0.,.2,u)*smoothstep(1.,.65,u);gl_FragColor=vec4(c*k*e*1.6,1.);}"}));o.rotation.x=-Math.PI/2,o.position.set(t,e+.04,n),o.renderOrder=4,o.scale.setScalar(r),o.material.depthTest=!1,this.mesh3(o,a,(l,c)=>{l.material.uniforms.u.value=c,l.scale.setScalar(r*(.6+.4*Math.min(1,c*4)))})}};var Un=2048,An=1152,ve=(i,t,e=0)=>new L(i,e,-t),l1="vec3 CustomToneMapping(vec3 x){x*=toneMappingExposure;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}";Gt.tonemapping_pars_fragment=Gt.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\(\s*vec3 color\s*\)\s*\{\s*return color;\s*\}/,l1);var vc={butte:["#d8b4d8","#8a5c48",1.5,"#ffbe88",2.3,[-.75,-.5,.8],"#ff9c70"],quais:["#9fb0f0","#4c4660",1.35,"#b9c6ff",1.7,[.5,-.6,.8],"#7d9cff"],atelier:["#ffcf9c","#6b3a24",1.5,"#ffd6a0",1.9,[-.3,-.8,.7],"#ffa560"],galerie:["#a9b4f4","#6a6274",1.4,"#c4d2ff",2.1,[-.45,-.5,.8],"#b48cff"],cata:["#7fd0cc","#2e4a44",1,"#a8eadc",1.3,[.2,-.7,.8],"#48ffd8"],tour:["#a890e8","#5b3a5a",1.35,"#cfc6ff",2,[.4,-.6,.75],"#d070ff"],louvre:["#a9b4f4","#6a5c60",1.4,"#c4d0ff",1.9,[.5,-.6,.8],"#ffb070"],opera:["#a9b0f0","#5c5068",1.4,"#c0ccff",1.9,[-.5,-.6,.8],"#ffb070"],opint:["#ffd9a8","#7a4a34",1.6,"#ffe0b0",1.8,[0,-.8,.8],"#ffb060"],arc:["#a9b4f4","#5c5068",1.4,"#c4d0ff",1.9,[.5,-.6,.8],"#ffb070"],sacre:["#d8b4d8","#8a6c58",1.5,"#ffc090",2.3,[-.7,-.5,.7],"#ff9c70"],champ:["#a9b4f4","#4c6048",1.4,"#c4d0ff",1.9,[-.5,-.6,.8],"#ffb070"],pano:["#c0a8e8","#8a5a70",1.5,"#ffc0a0",2.2,[-.6,-.5,.5],"#ff90a0"]},Ua=class{constructor(t){let e=this.R=new ha({canvas:t,antialias:!0,powerPreference:"high-performance"});e.toneMapping=rc,e.shadowMap.enabled=!0,e.shadowMap.type=nc,e.autoClear=!0,e.setClearColor(0);let n=this.S=new Ks;this.cam=new Xe(36,Un/An,.5,400),this.view={x:Un/2,y:An/2,z:1.2},this.want={x:Un/2,y:An/2,z:1.2},this.ease=4,this.lampW=[0,0,0],this.lampT=[0,0,0],this.dark=1,this.darkT=1,this.shake=0,this.t=0,this.cache=new Map,this.u={tB:{value:null},tL0:{value:null},tL1:{value:null},tL2:{value:null},tD:{value:null},w:{value:new L},rect:{value:new oe(0,0,1,1)},pz:{value:new at},time:{value:0},dark:{value:1},tint:{value:new L(1,1,1)}},this.bg=new Zt(new Dn(2,2),new ze({uniforms:this.u,depthFunc:Zs,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D tB,tL0,tL1,tL2,tD;uniform vec3 w,tint;uniform vec4 rect;uniform vec2 pz;uniform float time,dark;
      vec3 dec(vec4 c){return pow(c.rgb,vec3(2.2))*4.;}
      float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 p=rect.xy+q*rect.zw;vec4 D=texture2D(tD,p);float iz=(D.r*255.*256.+D.g*255.)/65535.;float d=1./(iz*(.5-.0025)+.0025);vec2 r=p;
        if(D.b>.5){vec2 o=vec2(sin(p.y*150.+time*1.5)*.0011+sin(p.y*310.-time*2.1+p.x*22.)*.0006,sin(p.x*70.+time*1.1+p.y*90.)*.0006);r=p+o;if(texture2D(tD,r).b<.5)r=p;}
        vec3 c=dec(texture2D(tB,r));vec3 l=vec3(0.);if(w.x>.002)l+=dec(texture2D(tL0,r))*w.x;if(w.y>.002)l+=dec(texture2D(tL1,r))*w.y;if(w.z>.002)l+=dec(texture2D(tL2,r))*w.z;
        c=(c+l)*dark*tint;
        gl_FragColor=vec4(c,1.);gl_FragDepth=clamp(((pz.x*-d+pz.y)/d)*.5+.5,0.,.999999);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(hs(gl_FragCoord.xy+fract(time))-.5)/190.;}`})),this.bg.frustumCulled=!1,this.bg.renderOrder=-100,n.add(this.bg),this.hemi=new Sa,n.add(this.hemi);let s=this.key=new Ta;s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.radius=5,s.shadow.bias=-.002,s.shadow.normalBias=.03;let r=s.shadow.camera;r.left=r.bottom=-7,r.right=r.top=7,r.near=1,r.far=40,n.add(s,s.target),this.pl=[0,1,2].map(()=>{let c=new Ea("#ff9a48",0,12,1.7);return n.add(c),c}),this.ground=new Oe,n.add(this.ground),this.actors=new Oe,n.add(this.actors),this.props=new Oe,n.add(this.props),this.fx=new Da(n),this.focus=ve(0,0),this.sh=new Ma({opacity:.42,color:"#0a0618",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-60,depthWrite:!1});let a=document.createElement("canvas");a.width=a.height=64;let o=a.getContext("2d"),l=o.createRadialGradient(32,32,2,32,32,31);l.addColorStop(0,"rgba(6,3,14,.85)"),l.addColorStop(.5,"rgba(6,3,14,.42)"),l.addColorStop(1,"rgba(6,3,14,0)"),o.fillStyle=l,o.fillRect(0,0,64,64),this.blobT=new _s(a),this.resize()}blob(t,e=.42){let n=new Zt(new Dn(e*2,e*2),new Ye({map:this.blobT,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-90,toneMapped:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.02,n.renderOrder=-5,t.add(n),n}resize(){let t=this.w=innerWidth,e=this.h=innerHeight-(this.inset||0);this.R.domElement.style.height=e+"px",this.R.setPixelRatio(Math.min(devicePixelRatio||1,this.dpr||2)),this.R.setSize(t,e,!1)}async tex(t,e=!0,n=!1){let s=await fetch(t);if(!s.ok)throw new Error(t+" "+s.status);let r=await createImageBitmap(await s.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"flipY"}),a=new Ze(r);return a.flipY=!1,a.colorSpace=In,a.generateMipmaps=!1,a.minFilter=a.magFilter=n?hn:mn,a.needsUpdate=!0,a}load(t){if(!this.cache.has(t)){let e=gc[t],n=Promise.all([this.tex(`a/${t}_b.webp`),this.tex(`a/${t}_d.webp`,!0,!0),...e.groups.map((s,r)=>this.tex(`a/${t}_${r}.webp`))]);for(n.catch(()=>this.cache.delete(t)),this.cache.set(t,n);this.cache.size>4;){let s=[...this.cache.keys()].find(r=>r!==t&&r!==this.name);this.cache.get(s).then(r=>r.forEach(a=>a.dispose()),()=>0),this.cache.delete(s)}}return this.cache.get(t)}async plate(t){let e=await this.load(t),n=this.m=gc[t];this.name=t,this.u.tB.value=e[0],this.u.tD.value=e[1];for(let l=0;l<3;l++)this.u["tL"+l].value=e[2+l]||e[0],this.lampW[l]=this.lampT[l]=0;this.hasL=n.groups.length;let s=n.cam;this.cam.fov=s.fov,this.cam.aspect=Un/An,this.cam.position.copy(ve(...s.pos)),this.cam.up.set(0,1,0),this.cam.lookAt(ve(...s.look)),this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.full=this.cam.clone(),this.full.updateMatrixWorld();let r=this.cam.projectionMatrix.elements;this.u.pz.value.set(r[10],r[14]);let a=vc[t.replace("b_","")];this.hemi.color.set(a[0]),this.hemi.groundColor.set(a[1]),this.hemi.intensity=a[2],this.key.color.set(a[3]),this.key.intensity=a[4],this.kd=ve(...a[5]).normalize().multiplyScalar(16),_c.value.set(a[6]).multiplyScalar(.55),this.pl.forEach((l,c)=>{let u=n.lamps.filter(d=>d.g==="L"+c)[0];u&&t!=="pano"&&l.position.copy(ve(...u.p)),l.userData.on=u&&t!=="pano"?1:0,l.intensity=0}),this.ground.clear();let o=l=>{let c=new Te().setFromPoints([0,1,2,0,2,3].map(d=>ve(l[d][0],l[d][1],l[d][2]+.015)));c.computeVertexNormals();let u=new Zt(c,this.sh);u.receiveShadow=!0,u.renderOrder=-4,this.ground.add(u)};o([[-14,-12,0],[14,-12,0],[14,7.9,0],[-14,7.9,0]]),(n.walk||[]).filter(l=>l.some(c=>c[2]>.1)).forEach(o),this.tint(1,1,1),this.dark=this.darkT=1,this.fx.clear()}tint(t,e,n){this.u.tint.value.set(t,e,n)}lamps(t,e){for(let n=0;n<3;n++)this.lampT[n]=t[n]||0,e&&(this.lampW[n]=this.lampT[n])}px(t){let e=t.clone().project(this.full);return{x:(e.x*.5+.5)*Un,y:(.5-e.y*.5)*An}}screen(t){let e=this.px(t),n=this.r;return{x:(e.x-n.x)*n.s,y:(e.y-n.y)*n.s}}look(t,e,n){let s=this.px(t);this.want={x:s.x,y:s.y,z:e},n&&(this.view={...this.want})}frame(t){this.t+=t;let e=1-Math.exp(-t*this.ease),n=this.view,s=this.want;for(let h of"xyz")n[h]+=(s[h]-n[h])*e;let r=Math.max(this.w/Un,this.h/An)*Math.max(1,n.z),a=this.w/r,o=this.h/r;this.shake*=Math.exp(-t*7);let l=this.shake,c=n.x-a/2+Math.sin(this.t*71)*l,u=n.y-o/2+Math.sin(this.t*93)*l;if(c=Math.max(0,Math.min(Un-a,c)),u=Math.max(0,Math.min(An-o,u)),this.r={x:c,y:u,s:r,vw:a,vh:o},!this.m)return;this.cam.setViewOffset(Un,An,c,u,a,o),this.u.rect.value.set(c/Un,1-(u+o)/An,a/Un,o/An),this.u.time.value=this.t%1e3,this.dark+=(this.darkT-this.dark)*(1-Math.exp(-t*3)),this.u.dark.value=this.dark;let d=1-Math.exp(-t*5);for(let h=0;h<3;h++){this.lampW[h]+=(this.lampT[h]-this.lampW[h])*d;let f=1+.05*Math.sin(this.t*9+h*2)+.04*Math.sin(this.t*23+h*5);this.u.w.value.setComponent(h,h<this.hasL?this.lampW[h]*f:0),this.pl[h].intensity=this.pl[h].userData.on?this.lampW[h]*26*f*this.dark:0}this.hemi.intensity=vc[this.name.replace("b_","")][2]*(.35+.65*this.dark),this.key.intensity=vc[this.name.replace("b_","")][4]*this.dark,this.key.target.position.copy(this.focus),this.key.position.copy(this.focus).add(this.kd),this.fx.update(t,this.R.domElement.height/(2*Math.tan(this.cam.fov*Math.PI/360))*(An/o)),this.noRender||this.R.render(this.S,this.cam)}async swirl(t){let e=this.R,n=e.getDrawingBufferSize(new at),s=new En(n.x,n.y,{type:Fi});e.setRenderTarget(s),e.render(this.S,this.cam),e.setRenderTarget(null),this.noRender=!0;let r=new Zt(new Dn(2,2),new ze({depthTest:!1,uniforms:{t:{value:s.texture},u:{value:0},a:{value:n.x/n.y}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D t;uniform float u,a;void main(){vec3 c=vec3(0.);for(int i=0;i<9;i++){float k=u+float(i)*.012*u;vec2 p=(q-.5)*vec2(a,1.);float r=length(p);float g=k*k*9.*exp(-r*2.2);float z=1.-k*.72;p=mat2(cos(g),-sin(g),sin(g),cos(g))*p*z;c+=texture2D(t,clamp(p/vec2(a,1.)+.5,0.,1.)).rgb;}c/=9.;c=mix(c,vec3(2.4,2.2,1.8),smoothstep(.1,.0,abs(u-.1))*.6);c*=1.-smoothstep(.72,1.,u);gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),a=new Ks;r.frustumCulled=!1,a.add(r);let o=performance.now(),l=950;await new Promise(c=>{let u=()=>{let d=Math.min(1,(performance.now()-o)/l);r.material.uniforms.u.value=d,e.render(a,this.cam),d<1?requestAnimationFrame(u):c()};u()}),await t,this.noRender=!1,s.dispose(),r.geometry.dispose(),r.material.dispose()}};var Bi={};zu(Bi,{augustin:()=>T1,aurele:()=>yc,balloonModel:()=>Mc,baron:()=>E1,barque:()=>d1,cadence:()=>p1,chat:()=>v1,enfant:()=>_1,libraire:()=>m1,mouchette:()=>y1,moufle:()=>f1,ossifer:()=>b1,pecheur:()=>g1,rat:()=>M1,seraphine:()=>h1,serveur:()=>x1,stryge:()=>S1,tison:()=>u1,veilleur:()=>w1});var Pe=Math.PI;function c1(i,t){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=l=>{let c=256+l*(i.gap||88),u=i.ey||268,d=i.ew||46,h=i.eh||62;if(s.save(),s.translate(c,u),s.scale(l,1),i.tilt&&s.rotate(i.tilt),t==="blink"||t==="smile")s.strokeStyle=i.lash||"#2a1712",s.lineWidth=11,s.lineCap="round",s.beginPath(),t==="smile"?(s.moveTo(-d*.9,14),s.quadraticCurveTo(0,-34,d*.95,12)):(s.moveTo(-d*.9,4),s.quadraticCurveTo(0,30,d*.95,2)),s.stroke();else{s.beginPath(),s.moveTo(-d,4),s.bezierCurveTo(-d*.8,-h*.95,d*.7,-h*1.05,d*1.05,-h*.1),s.bezierCurveTo(d*.9,h*.75,-d*.6,h*.85,-d,4),s.closePath(),s.fillStyle="#fffaf2",s.fill(),s.save(),s.clip();let _=s.createLinearGradient(0,-h,0,h*.8);_.addColorStop(0,i.iris1),_.addColorStop(1,i.iris2),s.fillStyle=_,s.beginPath(),s.ellipse(-2,-4,d*.68,h*.72,0,0,7),s.fill(),s.strokeStyle="rgba(20,10,20,.7)",s.lineWidth=5,s.stroke(),s.fillStyle="#120b12",s.beginPath(),s.ellipse(-2,-6,d*.32,h*.38,0,0,7),s.fill(),s.fillStyle="rgba(255,255,255,.95)",s.beginPath(),s.ellipse(-d*.28,-h*.36,d*.22,h*.18,-.4,0,7),s.fill(),s.fillStyle="rgba(255,255,255,.5)",s.beginPath(),s.ellipse(d*.22,h*.26,d*.16,h*.1,0,0,7),s.fill(),s.fillStyle="rgba(40,10,30,.35)",s.fillRect(-d*1.2,-h*1.2,d*2.6,h*.62),s.restore(),s.strokeStyle=i.lash||"#2a1712",s.lineWidth=12,s.lineCap="round",s.beginPath(),s.moveTo(-d,6),s.bezierCurveTo(-d*.8,-h*.95,d*.7,-h*1.05,d*1.1,-h*.08),s.stroke(),i.lashes&&(s.lineWidth=7,s.beginPath(),s.moveTo(d*.95,-h*.25),s.lineTo(d*1.4,-h*.5),s.moveTo(d*.7,-h*.58),s.lineTo(d*1.1,-h*.92),s.stroke()),s.lineWidth=4,s.globalAlpha=.55,s.beginPath(),s.moveTo(d*.9,h*.25),s.quadraticCurveTo(d*.2,h*.78,-d*.5,h*.5),s.stroke(),s.globalAlpha=1}s.restore(),s.strokeStyle=i.brow,s.lineWidth=i.bw||15,s.lineCap="round",s.beginPath();let f=u-h-24,g=t==="angry"?24:t==="sad"?-20:i.bt||4;s.moveTo(c-l*d*.9,f+g*.9),s.quadraticCurveTo(c,f-16,c+l*d*1.1,f-g*.3+4),s.stroke()};for(let l of[-1,1]){let c=s.createRadialGradient(256+l*128,352,4,256+l*128,352,52);if(c.addColorStop(0,i.blush||"rgba(235,90,70,.42)"),c.addColorStop(1,"rgba(235,90,70,0)"),s.fillStyle=c,s.fillRect(0,280,512,140),r(l),i.freckles){s.fillStyle="rgba(160,80,40,.6)";for(let[u,d]of[[96,334],[116,346],[136,332],[78,350],[108,364]])s.beginPath(),s.arc(256+l*u,d,4.2,0,7),s.fill()}if(i.wrinkles){s.strokeStyle="rgba(120,60,40,.4)",s.lineWidth=4;for(let u=0;u<2;u++)s.beginPath(),s.moveTo(256+l*(52+u*6),318+u*14),s.quadraticCurveTo(256+l*90,336+u*14,256+l*128,322+u*14),s.stroke()}}s.strokeStyle="rgba(110,40,30,.95)",s.fillStyle="#8a2f2c",s.lineWidth=8,s.lineCap="round";let a=i.my||408;i.nomouth||(s.beginPath(),t==="talk"?(s.ellipse(256,a,24,20,0,0,7),s.fill(),s.fillStyle="#e58a80",s.beginPath(),s.ellipse(256,a+10,15,8,0,0,7),s.fill()):t==="smile"?(s.moveTo(212,a-10),s.quadraticCurveTo(256,a+42,300,a-10),s.closePath(),s.fill()):t==="sad"||t==="angry"?(s.moveTo(228,a+8),s.quadraticCurveTo(256,a-10,284,a+8),s.stroke()):(s.moveTo(226,a-2),s.quadraticCurveTo(256,a+14,286,a-2),s.stroke()),i.lips&&(s.strokeStyle="rgba(200,70,70,.6)",s.lineWidth=6,s.beginPath(),s.moveTo(236,a+16),s.quadraticCurveTo(256,a+24,276,a+16),s.stroke())),s.strokeStyle="rgba(150,70,50,.55)",s.lineWidth=6,s.beginPath(),s.moveTo(246,350),s.quadraticCurveTo(256,358,266,350),s.stroke();let o=new _s(n);return o.colorSpace=tn,o.anisotropy=4,o.generateMipmaps=!0,o}var Na=(i=.3)=>t=>{let e=Math.max(0,-t.y);t.x*=1-i*e**1.5,t.z>0?(t.z*=.92,t.z+=.1*e*e):t.z*=1.04;let n=Math.exp(-((Math.abs(t.x)-.55)**2+(t.y+.38)**2+(t.z-.55)**2)*9)*.06;return t.x+=Math.sign(t.x)*n,t.z+=n,t};function Es(i,t){let e=t.r||.25,n=Na(t.jaw),s=tt(e,.96,1.04,.98,n,36,28);i.add("head",s,t.skin,"skin",t.skin2||t.skin),i.add("head",tt(e*.085,1,.9,1.1),t.nose||t.skin2||t.skin,"skin");let r=i.parts.get("head|skin");F(r[r.length-1],0,-e*.3,e*.97),i.sym("head",F(tt(e*.17,.5,1,.8),e*.93,-e*.12,-e*.02,0,.3,0),t.skin,"skin"),i.add("head",F(lt([[-.12,.075],[.02,.065]]),0,-e*.9,-.02),t.skin2||t.skin,"skin");let a=tt(e,.96,1.04,.98,Na(t.jaw),72,56),o=a.attributes.position,l=a.attributes.normal,c=a.index.array,u=[],d=new Float32Array(o.count*2);for(let h=0;h<o.count;h++)d[h*2]=.5+o.getX(h)/(2*e),d[h*2+1]=.5+o.getY(h)/(2.08*e),o.setXYZ(h,o.getX(h)+l.getX(h)*.0022,o.getY(h)+l.getY(h)*.0022,o.getZ(h)+l.getZ(h)*.0022);for(let h=0;h<c.length;h+=3)o.getZ(c[h])>e*.12&&o.getZ(c[h+1])>e*.12&&o.getZ(c[h+2])>e*.12&&u.push(c[h],c[h+1],c[h+2]);a.setAttribute("uv",new Ee(d,2)),a.setIndex(u),i.tex={};for(let h of["open","blink","talk","smile","angry","sad"])i.tex[h]=c1(t.face,h);i.faceMat=new _n({map:i.tex.open,transparent:!0,roughness:.45,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),i.face=new Zt(a,i.faceMat),i.face.renderOrder=2,i.j.head.add(i.face)}function Ts(i={}){let t=new nn,e=i.leg||.27,n=e*2+.08,s=i.tor||.4,r=i.sh||.165;t.hipY=n,t.kind="human",t.h=n+s+.55,t.joint("hips",null,0,n,0),t.joint("coat","hips",0,0,0),t.joint("chest","hips",0,.1,0),t.joint("neck","chest",0,s-.08,0),t.joint("head","neck",0,(i.r||.25)*.92+.03,.015),t.joint("hairB","head",0,0,0),t.joint("scarf","chest",0,s-.1,-.08);for(let[a,o]of[["L",1],["R",-1]])t.joint("arm"+a,"chest",o*r,s-.14,0),t.joint("fore"+a,"arm"+a,0,-.19,0),t.joint("hand"+a,"fore"+a,0,-.17,0),t.joint("leg"+a,"hips",o*.085,-.02,0),t.joint("shin"+a,"leg"+a,0,-e,0),t.joint("foot"+a,"shin"+a,0,-e+.02,0);return t.joint("weapon","handR",0,-.05,.02),t}var or=(i,t,e,n,s=1,r="cloth")=>{i.both("arm",lt([[.045,.02],[.03,.062*s],[-.06,.062*s],[-.2,.05*s]]),t,"cloth",e),i.both("fore",lt([[.02,.05*s],[-.06,.055*s],[-.15,.066*s],[-.165,.05*s]]),t,"cloth",e),bu(i,n,r)},bu=(i,t,e="cloth",n=1)=>{i.both("hand",F(tt(.058*n,.8,1.05,1),0,-.045,0),t,e),i.both("hand",ut([[0,-.02,.03*n],[-.01,-.05,.065*n],[-.015,-.085,.062*n]],[.024*n,.022*n,.014*n],{seg:8}),t,e);for(let s=0;s<4;s++)i.both("hand",ut([[0,-.07,-.034+s*.021],[-.006,-.105,-.036+s*.022],[-.022,-.128,-.034+s*.02]],[.02*n,.018*n,.012*n],{seg:7}),t,e)},As=(i,t,e,n,s=.27,r=1,a=.16)=>{i.both("leg",lt([[.04,.09*r],[-.1,.085*r],[-s,.062*r]]),t,"cloth"),i.both("shin",lt([[.02,.06*r],[-.06,.06*r],[-s+.06,.05*r]]),t,"cloth"),i.both("shin",lt([[-s+a,.078*r],[-s+a-.03,.074*r],[-s+.03,.058*r]],{cap:!1}),e,"cloth",n),i.both("shin",F(he(.078*r,.013),0,-s+a,0),n,"cloth"),i.both("foot",F(tt(.1,.72,.62,1.35,o=>(o.y<-.55&&(o.y=-.55),o)),0,-.02,.035),e,"cloth",n),i.both("foot",F(Je(.135,.03,.255),0,-.068,.035),"#1d1411","cloth")},Su=(i,t,e,n="#e8b04a",s=.013)=>e.forEach(r=>i.add(t,F(tt(s,1,1,.6,null,10,8),...r),n,"metal")),Rs=(i,t,e,n,s)=>e.forEach(([r,a,o,l,c=.5])=>i.add(t,ut([r,a,o],[l,l*.85,.002],{flat:c,seg:8,n:9}),n,"hair",s));function yc(){let i=Ts(),t="#b5482a",e="#6e2418",n="#2c4470",s="#172544";As(i,"#57483f","#7a4526","#432414",.27,1,.19),i.add("hips",lt([[-.06,.12,.1],[.02,.135,.105],[.12,.125,.1]]),"#57483f"),i.add("chest",lt([[-.02,.125,.1],[.08,.135,.108],[.2,.15,.112],[.29,.13,.1],[.335,.07,.07]]),n,"cloth",s),i.add("chest",lt([[-.01,.1285,.108],[.1,.139,.117],[.22,.14,.118],[.3,.1,.1]],{a0:-.5,a1:.5,seg:8}),"#e9dcc0","cloth","#c9b48c"),i.add("coat",lt([[.1,.134,.112],[0,.165,.15],[-.16,.205,.2],[-.33,.25,.245]],{a0:.42,a1:2*Pe-.42,seg:30,wave:[.05,7]}),n,"cloth",s),i.add("coat",lt([[-.3,.247,.242],[-.338,.258,.253]],{a0:.42,a1:2*Pe-.42,seg:30,waveC:[.05,7]}),"#d89a3c","metal"),i.sym("chest",ke([[0,0],[.07,.03],[.085,.14],[.02,.16]],.014),s,"cloth");{let a=i.parts.get("chest|cloth");F(a[a.length-1],.06,.13,.112,0,.35,0),F(a[a.length-2],-.06,.13,.112,0,-.35,0)}i.add("hips",F(he(.142,.02,24,1.2),0,.075,0,0,0,0,[1,1,.82]),"#5b3018"),i.add("hips",F(Je(.06,.05,.02),0,.075,.12),"#e8b04a","metal"),i.add("hips",F(Je(.08,.09,.05),.13,.02,.06,0,.9,0),"#6b3a1d"),Su(i,"chest",[[.095,.05,.098],[.1,.12,.1],[-.095,.05,.098],[-.1,.12,.1]]),or(i,n,s,"#8a5a30"),i.both("fore",F(he(.066,.013,18,1.4),0,-.14,0),"#d89a3c","metal"),i.both("arm",F(tt(.075,1.05,.6,1.05),0,.03,0),s);for(let[a,o,l]of[[.3,.098,.04],[.335,.09,.036]])i.add("chest",F(he(o,l,22,1),0,a,0,.12,0,0),"#e2a52c","cloth","#b86f1c");i.add("scarf",ut([[0,.02,0],[.03,-.06,-.07],[0,-.2,-.12],[.05,-.36,-.13]],[.035,.05,.06,.065],{flat:.22,seg:10,up:[0,0,1]}),"#e2a52c","cloth","#b86f1c");for(let a=0;a<4;a++)i.add("scarf",ut([[.005+a*.03,-.35,-.13],[0+a*.034,-.41,-.135]],.008,{seg:5}),"#b86f1c");Es(i,{skin:"#f3c49c",skin2:"#dd9c74",nose:"#e8a37e",face:{iris1:"#1f6b4a",iris2:"#7fd08a",brow:e,freckles:!0}}),i.add("head",tt(.262,.98,1,1.02,a=>(a.z>.25&&a.y<.42&&(a.z*=.6,a.y=Math.max(a.y,.25),a.x*=.9),a.y<-.35&&(a.y=-.35+(a.y+.35)*.25),a)),t,"hair",e);{let a=i.parts.get("head|hair");F(a[a.length-1],0,.02,-.02)}Rs(i,"head",[[[.03,.2,.2],[.1,.13,.28],[.13,.04,.265],.055],[[-.06,.2,.19],[-.02,.14,.285],[.04,.075,.275],.055],[[-.1,.19,.17],[-.15,.1,.25],[-.175,0,.215],.055],[[.15,.15,.13],[.23,.08,.14],[.245,-.03,.12],.05],[[-.18,.12,.1],[-.245,.05,.1],[-.25,-.06,.09],.05],[[.2,.08,0],[.27,0,0],[.285,-.1,.01],.06],[[-.2,.08,-.02],[-.27,0,-.02],[-.29,-.1,-.03],.06],[[.12,-.02,-.2],[.17,-.1,-.24],[.19,-.18,-.22],.07],[[-.12,-.02,-.2],[-.17,-.1,-.24],[-.2,-.19,-.22],.07],[[0,0,-.24],[.02,-.1,-.28],[.03,-.2,-.25],.075],[[.07,-.04,-.22],[.09,-.14,-.25],[.08,-.22,-.21],.06],[[-.06,-.04,-.22],[-.09,-.14,-.25],[-.1,-.23,-.2],.06]],t,e),i.add("head",F(lt([[0,.262,.27],[.05,.315,.325],[.1,.325,.34],[.155,.26,.28],[.185,.12,.13],[.19,.02]],{seg:32,wave:[.018,8]}),-.015,.115,-.02,-.16,0,.1),"#7d4a35","cloth","#4a2820"),i.add("head",F(he(.262,.022,30),-.01,.125,-.015,-.16,0,.1),"#4a2820"),i.add("head",F(tt(.2,1.02,.1,.75,a=>(a.z<0&&(a.z*=.1),a.y-=.55*a.z*a.z,a)),0,.15,.2,.18,0,.05),"#5d3426"),i.add("head",F(tt(.026),-.02,.315,-.045),"#e8b04a","metal");let r="weapon";i.add(r,ut([[0,-.55,0],[0,1.05,0]],.017,{seg:8}),"#8a5a30");for(let a of[-.5,.12,.55,.98])i.add(r,F(he(.02,.009,12,2),0,a,0),"#e8b04a","metal");return i.add(r,ut([[0,1.02,0],[0,1.2,0],[0,1.28,.07],[0,1.22,.16],[0,1.13,.15]],[.02,.018,.016,.014,.006],{seg:7}),"#e8b04a","metal"),i.add(r,lt([[1.03,.03],[1.1,.045],[1.12,.012],[1.36,.004]],{seg:10}),"#c9d2da","metal"),i.add(r,F(lt([[0,.012],[.01,.05],[.03,.05]],{seg:6}),0,.95,.15),"#e8b04a","metal"),i.add(r,F(lt([[.12,.06],[.15,.03],[.18,.008]],{seg:6}),0,.95,.15),"#e8b04a","metal"),i.flame=new Se,i.flame.position.set(0,1.03,.15),i.j.weapon.add(i.flame),i.build()}function h1(){let i=Ts({tor:.39,sh:.15}),t="#37264f",e="#1c1230",n="#a8694a",s="#874a34";As(i,"#d9c39a","#6b3524","#3c1c16",.27,1,.22),i.both("leg",F(tt(.11,.95,1.1,1),.005,-.12,0),"#d9c39a","cloth","#b1935f"),i.add("hips",lt([[-.07,.125,.11],[.02,.14,.115],[.1,.105,.088]]),"#d9c39a","cloth","#b1935f"),i.add("chest",lt([[-.02,.1,.085],[.08,.105,.09],[.18,.128,.112],[.27,.118,.095],[.32,.06,.06]]),"#f3e6cd","cloth","#d8bf95"),i.add("chest",lt([[-.06,.115,.098],[.06,.109,.096],[.17,.131,.12],[.2,.125,.112]],{seg:24,cap:!1}),"#b3312f","cloth","#6e1a22");for(let a=0;a<4;a++)i.add("chest",ut([[-.03,-.02+a*.05,.1+a*.006],[.03,0+a*.05,.1+a*.006]],.005,{seg:5}),"#e8b04a","metal");i.sym("chest",ut([[.07,.18,.105],[.085,.29,.075],[.07,.31,-.04],[.06,.15,-.1]],.014,{seg:7,flat:.6}),"#6b3524"),i.add("hips",F(he(.135,.02,24,1.3),0,.07,0,0,0,.12,[1,1,.85]),"#6b3524"),i.add("hips",F(Je(.055,.05,.02),.03,.075,.12),"#e8b04a","metal"),i.add("hips",F(Je(.09,.1,.06),-.15,.02,.02,0,0,.1),"#8a4a2a"),i.add("hips",F(Je(.07,.08,.05),.15,.03,-.02),"#8a4a2a"),or(i,"#f3e6cd","#d8bf95","#5d2f20"),i.both("arm",F(tt(.085,1,.95,1),.005,-.03,0),"#f3e6cd","cloth","#d8bf95"),i.both("fore",lt([[-.04,.068],[-.06,.07],[-.16,.056]],{cap:!1}),"#5d2f20"),i.add("chest",F(he(.075,.028,20),0,.315,.005,.1,0,0),"#2f6fa0","cloth","#1c4368"),i.add("chest",ut([[.03,.31,.07],[.06,.24,.13],[.05,.17,.145]],[.02,.03,.03],{flat:.3}),"#2f6fa0"),i.add("chest",F(Je(.2,.22,.12),0,.15,-.16),"#8a4a2a","cloth","#57291a"),i.sym("chest",F(lt([[-.1,.03],[-.09,.038],[.09,.038],[.1,.03]]),.115,.15,-.17),"#e8b04a","metal"),i.add("chest",ut([[0,.26,-.16],[0,.42,-.2]],.012,{seg:6}),"#e8b04a","metal"),i.joint("prop","chest",0,.42,-.2);for(let a=0;a<3;a++)i.add("prop",F(tt(.13,1,.07,.3),Math.cos(a*2.094)*.13,0,Math.sin(a*2.094)*.13,.25,-a*2.094,0),"#b8c4cc","metal");i.add("prop",tt(.025),"#e8b04a","metal"),Es(i,{skin:n,skin2:s,jaw:.34,face:{iris1:"#6a3410",iris2:"#f0a83c",brow:e,lash:"#150b12",lashes:!0,lips:!0,bw:12,blush:"rgba(225,80,60,.4)"}}),i.add("head",tt(.268,1,1,1.04,a=>(a.z>.22&&a.y<.5&&(a.z*=.55,a.y=Math.max(a.y,.3),a.x*=.9),a.y<-.5&&(a.y=-.5+(a.y+.5)*.2),a)),t,"hair",e);{let a=i.parts.get("head|hair");F(a[a.length-1],0,.025,-.025)}Rs(i,"head",[[[-.02,.23,.18],[.1,.17,.27],[.19,.05,.22],.07],[[-.04,.23,.18],[-.12,.16,.26],[-.2,.06,.2],.065],[[.17,.12,.1],[.265,-.02,.12],[.2,-.2,.16],.075],[[-.17,.12,.1],[-.265,-.02,.12],[-.2,-.2,.16],.075],[[.2,.05,-.04],[.28,-.1,-.02],[.21,-.25,.05],.08],[[-.2,.05,-.04],[-.28,-.1,-.02],[-.21,-.25,.05],.08],[[.12,0,-.2],[.18,-.15,-.2],[.13,-.27,-.12],.09],[[-.12,0,-.2],[-.18,-.15,-.2],[-.13,-.27,-.12],.09],[[0,0,-.24],[0,-.17,-.24],[0,-.28,-.15],.09]],t,e),i.add("head",F(he(.27,.018,32,1.5),0,.13,-.02,-.12,0,0),"#6b3524"),i.sym("head",F(lt([[0,.075],[.035,.07],[.045,.058]],{seg:20}),.083,.165,.215,Pe/2-.45,0,-.25),"#e8b04a","metal"),i.sym("head",F(tt(.06,1,1,.4),.088,.185,.252,-.45,.25,0),"#58c4d8","gloss"),i.add("head",ut([[-.03,.18,.245],[.03,.18,.245]],.012),"#e8b04a","metal"),i.sym("head",F(tt(.024),.245,-.1,.02),"#e8b04a","metal");let r="weapon";return i.add(r,ut([[0,-.2,0],[0,.62,0]],.022,{flat:.6}),"#8d9aa5","metal"),i.add(r,ut([[0,-.14,0],[0,.1,0]],.03),"#b3312f"),i.add(r,F(ke([[-.05,-.06],[.05,-.06],[.12,.03],[.12,.16],[.055,.2],[.045,.08],[-.045,.08],[-.055,.2],[-.12,.16],[-.12,.03]],.05),0,.66,0,0,Pe/2,0),"#aeb9c2","metal"),i.add(r,F(tt(.035,1,1,1),0,.64,0),"#e8b04a","metal"),i.build()}function u1(){let i=Ts({leg:.15,tor:.27,sh:.125,r:.235}),t="#33254a",e="#150f22",n="#8b8fc4",s="#5f5f99",r="#e0632c";i.h=1.42,As(i,"#241b2c","#7a3524","#3f1a14",.15,.95,.08),i.add("coat",lt([[.1,.13,.12],[0,.18,.17],[-.13,.235,.22],[-.22,.26,.245]],{seg:36,wave:[.05,8]}),t,"cloth",e),i.add("coat",lt([[-.19,.259,.244],[-.228,.27,.255]],{seg:36,waveC:[.05,8],cap:!1}),r,"cloth"),i.add("chest",lt([[-.04,.14,.125],[.08,.15,.13],[.16,.125,.1],[.2,.06,.06]]),t,"cloth",e);for(let l=0;l<3;l++)i.add("chest",F(tt(.021,1,1,.6,null,10,8),0,-.02+l*.065,.13),"#f0c060","metal");for(let l=0;l<11;l++){let c=l*2.4;i.add("coat",F(ke([[0,.02],[.006,.006],[.02,0],[.006,-.006],[0,-.02],[-.006,-.006],[-.02,0],[-.006,.006]],.004),Math.sin(c)*(.205+l%3*.022),-.05-l%3*.05,Math.cos(c)*(.195+l%3*.022),-.4,c,0),"#f3d795","metal")}i.both("arm",lt([[.04,.02],[.02,.06],[-.1,.065],[-.2,.07]]),t,"cloth",e),i.both("fore",lt([[.02,.06],[-.08,.085],[-.19,.115],[-.195,.09]]),t,"cloth",e),i.both("fore",F(he(.113,.014,22),0,-.185,0),r,"cloth"),bu(i,"#efe2c8","cloth",.8),i.add("chest",lt([[.12,.15,.14],[.2,.2,.185],[.27,.225,.2],[.3,.215,.19]],{seg:30,a0:.5,a1:2*Pe-.5,wave:[.03,9]}),"#a8322c","cloth","#5c1720"),i.add("scarf",ut([[0,-.03,-.06],[-.05,-.14,-.12],[-.02,-.28,-.15]],[.05,.06,.05],{flat:.25,up:[0,0,1]}),"#a8322c","cloth","#5c1720"),Es(i,{r:.235,skin:n,skin2:s,jaw:.16,nose:"#a3a5d6",face:{iris1:"#a8431a",iris2:"#ffcf6a",brow:"#4a4470",lash:"#241d3c",eh:70,ew:50,gap:86,ey:276,blush:"rgba(255,120,80,.45)"}}),i.add("head",tt(.246,1,.98,1.02,l=>(l.z>.2&&l.y<.45&&(l.z*=.55,l.y=Math.max(l.y,.28),l.x*=.9),l.y<-.3&&(l.y=-.3+(l.y+.3)*.2),l)),"#e9e6f2","hair","#b3add0"),Rs(i,"head",[[[.02,.19,.17],[.1,.13,.26],[.19,.05,.2],.055],[[-.02,.19,.17],[-.09,.14,.26],[-.15,.07,.23],.05],[[.16,.1,.08],[.26,.04,.08],[.35,.08,.04],.06],[[-.16,.1,.08],[-.26,.04,.08],[-.35,.08,.04],.06],[[.17,0,-.02],[.27,-.07,-.02],[.36,-.05,-.06],.065],[[-.17,0,-.02],[-.27,-.07,-.02],[-.36,-.05,-.06],.065],[[.1,0,-.18],[.16,-.1,-.27],[.22,-.1,-.36],.07],[[-.1,0,-.18],[-.16,-.1,-.27],[-.22,-.1,-.36],.07],[[0,-.02,-.2],[0,-.13,-.29],[.02,-.14,-.39],.07]],"#f1eef8","#a9a3cc");let a=[lt([[0,.24],[.03,.262],[.06,.255],[.075,.2],[.17,.176],[.25,.162],[.262,.195],[.3,.2],[.312,.175]],{seg:26,wave:[.01,5]})];for(let l of a)i.add("head",F(l,.015,.135,-.03,-.14,0,-.13),"#c8683c","stone","#8a3e28");i.add("head",F(he(.2,.018,26),.035,.24,-.045,-.14,0,-.13),"#a8322c","cloth"),i.add("head",F(ke([[0,.05],[.013,.015],[.05,0],[.013,-.015],[0,-.05],[-.013,-.015],[-.05,0],[-.013,.015]],.012),.045,.285,.142,-.2,.1,-.13),"#f0c060","metal"),i.smoke=new Se,i.smoke.position.set(.06,.46,-.08),i.j.head.add(i.smoke);let o="weapon";return i.add(o,ut([[0,-.3,0],[.008,.3,0],[0,.78,0]],.022,{seg:7,flat:.9}),"#d8b27a","cloth","#9a6a3a"),i.add(o,F(tt(.055,.9,1.45,.9),0,.82,0),"#b3261f","cloth","#4a1014"),i.flame=new Se,i.flame.position.set(0,.9,0),i.j.weapon.add(i.flame),i.build()}function d1(){let i=new nn;i.kind="bateau",i.joint("hips",null,0,0,0);let t=18,e=7,n=[],s=(c,u,d)=>{let h=-1+2*c/t,f=(.62-d)*(1-Math.abs(h)**2.6)+.03,g=.62+.38*Math.abs(h)**3*(h>0?1.4:1),_=u/(e-1)*Pe;return[h*1.75,g-Math.sin(_)**.6*(g+.25-d),-Math.cos(_)*f]};for(let c of[0,.06]){let u=new Te,d=[],h=[];for(let f=0;f<=t;f++)for(let g=0;g<e;g++)d.push(...s(f,g,c));for(let f=0;f<t;f++)for(let g=0;g<e-1;g++){let _=f*e+g;h.push(_,_+e,_+e+1,_,_+e+1,_+1)}u.setAttribute("position",new ie(d,3)),u.setIndex(h),u.computeVertexNormals(),i.add("hips",u,c?"#9a6a3e":"#2f5f7c","cloth",c?"#5b3a20":"#1a3346")}for(let c of[0,e-1])i.add("hips",ut([...Array(10)].map((u,d)=>s(d*2,c,0)),.035,{seg:6,n:30}),"#d89a3c","cloth");i.add("hips",F(Je(2.5,.05,.95),0,.12,0),"#7a4f2c"),i.add("hips",F(Je(.22,.06,1),-.9,.42,0),"#8a5a30"),i.add("hips",ut([[.35,.1,0],[.35,2.9,0]],.045),"#6b4328"),i.add("hips",ut([[.42,.78,.02],[-1.25,.86,.02]],.032),"#6b4328");let r=new Te,a=[],o=[],l=10;for(let c=0;c<=l;c++)for(let u=0;u<=l;u++){let d=c/l,h=u/l,f=.88+h*1.9,g=.32-d*(1-h)*1.5;a.push(g,f-d*(1-h)*0,Math.sin(d*Pe*.9)*(1-h)*.3+.03)}for(let c=0;c<l;c++)for(let u=0;u<l;u++){let d=c*(l+1)+u;o.push(d,d+1,d+l+2,d,d+l+2,d+l+1)}return r.setAttribute("position",new ie(a,3)),r.setIndex(o),r.computeVertexNormals(),i.add("hips",r,"#f0dfb8","cloth","#d9a35c"),i.add("hips",F(lt([[0,.07],[.18,.11]],{seg:6}),1.55,1.2,0),"#ffd890","gloss"),i.add("hips",F(lt([[.18,.14],[.28,.02]],{seg:6}),1.55,1.2,0),"#2a3236","metal"),i.add("hips",ut([[1.6,.9,0],[1.72,1.35,0],[1.55,1.52,0]],.018),"#2a3236","metal"),i.add("hips",F(Je(.4,.3,.4),-.35,.3,.1),"#8a4a2a"),i.add("hips",F(tt(.17,1,1.1,1),-.45,.3,-.25),"#cdb88e"),i.build()}function f1(){let i=new nn,t="#8d97a6",e="#596274",n="stone";i.kind="beast",i.h=1.12,i.hipY=.34,i.joint("hips",null,0,.34,0),i.joint("chest","hips",0,.08,0),i.joint("neck","chest",0,.26,.04),i.joint("head","neck",0,.17,.05);for(let[r,a]of[["L",1],["R",-1]])i.joint("arm"+r,"chest",a*.2,.2,.02),i.joint("fore"+r,"arm"+r,0,-.15,0),i.joint("hand"+r,"fore"+r,0,-.13,0),i.joint("leg"+r,"hips",a*.13,-.05,0),i.joint("shin"+r,"leg"+r,0,-.13,.03),i.joint("foot"+r,"shin"+r,0,-.12,0),i.joint("wing"+r,"chest",a*.1,.2,-.14);i.joint("tail","hips",0,0,-.17),i.joint("weapon","handR",0,0,0),i.joint("coat","hips"),i.joint("scarf","chest"),i.add("hips",F(tt(.23,1,.9,.95),0,.02,0),t,n,e),i.add("chest",F(tt(.22,1.02,1.02,.9),0,.1,0),t,n,e),i.add("hips",F(tt(.2,.88,1.05,.6),0,.05,.115),"#b3b7b4",n,t);for(let r=0;r<4;r++)i.add("hips",ut([[-.13,-.06+r*.06,.195-Math.abs(r-1.6)*.012],[0,-.075+r*.06,.24-Math.abs(r-1.5)*.014],[.13,-.06+r*.06,.195-Math.abs(r-1.6)*.012]],.007,{seg:5}),e,n);i.both("arm",lt([[.05,.04],[.02,.085],[-.08,.07],[-.16,.055]]),t,n,e),i.both("fore",lt([[.03,.056],[-.06,.07],[-.13,.062]]),t,n,e),i.both("hand",F(tt(.075,.95,.9,1.05),0,-.04,.01),t,n);for(let r=0;r<3;r++)i.both("hand",ut([[-.035+r*.035,-.08,.04],[-.04+r*.04,-.12,.07],[-.04+r*.04,-.155,.065]],[.028,.02,.003],{seg:7}),"#d8d0b8",n);i.both("leg",F(tt(.12,.95,1.1,1.1),0,-.04,.02),t,n,e),i.both("shin",lt([[.03,.07],[-.1,.055]]),t,n,e),i.both("foot",F(tt(.095,1,.55,1.35),0,0,.04),t,n,e);for(let r=0;r<3;r++)i.both("foot",ut([[-.05+r*.05,.01,.13],[-.055+r*.055,0,.18],[-.055+r*.055,-.03,.205]],[.028,.022,.003],{seg:7}),"#d8d0b8",n);i.add("head",tt(.26,1.12,.92,.95,r=>(r.z>.2&&r.y<.05&&(r.z+=.18*(1-Math.abs(r.x))*Math.min(1,-r.y+.25)),r)),t,n,e),i.add("head",F(tt(.15,1.35,.62,.8),0,-.1,.18),"#9ea6b0",n,e),i.sym("head",F(tt(.045,1,.8,1),.05,-.045,.3),e,n),i.add("head",ut([[-.17,-.1,.22],[-.08,-.135,.305],[0,-.125,.32],[.08,-.135,.305],[.17,-.1,.22]],.01,{seg:6}),"#2b303c",n),i.sym("head",F(lt([[-.07,.0015],[0,.022]],{seg:8}),.105,-.1,.285,2.9,0,0),"#efe6cf",n),i.sym("head",ut([[.13,.16,0],[.24,.29,0],[.25,.42,.05],[.2,.5,.1]],[.065,.055,.038,.003],{seg:10}),"#6b5f58",n,"#3f3a3c");for(let r=0;r<4;r++)i.sym("head",F(he(.056-r*.008,.008,14),.165+r*.028,.2+r*.055,.002+r*.006,.1,0,-.75+r*.13),"#3f3a3c",n);i.sym("head",ut([[.22,.04,-.02],[.4,.1,-.05],[.5,.02,-.08]],[.07,.06,.003],{flat:.3,up:[0,0,1]}),t,n,e),i.sym("head",F(tt(.09,1.1,.38,.8),.105,.105,.19,0,0,.28),e,n),i.eyeM=new Ye({color:new Ft(1.6,.85,.16)}),i.pupM=new Ye({color:"#1a0d06"});for(let r of[-1,1]){let a=new Zt(tt(.058,1,1,.6),i.eyeM),o=new Zt(tt(.022,.7,1.5,.5),i.pupM);a.position.set(r*.105,.035,.218),a.rotation.y=r*.3,o.position.set(0,0,.03),a.add(o),i.j.head.add(a),(i.eyes||=[]).push(a)}for(let r=0;r<26;r++){let a=r*2.4,o=Math.sqrt(r/26);i.add("head",F(tt(.03+r%3*.012,1,.5,1,null,8,6),Math.cos(a)*o*.16,.225-o*o*.05,Math.sin(a)*o*.13-.02),r%4?"#6d8f3c":"#93b04a","cloth")}for(let r=0;r<12;r++)i.sym("chest",F(tt(.026+r%3*.01,1,.5,1,null,8,6),.13+r%4*.025,.255-r%4*.02,-.06+(r/4|0)*.045),r%3?"#6d8f3c":"#93b04a","cloth");i.add("head",ut([[.03,.23,0],[.05,.3,0],[.07,.33,.01]],.006,{seg:5}),"#6d8f3c"),i.add("head",F(tt(.03,1,.5,1),.07,.335,.01),"#f2e7d0");let s=[[0,0],[.1,.2],[.3,.28],[.42,.16],[.33,.1],[.3,-.02],[.2,0],[.14,-.1],[.06,-.05]];i.add("wingL",ke(s,.02),e,n,"#454d5e");{let r=ke(s.map(([a,o])=>[-a,o]).reverse(),.02);i.add("wingR",r,e,n,"#454d5e")}for(let r of[[.42,.16],[.3,-.02],[.14,-.1]])i.add("wingL",ut([[0,0,.01],[.11,.21,.015],[r[0],r[1],.015]],[.02,.018,.006],{seg:6}),t,n),i.add("wingR",ut([[0,0,.01],[-.11,.21,.015],[-r[0],r[1],.015]],[.02,.018,.006],{seg:6}),t,n);return i.add("tail",ut([[0,0,0],[.04,-.12,-.14],[.02,-.14,-.32],[-.06,-.02,-.4],[-.05,.1,-.38]],[.07,.055,.04,.026,.015]),t,n,e),i.add("tail",F(ke([[0,-.05],[.07,.02],[0,.13],[-.07,.02]],.025),-.05,.12,-.38),e,n),i.build()}function p1(){let i=Ts({leg:.2,tor:.38,sh:.16}),t="#6b4a7d",e="#3c2650";As(i,"#4a3a3a","#3c2620","#241510",.2,1,.1),i.add("coat",lt([[.12,.15,.13],[0,.19,.175],[-.18,.25,.235],[-.38,.3,.285]],{seg:36,wave:[.035,11]}),"#34566b","cloth","#1d3345"),i.add("coat",F(lt([[.1,.16,.145],[-.05,.215,.205],[-.3,.28,.28]],{a0:-.6,a1:.6,seg:10}),0,0,.022),"#efe2c6","cloth","#cdb88e"),i.add("chest",lt([[-.02,.155,.135],[.1,.165,.145],[.2,.155,.13],[.29,.12,.1],[.32,.06,.06]]),"#34566b"),i.add("chest",lt([[.34,.08,.08],[.27,.17,.15],[.14,.215,.19],[0,.235,.2]],{seg:34,wave:[.05,9],cap:!1}),t,"cloth",e);for(let n=0;n<20;n++){let s=n/20*2*Pe;i.add("chest",ut([[Math.sin(s)*.232,0,Math.cos(s)*.2],[Math.sin(s)*.245,-.05,Math.cos(s)*.212]],.007,{seg:5}),"#d8a24a")}or(i,"#34566b","#1d3345","#edc3a0",1,"skin"),i.add("chest",F(tt(.034,1,1,.5),0,.24,.165),"#e8b04a","metal"),i.add("chest",F(tt(.02,1,1,.5),0,.24,.18),"#d8443c","gloss"),Es(i,{r:.245,skin:"#f0c6a4",skin2:"#d59a7a",jaw:.2,face:{iris1:"#274b66",iris2:"#7fb4d0",brow:"#d9d6d2",wrinkles:!0,eh:46,ew:40,lash:"#5a4038"}}),i.add("head",tt(.262,1.02,1,1.03,n=>(n.z>.25&&n.y<.5&&(n.z*=.55,n.y=Math.max(n.y,.3),n.x*=.92),n.y<-.4&&(n.y=-.4+(n.y+.4)*.2),n)),"#ece8e2","hair","#b9b3b2");{let n=i.parts.get("head|hair");F(n[n.length-1],0,.02,-.02)}return i.add("head",F(tt(.14,1.1,.95,1.05),0,.28,-.08),"#f4f1ec","hair","#c6c0be"),i.add("head",F(he(.1,.022,20),0,.2,-.06,-.2,0,0),"#8b5a94"),Rs(i,"head",[[[0,.23,.18],[.12,.18,.25],[.22,.02,.16],.06],[[0,.23,.18],[-.12,.18,.25],[-.22,.02,.16],.06]],"#f4f1ec","#c6c0be"),i.add("head",ut([[-.2,.34,-.06],[.2,.24,-.1]],.009,{seg:6}),"#e8b04a","metal"),i.add("head",F(ke([[0,-.03],[.02,0],[0,.06],[-.02,0]],.008),-.22,.35,-.06,0,0,1.3),"#e8b04a","metal"),i.add("head",ut([[.14,.4,-.05],[-.1,.18,-.12]],.009,{seg:6}),"#e8b04a","metal"),i.sym("head",F(new ys(.056,.007,8,24).deleteAttribute("uv"),.085,-.025,.243,0,.28,0),"#e8b04a","metal"),i.add("head",ut([[-.032,-.02,.257],[0,-.012,.264],[.032,-.02,.257]],.006,{seg:5}),"#e8b04a","metal"),i.add("weapon",ut([[0,-.5,0],[0,.06,0],[0,.14,.05],[0,.1,.12]],.017),"#5b3018"),i.add("weapon",F(tt(.028),0,.1,.12),"#e8b04a","metal"),i.old=!0,i.build()}function Fa(i){let t=Ts({leg:i.leg||.27,tor:i.tor||.4,sh:i.sh||.165,r:i.r||.24}),e=i.fat||1;if(As(t,i.pants,i.boots||"#3c2620","#1f1310",i.leg||.27,i.lw||1,i.hi||.1),t.add("hips",lt([[-.06,.12*e,.1*e],[.02,.135*e,.11*e],[.12,.13*e,.105*e]]),i.pants),t.add("chest",lt([[-.02,.13*e,.11*e],[.1,.14*e,.125*e],[.22,.145,.112*Math.sqrt(e)],[.3,.12,.09],[.34,.06,.06]]),i.top,"cloth",i.top2),i.coat&&(t.add("coat",lt([[.12,.14*e,.12*e],[0,.17*e,.155*e],[-.2,.205*e,.2*e],[-.38,.23*e,.235*e]],{a0:.35,a1:2*Pe-.35,seg:28,wave:[.04,7]}),i.coat,"cloth",i.coat2),t.add("chest",lt([[0,.145*e,.13*e],[.12,.155*e,.135*e],[.24,.16,.122],[.31,.13,.1],[.335,.09,.08]],{a0:.45,a1:2*Pe-.45,seg:26}),i.coat,"cloth",i.coat2)),i.apron&&t.add("coat",F(lt([[.2,.13*e,.13*e],[.05,.15*e,.145*e],[-.3,.18*e,.19*e]],{a0:-.9,a1:.9,seg:12}),0,0,.006),i.apron,"cloth"),or(t,i.coat||i.sleeve||i.top,i.coat2||i.top2,i.glove||i.skin,i.aw||1,i.glove?"cloth":"skin"),Es(t,{r:i.r||.24,skin:i.skin,skin2:i.skin2,jaw:i.jaw,nose:i.nose,face:{iris1:"#3a2a20",iris2:"#9a7650",brow:i.hair,eh:48,ew:38,...i.face}}),!i.bald){t.add("head",tt(.252,1.02,1,1.04,s=>(s.z>.2&&s.y<.5&&(s.z*=.5,s.y=Math.max(s.y,.32),s.x*=.92),s.y<-.4&&(s.y=-.4+(s.y+.4)*.2),s)),i.hair,"hair",i.hair2);let n=t.parts.get("head|hair");F(n[n.length-1],0,.02,-.02)}return i.mous&&t.sym("head",ut([[0,-.095,.25],[.06,-.1,.25],[.12,-.085,.22],[.16,-.04,.19]],[.022,.024,.014,.003],{flat:.7}),i.mous,"hair"),i.extra?.(t),t.build()}var m1=()=>Fa({leg:.31,tor:.44,pants:"#4a4038",top:"#e6d9bd",top2:"#bba77c",coat:"#3c6b52",coat2:"#1c3b30",skin:"#efc3a0",skin2:"#d19474",hair:"#5a4638",hair2:"#33261f",mous:"#4a382c",jaw:.36,extra:i=>{i.add("head",F(tt(.27,1.1,.34,1.05,t=>(t.x+=t.y*.3,t)),.03,.17,-.02,-.15,0,-.15),"#8c2f38","cloth","#561a24"),i.add("head",F(ut([[0,0,0],[.01,.05,0]],.01),.05,.255,-.04),"#561a24"),i.add("chest",F(he(.075,.026),0,.32,0),"#c98f2c"),i.add("foreL",F(Je(.15,.2,.05),.02,-.13,.07),"#7a3026"),i.add("foreL",F(Je(.135,.185,.04),.02,-.13,.078),"#eadcb8")}}),g1=()=>Fa({leg:.22,fat:1.35,lw:1.15,aw:1.2,r:.25,pants:"#3a4a5c",boots:"#6a7a3c",hi:.17,top:"#f0ead8",top2:"#cfc6ac",coat:"#e0a92e",coat2:"#a86c18",skin:"#e0a47e",skin2:"#c07a58",nose:"#d8705a",hair:"#c9c4bc",hair2:"#8d8780",jaw:.12,extra:i=>{for(let t=0;t<5;t++)i.add("chest",lt([[0+t*.05,.176+t*.003,.152+t*.003],[.022+t*.05,.177+t*.003,.153+t*.003]],{a0:-.5,a1:.5,seg:8}),"#31507a");i.add("head",F(lt([[0,.4,.42],[.02,.3,.31],[.05,.26,.27],[.15,.24,.25],[.21,.15,.16],[.23,.02]],{seg:28}),0,.1,-.02,-.1,0,0),"#e0a92e","cloth","#a86c18");for(let t=0;t<30;t++){let e=-1.5+t*.1034;i.add("head",ut([[Math.sin(e)*.2,-.13,Math.cos(e)*.2],[Math.sin(e)*.25,-.22,Math.cos(e)*.25-.01],[Math.sin(e)*.2,-.33-Math.cos(e)*.07,Math.cos(e)*.22]],[.04,.045,.004],{seg:6,n:6}),t%3?"#d6d1c9":"#b7b1a8","hair")}i.add("head",ut([[.05,-.12,.24],[.1,-.15,.33],[.11,-.13,.35]],.012),"#5b3018"),i.add("head",F(lt([[0,.022],[.05,.028]]),.112,-.135,.355),"#5b3018")}}),x1=()=>Fa({leg:.29,pants:"#25222a",top:"#f4efe4",top2:"#d6ccb8",sleeve:"#f4efe4",skin:"#c98e66",skin2:"#a56a48",hair:"#1f1a1e",hair2:"#0f0c10",mous:"#1f1a1e",apron:"#f0e8d6",jaw:.34,extra:i=>{i.add("chest",lt([[-.02,.136,.118],[.1,.146,.131],[.22,.15,.118],[.28,.132,.1]],{a0:.25,a1:2*Pe-.25,seg:24}),"#2b2a36"),i.sym("chest",F(ke([[0,0],[.05,.025],[.05,-.025]],.015),0,.31,.075),"#b3312f"),i.add("handL",F(lt([[0,.16],[.012,.17],[.02,.165]],{seg:24}),0,-.13,.06,0,0,0),"#c9d2da","metal")}}),_1=()=>{let i=Ts({leg:.17,tor:.3,sh:.12,r:.235});As(i,"#e9d9c0","#8c2f38","#561a24",.17,.85,.08),i.add("coat",lt([[.1,.1,.09],[0,.15,.14],[-.17,.22,.21]],{seg:30,wave:[.05,9]}),"#e8806a","cloth","#c14e4a"),i.add("chest",lt([[0,.1,.09],[.12,.11,.095],[.2,.09,.075],[.24,.05,.05]]),"#e8806a"),i.add("chest",F(he(.085,.03),0,.215,0),"#fff3dc"),or(i,"#fff3dc","#e2cfa8","#f3c9a8",.85,"skin"),Es(i,{r:.235,skin:"#f6cfae",skin2:"#e3a27e",jaw:.2,face:{iris1:"#2c4f8a",iris2:"#8cc0f0",brow:"#8a5a24",lashes:!0,eh:66,ew:48}}),i.add("head",tt(.25,1.02,1,1.04,t=>(t.z>.25&&t.y<.42&&(t.z*=.6,t.y=Math.max(t.y,.25),t.x*=.9),t.y<-.4&&(t.y=-.4+(t.y+.4)*.2),t)),"#e0a63c","hair","#a8681e");{let t=i.parts.get("head|hair");F(t[t.length-1],0,.02,-.02)}for(let t of[-1,1]){for(let e=0;e<4;e++)i.add("head",F(tt(.05-e*.004),t*(.25+e*.02),-.02-e*.075,-.04),"#e0a63c","hair","#a8681e");i.add("head",F(tt(.04,1.6,.7,.7),t*.25,.04,-.04),"#b3312f")}return Rs(i,"head",[[[0,.22,.17],[.09,.15,.25],[.17,.06,.2],.06],[[0,.22,.17],[-.09,.15,.25],[-.17,.06,.2],.06],[[0,.22,.18],[0,.15,.27],[.02,.08,.25],.05]],"#e0a63c","#a8681e"),i.build()};function v1(){let i=new nn,t="#2b2733",e="#151219",n="cloth";i.kind="cat",i.h=.62,i.hipY=.16,i.joint("hips",null,0,.16,0),i.joint("chest","hips",0,.06,.04),i.joint("neck","chest",0,.13,.04),i.joint("head","neck",0,.08,.03),i.joint("tail","hips",0,-.05,-.13),i.add("hips",F(tt(.14,1,.95,1),0,0,-.03),t,n,e),i.add("chest",F(tt(.11,.95,1.3,.9),0,.02,0),t,n,e),i.add("chest",F(tt(.07,.9,1.1,.6),0,.03,.065),"#efe6da"),i.sym("chest",ut([[.05,0,.06],[.055,-.12,.09],[.05,-.2,.1]],[.04,.032,.035]),t,n,e),i.sym("chest",F(tt(.04,1,.6,1.3),.05,-.205,.115),"#efe6da"),i.sym("hips",F(tt(.08,.7,1,1.1),.1,-.06,0),t,n),i.add("head",tt(.13,1.12,.92,.95),t,n,e),i.sym("head",F(lt([[0,.052,.025],[.1,.004]],{seg:10}),.085,.085,0,0,0,-.25),t,n),i.sym("head",F(tt(.035,1,.75,.8),.025,-.04,.115),"#efe6da"),i.add("head",F(tt(.014),0,-.018,.142),"#d87a74"),i.add("neck",F(he(.085,.014),0,0,.01,.2,0,0),"#b3312f"),i.add("neck",F(tt(.025),0,-.02,.1),"#e8b04a","metal");for(let s of[-1,1]){let r=new Zt(tt(.032,1,1.15,.6),new Ye({color:new Ft(1.3,1.1,.25)})),a=new Zt(tt(.016,.55,1.5,.5),new Ye({color:"#0c0808"}));r.position.set(s*.055,.015,.105),r.rotation.y=s*.4,a.position.z=.014,r.add(a),i.j.head.add(r),(i.eyes||=[]).push(r)}return i.add("tail",ut([[0,0,0],[0,-.04,-.13],[0,.06,-.22],[0,.25,-.2],[0,.36,-.14]],[.035,.034,.03,.026,.018]),t,n),i.flame=new Se,i.flame.position.set(0,.42,-.12),i.j.tail.add(i.flame),i.build()}var ki=(i,t,e)=>new Ye({color:new Ft(i,t,e)}),lr=(i,t,e,n,s,r,a,o=1)=>{let l=new Zt(tt(e,1,o,.7),a);return l.position.set(n,s,r),i.j[t].add(l),(i.eyes||=[]).push(l),l};function y1(){let i=new nn;i.kind="fly",i.h=1.1,i.hipY=.75,i.joint("hips",null,0,.75,0),i.joint("chest","hips"),i.joint("head","chest",0,.12,0),i.joint("wingL","chest",.16,.08,-.08),i.joint("wingR","chest",-.16,.08,-.08),i.joint("tail","hips",0,-.12,-.02),i.add("chest",tt(.23,1,.95,1),"#3b3346","soot","#17131f");for(let s=0;s<40;s++){let r=Math.acos(1-2*(s+.5)/40),a=s*2.4,o=[Math.sin(r)*Math.cos(a),Math.cos(r),Math.sin(r)*Math.sin(a)];o[2]>.65||i.add("chest",ut([[o[0]*.2,o[1]*.19,o[2]*.2],[o[0]*.29,o[1]*.27-.02,o[2]*.29],[o[0]*.33,o[1]*.3-.06,o[2]*.33]],[.035,.025,.002],{seg:6,n:5}),"#2a2433","soot")}i.add("head",lt([[0,.25],[.02,.255],[.08,.2],[.2,.13],[.33,.075],[.36,.03]],{seg:26}),"#e0a03a","metal","#7d4a18"),i.add("head",he(.252,.02,28),"#f2c56a","metal"),i.add("head",F(he(.13,.012,20),0,.2,0),"#8a3c2c","metal"),i.add("head",ut([[0,.35,0],[.02,.48,-.06],[0,.55,-.2],[-.04,.5,-.32]],[.018,.016,.014,.02]),"#e0a03a","metal"),i.add("head",F(he(.05,.012,16),-.05,.47,-.37,Pe/2,0,0),"#e0a03a","metal");let t=[[0,0],[.14,.17],[.36,.2],[.3,.08],[.33,-.06],[.2,-.05],[.1,-.12]];i.add("wingL",ke(t,.012),"#4a3f5c","soot"),i.add("wingR",ke(t.map(([s,r])=>[-s,r]).reverse(),.012),"#4a3f5c","soot");let e=ki(2.2,.45,.25);lr(i,"chest",.075,0,.035,.19,e,1.15),i.add("chest",F(tt(.1,1,1.1,.5),0,.035,.17),"#0d0a10","gloss");let n=new Zt(tt(.026,.5,1.6,.5),ki(.05,0,0));return n.position.set(0,0,.042),i.eyes[0].add(n),i.add("tail",ut([[0,0,0],[.03,-.14,-.05],[-.02,-.26,-.02],[.03,-.38,.02]],[.09,.06,.035,.003]),"#2a2433","soot"),i.build()}function M1(){let i=new nn;i.kind="quad",i.h=1.1,i.hipY=.36;let t="#ead9b4",e="#b79a66",n="gloss";i.joint("hips",null,0,.36,0),i.joint("chest","hips",0,.02,.2),i.joint("neck","chest",0,.08,.16),i.joint("head","neck",0,.04,.1),i.joint("tail","hips",0,.04,-.24);for(let[r,a]of[["L",1],["R",-1]])i.joint("arm"+r,"chest",a*.14,-.06,.02),i.joint("leg"+r,"hips",a*.16,-.06,-.1);i.add("hips",F(tt(.26,.95,.88,1.2),0,.02,0),t,n,e),i.add("chest",tt(.2,1,.95,1.1),t,n,e),i.add("head",F(tt(.16,.95,.88,1.4,r=>(r.z>0&&(r.x*=1-.6*r.z,r.y*=1-.5*r.z),r)),0,0,.05),t,n,e),i.add("head",F(tt(.035),0,-.01,.275),"#b3473e",n),i.sym("head",F(tt(.1,1,1,.25),.12,.13,-.03,.1,.4,0),t,n,e),i.sym("head",F(tt(.07,1,1,.2),.125,.13,-.005,.1,.4,0),"#d08a78",n);for(let r of[-1,1])for(let a=0;a<3;a++)i.add("head",ut([[r*.04,-.02,.22],[r*.16,-.04+a*.03,.25],[r*.24,-.07+a*.06,.22]],.004,{seg:4}),"#4a3a2a");i.sym("head",F(lt([[-.07,.004],[0,.016]],{seg:6}),.016,-.07,.22),"#fff6dc",n);for(let r of["armL","armR","legL","legR"]){let a=r[0]==="l";i.add(r,lt([[.05,.07],[-.08,a?.085:.055],[-.22,.04],[-.25,.05]]),t,n,e),i.add(r,F(tt(.06,.9,.5,1.4),0,-.265,.04),"#d08a78",n)}i.add("tail",ut([[0,0,0],[.05,-.05,-.2],[-.04,0,-.4],[.04,.12,-.55]],[.05,.035,.025,.006]),"#d08a78",n);for(let[r,a,o,l]of[[0,-.02,.38,.085],[.13,-.12,.24,.06],[-.13,.04,.28,.06]]){i.add("hips",F(lt([[0,l*1.5],[.03,l*1.05],[o,l],[o+.02,l*.8],[o+.01,l*.4]],{seg:14,wave:[.06,5]}),r,.2,a),"#f6ead0",n,"#d8bd88"),i.add("hips",ut([[r,.2+o,a],[r+.005,.25+o,a]],.008,{seg:5}),"#1a1210");for(let c=0;c<4;c++)i.add("hips",ut([[r+Math.cos(c*1.7)*l,.19+o,a+Math.sin(c*1.7)*l],[r+Math.cos(c*1.7)*l*1.15,.12+o-c*.03,a+Math.sin(c*1.7)*l*1.15]],[.014,.02],{seg:6}),"#fff4dc",n)}let s=ki(1.8,.3,.2);for(let r of[-1,1])lr(i,"head",.026,r*.075,.045,.15,s);return i.wick=new Se,i.wick.position.set(0,.66,-.02),i.j.hips.add(i.wick),i.build()}var Rn=(i,t,e)=>[ut([i,t],[e,e*.75,e*.75,e],{seg:8,n:8}),F(tt(e*1.5,1,1,1,null,10,8),...i),F(tt(e*1.5,1,1,1,null,10,8),...t)],Re="#e6d8b0",sn="#a38c5c",wu=(i,t,e,n)=>{i.add(t,tt(.2*e,.95,1,1.08,s=>(s.y<-.4&&(s.y=-.4+(s.y+.4)*.4,s.x*=.8),s)),Re,"gloss",sn),i.add(t,F(Je(.21*e,.12*e,.16*e),0,-.15*e,.08*e),Re,"gloss",sn);for(let s=0;s<5;s++)i.add(t,F(Je(.034*e,.06*e,.03*e),(-.07+s*.035)*e,-.17*e,.16*e),"#f6ecd0","gloss");i.sym(t,F(tt(.062*e,1,1.1,.6),.078*e,-.015*e,.165*e),"#120c0c","soot"),i.add(t,F(ke([[0,.04],[.022,-.02],[-.022,-.02]],.02),0,-.08*e,.195*e,0,0,0,e),"#120c0c","soot");for(let s of[-1,1])lr(i,t,.026*e,s*.078*e,-.015*e,.2*e,n)};function b1(){let i=new nn;i.kind="human",i.h=1.35,i.hipY=.52,i.joint("hips",null,0,.52,0),i.joint("coat","hips"),i.joint("chest","hips",0,.08,0),i.joint("scarf","chest"),i.joint("neck","chest",0,.36,0),i.joint("head","neck",0,.2,.02);for(let[e,n]of[["L",1],["R",-1]])i.joint("arm"+e,"chest",n*.17,.27,0),i.joint("fore"+e,"arm"+e,0,-.2,0),i.joint("hand"+e,"fore"+e,0,-.19,0),i.joint("leg"+e,"hips",n*.08,0,0),i.joint("shin"+e,"leg"+e,0,-.25,0),i.joint("foot"+e,"shin"+e,0,-.24,0);i.joint("weapon","handR",0,-.03,.02),i.add("hips",F(tt(.1,1.2,.5,.8),0,0,0),Re,"gloss",sn),i.add("chest",Rn([0,-.05,-.03],[0,.36,-.02],.03),Re,"gloss");for(let e=0;e<4;e++)i.sym("chest",ut([[0,.08+e*.065,-.04],[.12+e*.008,.09+e*.065,0],[.06,.06+e*.065,.115],[.005,.07+e*.065,.12]],.013,{seg:6}),Re,"gloss");for(let e of"LR"){i.add("arm"+e,Rn([0,0,0],[0,-.19,0],.022),Re,"gloss"),i.add("fore"+e,Rn([0,0,0],[0,-.17,0],.019),Re,"gloss");for(let n=0;n<3;n++)i.add("hand"+e,ut([[0,0,-.02+n*.02],[0,-.06,-.03+n*.03],[.01,-.11,-.02+n*.03]],[.014,.012,.005],{seg:5}),Re,"gloss");i.add("leg"+e,Rn([0,0,0],[0,-.24,0],.026),Re,"gloss"),i.add("shin"+e,Rn([0,0,0],[0,-.22,0],.022),Re,"gloss"),i.add("foot"+e,F(tt(.065,.75,.45,1.5),0,-.01,.03),Re,"gloss")}return wu(i,"head",1,ki(.35,2,1.7)),i.add("chest",lt([[.36,.06,.06],[.31,.2,.17],[.16,.23,.2],[-.04,.26,.21]],{seg:30,a0:.6,a1:2*Pe-.6,wave:[.08,8]}),"#2d5a5c","cloth","#132e33"),i.add("weapon",ut([[0,-.15,0],[0,.3,0],[0,.42,.1],[0,.36,.2]],.014),"#39424a","metal"),i.add("weapon",F(lt([[0,.05],[.16,.08]],{seg:6}),0,.15,.2),"#9af0dc","gloss"),i.add("weapon",F(lt([[.16,.1],[.24,.02]],{seg:6}),0,.15,.2),"#39424a","metal"),i.flameC=new Se,i.flameC.position.set(0,.22,.2),i.j.weapon.add(i.flameC),i.build()}function S1(){let i=new nn;i.kind="bird",i.h=2.6,i.hipY=1;let t="#3a3350",e="#120f1c";i.joint("hips",null,0,1,0),i.joint("chest","hips",0,.3,.05),i.joint("neck","chest",0,.55,.12),i.joint("head","neck",0,.28,.12),i.joint("tail","hips",0,-.1,-.4);for(let[o,l]of[["L",1],["R",-1]])i.joint("wing"+o,"chest",l*.38,.4,-.1),i.joint("tip"+o,"wing"+o,l*.85,.45,0),i.joint("leg"+o,"hips",l*.24,-.3,0);i.add("hips",tt(.48,1,1.05,1),t,"soot",e),i.add("chest",F(tt(.5,1,1.15,.9),0,.1,0),t,"soot",e),i.add("neck",lt([[-.2,.34],[0,.28],[.25,.22]]),t,"soot");for(let o=0;o<90;o++){let l=o*2.4,c=-.35+o/90*1.15,u=.5-Math.abs(c-.1)*.22;Math.cos(l)>.97||i.add(c>.35?"chest":"hips",F(ut([[0,0,0],[0,-.1,.06],[0,-.24,.06]],[.06,.06,.003],{flat:.35,seg:6,n:5}),Math.sin(l)*u,c>.35?c-.3:c,Math.cos(l)*u*.92,0,l,0),o%3?"#2d2740":"#554a72","soot")}i.add("head",tt(.32,1.1,.95,1.05),t,"soot",e),i.add("head",ut([[0,.02,.26],[0,0,.5],[0,-.14,.62],[0,-.24,.58]],[.13,.1,.05,.003],{seg:12}),"#e0a03a","metal","#7d4a18"),i.add("head",ut([[0,-.12,.26],[0,-.16,.42],[0,-.2,.48]],[.08,.05,.003]),"#a86c24","metal"),i.sym("head",ut([[.17,.2,.05],[.32,.42,-.02],[.38,.68,-.18]],[.09,.06,.003]),"#c98f35","metal","#5d3414");for(let o=0;o<9;o++)i.add("head",ut([[(o-4)*.05,.22,-.05],[(o-4)*.07,.36,-.2],[(o-4)*.09,.38,-.42]],[.05,.04,.003],{flat:.4}),"#554a72","soot");i.sym("head",F(tt(.13,1,1,.5),.16,.07,.23,0,.45,0),"#0a080f","gloss");let n=ki(2.6,.7,.15);for(let o of[-1,1])lr(i,"head",.085,o*.17,.07,.26,n);let s=[[0,0],[.4,.42],[.9,.5],[.98,.3],[.9,-.1],[.74,.05],[.66,-.34],[.46,-.12],[.34,-.5],[.16,-.2],[.02,-.42]],r=[[0,.05],[.35,.18],[.95,.1],[.78,-.02],[.9,-.3],[.55,-.14],[.5,-.52],[.26,-.24],[.1,-.62],[-.06,-.35]],a=o=>o.map(([l,c])=>[-l,c]).reverse();i.add("wingL",ke(s,.04),t,"soot",e),i.add("wingR",ke(a(s),.04),t,"soot",e),i.add("tipL",ke(r,.035),t,"soot",e),i.add("tipR",ke(a(r),.035),t,"soot",e);for(let o of[1,-1]){let l=o>0?"L":"R";i.add("wing"+l,ut([[0,0,.02],[o*.42,.4,.04],[o*.9,.48,.03]],[.09,.07,.05]),"#554a72","soot"),i.add("tip"+l,ut([[0,.05,.02],[o*.4,.18,.03],[o*.95,.1,.02]],[.05,.04,.004]),"#554a72","soot"),i.add("leg"+l,lt([[.1,.16],[-.15,.12],[-.35,.06],[-.6,.045]]),e,"soot");for(let c=0;c<3;c++)i.add("leg"+l,ut([[0,-.6,0],[(c-1)*.1,-.62,.16],[(c-1)*.13,-.69,.25]],[.045,.04,.004]),"#e0a03a","metal")}for(let o=0;o<7;o++)i.add("tail",ut([[0,0,.1],[(o-3)*.1,-.2,-.35],[(o-3)*.18,-.35,-.8]],[.09,.1,.004],{flat:.25,up:[0,1,0]}),o%2?t:"#554a72","soot");return i.build()}function w1(){let i=new nn;i.kind="human",i.big=!0,i.h=3.1,i.hipY=1.1,i.joint("hips",null,0,1.1,0),i.joint("coat","hips"),i.joint("chest","hips",0,.2,0),i.joint("scarf","chest"),i.joint("neck","chest",0,.85,.15),i.joint("head","neck",0,.3,.12);for(let[e,n]of[["L",1],["R",-1]])i.joint("arm"+e,"chest",n*.62,.72,0),i.joint("fore"+e,"arm"+e,0,-.6,0),i.joint("hand"+e,"fore"+e,0,-.58,0),i.joint("leg"+e,"hips",n*.28,0,0),i.joint("shin"+e,"leg"+e,0,-.52,0),i.joint("foot"+e,"shin"+e,0,-.5,0);i.joint("weapon","handR",0,-.08,.05),i.add("hips",F(tt(.28,1.3,.6,.9),0,0,0),Re,"gloss",sn),i.add("chest",Rn([0,-.15,-.1],[0,.85,-.05],.1),Re,"gloss");for(let e=0;e<5;e++)i.sym("chest",ut([[0,.14+e*.155,-.14],[.36+e*.035,.17+e*.155,0],[.2,.08+e*.155,.36],[.02,.1+e*.155,.38]],[.05,.05,.045,.04],{seg:8}),Re,"gloss",sn);i.sym("chest",F(tt(.2,1.1,.8,1),.6,.76,0),Re,"gloss",sn),i.sym("chest",F(tt(.12,.95,1,1.08),.62,.95,.05),Re,"gloss",sn),i.sym("chest",F(tt(.04),.58,.94,.16),"#120c0c","soot"),i.sym("chest",F(tt(.04),.67,.94,.155),"#120c0c","soot");for(let e of"LR"){i.add("arm"+e,Rn([0,0,0],[0,-.56,0],.085),Re,"gloss",sn),i.add("fore"+e,Rn([.04,0,0],[.03,-.52,0],.06),Re,"gloss",sn),i.add("fore"+e,Rn([-.05,0,0],[-.04,-.52,0],.05),Re,"gloss",sn);for(let n=0;n<4;n++)i.add("hand"+e,ut([[0,0,-.09+n*.06],[0,-.16,-.12+n*.08],[.03,-.3,-.09+n*.07]],[.045,.04,.012],{seg:6}),Re,"gloss");i.add("leg"+e,Rn([0,0,0],[0,-.5,0],.1),Re,"gloss",sn),i.add("shin"+e,Rn([0,0,0],[0,-.46,0],.08),Re,"gloss",sn),i.add("foot"+e,F(tt(.2,.8,.42,1.5),0,-.02,.1),Re,"gloss",sn)}wu(i,"head",1.75,ki(.4,2.4,2)),i.sym("head",ut([[.2,.22,-.05],[.46,.4,-.05],[.5,.74,.05]],[.085,.06,.004]),sn,"gloss","#54452c");for(let e=0;e<7;e++)i.add("head",F(lt([[0,.035],[.12+e%3*.05,.03],[.13+e%3*.05,.01]],{seg:8}),Math.sin(e*.9)*.16,.3,Math.cos(e*.9)*.16-.04),"#f0e6cc","gloss");i.add("chest",lt([[.95,.3,.3],[.84,.66,.42],[.5,.78,.5],[.1,.8,.56],[-.5,.85,.6]],{seg:40,a0:.95,a1:2*Pe-.95,wave:[.08,11]}),"#27484c","cloth","#0c2126"),i.add("hips",lt([[.08,.4,.3],[-.2,.43,.34],[-.5,.42,.36]],{seg:30,wave:[.12,9],cap:!1}),"#27484c","cloth","#0c2126");let t="weapon";i.add(t,ut([[0,-.6,0],[0,1.7,0]],.05),"#2a3236","metal"),i.add(t,F(lt([[0,.09],[.4,.16]],{seg:6}),0,1.75,0),"#9af0dc","gloss"),i.add(t,F(lt([[.4,.22],[.5,.12],[.62,.03],[.72,.05],[.82,.003]],{seg:8}),0,1.75,0),"#2a3236","metal");for(let e of[-.55,.4,1,1.7])i.add(t,F(he(.06,.025,14,1.5),0,e,0),"#4d5a60","metal");return i.flameC=new Se,i.flameC.position.set(0,1.95,0),i.j.weapon.add(i.flameC),i.build()}function E1(){let i=new nn,t="#2b2238",e="#0c0913";i.kind="human",i.h=2.75,i.hipY=1.15,i.float=!0,i.joint("hips",null,0,1.15,0),i.joint("coat","hips"),i.joint("chest","hips",0,.14,0),i.joint("scarf","chest",0,.7,-.1),i.joint("neck","chest",0,.72,.04),i.joint("head","neck",0,.25,.03);for(let[r,a]of[["L",1],["R",-1]])i.joint("arm"+r,"chest",a*.27,.6,0),i.joint("fore"+r,"arm"+r,0,-.48,0),i.joint("hand"+r,"fore"+r,0,-.46,0),i.joint("leg"+r,"hips",a*.1,0,0),i.joint("shin"+r,"leg"+r,0,-.5,0),i.joint("foot"+r,"shin"+r,0,-.5,0);i.joint("weapon","handR",0,-.06,.03),i.add("chest",lt([[-.05,.15,.12],[.2,.17,.14],[.5,.25,.17],[.66,.2,.14],[.74,.09,.08]]),"#4a1f3a","cloth",e),Su(i,"chest",[0,1,2,3,4,5].flatMap(r=>[[.05,.05+r*.1,.145+r*.006],[-.05,.05+r*.1,.145+r*.006]]),"#e8c06a",.018);for(let r=0;r<5;r++)i.add("chest",ut([[-.05,.05+r*.1,.15+r*.006],[.05,.05+r*.1,.15+r*.006]],.006,{seg:5}),"#e8c06a","metal");i.add("coat",lt([[.14,.17,.14],[-.1,.22,.2],[-.5,.34,.32],[-.85,.46,.44],[-1.1,.54,.5]],{seg:44,wave:[.09,9],cap:!1}),t,"cloth",e),i.add("coat",lt([[.1,.178,.15],[-.1,.23,.208],[-.5,.35,.33],[-.95,.5,.47]],{seg:10,a0:-.28,a1:.28}),"#6d2848","cloth","#260d20"),i.add("scarf",lt([[.1,.2,.16],[-.02,.42,.28],[-.3,.5,.36],[-.8,.62,.5],[-1.5,.8,.68]],{seg:46,a0:1,a1:2*Pe-1,wave:[.08,13]}),t,"cloth",e),i.add("scarf",lt([[.09,.19,.15],[-.02,.41,.27],[-.3,.49,.35],[-.8,.6,.48],[-1.45,.78,.66]],{seg:46,a0:1.02,a1:2*Pe-1.02,wave:[.08,13]}),"#7d2a4c","cloth","#2b0d22");for(let r=0;r<26;r++){let a=.8+r/25*(2*Pe-1.6);i.add("scarf",ut([[Math.sin(a)*.22,.04,Math.cos(a)*.18],[Math.sin(a)*.34,.14,Math.cos(a)*.28],[Math.sin(a)*.42,.3,Math.cos(a)*.36]],[.07,.06,.004],{flat:.5,n:6,seg:7}),r%2?"#1a1524":"#3a3048","soot")}i.both("arm",lt([[.08,.04],[.04,.12],[-.1,.1],[-.5,.06]]),t,"cloth",e),i.both("fore",lt([[.02,.06],[-.3,.075],[-.44,.12],[-.46,.1]]),t,"cloth",e),i.both("fore",F(he(.115,.015,20),0,-.44,0),"#e8c06a","metal"),i.both("hand",F(tt(.065,.8,1.1,1),0,-.04,0),"#efe9e2","cloth");for(let r=0;r<4;r++)i.both("hand",ut([[0,-.06,-.045+r*.03],[-.005,-.17,-.06+r*.04],[-.05,-.29,-.05+r*.034]],[.022,.017,.003],{seg:7}),"#efe9e2");i.both("hand",ut([[0,-.02,.05],[-.01,-.09,.1],[-.04,-.16,.1]],[.02,.016,.003]),"#efe9e2"),i.both("leg",lt([[0,.08],[-.5,.05]]),e),i.both("shin",lt([[0,.05],[-.46,.04]]),e),i.both("foot",F(tt(.1,.6,.5,1.7),0,0,.07),e,"gloss"),i.add("head",tt(.23,.92,1.12,.95,Na(.3)),"#15111c","cloth"),i.add("head",F(tt(.225,.9,1.16,.9,r=>(Na(.36)(r),r.z<.05&&(r.z=.05),r),36,28),0,-.01,.03),"#f7f2ec","gloss","#cfc6d0"),i.sym("head",F(tt(.058,1.15,.62,.5),.085,.02,.2,0,.3,.22),"#0b0810","soot"),i.add("head",ut([[-.07,-.14,.2],[-.03,-.155,.225],[0,-.15,.23],[.03,-.155,.225],[.07,-.14,.2]],.008),"#5d1a2c"),i.sym("head",ut([[.09,-.02,.222],[.1,-.08,.212],[.095,-.15,.18]],[.014,.01,.002]),"#1c1424","gloss"),i.add("head",ut([[0,.03,.228],[0,-.07,.255],[0,-.09,.238]],[.014,.02,.012]),"#f7f2ec","gloss"),i.add("head",F(ke([[0,-.035],[.022,0],[0,.05],[-.022,0]],.01),0,.115,.205,-.3,0,0),"#e8c06a","metal");let n=ki(2.3,.5,1.6);for(let r of[-1,1])lr(i,"head",.022,r*.085,.015,.225,n);i.add("head",F(lt([[0,.36],[.025,.37],[.07,.28],[.2,.21],[.45,.15],[.62,.12],[.66,.05]],{seg:34}),0,.13,-.02,-.12,0,.06),"#c79a4a","metal","#5a3a1c"),i.add("head",F(he(.365,.024,36),0,.14,-.02,-.12,0,.06),"#f0cd80","metal"),i.add("head",F(he(.205,.016,30),-.01,.34,-.045,-.12,0,.06),"#7d2a4c","metal"),i.add("head",ut([[-.035,.78,-.1],[.02,.92,-.14],[0,1.02,-.28],[-.05,.95,-.42]],[.024,.022,.02,.028]),"#c79a4a","metal"),i.add("head",F(he(.065,.016,18),-.06,.9,-.47,Pe/2,0,0),"#c79a4a","metal");let s="weapon";i.add(s,ut([[0,-1,0],[0,1.15,0],[0,1.4,.08],[0,1.45,.3]],.024),"#3a2f48","metal"),i.add(s,F(lt([[-.3,.2],[-.28,.205],[-.15,.12],[0,.03]],{seg:24}),0,1.43,.3),"#c79a4a","metal","#5a3a1c");for(let r of[-.9,0,.6,1.1])i.add(s,F(he(.03,.014,12,1.6),0,r,0),"#e8c06a","metal");return i.old=!0,i.build()}var Mc=()=>{let i=new nn;i.joint("hips",null,0,0,0),i.kind="balloon";let t=[[-1.52,.42],[-1.3,.62],[-.95,.86],[-.45,1],[0,1.04],[.42,.98],[.78,.8],[1.03,.5],[1.13,.2],[1.15,.02]];for(let e=0;e<16;e++){let n=e/16*2*Pe,s=(e+1)/16*2*Pe;i.add("hips",lt(t.map(([r,a])=>[r,a]),{seg:4,a0:n,a1:s}),e%2?"#b8342c":"#f2e4c6","cloth")}i.add("hips",lt([[-.36,1.02],[0,1.055],[.33,1.015]],{seg:40,cap:!1}),"#2c4c94","gloss");for(let e of[-.37,.34])i.add("hips",F(he(1.02,.03,40),0,e,0),"#e8b04a","metal");for(let e=0;e<8;e++){let n=e*Pe/4;i.add("hips",ut([[Math.cos(n)*.42,-1.5,Math.sin(n)*.42],[Math.cos(n)*.27,-2.2,Math.sin(n)*.27]],.008,{seg:4}),"#d8c8a4")}return i.add("hips",F(lt([[0,.25],[.2,.31],[.42,.34],[.44,.3]],{seg:20}),0,-2.6,0),"#8a5a30","cloth","#57351c"),i.add("hips",F(he(.34,.03,24),0,-2.18,0),"#6b3a1d"),i.flame=new Se,i.flame.position.set(0,-1.75,0),i.j.hips.add(i.flame),i.build()},T1=()=>Fa({leg:.27,tor:.42,pants:"#3a3340",top:"#6d2848",top2:"#3a1428",coat:"#2b2238",coat2:"#120d1a",skin:"#eebf9c",skin2:"#cf9070",hair:"#e9e5df",hair2:"#b5afab",mous:"#f1eee9",jaw:.28,face:{wrinkles:!0,iris1:"#1f6b4a",iris2:"#7fd08a",eh:44,ew:38},extra:i=>{i.old=!0,i.add("chest",F(he(.088,.034),0,.33,0),"#e2a52c","cloth","#b86f1c"),i.add("scarf",ut([[0,0,0],[.03,-.08,-.07],[0,-.24,-.1]],[.035,.05,.05],{flat:.25,up:[0,0,1]}),"#e2a52c","cloth","#b86f1c"),Rs(i,"head",[[[.05,.2,.18],[.12,.17,.24],[.2,.08,.2],.05],[[-.02,.22,.18],[-.1,.18,.24],[-.18,.1,.21],.05]],"#f1eee9","#b5afab")}});var ft=Math.sin,cr=Math.cos,hr=Math.PI,Nn=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Oa=i=>i*i*(3-2*i),rn=(i,t)=>{let e=0;for(;e<t.length-2&&i>t[e+1][0];)e++;let[n,s]=t[e],[r,a]=t[e+1];return s+(a-s)*Oa(Nn((i-n)/(r-n)))},Fn=class{constructor(t,e={}){this.rig=t,this.g=t.g,this.st="idle",this.t=Math.random()*9,this.p=0,this.dur=1,this.cur={},this.off=[0,0,0],this.lean=[0,0,0],this.seed=Math.random()*9,this.blink=2,this.talk=0,this.mood=null,this.speed=1,this.dir=0,this.base={y:0},this.armed=e.armed??!1,t.j.weapon&&(t.j.weapon.visible=this.armed),this.baseScale=t.g.scale.x}set arm(t){this.armed=t,this.rig.j.weapon&&(this.rig.j.weapon.visible=t)}play(t,e=1){return this.st=t,this.p=0,this.dur=e,new Promise(n=>{this.done?.(),this.done=n})}set(t){this.st!==t&&(this.st=t,this.p=0,this.dur=0)}update(t){if(this.t+=t,this.dur&&(this.p+=t/this.dur,this.p>=1&&this.done)){let _=this.done;this.done=null,_()}let e=this.rig,n={},s=[0,0,0],r=[0,0,0],a=Nn(this.p),o=this.st,l=this.t,c=e.kind,u=1+.012*ft(l*2.1+this.seed),d=14,h=(_,m=0,p=0,y=0)=>{let v=n[_]||=[0,0,0];v[0]+=m,v[1]+=p,v[2]+=y},f=o==="ko";if(c==="human"){let _=o==="walk"||o==="run",m=o==="run"?10.5:7.2,p=o==="run"?.85:.5,y=l*m*this.speed;h("armL",0,0,.16),h("armR",0,0,-.16),h("foreL",-.15),h("foreR",-.15),h("head",.02*ft(l*1.3+this.seed),.12*ft(l*.6+this.seed)),h("scarf",.12+.1*ft(l*2.2)),e.old&&!_&&(h("chest",.12),h("head",-.08)),_&&(h("legL",-p*ft(y)),h("legR",p*ft(y)),h("shinL",p*1.15*Nn(cr(y)+.25,0,1.3)),h("shinR",p*1.15*Nn(-cr(y)+.25,0,1.3)),h("armL",p*1*ft(y)),h("armR",-p*1*ft(y)*(this.armed?.4:1)),h("foreL",-.35*p*2),h("foreR",-.35*p*2),s[1]=Math.abs(cr(y))*.045*(p+.3)-.02,h("chest",o==="run"?.2:.05,.12*ft(y)),h("hips",0,-.1*ft(y)),h("coat",.12*p+.1*ft(y*2),0,.08*ft(y)),h("scarf",-.75*p-.15*ft(y*2)),h("head",o==="run"?-.15:0,-.12*ft(y))),this.talk>0&&!_&&(h("armR",-.5-.25*ft(l*5),0,-.15),h("foreR",-.9-.3*ft(l*6.3)),h("head",.08*ft(l*7),.1*ft(l*3.1)));let v=()=>{let x=ft(l*2.6+this.seed);h("legL",-.42,.2,.06),h("shinL",.5),h("legR",.28,-.2,-.06),h("shinR",.35),s[1]=-.05+.012*x,h("chest",.16,.42),h("head",-.06,-.34),h("armR",-.75+.05*x,0,-.28),h("foreR",-.85),h("armL",-.5,0,.3),h("foreL",-.75),h("weapon",.65,0,.2),h("coat",.05*x)};if(o==="ready")v();else if(o==="weak")h("legL",-1.2),h("shinL",1.5),h("legR",.15),h("shinR",1.45),s[1]=-(e.hipY*.42),h("chest",.5+.05*ft(l*3)),h("head",.25),h("armL",-.3,0,.1),h("armR",-.7),h("weapon",.7);else if(o==="attack"){d=26;let x=rn(a,[[0,0],[.3,1],[.48,-1],[.7,-1],[1,0]]),R=Math.max(0,x),E=Math.max(0,-x);h("legL",-.3-.5*E),h("shinL",.3+.3*E),h("legR",.3+.35*E),h("shinR",.3),s[1]=-.04-.1*E,h("chest",-.25*R+.55*E,-.7*R+.8*E),h("head",0,.5*R-.5*E),h("armR",-2.6*R-1*E-.4,0,-.5*R+.25*E),h("foreR",-.9*R-.1*E),h("armL",-1.2*R+.6*E,0,.5),h("weapon",.5+.6*R+1.1*E),h("coat",-.3*E,.3*R),h("scarf",-.8*E)}else if(o==="cast"){let x=rn(a,[[0,0],[.3,1],[.75,1],[1,0]]);s[1]=.02*x,h("chest",-.18*x),h("head",-.25*x),h("armR",-2.5*x,0,-.25),h("armL",-2.1*x,0,.35),h("foreR",-.2),h("foreL",-.3),h("weapon",-.9*x),h("coat",.2*x+.08*ft(l*14)*x),h("scarf",-1.2*x),h("legL",-.15),h("legR",.15)}else if(o==="lamp"){let x=rn(a,[[0,0],[.3,1],[.8,1],[1,0]]);h("armR",-2.35*x,0,-.1),h("foreR",-.25*x),h("weapon",2.1*x-.2),h("chest",-.15*x),h("head",-.4*x),s[1]=.015*x}else if(o==="hit"){d=26;let x=rn(a,[[0,0],[.2,1],[1,0]]);h("chest",-.55*x),h("head",.5*x),h("armL",-.9*x,0,.5*x),h("armR",-.9*x,0,-.5*x),h("legL",-.4*x),h("shinL",.4*x),s[2]=-.12*x}else if(o==="guard")h("armL",-1.5,0,-.5),h("armR",-1.5,0,.5),h("foreL",-1.4),h("foreR",-1.4),h("legL",-.6),h("shinL",.9),h("legR",.1),h("shinR",.8),s[1]=-.12,h("chest",.3),h("weapon",1.2);else if(o==="win"){let x=Math.abs(ft(l*5));s[1]=.09*x,h("armR",-2.7,0,-.25),h("foreR",-.3*x),h("weapon",-.2),h("armL",-.3,0,.6),h("foreL",-1.8),h("head",-.15),h("legL",-.1),h("legR",.1),h("scarf",-.5*x)}else if(o==="bow"){let x=rn(a,[[0,0],[.35,1],[.65,1],[1,0]]);h("chest",.9*x),h("head",.3*x),h("armR",-.6*x,0,.8*x)}else o==="sad"?(h("chest",.3),h("head",.45),h("armL",0,0,-.08),h("armR",0,0,.08)):o==="sit"?(h("legL",-1.5),h("legR",-1.5),h("shinL",1.4),h("shinR",1.4),s[1]=-e.hipY+.5,h("armL",-.7),h("armR",-.7),h("foreL",-.8),h("foreR",-.8)):o==="stand"&&(h("weapon",.12,0,.05),h("armR",-.35,0,-.2),h("foreR",-.35));if(f){let x=Oa(Nn(a*1.3));r[0]=-hr/2*x,s[1]=-e.hipY*.9*x*(e.big?.9:1),h("armL",0,0,1*x),h("armR",0,0,-.8*x),h("legL",.15,0,.15),h("head",-.1,.5)}e.float&&(s[1]+=.14+.07*ft(l*1.6),h("coat",.06*ft(l*1.4),0,.05*ft(l*1.1)),h("scarf",.12+.07*ft(l*1.7)),!_&&o!=="attack"&&o!=="cast"&&(h("armR",-.35,0,-.62),h("foreR",-.55),h("weapon",.75,0,-.35),h("head",-.3))),e.big&&h("chest",.18),!this.armed&&n.weapon&&(n.weapon=[0,0,0])}else if(c==="beast"){let _=o==="walk"||o==="run",m=l*9*this.speed;h("armL",-.2,0,.3),h("armR",-.2,0,-.3),h("foreL",-.5),h("foreR",-.5),h("tail",.1*ft(l*2),.5*ft(l*1.8));let p=o==="cast"?.7*ft(l*22):o==="win"?.6*ft(l*18):_?.4*ft(l*14):.08*ft(l*2);if(h("wingL",0,-.2+p),h("wingR",0,.2-p),h("head",.03*ft(l*1.7),.15*ft(l*.7)),_&&(h("legL",-.7*ft(m)),h("legR",.7*ft(m)),h("shinL",.5*Nn(cr(m))),h("shinR",.5*Nn(-cr(m))),h("armL",.6*ft(m)),h("armR",-.6*ft(m)),s[1]=Math.abs(ft(m))*.04,h("hips",0,0,.1*ft(m))),this.talk>0&&(h("head",.12*ft(l*8)),h("armR",-1-.2*ft(l*5))),o==="ready"&&(h("chest",.25),h("head",-.2),h("armL",-.6,0,.35),h("armR",-.6,0,-.35),h("foreL",-.5),h("foreR",-.5),s[1]=-.03+.015*ft(l*3),h("legL",-.2,0,.15),h("legR",.1,0,-.15)),o==="weak"&&(h("chest",.5),h("head",.3),s[1]=-.1,h("legL",-1),h("legR",-1),h("shinL",1),h("shinR",1)),o==="attack"){d=26;let y=rn(a,[[0,0],[.3,1],[.48,-1],[.7,-1],[1,0]]),v=Math.max(0,y),x=Math.max(0,-y);h("chest",-.3*v+.6*x,.6*v-.6*x),h("armR",-2.4*v-.8*x,0,-.5),h("armL",-.5*v-1*x),h("head",.2*x),s[1]=.12*v,h("wingL",0,-.8*v),h("wingR",0,.8*v)}if(o==="cast"){let y=rn(a,[[0,0],[.3,1],[.75,1],[1,0]]);h("armL",-2.3*y,0,.3),h("armR",-2.3*y,0,-.3),h("head",-.35*y),s[1]=.12*y}if(o==="hit"){d=26;let y=rn(a,[[0,0],[.2,1],[1,0]]);h("chest",-.5*y),h("head",.4*y),s[2]=-.1*y}if(o==="guard"&&(h("armL",-1.5,0,-.4),h("armR",-1.5,0,.4),h("wingL",0,-1),h("wingR",0,1),h("head",.3),s[1]=-.05),o==="win"&&(s[1]=.12*Math.abs(ft(l*6)),h("armL",-2.6,0,.4),h("armR",-2.6,0,-.4)),f){let y=Oa(Nn(a*1.3));r[0]=-hr/2*y,s[1]=-.12*y}if(o==="statue"){for(let y in n)n[y]=[0,0,0];h("chest",.35),h("head",.15),h("armL",-.5,0,.1),h("armR",-.5,0,-.1),h("foreL",-.4),h("foreR",-.4),h("wingL",0,-.5),h("wingR",0,.5),u=1}}else if(c==="fly"||c==="bird"){let _=c==="bird",m=_?4.2:17,p=ft(l*m),y=o==="attack"?rn(a,[[0,0],[.35,1],[.5,-1],[.7,-1],[1,0]]):0;if(s[1]=_?.35+.16*ft(l*m-1):.1*ft(l*2.6+this.seed),h("wingL",0,_?.12:0,(_?.42:.55)*p+.15+.6*Math.max(0,y)),h("wingR",0,0,-(_?.42:.55)*p-.15-.6*Math.max(0,y)),h("tipL",0,0,.4*ft(l*m-.9)),h("tipR",0,0,-.4*ft(l*m-.9)),h("tail",.25*ft(l*3),0,.2*ft(l*2.2)),h("head",.06*ft(l*2),.14*ft(l*1.1)),h("legL",.3+.1*ft(l*3)),h("legR",.35+.1*ft(l*2.7)),h("hips",_?.12:0,0,.06*ft(l*1.7)),y&&(d=24,h("hips",-.5*Math.max(0,y)+.7*Math.max(0,-y)),s[1]+=.35*Math.max(0,y)-.25*Math.max(0,-y),_&&(h("legL",-.9*Math.max(0,-y)),h("legR",-.9*Math.max(0,-y)))),o==="cast"){let v=rn(a,[[0,0],[.3,1],[.8,1],[1,0]]);h("head",-.5*v),h("hips",-.3*v),s[1]+=.2*v}if(o==="hit"){d=26;let v=rn(a,[[0,0],[.2,1],[1,0]]);h("hips",-.6*v,.5*v),s[2]=-.2*v}if(f){let v=Nn(a);s[1]=-e.hipY*.75*v,h("hips",0,0,1.2*v)}}else if(c==="quad"){let _=o==="walk"||o==="run",m=l*12;if(h("tail",.1*ft(l*3),.5*ft(l*2.3)),h("head",.06*ft(l*5),.18*ft(l*1.3)),s[1]=.01*ft(l*4),_){for(let[p,y]of[["armL",0],["legR",.4],["armR",hr],["legL",hr+.4]])h(p,.6*ft(m+y));s[1]=.03*Math.abs(ft(m))}if(o==="attack"){d=26;let p=rn(a,[[0,0],[.3,1],[.48,-1],[.7,-.6],[1,0]]),y=Math.max(0,p),v=Math.max(0,-p);h("hips",-.55*y+.2*v),h("head",-.4*y+.4*v),h("armL",-.8*y),h("armR",-.8*y),s[1]+=.2*y}if(o==="cast"){let p=rn(a,[[0,0],[.3,1],[.8,1],[1,0]]);h("hips",-.3*p),h("head",-.5*p)}if(o==="hit"){d=26;let p=rn(a,[[0,0],[.2,1],[1,0]]);h("hips",-.3*p,0,.3*p),s[2]=-.15*p}if(f){let p=Oa(Nn(a*1.4));r[2]=hr/2*p,s[1]=-.1*p}}else c==="bateau"?(s[1]=.05*ft(l*1.3),h("hips",.03*ft(l*1.1),0,.035*ft(l*.9))):c==="cat"&&(h("tail",.12*ft(l*1.7),0,.28*ft(l*1.3)),h("head",.05*ft(l*1.1),.3*ft(l*.5),.05*ft(l*.8)),this.talk>0&&h("head",.12*ft(l*9)),o==="win"&&(s[1]=.1*Math.abs(ft(l*6))));let g=1-Math.exp(-t*d);for(let _ in e.j){if(_==="prop"){e.j.prop.rotation.y+=t*(o==="run"||o==="cast"?30:3);continue}let m=n[_]||[0,0,0],p=this.cur[_]||=[0,0,0],y=e.j[_].rotation;for(let v=0;v<3;v++)p[v]+=(m[v]-p[v])*g;y.set(p[0],p[1],p[2])}for(let _=0;_<3;_++)this.off[_]+=(s[_]-this.off[_])*g,this.lean[_]+=(r[_]-this.lean[_])*g;if(e.j.hips){let _=e.rest.hips;e.j.hips.position.set(_.x+this.off[0],_.y+this.off[1],_.z+this.off[2]),e.j.hips.rotation.x+=this.lean[0],e.j.hips.rotation.z+=this.lean[2],e.j.chest&&(e.j.chest.scale.y=u)}if(this.talk>0&&(this.talk-=t),this.blink-=t,this.blink<-.12&&(this.blink=1.5+Math.random()*3.5),e.tex){let _=f?"blink":this.talk>0&&ft(l*22)>0?"talk":this.mood&&!(this.mood!=="smile"&&this.blink<0)?this.mood:this.blink<0?"blink":o==="win"?"smile":o==="attack"||o==="ready"?"angry":"open",m=e.tex[o==="hit"?"sad":_];e.faceMat.map!==m&&(e.faceMat.map=m)}else if(e.eyes)for(let _ of e.eyes)_.scale.y=f?.08:this.blink<0?.12:1}};var fe,zi,ka,Cs,bc=!0;function Hi(){if(fe){fe.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;fe=new i,zi=fe.createGain(),zi.gain.value=bc?.8:0;let t=fe.createDynamicsCompressor();t.threshold.value=-16,zi.connect(t).connect(fe.destination),ka=fe.createConvolver();let e=fe.sampleRate*2.4,n=fe.createBuffer(2,e,fe.sampleRate);for(let a=0;a<2;a++){let o=n.getChannelData(a),l=0;for(let c=0;c<e;c++)l+=(Math.random()*2-1-l)*.45,o[c]=l*(1-c/e)**2.6}ka.buffer=n;let s=fe.createGain();s.gain.value=.5,ka.connect(s).connect(zi),Cs=fe.createGain(),Cs.gain.value=.55,Cs.connect(zi);let r=fe.createGain();r.gain.value=.3,Cs.connect(r).connect(ka),fe.resume()}var Eu=i=>{bc=i,zi&&zi.gain.setTargetAtTime(i?.8:0,fe.currentTime,.05)},Sc=()=>bc,Tu=i=>{fe&&(i?fe.suspend():fe.resume())},Ba,A1=()=>{if(!Ba){Ba=fe.createBuffer(1,fe.sampleRate,fe.sampleRate);let t=Ba.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}let i=fe.createBufferSource();return i.buffer=Ba,i.loop=!0,i};var R1={win:"elan",flamme:"fire",objet:"chest",lampe:"tinte",repos:"heal",perdu:"dark"},za=i=>Ut(R1[i]);function Ut(i){if(!fe)return;let t=fe.currentTime,e=(r,a,o=.002)=>{let l=fe.createGain();return l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(r,t+o),l.gain.exponentialRampToValueAtTime(5e-4,t+a),l.connect(Cs),l},n=(r,a,o,l,c,u=1,d)=>{let h=A1(),f=fe.createBiquadFilter();f.type=r,f.Q.value=u,f.frequency.setValueAtTime(a,t),f.frequency.exponentialRampToValueAtTime(o,t+c),h.connect(f).connect(e(l,c,d)),h.start(t),h.stop(t+c)},s=(r,a,o,l,c,u=0)=>{let d=fe.createOscillator();d.type=r,d.frequency.setValueAtTime(a,t+u),d.frequency.exponentialRampToValueAtTime(o,t+u+c);let h=fe.createGain();h.gain.setValueAtTime(0,t),h.gain.setValueAtTime(l,t+u+.001),h.gain.exponentialRampToValueAtTime(5e-4,t+u+c),h.connect(Cs),d.connect(h),d.start(t+u),d.stop(t+u+c)};({ok:()=>s("sine",880,1180,.18,.09),move:()=>s("sine",620,640,.1,.05),no:()=>s("square",190,130,.1,.16),blip:()=>s("triangle",420+Math.random()*90,400,.05,.04),pas:()=>n("lowpass",900,240,.09,.07),swing:()=>n("bandpass",500,2600,.5,.18,1.4,.05),hit:()=>{n("lowpass",2600,200,.9,.16),s("square",180,50,.35,.13)},crit:()=>{n("lowpass",4200,150,1.1,.3),s("square",240,38,.5,.26),s("sine",1400,600,.2,.2)},fire:()=>{n("lowpass",300,2600,.9,.7,1,.2),s("sawtooth",90,50,.2,.6)},wind:()=>n("bandpass",400,1900,1,.9,3,.3),bolt:()=>{n("highpass",900,5e3,.9,.12),n("lowpass",3e3,90,1.2,.8)},rock:()=>{n("lowpass",500,60,1.6,.9),s("sine",70,34,.7,.7)},heal:()=>{s("sine",620,1240,.16,.7),n("highpass",5200,8200,.12,.7,1,.2)},buff:()=>{s("triangle",260,780,.14,.5),n("bandpass",900,3600,.2,.5,2,.15)},dark:()=>{s("sawtooth",220,40,.35,1),n("lowpass",1200,80,.7,1)},die:()=>{n("bandpass",1800,200,.6,.6,1),s("triangle",500,70,.25,.6)},swirl:()=>{n("bandpass",300,4200,.9,.9,2,.1),s("sawtooth",110,880,.2,.8)},door:()=>{n("lowpass",500,120,.6,.25),s("square",90,60,.15,.2)},chest:()=>{n("bandpass",700,1500,.4,.25,4)},off:()=>{n("highpass",3500,900,.35,.5)},trans:()=>{n("lowpass",400,5200,.8,.9,1,.3),s("sawtooth",80,320,.16,.8)},elan:()=>n("bandpass",700,3e3,.5,.6,1.5,.2),tinte:()=>{s("sine",2300,2280,.1,.5),n("lowpass",500,2200,.5,.4,1,.1)}}[i]||(()=>0))()}var Jt=i=>document.querySelector(i),ue=(i,t)=>{let e=document.createElement("template");e.innerHTML=i.trim();let n=e.content.firstChild;return t?.append(n),n},ye=i=>new Promise(t=>setTimeout(t,window.__fast?i/8:i)),Ie={stage:null,waiting:null,root:null},Ru=()=>Jt("#ui"),Au=null,Ps=()=>Au?(Au(),!0):!1;function ur(i,t,e={}){return new Promise(n=>{let s=ue('<div class="win choix"><h3></h3><div></div></div>',Ru());s.querySelector("h3").textContent=i;let r=s.querySelector("div");t.forEach((a,o)=>{let l=ue('<button class="li"></button>',r);l.textContent=a,l.onclick=c=>{c.stopPropagation(),Ut("ok"),s.remove(),Ie.list=null,n(o)}}),an(r),window.__auto&&setTimeout(()=>r.children[e.auto||0]?.click(),30)})}function an(i,t="button"){let e=0,n=()=>[...i.querySelectorAll(t)].filter(r=>!r.disabled),s=()=>n().forEach((r,a)=>r.classList.toggle("cur",a===e));s(),Ie.list={d:i,mv(r){let a=n().length;a&&(e=(e+r+a)%a,s(),n()[e].scrollIntoView({block:"nearest"}),Ut("move"))},ok(){n()[e]?.click()}},i.addEventListener("pointerover",r=>{let a=r.target.closest(t),o=n().indexOf(a);o>=0&&r.pointerType==="mouse"&&(e=o,s())})}var Is=(i,t=2300)=>{let e=ue(`<div class="win toast">${i}</div>`,Jt("#toasts"));setTimeout(()=>e.classList.add("out"),t),setTimeout(()=>e.remove(),t+450)},Cu=(i,t)=>{Jt(".lieu")?.remove();let e=ue(`<div class="lieu"><h2>${i}</h2><p>${t}</p></div>`,Ru());setTimeout(()=>e.remove(),4200)};async function je(i,t=450,e="#05030a"){let n=Jt("#fade");n.style.background=e,n.style.transition=`opacity ${window.__fast?20:t}ms`,n.style.opacity=i?1:0,await ye(t+30)}var Ha=(i,t,e)=>`<i class="bar ${e}"><i style="width:${Math.max(0,Math.min(100,i/t*100))}%"></i></i>`;var jn={croissant:{n:"Croissant dor\xE9",d:"Rend 90 PV \xE0 un alli\xE9.",hp:90,px:40},cafe:{n:"Grand caf\xE9 cr\xE8me",d:"Rend 260 PV \xE0 un alli\xE9.",hp:260,px:120},macaron:{n:"Macaron \xE0 la violette",d:"Rend 35 PM \xE0 un alli\xE9.",pm:35,px:110},sels:{n:"Sels de r\xE9veil",d:"Rel\xE8ve un alli\xE9 \xE0 terre avec la moiti\xE9 de ses PV.",rev:.5,px:150},festin:{n:"Panier de M\xE8re Cadence",d:"Rend 220 PV \xE0 toute l\u2019\xE9quipe.",hp:220,all:1,px:400}},dr={perche2:{n:"Perche en fer puddl\xE9",w:"aurele",atk:9,px:420,d:"Forg\xE9e avec une poutrelle de la tour. Attaque +9."},cle2:{n:"Cl\xE9 de Montgolfier",w:"seraphine",atk:8,mag:4,px:420,d:"Attaque +8, magie +4."},allu2:{n:"Allumette des f\xE9es",w:"tison",mag:8,px:420,d:"Elle ne s\u2019\xE9teint jamais. Magie +8."},griffe2:{n:"Griffes de granit noir",w:"moufle",atk:9,mag:3,d:"Attaque +9, magie +3."},ruban:{n:"Ruban de l\u2019Aube",w:"aurele",spd:5,mag:5,d:"Vitesse +5, magie +5."}},un={etincelle:{n:"\xC9tincelle",pm:4,el:"feu",p:1.5,mag:1,t:"one",d:"Une lueur ardente frappe un ennemi."},tourbillon:{n:"Coup de perche",pm:6,p:1.75,t:"one",d:"Attaque puissante, remplit l\u2019Embrasement.",emb:14},brasier:{n:"Grand brasier",pm:14,el:"feu",p:1.45,mag:1,t:"all",d:"Le feu de tous les r\xE9verb\xE8res de Paris.",lv:4},souffle:{n:"Souffle chaud",pm:6,heal:2.6,t:"ally",d:"L\u2019air du br\xFBleur soigne un alli\xE9."},bourrasque:{n:"Bourrasque",pm:9,el:"vent",p:1.15,mag:1,t:"all",d:"Une rafale balaie tous les ennemis."},pression:{n:"Sous pression",pm:10,buff:"hate",t:"team",d:"Toute l\u2019\xE9quipe agit plus vite.",lv:4},ascension:{n:"Grande ascension",pm:16,heal:1.9,t:"team",d:"Soigne toute l\u2019\xE9quipe.",lv:5},braise:{n:"Braise",pm:5,el:"feu",p:1.65,mag:1,t:"one",d:"La premi\xE8re le\xE7on de tout mage noir."},givre:{n:"Givre",pm:6,el:"froid",p:1.75,mag:1,t:"one",d:"Le froid des toits en janvier."},cendres:{n:"Pluie de cendres",pm:12,el:"feu",p:1.2,mag:1,t:"all",d:"Des cendres br\xFBlantes tombent sur tous les ennemis.",lv:3},etoile:{n:"\xC9toile noire",pm:20,el:"ombre",p:2.7,mag:1,t:"one",d:"Un sort interdit. Tison ferme les yeux quand il le lance.",lv:6},foudre:{n:"Foudre de goutti\xE8re",pm:7,el:"foudre",p:1.85,mag:1,t:"one",d:"L\u2019orage des toits s\u2019abat sur un ennemi."},granit:{n:"Peau de granit",pm:8,buff:"mur",t:"team",d:"R\xE9duit les d\xE9g\xE2ts subis par l\u2019\xE9quipe."},eboulis:{n:"Grand \xE9boulis",pm:15,el:"pierre",p:1.5,mag:1,t:"all",d:"Sept si\xE8cles de ma\xE7onnerie d\u2019un coup.",lv:5}},Kn={aurele:{n:"Aur\xE8le",r:"Jeune marinier",b:{hp:150,pm:28,atk:15,mag:11,def:8,spd:14},g:{hp:26,pm:5,atk:2.6,mag:1.9,def:1.6,spd:.6},sk:["etincelle","tourbillon","brasier"],w:"Perche de grand-p\xE8re"},tison:{n:"Tison",r:"Petit mage noir",b:{hp:105,pm:46,atk:8,mag:17,def:5,spd:12},g:{hp:18,pm:8,atk:1.3,mag:3,def:1.2,spd:.5},sk:["braise","givre","cendres","etoile"],w:"Allumette g\xE9ante"},seraphine:{n:"S\xE9raphine",r:"A\xE9ronaute",b:{hp:130,pm:40,atk:13,mag:14,def:7,spd:16},g:{hp:22,pm:7,atk:2.2,mag:2.6,def:1.4,spd:.7},sk:["souffle","bourrasque","pression","ascension"],w:"Cl\xE9 de treize"},moufle:{n:"Moufle",r:"Gargouille de Notre-Dame",b:{hp:185,pm:34,atk:16,mag:13,def:12,spd:10},g:{hp:33,pm:5,atk:2.7,mag:2.3,def:2.1,spd:.4},sk:["foudre","granit","eboulis"],w:"Griffes de calcaire"}},Ls={mouchette:{n:"Mouchette",hp:58,atk:13,mag:9,def:4,spd:13,weak:"feu",xp:16,so:14,dr:["croissant",.3],ai:[["att",4],["souffle",1]]},rat:{n:"Rat de cire",hp:84,atk:16,mag:8,def:6,spd:11,weak:"feu",xp:24,so:20,dr:["croissant",.35],ai:[["att",4],["cire",1]]},ossifer:{n:"Ossifer",hp:150,atk:22,mag:18,def:9,spd:11,weak:"pierre",xp:48,so:34,dr:["macaron",.25],ai:[["att",3],["froide",2]]},stryge:{n:"Stryge de suie",hp:950,atk:23,mag:17,def:9,spd:13,weak:"foudre",xp:320,so:260,boss:1,ai:[["att",3],["nuee",2],["serres",2]]},veilleur:{n:"Veilleur d\u2019Os",hp:1750,atk:31,mag:24,def:13,spd:11,weak:"feu",xp:640,so:400,boss:1,ai:[["att",3],["macabre",2],["massue",2]]},baron:{n:"Baron \xC9teignoir",hp:1800,atk:33,mag:30,def:14,spd:14,weak:"vent",xp:0,so:0,boss:1,ai:[["att",3],["eteindre",2],["nuit",2]]},baron2:{n:"Baron du Soleil noir",hp:2500,atk:36,mag:34,def:15,spd:15,weak:"feu",xp:0,so:0,boss:1,ai:[["att",3],["eteindre",2],["nuit",2],["eclipse",2]]}},Va={att:{n:null,p:1,t:1},souffle:{n:"Souffle \xE9teint",p:.8,mag:1,t:1,fx:"dark",pm:6},cire:{n:"Cire br\xFBlante",p:1.2,mag:1,t:1,fx:"feu"},froide:{n:"Lueur froide",p:1.25,mag:1,t:1,fx:"froid"},nuee:{n:"Nu\xE9e de suie",p:.85,mag:1,t:"all",fx:"dark"},serres:{n:"Serres du clocher",p:1.5,t:1},macabre:{n:"Danse macabre",p:.9,mag:1,t:"all",fx:"froid"},massue:{n:"Coup de r\xE9verb\xE8re",p:1.6,t:1},eteindre:{n:"\xC9touffoir",p:1.35,mag:1,t:1,fx:"dark",pm:10},nuit:{n:"Nuit blanche",p:.88,mag:1,t:"all",fx:"dark"},eclipse:{n:"Extinction totale",p:2.1,mag:1,t:"all",fx:"eclipse",charge:1}},Dt={v:1,scene:"quais",f:{},lamps:{},party:{},team:[],items:{},gear:[],so:0,time:0,chests:{}},Ds=i=>Math.round(45*i**1.75);function pi(i){let t=Kn[i],e=Dt.party[i].lv-1,n={};for(let s in t.b)n[s]=Math.round(t.b[s]+t.g[s]*e);for(let s of Dt.gear)if(dr[s].w===i)for(let r of["atk","mag","spd","def"])n[r]+=dr[s][r]||0;return n}var Vi=i=>Kn[i].sk.filter(t=>(un[t].lv||1)<=Dt.party[i].lv),fr=(i,t=1)=>{Dt.items[i]=(Dt.items[i]||0)+t,Dt.items[i]<=0&&delete Dt.items[i]},Ga=()=>{try{return localStorage.setItem("lueurs1",JSON.stringify(Dt)),!0}catch{return!1}},Pu=()=>{try{return JSON.parse(localStorage.getItem("lueurs1"))}catch{return null}},wc=i=>{for(let t in Dt)delete Dt[t];Object.assign(Dt,structuredClone(i))};var Wa=class{constructor(t){this.S=t,this.pos=[0,0],this.h=0,this.npcs={},this.things=[],this.exits=[],this.input={x:0,y:0},this.lock=1,this.steps=0,this.next=16,this.hero=new Fn(yc(),{armed:!0}),this.hero.arm=!0,t.actors.add(this.hero.g),t.blob(this.hero.g),this.tag=ue('<div class="bulleA"></div>',Jt("#ui")),this.tag.hidden=!0,this.amb=null,this.z=1.3}clear(){for(let t in this.npcs)this.S.actors.remove(this.npcs[t].g);this.npcs={},this.things=[],this.exits=[],this.S.props.clear(),this.near=null,this.upd=[],this.amb=null}npc(t,e,n,s,r={}){let a=new Fn(Bi[e](),{armed:r.armed});return a.x=n,a.y=s,a.zz=this.height(n,s,r.z??0),a.g.position.copy(ve(n,s,r.z??a.zz)),a.g.rotation.y=r.ry??0,a.ry0=r.ry??0,a.solid=r.solid??.38,a.st=r.st||"idle",r.scale&&a.g.scale.setScalar(r.scale),this.S.actors.add(a.g),r.noblob||this.S.blob(a.g,e==="chat"?.28:.42),this.npcs[t]=a,r.talk&&this.things.push({a,r:1.5,label:r.label||"Parler",fn:r.talk}),a}del(t){let e=this.npcs[t];e&&(this.S.actors.remove(e.g),this.things=this.things.filter(n=>n.a!==e),delete this.npcs[t])}thing(t,e,n,s,r,a){let o={x:t,y:e,r:n*1.15,label:s,fn:r,when:a};return this.things.push(o),o}polys(t,e){return this.S.m.walk.filter(n=>{let s=0;for(let r=0;r<n.length;r++){let a=n[r],o=n[(r+1)%n.length],l=(o[0]-a[0])*(e-a[1])-(o[1]-a[1])*(t-a[0]);if(!(Math.abs(l)<1e-6)){if(s&&Math.sign(l)!==s)return!1;s=Math.sign(l)}}return!0})}height(t,e,n=this.h){let s=null;for(let r of this.polys(t,e)){let[a,o,l]=r,c=[o[0]-a[0],o[1]-a[1],o[2]-a[2]],u=[l[0]-a[0],l[1]-a[1],l[2]-a[2]],d=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],h=a[2]-(d[0]*(t-a[0])+d[1]*(e-a[1]))/d[2];(s===null||Math.abs(h-n)<Math.abs(s-n))&&(s=h)}return s??0}place(t,e,n,s){this.pos=[t,e],this.h=n??this.height(t,e,0),this.hero.g.position.copy(ve(t,e,this.h)),s!=null&&(this.hero.g.rotation.y=s),this.follow(!0)}follow(t){let e=this.hero.g.position.clone();e.y+=1,this.S.focus.copy(this.hero.g.position),this.S.look(e,innerWidth/innerHeight<.8?1.04:this.z,t)}can(t,e){if(!this.polys(t,e).length)return!1;let s=this.height(t,e);return Math.abs(s-this.h)<.5}blocks(){let t=this.S.m.block.map(e=>[e[0],e[1],e[2]+.16]);for(let e in this.npcs){let n=this.npcs[e];n.solid&&Math.abs(n.zz-this.h)<1&&t.push([n.x,n.y,n.solid+.18])}return t}step(t){let e=this.input,n=Math.min(1,Math.hypot(e.x,e.y)),s=this.hero;if(this.lock||n<.15){(!this.lock||s.st==="run")&&(s.st==="walk"||s.st==="run")&&s.set("idle"),this.mv=!1;return}let r=n>.6?3.9:1.9,a=Math.atan2(e.x,-e.y),o=this.pos[0]+e.x/n*r*t,l=this.pos[1]+e.y/n*r*t,c=(g,_)=>this.can(g,_);for(let[g,_,m]of this.blocks()){let p=o-g,y=l-_,v=Math.hypot(p,y);v<m&&v>1e-4&&(o=g+p/v*m,l=_+y/v*m)}c(o,l)||(c(o,this.pos[1])?l=this.pos[1]:c(this.pos[0],l)?o=this.pos[0]:(o=this.pos[0],l=this.pos[1]));let u=Math.hypot(o-this.pos[0],l-this.pos[1]);this.pos=[o,l],this.h=this.height(o,l),s.g.position.copy(ve(o,l,this.h));let d=Math.atan2(e.x,-e.y),h=s.g.rotation,f=d-h.y;f=Math.atan2(Math.sin(f),Math.cos(f)),h.y+=f*(1-Math.exp(-t*14)),s.set(n>.6?"run":"walk"),this.mv=u>.001,this.steps+=u,this.foot=(this.foot||0)+u,this.foot>(n>.6?1.15:.7)&&(this.foot=0,Ut("pas"));for(let g of this.exits)Math.hypot(o-g.x,l-g.y)<g.r?g.in||(g.in=!0,this.trigger(g.fn)):g.in=!1;if(this.enc&&this.steps>this.next){this.steps=0,this.next=17+Math.random()*16;let g=this.enc();g&&this.trigger(g)}}trigger(t){if(!this.lock)return this.lock++,this.hero.set("idle"),this.input.x=this.input.y=0,this.tag.hidden=!0,Promise.resolve(t()).catch(e=>console.error("ERR scene",e)).finally(()=>{this.lock--})}act(){if(!this.lock&&this.near){let t=this.near;return Ut("ok"),this.trigger(async()=>{if(t.a){this.face(this.hero,t.a);let e=t.a.g.rotation.y;t.a.rig.kind!=="cat"&&this.face(t.a,this.hero),await t.fn(t.a),t.a.g.rotation.y=t.a.ry0??e}else{let e=t.x-this.pos[0],n=t.y-this.pos[1];Math.hypot(e,n)>.1&&(this.hero.g.rotation.y=Math.atan2(e,-n)),await t.fn()}}),!0}return!1}face(t,e){let n=t.g.position,s=e.g?e.g.position:e;t.g.rotation.y=Math.atan2(s.x-n.x,s.z-n.z)}async walk(t,e,n,s="walk",r=2.1){let a=t===this.hero,o=t.g.position,l=o.clone(),c=this.height(e,n,o.y),u=ve(e,n,c),d=l.distanceTo(u)/(s==="run"?3.8:r)*(window.__fast?100:1e3),h=performance.now();this.face(t,u),t.set(s),await new Promise(f=>{let g=()=>{let _=Math.min(1,(performance.now()-h)/d);o.lerpVectors(l,u,_),a&&(this.pos=[o.x,-o.z],this.h=o.y,this.follow()),_<1?requestAnimationFrame(g):f()};g()}),t.set("idle"),a?(this.pos=[e,n],this.h=c):(t.x=e,t.y=n,t.zz=c)}update(t){this.step(t),(!this.lock||this.camF)&&this.follow(),this.hero.update(t);let e=this.S.fx,n=this.v||=new L;this.hero.armed&&Math.random()<t*30&&(this.hero.rig.flame.getWorldPosition(n),e.flame(n.x,n.y,n.z,.3));for(let a in this.npcs){let o=this.npcs[a];o.update(t),o.rig.smoke&&Math.random()<t*7&&(o.rig.smoke.getWorldPosition(n),e.smoke(n.x,n.y,n.z,.32,[.2,.17,.24],.4)),o.rig.kind==="cat"&&Math.random()<t*34&&(o.rig.flame.getWorldPosition(n),e.flame(n.x,n.y,n.z,.42,[.45,.75,1]))}this.upd?.forEach(a=>a(t)),this.amb?.(t);let s=null,r=9;if(!this.lock)for(let a of this.things){if(a.when&&!a.when())continue;let o=a.a?a.a.x:a.x,l=a.a?a.a.y:a.y,c=Math.hypot(o-this.pos[0],l-this.pos[1]);c<a.r&&c<r&&(!a.a||Math.abs(a.a.zz-this.h)<1)&&(r=c,s=a)}if(this.near=s,this.tag.hidden=!s,s){let a=this.hero.g.position.clone();a.y+=2.02;let o=this.S.screen(a);this.tag.style.transform=`translate(${o.x}px,${o.y}px)`,this.tag.textContent!==s.label&&(this.tag.textContent=s.label),Jt("#bA").textContent=s.label.length<11?s.label:"Agir"}Jt("#bA").classList.toggle("actif",!!s)}};var me=Math.random,pe=(i,t)=>i+me()*(t-i),Ec=i=>i[me()*i.length|0],Xa=class{constructor(t){this.S=t}async run({foes:t,plate:e,boss:n=!1,flee:s=!0,onBaron:r=null}){if(window.__nofight)return"win";let a=this.S,o={name:a.name,lamps:[...a.lampT],view:{...a.want},ease:a.ease};this.boss=n,this.flee=s&&!n,this.over=null,this.q=[],this.sel=null,this.busy=!1,this.t=0,this.units=[],this.root=null,this.onBaron=r,Jt("#hud").hidden=!0,Ut("swirl");let l=a.load(e);window.__fast?await l:await a.swirl(l),await je(!0,1);let c=[a.actors.visible,a.props.visible];a.actors.visible=a.props.visible=!1;let u=innerWidth/innerHeight<.8;a.inset=u?Math.min(310,innerHeight*.36):0,a.resize(),await a.plate(e),a.lamps(o.lamps,!0),this.G3=new Oe,a.S.add(this.G3);let d=a.m.cam,h=d.look[0]-d.pos[0],f=d.look[1]-d.pos[1],g=Math.hypot(h,f),_=[h/g,f/g],m=[_[1],-_[0]],p=innerWidth/(innerHeight-a.inset),y=Math.min(1.15,Math.max(.46,p*.68));u&&(y=.56);let v=u?.5:Math.max(0,Math.min(1.9,(1e3-innerHeight)/130));this.gp=(M,I)=>(M+=v,ve(d.pos[0]+_[0]*M+m[0]*I*y,d.pos[1]+_[1]*M+m[1]*I*y,0));let x=Dt.team,R=x.length;x.forEach((M,I)=>{let V=Dt.party[M],k=new Fn(Bi[M](),{armed:!0}),H=this.gp(10.7+[0,1.2,.1,1.35][I],R===1?2.2:[.55,1.75,2.85,3.95][I]+(R===2?.8:R===3?.4:0)+(e==="b_galerie"?.75:0));this.add(k,H,{side:0,id:M,n:Kn[M].n,p:V,s:pi(M),lv:V.lv,atb:pe(25,60)})});let E=t.length;t.forEach((M,I)=>{let V=Ls[M],k=new Fn(Bi[M==="baron2"?"baron":M](),{armed:!0}),H=n?this.gp(e==="b_galerie"?11.7:13.6,-1.75/Math.max(.7,y)*.9):this.gp(12.8+I%2*1.5,-1.75-(E>1?(I-(E-1)/2)*1.75:0));this.add(k,H,{side:1,id:M,n:V.n+(t.filter($=>$===M).length>1?" "+"ABC"[t.slice(0,I).filter($=>$===M).length]:""),s:{...V},f:V,hp:V.hp,lv:1,atb:pe(0,30)})});let A=e==="b_tour"&&this.game?.soleil,P=A&&[A.position.clone(),A.parent,A.s];A&&(this.G3.add(A),A.position.copy(ve(d.pos[0]+_[0]*30-m[0]*3.2,d.pos[1]+_[1]*30-m[1]*3.2,10.2)),A.s=1.9),this.sun=A,this.units.forEach(M=>this.face(M)),a.focus=this.gp(11.6,0),this.home(!0),a.view.z=1.7,a.view.x+=180,a.ease=1.8,this.ui(),this.tick=M=>this.update(M),await je(!1,350),await ye(650),a.ease=4,this.units.filter(M=>!M.side).forEach(M=>M.a.set("ready")),this.live=!0;let w=await new Promise(M=>{this.end=M});this.live=!1,this.closeMenu(),w==="win"?await this.victory():w==="flee"?(Is("Vous prenez la fuite !"),await ye(500)):w==="lose"&&await ye(1200),await je(!0,400),this.root.remove(),this.tick=null,A&&(P[1]?.add(A),A.position.copy(P[0]),A.s=P[2],this.sun=null),a.S.remove(this.G3),a.fx.clear(),this.units=[];for(let M of x){let I=Dt.party[M];w!=="lose"&&I.hp<=0&&(I.hp=1)}return a.inset=0,a.resize(),w!=="lose"&&(await a.plate(o.name),a.lamps(o.lamps,!0),a.want=o.view,a.view={...o.view},a.ease=o.ease),[a.actors.visible,a.props.visible]=c,Jt("#hud").hidden=!1,w!=="lose"&&await je(!1,350),w}add(t,e,n){let s={a:t,home:e.clone(),st:{},...n};return t.g.position.copy(e),(s.id==="mouchette"||s.id==="rat")&&t.g.scale.setScalar(1.12),this.G3.add(t.g),this.S.blob(t.g,s.f?.boss?1.1:s.side?.5:.42),this.units.push(s),s}get heroes(){return this.units.filter(t=>!t.side)}get foes(){return this.units.filter(t=>t.side)}hp(t){return t.side?t.hp:t.p.hp}alive(t){return this.units.filter(e=>e.side===t&&this.hp(e)>0)}face(t,e){let n=e||this.gp(t.side?10.4:13,t.side?1.4:-1.2);t.a.g.rotation.y=Math.atan2(n.x-t.a.g.position.x,n.z-t.a.g.position.z),t.side&&!e&&(t.a.g.rotation.y+=.12)}home(t){let e=this.gp(12,.35);e.y=1.15,this.S.look(e,innerWidth/innerHeight<.8?1.16:1.06,t)}cam(t,e=1.35){let n=(t.a||t).position?t.position.clone():t.a.g.position.clone();n.lerp(this.gp(12,.2),.35),n.y=1.1,this.S.look(n,e)}ui(){this.root=ue('<div id="combat"><div class="win act"></div><div class="win eq"></div><div class="annonce"></div></div>',Jt("#ui")),this.act=this.root.querySelector(".act"),this.act.hidden=!0,this.eq=this.root.querySelector(".eq"),this.heroes.forEach(t=>{t.el=ue(`<div class="h"><b>${t.n}</b><span class="pv"></span><span class="pm"></span><i class="bar atb"><i></i></i><i class="bar emb"><i></i></i></div>`,this.eq)}),this.cur=ue('<div class="viseur"></div>',this.root),this.cur.hidden=!0,this.root.style.setProperty("--eqh",this.eq.offsetHeight+"px")}draw(){for(let e of this.heroes){let n=e.el,s=`${e.p.hp}/${e.p.pm}`;e.k!==s&&(e.k=s,n.children[1].innerHTML=`${e.p.hp}<small>/${e.s.hp}</small>`,n.children[2].innerHTML=`${e.p.pm}<small> PM</small>`,n.classList.toggle("mal",e.p.hp<e.s.hp*.28),n.classList.toggle("ko",e.p.hp<=0)),n.children[3].firstChild.style.transform=`scaleX(${e.atb/100})`,n.children[3].classList.toggle("plein",e.atb>=100),n.children[4].firstChild.style.transform=`scaleX(${e.st.emb?e.st.emb/4:e.p.emb/100})`,n.children[4].classList.toggle("feu",!!e.st.emb),n.classList.toggle("tour",this.sel===e)}let t=this.point||(this.sel&&!this.point?this.sel:null);if(this.cur.hidden=!t,t){let e=t.a.g.position.clone();e.y+=t.a.rig.h*t.a.g.scale.y+(t.a.rig.kind==="bird"?.9:.28);let n=this.S.screen(e);this.cur.style.transform=`translate(${n.x}px,${Math.max(40,n.y)}px)`}}update(t){this.t+=t,this.sun&&this.game.sunUp(t);let e=this.S.fx;for(let r of this.units){r.a.update(t);let a=r.a.g.position,o=r.a.rig.flame;o&&r.a.armed&&me()<t*40&&!r.gone&&(o.getWorldPosition(this.v||=new L),e.flame(this.v.x,this.v.y,this.v.z,.34)),r.a.rig.smoke&&!r.gone&&me()<t*8&&(r.a.rig.smoke.getWorldPosition(this.v||=new L),e.smoke(this.v.x,this.v.y,this.v.z,.34,[.2,.17,.24],.4));let l=r.a.rig.flameC;if(l&&!r.gone&&me()<t*26&&(l.getWorldPosition(this.v||=new L),e.flame(this.v.x,this.v.y,this.v.z,r.f?.boss?1.1:.5,[.2,1,.8])),r.st.emb&&this.hp(r)>0){for(let u=0;u<2;u++)if(me()<t*45){let d=me()*6.28;e.emit({x:a.x+Math.cos(d)*.42,y:a.y+me()*.4,z:a.z+Math.sin(d)*.42,vy:1.6+me(),l:.6,s:.22,s1:.02,c:me()<.5?[1,.55,.12]:[1,.85,.4],a:.8})}let c=.07+.05*Math.sin(this.t*8);r.a.rig.flash(c,c*.55,c*.1)}if(r.side&&r.f.boss&&r.id!=="veilleur"&&me()<t*18&&this.hp(r)>0&&e.smoke(a.x+pe(-.7,.7),a.y+pe(.1,1.2),a.z+pe(-.4,.2),1.1,r.id==="baron2"?[.22,.02,.13]:[.05,.03,.08],.45),r.st.charge&&me()<t*60){let c=me()*6.28,u=me()*3;e.emit({x:a.x+Math.cos(c)*2.6,y:a.y+u,z:a.z+Math.sin(c)*1.6,vx:-Math.cos(c)*3.2,vy:(1.7-u)*1.2,vz:-Math.sin(c)*2,l:.75,s:.3,s1:.05,c:[1,.5,.9]})}}if(!this.live){this.draw();return}let n=!!this.sel,s=this.busy||this.sub?0:n?.3:1;if(s)for(let r of this.units){if(this.hp(r)<=0){r.atb=0;continue}r.atb<100&&!r.cmd&&(r.atb=Math.min(100,r.atb+t*s*(15+r.s.spd*1.55)*(r.st.hate?1.55:1)*(r.f?.boss?.92:1)*(window.__fast?6:1)),r.atb>=100&&r.side&&this.think(r))}if(!this.sel&&!this.busy){let r=this.heroes.find(a=>a.atb>=100&&!a.cmd&&a.p.hp>0);r&&this.command(r)}if(!this.busy&&this.q.length){let r=this.q.shift();this.hp(r.u)>0?(this.busy=!0,this.exec(r).catch(a=>console.error("ERR combat",a)).then(()=>{this.busy=!1,r.u.atb=0,r.u.cmd=null,this.tickSt(r.u),this.check()})):r.u.cmd=null}this.draw()}check(){if(!this.over){if(this.alive(1).length)this.alive(0).length||(this.over="lose");else{let t=this.foes[0];if(t.id==="baron"&&!t.went){t.went=1,this.phase2(t);return}this.over="win"}if(this.over){this.closeMenu(),this.live=!1;let t=this.over;setTimeout(()=>this.end(t),500)}}}tickSt(t){for(let e of["hate","mur","emb"])t.st[e]&&--t.st[e]<=0&&(delete t.st[e],e==="emb"&&t.a.rig.flash(0,0,0));!t.side&&this.hp(t)>0&&t.a.st!=="guard"&&t.a.set(t.p.hp<t.s.hp*.28?"weak":"ready")}async phase2(t){this.busy=!0,this.live=!1,this.closeMenu(),await ye(500),await this.onBaron?.(t.a),Object.assign(t,{id:"baron2",n:Ls.baron2.n,f:Ls.baron2,s:{...Ls.baron2},hp:Ls.baron2.hp,atb:20,gone:!1}),t.a.set("idle"),this.S.shake=14,Ut("dark"),this.S.fx.burst(60,()=>({x:t.a.g.position.x,y:1.5,z:t.a.g.position.z,vx:pe(-5,5),vy:pe(-2,5),vz:pe(-3,3),d:1,l:1,s:.8,s1:.1,c:[1,.2,.7]})),t.a.g.scale.setScalar(1.16),this.S.tint(1.12,.82,.98);for(let e of this.heroes)e.p.hp=Math.min(e.s.hp,Math.max(e.p.hp,0)+Math.round(e.s.hp*.45)),e.p.pm=Math.min(e.s.pm,e.p.pm+30),e.atb=40,e.cmd=null,e.a.set("ready");this.say("Les trois Flammes veillent sur l\u2019\xE9quipe"),Ut("heal"),await ye(1300),this.say("Baron du Soleil noir"),await ye(700),this.busy=!1,this.live=!0}say(t){let e=this.root.querySelector(".annonce");e.innerHTML=`<span class="win">${t}</span>`,clearTimeout(this.sT),this.sT=setTimeout(()=>{e.innerHTML=""},1700)}command(t){if(this.sel=t,this.sub=!1,this.point=null,Ut("move"),window.__auto){this.bot(t);return}let e=this.act;e.hidden=!1,e.innerHTML=`<h3>${t.n}</h3>`;let n=(r,a,o="")=>{let l=ue(`<button class="li">${r}</button>`,e);l.onclick=c=>{c.stopPropagation(),Ut("ok"),a()},o&&(l.disabled=!0)};n("Attaquer",()=>this.target(t,1,r=>this.go(t,{k:"att",t:r}))),n("Pouvoirs",()=>this.list(t,Vi(t.id).map(r=>({t:un[r].n,r:un[r].pm+" PM",d:un[r].d,off:un[r].pm>t.p.pm,f:()=>{let a=un[r];a.t==="one"?this.target(t,1,o=>this.go(t,{k:"sk",s:r,t:o})):a.t==="ally"?this.target(t,0,o=>this.go(t,{k:"sk",s:r,t:o})):this.go(t,{k:"sk",s:r})}}))));let s=Object.keys(Dt.items);n("Objets",()=>this.list(t,s.map(r=>({t:jn[r].n,r:"\xD7"+Dt.items[r],d:jn[r].d,f:()=>jn[r].all?this.go(t,{k:"it",i:r}):this.target(t,0,a=>this.go(t,{k:"it",i:r,t:a}),!!jn[r].rev)}))),s.length?"":1),n("Se d\xE9fendre",()=>this.go(t,{k:"def"})),this.flee&&n("Fuir",()=>this.go(t,{k:"fuir"})),an(e)}list(t,e){this.sub=!0;let n=this.act;n.innerHTML='<div class="desc"></div>';let s=n.querySelector(".desc");e.forEach(r=>{let a=ue(`<button class="li"><span>${r.t}</span><em>${r.r}</em></button>`,n);a.disabled=r.off,a.onpointerenter=()=>{s.textContent=r.d},a.onclick=o=>{o.stopPropagation(),Ut("ok"),r.f()}}),s.textContent=e[0]?.d||"",this.back(t),an(n)}back(t){let e=ue('<button class="li ret">Retour</button>',this.act);e.onclick=n=>{n.stopPropagation(),Ut("no"),this.command(t)}}target(t,e,n,s){this.sub=!0;let r=this.act,a=e?this.alive(1):this.heroes.filter(c=>s?c.p.hp<=0:c.p.hp>0);r.innerHTML=`<h3>${e?"Quelle cible ?":"Pour qui ?"}</h3>`;let o=c=>{this.pickT=null,this.point=null,n(c)};a.forEach(c=>{let u=ue(`<button class="li"><span>${c.n}</span>${e?"":`<em>${c.p.hp}/${c.s.hp}</em>`}</button>`,r);u.onpointerenter=()=>{this.point=c},u.onclick=d=>{d.stopPropagation(),o(c)}}),a.length||ue('<p class="desc">Personne n\u2019en a besoin.</p>',r),this.point=a[0],this.pickT={L:a,ok:o},this.back(t),an(r);let l=Ie.list.mv;Ie.list.mv=c=>{l(c);let u=[...r.querySelectorAll("button")].findIndex(d=>d.classList.contains("cur"));a[u]&&(this.point=a[u])}}tap(t,e){if(!this.pickT)return;let n=null,s=90;for(let r of this.pickT.L){let a=r.a.g.position.clone();a.y+=r.a.rig.h*.5;let o=this.S.screen(a),l=Math.hypot(o.x-t,o.y-e)/(r.f?.boss?2:1);l<s&&(s=l,n=r)}n&&(Ut("ok"),this.pickT.ok(n))}closeMenu(){this.sel=null,this.sub=!1,this.point=null,this.pickT=null,this.act&&(this.act.hidden=!0),Ie.list=null}go(t,e){if(t.cmd=e,this.closeMenu(),e.k==="def"){t.st.def=1,t.a.set("guard"),t.atb=0,t.cmd=null,t.p.pm=Math.min(t.s.pm,t.p.pm+3);return}this.q.push({u:t,...e})}bot(t){let e=this.alive(0),n=this.alive(1),s=e.find(l=>l.p.hp<l.s.hp*.45),r=this.heroes.find(l=>l.p.hp<=0),a=l=>Vi(t.id).includes(l)&&t.p.pm>=un[l].pm,o;n.some(l=>l.st.charge)?o={k:"def"}:r&&Dt.items.sels?o={k:"it",i:"sels",t:r}:s&&a("souffle")?o={k:"sk",s:"souffle",t:s}:s&&Dt.items.cafe?o={k:"it",i:"cafe",t:s}:s&&Dt.items.croissant?o={k:"it",i:"croissant",t:s}:t.id==="moufle"&&a("foudre")&&this.boss?o={k:"sk",s:"foudre",t:n[0]}:t.id==="tison"&&n.length>1&&a("cendres")?o={k:"sk",s:"cendres"}:t.id==="tison"&&a("braise")&&n[0].s.weak==="feu"?o={k:"sk",s:"braise",t:n[0]}:t.id==="tison"&&a("givre")?o={k:"sk",s:"givre",t:n[0]}:s&&Dt.items.festin?o={k:"it",i:"festin"}:t.id==="aurele"&&a("etincelle")&&n[0].s.weak==="feu"?o={k:"sk",s:"etincelle",t:n[0]}:o={k:"att",t:n[0]},window.__log?.(`${t.n} ${o.s||o.i||o.k}`),this.sel=t,setTimeout(()=>this.live&&this.go(t,o),10)}think(t){let e=this.alive(0);if(!e.length)return;if(t.st.charge){t.cmd={k:"e",e:"eclipse"},delete t.st.charge,this.q.push({u:t,...t.cmd});return}let n=t.f.ai,s=n.reduce((o,l)=>o+l[1],0),r=me()*s,a="att";for(let[o,l]of n)if(r-=l,r<0){a=o;break}a==="eclipse"&&t.lastE==="eclipse"&&(a="att"),t.lastE=a,t.cmd={k:"e",e:a==="eclipse"?"charge":a,t:Ec(e)},this.q.push({u:t,...t.cmd})}async move(t,e,n,s="run"){let r=t.a.g.position,a=r.clone(),o=performance.now(),l=window.__fast?40:n;s&&t.a.set(s),this.face(t,e),await new Promise(c=>{let u=()=>{let d=Math.min(1,(performance.now()-o)/l);r.lerpVectors(a,e,d*d*(3-2*d)),d<1?requestAnimationFrame(u):c()};u()})}play(t,e,n){return t.a.play(e,window.__fast?n/8:n)}hurt(t,e,n={}){e=Math.max(1,Math.round(e)),t.side?t.hp=Math.max(0,t.hp-e):(t.p.hp=Math.max(0,t.p.hp-e),t.st.emb||(t.p.emb=Math.min(100,t.p.emb+e/t.s.hp*105))),this.num(t,e,n.crit?"crit":n.weak?"fort":""),t.a.rig.flash(.22,.1,.07),setTimeout(()=>t.a.rig.flash(0,0,0),110);let s=t.a.g.position;if(this.hp(t)<=0)if(t.side)if(t.id==="baron"||t.id==="baron2")t.gone=!0,t.a.set("weak");else{Ut("die"),t.gone=!0,t.a.play("ko",.8);let r=performance.now(),a=t.f.boss?2200:800,o=()=>{let l=(performance.now()-r)/a;t.a.rig.dissolve=Math.min(1,l),me()<.7&&this.S.fx.smoke(s.x+pe(-.4,.4),s.y+pe(.1,t.a.rig.h*.7),s.z,t.f.boss?1.6:.9),me()<.6&&this.S.fx.emit({x:s.x+pe(-.4,.4),y:s.y+pe(.1,t.a.rig.h*.7),z:s.z,vy:1.4,l:1,s:.2,s1:.05,c:[1,.75,.3]}),l<1?requestAnimationFrame(o):t.a.g.visible=!1};o()}else t.a.play("ko",.8),Ut("die"),delete t.st.emb,t.a.rig.flash(0,0,0),t.atb=0;else t.a.st==="guard"||this.play(t,"hit",.42).then(()=>{this.hp(t)>0&&t.a.st==="hit"&&t.a.set(t.side?"idle":t.p.hp<t.s.hp*.28?"weak":"ready")});!t.side&&t.p.emb>=100&&!t.st.emb&&t.p.hp>0&&(t.p.emb=0,t.st.emb=4,Ut("trans"),this.say(`${t.n} s\u2019embrase !`),this.S.fx.circle(s.x,s.y,s.z,[1,.6,.15],1.3,1.2),this.S.fx.burst(40,()=>({x:s.x,y:s.y+.8,z:s.z,vx:pe(-3,3),vy:pe(0,5),vz:pe(-3,3),d:2,l:.9,s:.35,s1:.03,c:[1,.6,.15]})))}num(t,e,n=""){let s=t.a.g.position.clone();s.y+=t.a.rig.h*t.a.g.scale.y*.62;let r=this.S.screen(s),a=ue(`<div class="num ${n}" style="left:${r.x+pe(-14,14)}px;top:${r.y}px">${String(e).split("").map((o,l)=>`<i style="animation-delay:${l*35}ms">${o}</i>`).join("")}</div>`,this.root);n==="fort"&&ue("<small>Faiblesse</small>",a),setTimeout(()=>a.remove(),1100)}dmg(t,e,n,s,r){let a=s?t.s.mag*1.12:t.s.atk,o=!s&&me()<.09,l=(a*2.35+(t.side?0:t.lv*1.6))*n*pe(.92,1.08)-e.s.def*(s?.8:1.35),c=r&&e.s.weak===r;return c&&(l*=1.6),o&&(l*=1.7),t.st.emb&&(l*=1.5),e.st.mur&&(l*=.62),e.a.st==="guard"&&(l*=.42),[Math.max(2,l),{crit:o,weak:c}]}async exec(t){let{u:e}=t,n=this.S,s=n.fx,r=f=>f.a.g.position;e.st.def=0,e.side||e.a.set("ready");let a=f=>f&&this.hp(f)>0?f:Ec(this.alive(e.side?0:1));if(t.k==="fuir"){if(this.say("Tentative de fuite\u2026"),this.heroes.forEach(f=>{f.p.hp>0&&(f.a.g.rotation.y+=Math.PI,f.a.set("run"))}),await ye(900),me()<.75){this.over="flee",this.live=!1,setTimeout(()=>this.end("flee"),50);return}this.heroes.forEach(f=>{f.p.hp>0&&(this.face(f),f.a.set("ready"))}),this.say("Impossible de fuir !");return}if(t.k==="e"&&t.e==="charge"){this.say("Le Baron aspire toute la lumi\xE8re\u2026"),e.st.charge=1,n.darkT=.42,Ut("dark"),await this.play(e,"cast",1.5),e.a.set("idle");return}if(t.k==="att"||t.k==="e"&&!Va[t.e].fx||t.k==="sk"&&t.s==="tourbillon"){let f=a(t.t);if(!f)return;let g=t.k==="e"?Va[t.e]:t.s?un[t.s]:{p:1};t.s&&(e.p.pm-=g.pm),g.n&&this.say(g.n),this.cam(f,1.28);let _=r(f).clone().sub(e.home).normalize(),m=.75+(f.f?.boss?.65:.15)+(e.f?.boss?.75:.1),p=r(f).clone().addScaledVector(_,-m);await this.move(e,p,e.f?.boss?560:380),this.face(e,r(f));let y=t.s==="tourbillon"||e.st.emb&&!e.side?2:1;for(let v=0;v<y&&!(this.hp(f)<=0);v++){let x=this.play(e,"attack",e.f?.boss?.85:.58);Ut("swing"),await ye(e.f?.boss?380:250);let[R,E]=this.dmg(e,f,g.p*(t.s?.62:1),0,null),A=r(f),P=A.y+f.a.rig.h*.5;s.slash(A.x,P,A.z,v?2.4:.4,e.side?[1,.4,.5]:e.id==="moufle"?[.6,.85,1]:[1,.85,.5],n.cam),s.impact(A.x,P,A.z,E.crit||g.p>1.4),Ut(E.crit?"crit":"hit"),n.shake=E.crit||g.p>1.4?16:7,this.hurt(f,R,E),await x}t.s==="tourbillon"&&(e.p.emb=Math.min(100,e.p.emb+14)),await this.move(e,e.home,360),this.face(e),e.a.set(e.side?"idle":"ready"),this.home();return}if(t.k==="it"){let f=jn[t.i];fr(t.i,-1),this.say(f.n),this.play(e,"cast",.9).then(()=>this.hp(e)>0&&e.a.set("ready")),await ye(420);for(let g of f.all?this.alive(0):[t.t])this.cure(g,f);Ut("heal"),await ye(750);return}let o=t.k==="e"?Va[t.e]:un[t.s],l={feu:[1,.45,.1],vent:[.5,1,.75],foudre:[.6,.8,1],pierre:[.9,.7,.45],dark:[.75,.2,.7],froid:[.25,1,.85],ombre:[.6,.25,1],eclipse:[1,.3,.75]}[o.el||o.fx]||[.6,1,.6];e.side||(e.p.pm-=o.pm),this.say(o.n),this.cam(e,1.3);let c=r(e);if(s.circle(c.x,c.y,c.z,l,e.f?.boss?2:1.15,1.2),this.play(e,"cast",1.15).then(()=>this.hp(e)>0&&e.a.set(e.side?"idle":"ready")),s.burst(22,f=>{let g=f*.6;return{t:-f*.018,x:c.x+Math.cos(g)*.7,y:c.y+.1,z:c.z+Math.sin(g)*.7,vy:2.2,l:.7,s:.2,s1:.02,c:l}}),Ut("buff"),await ye(620),o.heal||o.buff){this.home();let f=o.t==="ally"?[t.t]:this.alive(0);for(let g of f)if(o.heal)this.cure(g,{hp:e.s.mag*o.heal*(e.st.emb?1.4:1)*pe(.95,1.05)+18});else{g.st[o.buff]=4;let _=r(g);if(s.circle(_.x,_.y,_.z,o.buff==="mur"?[.8,.7,.5]:[.5,.8,1],1,1),o.buff==="mur")for(let m=0;m<6;m++){let p=m*1.047,y=new Zt(new tr(.14),new _n({color:"#8d97a6",roughness:.9}));s.mesh3(y,1,(v,x)=>{v.position.set(_.x+Math.cos(p+x*4)*.75,_.y+.3+x*1.1,_.z+Math.sin(p+x*4)*.75),v.rotation.set(x*5,x*4,0),v.scale.setScalar(Math.sin(x*3.14))})}}Ut(o.heal?"heal":"buff"),await ye(800);return}let d=o.t==="all"?this.alive(e.side?0:1):[a(t.t)].filter(Boolean);if(!d.length)return;o.t==="all"?this.home():this.cam(d[0],1.32),await ye(140);let h=o.el||o.fx;h==="eclipse"&&(n.darkT=.12,Ut("dark"),await ye(700),n.darkT=1,n.shake=34,Ut("crit"),await this.flashScreen("#ffd9f2"));for(let f of d){let g=r(f),_=f.a.rig.h*f.a.g.scale.y;this.spell(h,g,_)}await ye(h==="foudre"?120:h==="eclipse"?60:480),n.shake=o.t==="all"?16:10;for(let f of d){let[g,_]=this.dmg(e,f,o.p,o.mag,o.el);this.hurt(f,g,_),o.pm&&e.side&&!f.side&&(f.p.pm=Math.max(0,f.p.pm-o.pm))}Ut("hit"),await ye(650),this.home(),await ye(150)}async flashScreen(t){let e=ue(`<div style="position:fixed;inset:0;background:${t};z-index:30;pointer-events:none;transition:opacity .6s"></div>`,document.body);await ye(60),e.style.opacity=0,setTimeout(()=>e.remove(),700)}cure(t,e){let n=t.a.g.position,s=this.S.fx;if(e.rev){if(t.p.hp>0)return;t.p.hp=Math.round(t.s.hp*e.rev),t.a.set("ready"),t.atb=0,this.num(t,t.p.hp,"soin")}if(!(t.p.hp<=0)){if(e.hp){let r=Math.round(Math.min(e.hp,t.s.hp-t.p.hp));t.p.hp+=r,this.num(t,r,"soin")}if(e.pm){let r=Math.min(e.pm,t.s.pm-t.p.pm);t.p.pm+=r,this.num(t,r,"pmn")}t.a.st==="weak"&&t.p.hp>t.s.hp*.28&&t.a.set("ready"),s.burst(30,r=>{let a=r*.9;return{t:-r*.02,x:n.x+Math.cos(a)*.5,y:n.y+.05,z:n.z+Math.sin(a)*.5,vy:1.7,l:.9,s:.24,s1:.04,k:r%3?0:2,c:e.pm?[.4,.6,1]:[.45,1,.55]}})}}spell(t,e,n){let s=this.S.fx,r=e.x,a=e.y,o=e.z;if(t==="feu")Ut("fire"),s.burst(110,l=>{let c=l*.35,u=.75*(1-l/150);return{t:-l*.006,x:r+Math.cos(c)*u,y:a+l%20*.015,z:o+Math.sin(c)*u,vx:-Math.cos(c)*.5,vy:2+me()*2.6,vz:-Math.sin(c)*.5,l:.5+me()*.35,s:.62,s1:.06,c:me()<.3?[1,.8,.3]:[1,.34,.05],a:.6}}),s.emit({x:r,y:a+n*.5,z:o,t:-.3,s:4,s1:1.5,l:.5,c:[1,.4,.1],a:.7});else if(t==="foudre")Ut("bolt"),s.bolt(r,a,o),setTimeout(()=>s.bolt(r+.2,a,o),160),this.flashScreen("rgba(190,215,255,.55)");else if(t==="vent")Ut("wind"),s.burst(120,l=>{let c=l*.42,u=.25+l%40/40*.95;return{t:-l*.006,x:r+Math.cos(c)*u,y:a+l%40/40*2,z:o+Math.sin(c)*u,vx:-Math.sin(c)*4.5,vz:Math.cos(c)*4.5,vy:1.2,d:1,l:.45,s:.3,s1:.05,c:l%4?[.5,1,.8]:[1,1,1],a:.7}}),s.burst(14,l=>({t:-l*.04,x:r+pe(-1,1),y:a+pe(.2,1.6),z:o,vx:3,vy:1,w:3,l:.8,s:.28,k:4,c:[.85,.4,.12]}));else if(t==="pierre"){Ut("rock");for(let l=0;l<12;l++){let c=new Zt(new tr(pe(.14,.36)),new _n({color:Ec(["#b9ab92","#8d8375","#a2978a"]),roughness:1})),u=pe(-.8,.8),d=pe(-.5,.5),h=me()*.35;s.mesh3(c,.95,(f,g)=>{let _=Math.max(0,(g-h)/(1-h));f.visible=g>h,f.position.set(r+u,a+5*(1-Math.min(1,_*1.7))**1.5+.1,o+d),f.rotation.set(g*6,g*5,0),f.scale.setScalar(_>.8?(1-_)*5:1)})}setTimeout(()=>s.burst(26,()=>({x:r+pe(-.8,.8),y:a+.1,z:o+pe(-.5,.5),vx:pe(-1.5,1.5),vy:pe(.5,2),l:.9,s:.5,s1:1.2,k:1,c:[.45,.38,.3],a:.45})),420)}else if(t==="froid")Ut("wind"),s.burst(70,l=>{let c=l*.7;return{t:-l*.006,x:r+Math.cos(c)*.6,y:a+me()*n,z:o+Math.sin(c)*.6,vy:.6,l:.8,s:.32,s1:.05,k:l%3?0:2,c:[.2,1,.85]}}),s.circle(r,a,o,[.2,1,.85],1.2,.8);else if(t==="ombre"){Ut("dark");let l=new Zt(new vs(.7,24,18),new Ye({color:"#05020a"}));l.position.set(r,a+n*.55,o),s.mesh3(l,1,(c,u)=>c.scale.setScalar(u<.7?u*1.7:Math.max(.01,(1-u)*4))),s.burst(140,c=>{let u=c*.37,d=1.9-c%30*.02;return{t:-c*.004,x:r+Math.cos(u)*d,y:a+n*.55+Math.sin(u*1.7)*1.2,z:o+Math.sin(u)*d*.6,vx:-Math.cos(u)*3.4,vy:-Math.sin(u*1.7)*2.2,vz:-Math.sin(u)*2,l:.55,s:.4,s1:.05,k:c%5?0:2,c:c%3?[.5,.15,1]:[1,.6,.95]}}),setTimeout(()=>this.S.fx.impact(r,a+n*.55,o,1),520)}else Ut("dark"),s.burst(60,l=>{let c=l*.5;return{t:-l*.006,x:r+Math.cos(c)*1.3,y:a+me()*n*1.1,z:o+Math.sin(c)*1.3,vx:-Math.cos(c)*2.4,vz:-Math.sin(c)*2.4,l:.6,s:.5,s1:.1,c:[.65,.12,.6]}}),s.burst(18,()=>({x:r+pe(-.4,.4),y:a+me()*n,z:o,vy:.6,l:1,s:.5,s1:1.3,k:1,c:[.05,.02,.07],a:.6}))}async victory(){let t=this.foes,e=t.reduce((l,c)=>l+c.f.xp,0),n=t.reduce((l,c)=>l+c.f.so,0),s=t.filter(l=>l.f.dr&&me()<l.f.dr[1]).map(l=>l.f.dr[0]);if(!e)return;za("win"),this.heroes.forEach(l=>{l.p.hp>0&&(l.a.set("win"),l.a.g.rotation.y=.25)});let r=this.gp(10.6,1.9);r.y=1,this.S.ease=2,this.S.look(r,1.7),await ye(1300),Dt.so+=n,s.forEach(l=>fr(l));let a=[];for(let l of this.heroes){let c=l.p;if(!(c.hp<=0))for(c.xp+=e;c.xp>=Ds(c.lv);){c.xp-=Ds(c.lv);let u=Vi(l.id).length;c.lv++;let d=pi(l.id);c.hp=Math.min(d.hp,c.hp+40),c.pm=Math.min(d.pm,c.pm+10);let h=Vi(l.id);a.push(`<b>${l.n}</b> passe au niveau ${c.lv}${h.length>u?` et apprend <b>${un[h[h.length-1]].n}</b>`:""}`)}}let o=ue(`<div class="win bilan"><h3>Victoire</h3><p>${e} points d\u2019exp\xE9rience<br>${n} sous${s.map(l=>`<br>${jn[l].n}`).join("")}</p>${a.map(l=>`<p class="up">${l}</p>`).join("")}<button class="li cur">Continuer</button></div>`,Jt("#ui"));a.length&&Ut("trans"),await new Promise(l=>{let c=()=>{o.remove(),Ie.list=null,Ut("ok"),l()};o.querySelector("button").onclick=u=>{u.stopPropagation(),c()},Ie.list={mv(){},ok:c},window.__auto&&setTimeout(c,40)})}};var Be=Math.PI,le=Math.random;function Iu(i){let{S:t,F:e}=i,n=e.hero,s=[4.6,8.4,-1.5],r=(x,R=.8)=>new _n({color:x,roughness:R}),a=async x=>{let R=t.m.lamps.find(w=>w.g==="L"+x),E=Dt.lamps[Dt.scene]||=[0,0,0],A=ve(...R.p);e.face(n,A);let P=n.play("lamp",1.3);await ye(480),E[x]?(E[x]=0,Ut("off")):(E[x]=1,t.fx.spark(A.x,A.y,A.z,[1,.75,.35],26,2.2),t.fx.emit({x:A.x,y:A.y,z:A.z,s:.5,s1:4.5,l:.7,c:[1,.6,.2],a:.8}),za("lampe"),Ut("fire")),t.lamps(E),await P,n.set("idle"),Ga()},o=()=>t.m.lamps.forEach(x=>{let R=+x.g[1],E=()=>!!(Dt.lamps[Dt.scene]||[])[R];e.thing(x.p[0],x.p[1],1.35,"Allumer",()=>a(R),()=>!E()),e.thing(x.p[0],x.p[1],1.35,"\xC9teindre",()=>a(R),E)}),l=()=>e.upd.push(x=>{let R=Dt.scene==="galerie";t.m.lamps.forEach(E=>{let A=+E.g[1];if(!t.hasL||t.lampW[A]<.2)return;let P=ve(...E.p);if(R)for(let w=0;w<2;w++)le()<x*60&&t.fx.flame(P.x+(le()-.5)*.4,P.y-.45,P.z+(le()-.5)*.4,1.15);else le()<x*3&&t.fx.emit({x:P.x+(le()-.5)*.9,y:P.y-le()*.3,z:P.z+.2,vy:.25,vx:(le()-.5)*.3,w:.5,l:2,s:.09,s1:.02,c:[1,.8,.4]})})});function c(){let x=new Oe,R=r("#7a4d2c",.7),E=new _n({color:"#e9dcc0",roughness:.9,side:qe}),A=(I,V,k,H,$,G,Q)=>{let W=new Zt(new Ii(I,V,k),Q);return W.position.set(H,$,G),W};for(let I=0;I<4;I++){let V=new Oe;V.rotation.z=I*Be/2+.5,V.add(A(.12,3.5,.1,0,1.75,0,R),A(.05,2.7,.05,.62,2,0,R));for(let H=0;H<9;H++)V.add(A(.64,.05,.05,.31,.7+H*.33,0,R));let k=new Zt(new Dn(.56,2.62),E);k.position.set(.33,2.02,-.035),V.add(k),x.add(V)}x.add(new Zt(new vs(.2,16,12),R));let[P,w,M]=t.m.pts.moulin;x.position.copy(ve(P,w-.1,M)),t.props.add(x),e.upd.push(I=>{x.rotation.z-=.6*I})}let u=(x,R=3,E=.1)=>A=>{if(le()<A*R){let P=n.g.position;t.fx.emit({x:P.x+(le()-.5)*15,y:P.y+le()*3.5,z:P.z+(le()-.6)*9,vy:.14,vx:(le()-.5)*.3,w:.8,l:5,s:E,c:x,a:.7})}},d=x=>R=>{if(le()<R*2.2){let E=n.g.position;t.fx.emit({x:E.x+(le()-.5)*16,y:E.y+4+le()*3,z:E.z+(le()-.6)*9,vx:.5+le()*.6,vy:-.75,w:2.4,l:6,s:.17,k:4,c:le()<.5?[.8,.35,.1]:[.75,.5,.15],a:1})}x?.(R)};async function h(){let x=e.npcs.barque,[R,E,A]=s;n.g.visible=!0,n.set("stand");let P=0,w=!0;for(e.upd.push(H=>{if(!w)return;P=Math.min(1,P+H/(window.__fast?.4:7));let $=1-(1-P)**2,G=7.4+(R-7.4)*$,Q=21+(E-21)*$,W=-2.1+(A+2.1)*Math.max(0,(P-.45)/.55)**1.5;x.g.position.copy(ve(G,Q,W)),n.g.position.copy(ve(G+.05,Q-.05,W+.17+x.off[1])),n.g.rotation.y=-.25,x.g.rotation.y=-2.2+2.32*$*$,t.focus.copy(n.g.position);let ct=n.g.position.clone();ct.y+=1,t.look(ct,innerWidth>innerHeight*.8?1.45:1.1),P<.95&&le()<H*20&&t.fx.emit({x:G+(le()-.5),y:-2,z:-Q-1.2,vz:-.6,vx:(le()-.5)*.4,vy:.15,l:1.2,s:.2,s1:.5,k:1,c:[.6,.7,.9],a:.25})});P<1;)await ye(60);await ye(400),w=!1,t.ease=3;let M=n.g.position.clone(),I=ve(4.3,4.5,0),V=performance.now(),k=window.__fast?60:750;n.set("run"),e.face(n,I),Ut("swing"),await new Promise(H=>{let $=()=>{let G=Math.min(1,(performance.now()-V)/k);n.g.position.lerpVectors(M,I,G),n.g.position.y+=Math.sin(G*Be)*1.1,G<1?requestAnimationFrame($):H()};$()}),Ut("pas"),n.set("idle"),e.place(4.3,4.5,0,Be),t.ease=4,Dt.f.arr=1,Dt.at=[...e.pos],Ga()}async function f(){await je(!0),Jt("#hud").hidden=!0,n.g.visible=!1,await t.plate("pano"),t.lamps([1],!0),t.ease=.55;let x=new Fn(Mc());x.g.scale.setScalar(1.25),t.S.add(x.g);let R=0,E=window.__fast?1:11;for(e.clear(),e.upd=[A=>{R+=A,x.update(A);let P=Math.min(1,R/E);x.g.position.copy(ve(-9+P*13.5,4+P*13,14.5+P*8.5+Math.sin(R*.8)*.25)),x.g.rotation.y=R*.12;let w=x.rig.flame.getWorldPosition(new L);le()<A*50&&t.fx.flame(w.x,w.y,w.z,1.1),t.look(x.g.position.clone(),innerWidth>innerHeight?1.25:1)}],t.view={x:400,y:500,z:1.2},await je(!1,900);R<E;)await ye(100);await je(!0,900),t.S.remove(x.g),n.g.visible=!0,t.ease=4,await y("tour")}let g=x=>async()=>{let R=await ur("O\xF9 allez-vous ?",[...x.map(E=>E[0]),"Rester ici"],{auto:window.__dest||0});x[R]?await y(...x[R][1]):await e.walk(n,e.pos[0],-7.2)},_=x=>e.exits.push({x:0,y:-9.2,r:1.9,fn:g(x)}),m=(x,R=2)=>d(u(x,R)),p={louvre:{t:["Le Louvre","La cour et sa pyramide"],start:[0,-6.6],ry:Be,set(){o(),l(),e.amb=u([1,.8,.5],3),_([["Les quais de Seine",["quais",[-.8,3.6],Be]],["L\u2019Op\xE9ra",["opera"]]])}},opera:{t:["L\u2019Op\xE9ra","La place et le grand perron"],start:[0,-6.6],ry:Be,set(){o(),l(),e.amb=m([.7,.7,1]);let[x,R]=t.m.pts.porte;e.thing(x,R,1.4,"Entrer",async()=>{Ut("door"),await y("opint")}),_([["Le Louvre",["louvre"]],["L\u2019Arc de Triomphe",["arc"]]])}},opint:{t:["L\u2019Op\xE9ra","Le grand escalier"],start:[0,-6.4],ry:Be,set(){o(),e.amb=u([1,.8,.4],4,.08),e.upd.push(x=>t.m.lamps.forEach(R=>{let E=+R.g[1];t.lampW[E]>.2&&le()<x*30&&t.fx.flame(ve(...R.p).x+(le()-.5)*.5,R.p[2]-.1,ve(...R.p).z+(le()-.5)*.5,.3)})),e.thing(0,-7.8,1.4,"Sortir",async()=>{Ut("door"),await y("opera",[0,7.4],0)})}},arc:{t:["L\u2019Arc de Triomphe","En haut des Champs-\xC9lys\xE9es"],start:[0,-6.6],ry:Be,set(){o(),l(),e.amb=m([.7,.7,1]),e.upd.push(x=>{for(let R=0;R<2;R++)le()<x*50&&t.fx.flame((le()-.5)*.5,.7,-19.7+(le()-.5)*.5,1.5)}),_([["L\u2019Op\xE9ra",["opera"]],["Le Champ-de-Mars",["champ"]]])}},sacre:{t:["Le Sacr\xE9-C\u0153ur","Le parvis"],start:[0,-6.6],ry:Be,set(){o(),l(),e.amb=m([1,.6,.35],1.5),_([["La place de Montmartre",["butte",[0,15.4],0]]])}},champ:{t:["Le Champ-de-Mars","Au pied de la tour Eiffel"],start:[0,-6.6],ry:Be,set(){o(),l(),e.amb=m([.7,.7,1]);let[x,R]=t.m.pts.tour;e.thing(x,R,1.6,"Monter",()=>y("tour")),_([["L\u2019Arc de Triomphe",["arc"]],["Les quais de Seine",["quais",[0,2.5],0]]])}},quais:{t:["Les quais de Seine","Au pied du ballon"],start:[0,-6.6],ry:Be,set(){o(),l(),e.amb=d(u([.6,.7,1],2)),e.npc("barque","barque",s[0],s[1],{z:s[2],solid:0,noblob:1,ry:.12});let[x,R]=t.m.pts.bateau;e.thing(x+1.4,R-.1,1.5,"Embarquer",async()=>{let P=await ur("O\xF9 allez-vous ?",["Notre-Dame, en barque","Le Louvre, en barque","La tour Eiffel, en ballon","Rester \xE0 quai"],{auto:window.__dest||0});P===0?await y("galerie"):P===1?await y("louvre"):P===2&&await f()});let[E,A]=t.m.exits.cata;e.thing(E,A,1.9,"Entrer",async()=>{Ut("door"),await y("cata")}),e.exits.push({x:-.2,y:-9,r:1.35,fn:()=>y("butte",[.3,-7.4],Be)})}},butte:{t:["La Butte Montmartre","Place du Lapin de Lune"],start:[.3,-7.4],ry:Be,set(){c(),o(),l(),e.amb=d(u([1,.6,.35],1.5));let[x,R]=t.m.pts.porte;e.thing(x,R,1.35,"Entrer",async()=>{Ut("door"),await y("atelier")}),e.exits.push({x:.3,y:-9.3,r:1.5,fn:()=>y("quais",[-.3,-6.8],Be)}),e.thing(0,17,1.5,"Monter",()=>y("sacre"))}},atelier:{t:["Horlogerie Cadence","Quarante-deux pendules, aucune \xE0 l\u2019heure"],start:[-4.2,-1],ry:1.2,set(){t.lamps([1],!0),Dt.lamps.atelier=[1,0,0],e.amb=x=>{let R=ve(...t.m.lamps[0].p);le()<x*45&&t.fx.flame(R.x+(le()-.5)*.7,R.y-.4,R.z-.25,.75),u([1,.75,.4],2,.07)(x)},e.thing(-5,-1.4,1.5,"Sortir",async()=>{Ut("door"),await y("butte",[4.9,-.4],.4)})}},galerie:{t:["Notre-Dame","Galerie des Chim\xE8res"],start:[-5.4,-2.6],ry:1.3,set(){l(),o(),e.amb=u([.8,.7,1],3),e.thing(-6.6,-2.6,1.3,"Redescendre",()=>y("quais",[-.8,3.6],Be))}},cata:{t:["Les catacombes","L\u2019Empire des Ombres"],start:[-6.2,.4],ry:1.2,set(){l(),o(),e.amb=u([.3,1,.85],7,.12),e.thing(-7.2,.6,1.2,"Remonter",()=>y("quais",[5.4,-1.2],-.8))}},tour:{t:["La tour Eiffel","Le sommet"],start:[0,-4.4],ry:Be,set(){l(),o(),e.amb=u([1,.4,.9],8,.12);for(let x of[-4.5,4.5])e.thing(x,-7.2,1.3,"Redescendre",()=>y("champ",[0,6.6],Be))}}};async function y(x,R,E){await je(!0,380),Jt("#hud").hidden=!1,Jt("#but").hidden=!0,e.clear(),e.enc=null;let A=p[x]||p.quais;p[x]||(x="quais",R=null),Dt.scene=x,await t.plate(x),t.m.block=t.m.block.filter(M=>!M.id),t.lamps(Dt.lamps[x]||[0,0,0],!0),n.g.visible=!0,n.set("idle"),e.z=x==="atelier"?1.12:x==="tour"?1.02:1.3;let P=R||A.start;e.h=0,A.set();let w=x==="quais"&&!Dt.f.arr;w&&e.npcs.barque.g.position.copy(ve(7.4,21,-2.1)),e.place(P[0],P[1],e.height(P[0],P[1],P[1]>6?3:0),E??A.ry),t.view.z=e.z*1.12,Dt.at=[P[0],P[1]],Ga(),Jt("#bA").textContent="Agir",w&&(n.g.visible=!1),await je(!1,420),Cu(...A.t),w&&(e.lock++,h().catch(M=>console.error("ERR arrivee",M)).finally(()=>{e.lock--}))}return{go:y,intro:()=>y("quais",[4.3,4.5],Be),Z:p}}var De=new Ua(Jt("#jeu"));Ie.stage=De;var Qt=new Wa(De),mi=new Xa(De),mr={S:De,F:Qt,battle:mi},C1=JSON.stringify(Dt),$a=Iu(mr);mr.story=$a;mi.game=mr;window.__g={G:Dt,S:De,F:Qt,battle:mi,story:$a,game:mr};var Tc=0,Ac=0,qa=0;function Du(i){requestAnimationFrame(Du);let t=Math.min(.05,(i-Tc)/1e3||.016),e=i-Tc;if(Tc=i,P1(i),!window.__pause){try{mi.tick?mi.tick(t*(window.__fast?2:1)):De.m&&Qt.update(t),De.frame(t)}catch(n){console.error("ERR boucle",n)}De.m&&!Jt("#ui .titre")&&(Dt.time+=t),e<200&&(qa=qa*.97+e*.03,qa>27&&++Ac>120&&(De.dpr||2)>1?(De.dpr=Math.max(1,(De.dpr||Math.min(2,devicePixelRatio))-.25),De.resize(),Ac=0):qa<=27&&(Ac=0))}}var pr={},Lu=0,Ya=!1;function P1(i){let t=null;try{for(let c of navigator.getGamepads?.()||[])if(c&&c.connected){t=c;break}}catch{}if(!t){Ya&&(Ya=!1,Qt.input.x=Qt.input.y=0);return}let e=c=>!!t.buttons[c]?.pressed,n=c=>Math.abs(c)<.25?0:c,s=c=>{let u=e(c),d=pr[c];return pr[c]=u,u&&!d},r=n(t.axes[0]||0)+(e(15)?1:0)-(e(14)?1:0),a=-n(t.axes[1]||0)+(e(12)?1:0)-(e(13)?1:0),o=Math.hypot(r,a);if(o>1&&(r/=o,a/=o),s(0)&&(Hi(),Ps()||(Ie.list?Ie.list.ok():Qt.act())),s(1)&&Jt("#ui .ret")?.click(),s(9)){let c=Jt("#ui .ret");c?c.click():Pc()}let l=Ie.list?a>.5||r<-.5?-1:a<-.5||r>.5?1:0:0;l&&(l!==pr.d||i>Lu)&&(Ie.list.mv(l),Lu=i+(l!==pr.d?380:150)),pr.d=l,Qn===null&&(o>0||Ya)&&(Qt.input.x=Ie.list?0:r,Qt.input.y=Ie.list?0:a),Ya=o>0}addEventListener("gamepadconnected",()=>Is("<b>Manette connect\xE9e</b><br>Stick ou croix pour bouger, A pour agir, B pour revenir, Start pour le menu",4200));requestAnimationFrame(Du);addEventListener("resize",()=>De.resize());document.addEventListener("visibilitychange",()=>Tu(document.hidden));var dn={},Za=Jt("#joy"),Uu=Jt("#joy i"),Qn=null,Rc=0,Cc=0;var Nu=()=>{if(Qn!==null)return;let i=(dn.ArrowRight||dn.KeyD?1:0)-(dn.ArrowLeft||dn.KeyA?1:0),t=(dn.ArrowUp||dn.KeyW?1:0)-(dn.ArrowDown||dn.KeyS?1:0),e=Math.hypot(i,t)||1,n=dn.ShiftLeft?.5:1;Qt.input.x=Ie.list?0:i/e*n,Qt.input.y=Ie.list?0:t/e*n};addEventListener("keydown",i=>{if(i.repeat&&!/Arrow/.test(i.code))return;dn[i.code]=1;let t=Ie.list;if(/Arrow|Space/.test(i.code)&&i.preventDefault(),/Enter|Space|KeyE/.test(i.code)){if(Hi(),i.preventDefault(),Ps())return;if(t)return t.ok();Qt.act()}else if(t&&/ArrowUp|ArrowLeft|KeyW/.test(i.code))t.mv(-1);else if(t&&/ArrowDown|ArrowRight|KeyS/.test(i.code))t.mv(1);else if(/Escape|KeyM|Backspace/.test(i.code)){let e=Jt("#ui .ret");e?e.click():Pc()}Nu()});addEventListener("keyup",i=>{dn[i.code]=0,Nu()});addEventListener("blur",()=>{for(let i in dn)dn[i]=0;Qn=null,Za.hidden=!0,Qt.input.x=Qt.input.y=0});var Ja=Jt("#jeu");Ja.addEventListener("pointerdown",i=>{if(Hi(),!Ps()){if(mi.tick){mi.tap(i.clientX,i.clientY);return}Qt.lock||Qn!==null||(Qn=i.pointerId,Ja.setPointerCapture?.(Qn),Rc=i.clientX,Cc=i.clientY,Za.hidden=!1,Za.style.transform=`translate(${Rc}px,${Cc}px)`,Uu.style.transform="")}});Ja.addEventListener("pointermove",i=>{if(i.pointerId!==Qn)return;let t=i.clientX-Rc,e=i.clientY-Cc,n=Math.hypot(t,e),s=52;n>s&&(t*=s/n,e*=s/n),Uu.style.transform=`translate(${t}px,${e}px)`,Qt.input.x=t/s,Qt.input.y=-e/s});var I1=i=>{i.pointerId===Qn&&(Qn=null,Za.hidden=!0,Qt.input.x=Qt.input.y=0)};for(let i of["pointerup","pointercancel","lostpointercapture"])Ja.addEventListener(i,I1);Jt("#ui").addEventListener("pointerdown",i=>{Hi(),i.target.closest(".bulle")&&Ps()});Jt("#bA").addEventListener("pointerdown",i=>{i.preventDefault(),Hi(),Ps()||Qt.act()});Jt("#bM").addEventListener("click",()=>Pc());document.addEventListener("contextmenu",i=>i.preventDefault());function Pc(){if(Qt.lock||mi.tick||Jt(".modal"))return;Qt.lock++,Qt.input.x=Qt.input.y=0,Ut("ok");let i=ue('<div class="modal"><div class="win menu"><nav></nav><section></section></div></div>',Jt("#ui")),t=i.querySelector("nav"),e=i.querySelector("section"),n=()=>{i.remove(),Ie.list=null,Qt.lock--},s={\u00C9quipe(){e.innerHTML=Dt.team.map(l=>{let c=pi(l),u=Dt.party[l],d=Dt.gear.filter(h=>dr[h].w===l).map(h=>dr[h].n);return`<article><header><h3>${Kn[l].n}</h3><span>${Kn[l].r}, niveau ${u.lv}</span></header><div class="jauges"><label>PV ${u.hp}/${c.hp}${Ha(u.hp,c.hp,"pv")}</label><label>PM ${u.pm}/${c.pm}${Ha(u.pm,c.pm,"pm")}</label><label>Exp. ${u.xp}/${Ds(u.lv)}${Ha(u.xp,Ds(u.lv),"xp")}</label></div><p>Attaque ${c.atk}, magie ${c.mag}, d\xE9fense ${c.def}, vitesse ${c.spd}</p><p>${[Kn[l].w,...d].slice(d.length?1:0).join(", ")}</p><p class="pouv">${Vi(l).map(h=>un[h].n).join(", ")}</p></article>`}).join("")},Objets(){e.innerHTML=`<p class="so">${Dt.so} sous</p>`;let l=Object.keys(Dt.items);l.length||(e.innerHTML+="<p>Le sac est vide. Anatole, sur les quais, vend de quoi le remplir.</p>");for(let c of l){let u=jn[c],d=ue(`<button class="li"><span>${u.n}<small>${u.d}</small></span><em>\xD7${Dt.items[c]}</em></button>`,e);d.onclick=async()=>{let h=f=>{let g=pi(f),_=Dt.party[f];u.hp&&(_.hp=Math.min(g.hp,_.hp+u.hp)),u.pm&&(_.pm=Math.min(g.pm,_.pm+u.pm)),u.rev&&(_.hp=Math.max(_.hp,Math.round(g.hp*.5)))};if(u.all)Dt.team.forEach(h);else{i.style.visibility="hidden";let f=await ur(`${u.n} : pour qui ?`,[...Dt.team.map(g=>`${Kn[g].n} (${Dt.party[g].hp}/${pi(g).hp} PV, ${Dt.party[g].pm}/${pi(g).pm} PM)`),"Annuler"]);if(i.style.visibility="",f>=Dt.team.length){s.Objets(),an(i);return}h(Dt.team[f])}fr(c,-1),Ut("heal"),s.Objets(),an(i)}}},Qu\u00EAte(){let l=Dt.f,c=(u,d,h)=>`<li class="${u?"fait":""}"><b>${d}</b><span>${h}</span></li>`;e.innerHTML=`<p class="so">${Jt("#but").textContent}</p><ul class="quete">${c(l.flb,"Flamme de la Butte",l.flb?"Retrouv\xE9e au moulin de Montmartre":"\xC0 Montmartre, d\u2019apr\xE8s M\xE8re Cadence")}${c(l.flc,"Flamme de la Cit\xE9",l.flc?"Reprise \xE0 la Stryge de suie":"Quelque part \xE0 Notre-Dame")}${c(l.flo,"Flamme des Ombres",l.flo?"Confi\xE9e par le Veilleur d\u2019Os":"Sous la terre de Paris")}${c(l.fin,"Le Grand Phare",l.fin?"Rallum\xE9, avec le Baron":"Au sommet de la tour Eiffel")}${l.enf?c(l.rub,"Les lucioles de Lison",l.rub?"Rendues \xE0 Lison":`${["lu_butte","lu_galerie","lu_cata"].filter(u=>l[u]).length} sur 3 retrouv\xE9es`):""}</ul>`},Options(){e.innerHTML="";let l=(c,u)=>{let d=ue(`<button class="li">${c}</button>`,e);d.onclick=u};l(Sc()?"Couper les bruitages":"Remettre les bruitages",()=>{Eu(!Sc()),s.Options(),an(i)}),document.fullscreenEnabled&&l(document.fullscreenElement?"Quitter le plein \xE9cran":"Passer en plein \xE9cran",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{Is("Le plein \xE9cran n\u2019est pas autoris\xE9 ici.")}s.Options(),an(i)}),l("Retour \xE0 l\u2019\xE9cran-titre",async()=>{n(),Qt.lock++,await je(!0),Qt.lock--,Ic()}),ue('<p class="aide">Au doigt : glisser n\u2019importe o\xF9 sur le d\xE9cor pour marcher ou courir, bouton de droite pour agir. Au clavier : fl\xE8ches, Entr\xE9e, \xC9chap. \xC0 la manette : stick ou croix, A pour agir, B pour revenir, Start pour le menu. Pr\xE8s d\u2019un r\xE9verb\xE8re, le bouton de droite l\u2019allume ou l\u2019\xE9teint. La position se sauvegarde \xE0 chaque changement de lieu.</p>',e)}};for(let l of["\xC9quipe","Objets","Qu\xEAte"])delete s[l];let r=null,a=l=>{r=l,[...t.children].forEach(c=>c.classList.toggle("on",c.textContent===l)),s[l](),an(i)};Object.keys(s).forEach(l=>{let c=ue(`<button>${l}</button>`,t);c.onclick=()=>{Ut("move"),a(l)}});let o=ue('<button class="ret">Fermer</button>',t);o.onclick=()=>{Ut("no"),n()},i.onclick=l=>{l.target===i&&n()},a("Options")}async function Ic(){Jt("#hud").hidden=!0,Qt.clear(),Qt.hero.g.visible=!1,Qt.lock=1,Qt.enc=null,await De.plate("pano"),De.lamps([1],!0),De.ease=.25,De.view={x:1130,y:500,z:1},De.want={x:1260,y:470,z:1.14};let t=Pu(),e=0;Qt.upd=[o=>{e+=o,De.lampT[0]=.72+.28*Math.sin(e*.5),Math.random()<o*3&&De.fx.emit({x:(Math.random()-.5)*50,y:4+Math.random()*6,z:-20-Math.random()*30,vy:.6,w:2,l:7,s:.45,s1:.1,c:[1,.75,.35],a:.7})}];let n=ue('<div class="titre"><div><h1>Lueurs <small>de</small> Lut\xE8ce</h1><p>Visite des d\xE9cors</p></div><div class="m"></div></div>',Jt("#ui")),s=n.querySelector(".m"),r=(o,l)=>{let c=ue(`<button class="li win">${o}</button>`,s);c.onclick=async()=>{Hi(),Ut("ok"),Ie.list=null,s.remove(),await je(!0,600),n.remove(),l()}};t&&r("Continuer",async()=>{wc(t),await $a.go(Dt.scene,Dt.at),Qt.lock=0}),r("Nouvelle partie",async()=>{wc(JSON.parse(C1)),await $a.intro(),Qt.lock=Math.max(0,Qt.lock-1)});let a=ue('<button class="li win">Installer le jeu</button>',s);a.hidden=!Gi,Lc=()=>{a.hidden=!Gi,s.isConnected&&an(s)},a.onclick=async()=>{if(!Gi)return;Ut("ok");let o=Gi;Gi=null,a.hidden=!0,an(s);try{await o.prompt()}catch{}},an(s),Jt("#charge")?.remove(),await je(!1,900)}var Gi=null,Lc=null;addEventListener("beforeinstallprompt",i=>{i.preventDefault(),Gi=i,Lc?.()});addEventListener("appinstalled",()=>{Gi=null,Lc?.(),Is("<b>Jeu install\xE9</b>")});try{"serviceWorker"in navigator&&window.top===window&&location.protocol!=="file:"&&navigator.serviceWorker.register("sw.js").catch(()=>0)}catch{}mr.title=Ic;Ic().catch(i=>{console.error("ERR titre",i);let t=Jt("#charge");t&&(t.innerHTML="<p>Le d\xE9cor n\u2019a pas pu se charger. V\xE9rifiez la connexion, puis rechargez la page.</p>")});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
