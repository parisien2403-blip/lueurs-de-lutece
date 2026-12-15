(()=>{var zu=Object.defineProperty;var Hu=(i,t)=>{for(var e in t)zu(i,e,{get:t[e],enumerable:!0})};var Vu=0,Vc=1,Gu=2;var Jh=1,tc=2,Wn=3,hi=0,en=1,qe=2,li=0,os=1,us=2,Gc=3,Wc=4,ec=5,wi=100,Wu=101,Xu=102,qu=103,Yu=104,$u=200,nc=201,Zu=202,Ju=203,Io=204,$s=205,ju=206,Ku=207,Qu=208,td=209,ed=210,nd=211,id=212,sd=213,rd=214,Do=0,Zs=1,Uo=2,ds=3,No=4,Fo=5,Oo=6,ko=7,jh=0,ad=1,od=2,ci=0,ld=1,cd=2,hd=3,ud=4,ic=5,dd=6,fd=7;var Kh=300,fs=301,ps=302,Bo=303,zo=304,Aa=306,Ho=1e3,Ai=1001,Vo=1002,hn=1003,pd=1004;var _r=1005;var mn=1006,Ja=1007;var Ri=1008;var Zn=1009,Qh=1010,tu=1011,Js=1012,sc=1013,Ci=1014,qn=1015,Fi=1016,rc=1017,ac=1018,ms=1020,eu=35902,nu=1021,iu=1022,wn=1023,su=1024,ru=1025,ls=1026,gs=1027,au=1028,oc=1029,ou=1030,lc=1031;var cc=1033,Xr=33776,qr=33777,Yr=33778,$r=33779,Go=35840,Wo=35841,Xo=35842,qo=35843,Yo=36196,$o=37492,Zo=37496,Jo=37808,jo=37809,Ko=37810,Qo=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,Zr=36492,hl=36494,ul=36495,lu=36283,dl=36284,fl=36285,pl=36286;var Jr=2300,ml=2301,ja=2302,Xc=2400,qc=2401,Yc=2402;var md=3200,gd=3201;var cu=0,xd=1,Ln="",tn="srgb",bs="srgb-linear",Ra="linear",de="srgb";var Xi=7680;var $c=519,_d=512,vd=513,yd=514,hu=515,Md=516,bd=517,Sd=518,wd=519,Zc=35044;var Jc="300 es",Yn=2e3,jr=2001,ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ka=Math.PI/180,gl=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function Ed(i,t){return(i%t+t)%t}function Qa(i,t,e){return(1-e)*i+e*t}function Fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],y=s[4],_=s[7],I=s[2],A=s[5],R=s[8];return r[0]=a*x+o*b+l*I,r[3]=a*g+o*y+l*A,r[6]=a*p+o*_+l*R,r[1]=c*x+u*b+d*I,r[4]=c*g+u*y+d*A,r[7]=c*p+u*_+d*R,r[2]=h*x+f*b+m*I,r[5]=h*g+f*y+m*A,r[8]=h*p+f*_+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=e*d+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(to.makeScale(t,e)),this}rotate(t){return this.premultiply(to.makeRotation(-t)),this}translate(t,e){return this.premultiply(to.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},to=new Yt;function uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Td(){let i=Kr("canvas");return i.style.display="block",i}var jc={};function Vs(i){i in jc||(jc[i]=!0,console.warn(i))}function Ad(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Rd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ln?Ra:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kc=[.64,.33,.3,.6,.15,.06],Qc=[.2126,.7152,.0722],th=[.3127,.329],eh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[bs]:{primaries:Kc,whitePoint:th,transfer:Ra,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:Qc,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:Kc,whitePoint:th,transfer:de,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:Qc,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}});var qi,xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qi===void 0&&(qi=Kr("canvas")),qi.width=t.width,qi.height=t.height;let n=qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pd=0,Qr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eo(s[a].image)):r.push(eo(s[a]))}else r=eo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ld=0,Ze=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=mn,a=Ri,o=wn,l=Zn,c=i.DEFAULT_ANISOTROPY,u=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ss(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ho:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ho:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Kh;Ze.DEFAULT_ANISOTROPY=1;var le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(f+1)/2,I=(p+1)/2,A=(u+h)/4,R=(d+x)/4,L=(m+g)/4;return y>_&&y>I?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):_>I?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=R/r,s=L/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-x)/b,this.z=(h-u)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends _l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==h||c!==f||u!==m){let g=1-o,p=l*h+c*f+u*m+d*x,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let I=Math.sqrt(y),A=Math.atan2(I,p*b);g=Math.sin(g*A)/I,o=Math.sin(o*A)/I}let _=o*b;if(l=l*g+h*_,c=c*g+f*_,u=u*g+m*_,d=d*g+x*_,g===1-o){let I=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=I,c*=I,u*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*d+l*f-c*h,t[e+1]=l*m+u*h+c*d-o*f,t[e+2]=c*m+u*f+o*h-l*d,t[e+3]=u*m-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ih.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return no.copy(this).projectOnVector(t),this.sub(no)}reflect(t){return this.sub(no.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},no=new P,ih=new In,Pi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),yr.subVectors(this.max,Os),Yi.subVectors(t.a,Os),$i.subVectors(t.b,Os),Zi.subVectors(t.c,Os),ni.subVectors($i,Yi),ii.subVectors(Zi,$i),xi.subVectors(Yi,Zi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-xi.z,xi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,xi.z,0,-xi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-xi.y,xi.x,0];return!io(e,Yi,$i,Zi,yr)||(e=[1,0,0,0,1,0,0,0,1],!io(e,Yi,$i,Zi,yr))?!1:(Mr.crossVectors(ni,ii),e=[Mr.x,Mr.y,Mr.z],io(e,Yi,$i,Zi,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bn=[new P,new P,new P,new P,new P,new P,new P,new P],Mn=new P,vr=new Pi,Yi=new P,$i=new P,Zi=new P,ni=new P,ii=new P,xi=new P,Os=new P,yr=new P,Mr=new P,_i=new P;function io(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_i.fromArray(i,r);let o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),u=n.dot(_i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Id=new Pi,ks=new P,so=new P,di=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Id.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(so.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(so)),this.expandByPoint(ks.copy(t.center).sub(so))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new P,ro=new P,br=new P,si=new P,ao=new P,Sr=new P,oo=new P,ea=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ro.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),si.copy(this.origin).sub(ro);let r=t.distanceTo(e)*.5,a=-this.direction.dot(br),o=si.dot(this.direction),l=-si.dot(br),c=si.lengthSq(),u=Math.abs(1-a*a),d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ro).addScaledVector(br,h),f}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){ao.subVectors(e,t),Sr.subVectors(n,t),oo.crossVectors(ao,Sr);let a=this.direction.dot(oo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,t);let l=o*this.direction.dot(Sr.crossVectors(si,Sr));if(l<0)return null;let c=o*this.direction.dot(ao.cross(si));if(c<0||l+c>a)return null;let u=-o*si.dot(oo);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,s,r,a,o,l,c,u,d,h,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,h,f,m,x,g)}set(t,e,n,s,r,a,o,l,c,u,d,h,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),a=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,m=o*u,x=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,m=c*u,x=c*d;e[0]=h+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,m=c*u,x=c*d;e[0]=h-x*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,m=o*u,x=o*d;e[0]=l*u,e[4]=m*c-f,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=x-h*d,e[8]=m*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+m,e[10]=h-x*d}else if(t.order==="XZY"){let h=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=a*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dd,t,Ud)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ri.crossVectors(n,ln),ri.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ri.crossVectors(n,ln)),ri.normalize(),wr.crossVectors(ln,ri),s[0]=ri.x,s[4]=wr.x,s[8]=ln.x,s[1]=ri.y,s[5]=wr.y,s[9]=ln.y,s[2]=ri.z,s[6]=wr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],y=n[7],_=n[11],I=n[15],A=s[0],R=s[4],L=s[8],M=s[12],v=s[1],T=s[5],O=s[9],D=s[13],z=s[2],q=s[6],W=s[10],Q=s[14],G=s[3],nt=s[7],ut=s[11],gt=s[15];return r[0]=a*A+o*v+l*z+c*G,r[4]=a*R+o*T+l*q+c*nt,r[8]=a*L+o*O+l*W+c*ut,r[12]=a*M+o*D+l*Q+c*gt,r[1]=u*A+d*v+h*z+f*G,r[5]=u*R+d*T+h*q+f*nt,r[9]=u*L+d*O+h*W+f*ut,r[13]=u*M+d*D+h*Q+f*gt,r[2]=m*A+x*v+g*z+p*G,r[6]=m*R+x*T+g*q+p*nt,r[10]=m*L+x*O+g*W+p*ut,r[14]=m*M+x*D+g*Q+p*gt,r[3]=b*A+y*v+_*z+I*G,r[7]=b*R+y*T+_*q+I*nt,r[11]=b*L+y*O+_*W+I*ut,r[15]=b*M+y*D+_*Q+I*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*o*h+n*c*h+s*o*f-n*l*f)+x*(+e*l*f-e*c*h+r*a*h-s*a*f+s*c*u-r*l*u)+g*(+e*c*d-e*o*f-r*a*d+n*a*f+r*o*u-n*c*u)+p*(-s*o*u-e*l*d+e*o*h+s*a*d-n*a*h+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],b=d*g*c-x*h*c+x*l*f-o*g*f-d*l*p+o*h*p,y=m*h*c-u*g*c-m*l*f+a*g*f+u*l*p-a*h*p,_=u*x*c-m*d*c+m*o*f-a*x*f-u*o*p+a*d*p,I=m*d*l-u*x*l-m*o*h+a*x*h+u*o*g-a*d*g,A=e*b+n*y+s*_+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=b*R,t[1]=(x*h*r-d*g*r-x*s*f+n*g*f+d*s*p-n*h*p)*R,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*R,t[3]=(d*l*r-o*h*r-d*s*c+n*h*c+o*s*f-n*l*f)*R,t[4]=y*R,t[5]=(u*g*r-m*h*r+m*s*f-e*g*f-u*s*p+e*h*p)*R,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*R,t[7]=(a*h*r-u*l*r+u*s*c-e*h*c-a*s*f+e*l*f)*R,t[8]=_*R,t[9]=(m*d*r-u*x*r-m*n*f+e*x*f+u*n*p-e*d*p)*R,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*R,t[11]=(u*o*r-a*d*r-u*n*c+e*d*c+a*n*f-e*o*f)*R,t[12]=I*R,t[13]=(u*x*s-m*d*s+m*n*h-e*x*h-u*n*g+e*d*g)*R,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*R,t[15]=(a*d*s-u*o*s+u*n*l-e*d*l-a*n*h+e*o*h)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,x=a*u,g=a*d,p=o*d,b=l*c,y=l*u,_=l*d,I=n.x,A=n.y,R=n.z;return s[0]=(1-(x+p))*I,s[1]=(f+_)*I,s[2]=(m-y)*I,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(h+p))*A,s[6]=(g+b)*A,s[7]=0,s[8]=(m+y)*R,s[9]=(g-b)*R,s[10]=(1-(h+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ji.set(s[0],s[1],s[2]).length(),a=Ji.set(s[4],s[5],s[6]).length(),o=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let c=1/r,u=1/a,d=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),f,m;if(o===Yn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===jr)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn){let l=this.elements,c=1/(e-t),u=1/(n-s),d=1/(a-r),h=(e+t)*c,f=(n+s)*u,m,x;if(o===Yn)m=(a+r)*d,x=-2*d;else if(o===jr)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ji=new P,bn=new ve,Dd=new P(0,0,0),Ud=new P(1,1,1),ri=new P,wr=new P,ln=new P,sh=new ve,rh=new In,gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nd=0,ah=new P,ji=new In,Hn=new ve,Er=new P,Bs=new P,Fd=new P,Od=new In,oh=new P(1,0,0),lh=new P(0,1,0),ch=new P(0,0,1),hh={type:"added"},kd={type:"removed"},Ki={type:"childadded",child:null},lo={type:"childremoved",child:null},be=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new gn,n=new In,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Yt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Er.copy(t):Er.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Bs,Er,this.up):Hn.lookAt(Er,Bs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Hn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kd),lo.child=t,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};be.DEFAULT_UP=new P(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new P,Vn=new P,co=new P,Gn=new P,Qi=new P,ts=new P,uh=new P,ho=new P,uo=new P,fo=new P,po=new le,mo=new le,go=new le,Ei=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Vn.subVectors(n,e),co.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot(Vn),l=Sn.dot(co),c=Vn.dot(Vn),u=Vn.dot(co),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,n),go.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(po,r.x),a.addScaledVector(mo,r.y),a.addScaledVector(go,r.z),a}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Vn.subVectors(t,e),Sn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Sn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qi.subVectors(s,n),ts.subVectors(r,n),ho.subVectors(t,n);let l=Qi.dot(ho),c=ts.dot(ho);if(l<=0&&c<=0)return e.copy(n);uo.subVectors(t,s);let u=Qi.dot(uo),d=ts.dot(uo);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Qi,a);fo.subVectors(t,r);let f=Qi.dot(fo),m=ts.dot(fo);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ts,o);let g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return uh.subVectors(r,s),o=(d-u)/(d-u+(f-m)),e.copy(s).addScaledVector(uh,o);let p=1/(g+x+h);return a=x*p,o=h*p,e.copy(n).addScaledVector(Qi,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function xo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Ed(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xo(a,r,t+1/3),this.g=xo(a,r,t),this.b=xo(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ie.fromWorkingColorSpace(Ge.copy(this),t),Math.round(We(Ge.r*255,0,255))*65536+Math.round(We(Ge.g*255,0,255))*256+Math.round(We(Ge.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=tn){ie.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Tr);let n=Qa(ai.h,Tr.h,e),s=Qa(ai.s,Tr.s,e),r=Qa(ai.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Nt;Nt.NAMES=du;var Bd=0,Jn=class extends ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ss(),this.name="",this.blending=os,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=$s,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Io&&(n.blendSrc=this.blendSrc),this.blendDst!==$s&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$c&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ye=class extends Jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new P,Ar=new ot,Te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zc,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zc&&(t.usage=this.usage),t}};var ia=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},zd=0,pn=new ve,_o=new be,es=new P,cn=new Pi,zs=new Pi,Oe=new P,Ae=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return _o.lookAt(t),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(cn.min,zs.min),cn.expandByPoint(Oe),Oe.addVectors(cn.max,zs.max),cn.expandByPoint(Oe)):(cn.expandByPoint(zs.min),cn.expandByPoint(zs.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Oe.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(t,c),Oe.add(es)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new P,l[L]=new P;let c=new P,u=new P,d=new P,h=new ot,f=new ot,m=new ot,x=new P,g=new P;function p(L,M,v){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,v),h.fromBufferAttribute(r,L),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,v),u.sub(c),d.sub(c),f.sub(h),m.sub(h);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(T),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(T),o[L].add(x),o[M].add(x),o[v].add(x),l[L].add(g),l[M].add(g),l[v].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,M=b.length;L<M;++L){let v=b[L],T=v.start,O=v.count;for(let D=T,z=T+O;D<z;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new P,_=new P,I=new P,A=new P;function R(L){I.fromBufferAttribute(s,L),A.copy(I);let M=o[L];y.copy(M),y.sub(I.multiplyScalar(I.dot(M))).normalize(),_.crossVectors(A,M);let T=_.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,T)}for(let L=0,M=b.length;L<M;++L){let v=b[L],T=v.start,O=v.count;for(let D=T,z=T+O;D<z;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,d=new P;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new Te(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new ve,vi=new ea,Rr=new di,fh=new P,Cr=new P,Pr=new P,Lr=new P,vo=new P,Ir=new P,ph=new P,Dr=new P,Zt=class extends be{constructor(t=new Ae,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(vo.fromBufferAttribute(d,t),a?Ir.addScaledVector(vo,u):Ir.addScaledVector(vo.sub(e),u))}e.add(Ir)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(Rr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(Rr,fh)===null||vi.origin.distanceToSquared(fh)>(t.far-t.near)**2))&&(dh.copy(r).invert(),vi.copy(t.ray).applyMatrix4(dh),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,I=y;_<I;_+=3){let A=o.getX(_),R=o.getX(_+1),L=o.getX(_+2);s=Ur(this,p,t,n,c,u,d,A,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=Ur(this,a,t,n,c,u,d,b,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,I=y;_<I;_+=3){let A=_,R=_+1,L=_+2;s=Ur(this,p,t,n,c,u,d,A,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=g,y=g+1,_=g+2;s=Ur(this,a,t,n,c,u,d,b,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Hd(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hi,o),l===null)return null;Dr.copy(o),Dr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Dr);return c<e.near||c>e.far?null:{distance:c,point:Dr.clone(),object:i}}function Ur(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Cr),i.getVertexPosition(l,Pr),i.getVertexPosition(c,Lr);let u=Hd(i,t,e,n,Cr,Pr,Lr,ph);if(u){let d=new P;Ei.getBarycoord(ph,Cr,Pr,Lr,d),s&&(u.uv=Ei.getInterpolatedAttribute(s,o,l,c,d,new ot)),r&&(u.uv1=Ei.getInterpolatedAttribute(r,o,l,c,d,new ot)),a&&(u.normal=Ei.getInterpolatedAttribute(a,o,l,c,d,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new P,materialIndex:0};Ei.getNormal(Cr,Pr,Lr,h.normal),u.face=h,u.barycoord=d}return u}var Li=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function m(x,g,p,b,y,_,I,A,R,L,M){let v=_/R,T=I/L,O=_/2,D=I/2,z=A/2,q=R+1,W=L+1,Q=0,G=0,nt=new P;for(let ut=0;ut<W;ut++){let gt=ut*T-D;for(let Ot=0;Ot<q;Ot++){let jt=Ot*v-O;nt[x]=jt*b,nt[g]=gt*y,nt[p]=z,c.push(nt.x,nt.y,nt.z),nt[x]=0,nt[g]=0,nt[p]=A>0?1:-1,u.push(nt.x,nt.y,nt.z),d.push(Ot/R),d.push(1-ut/L),Q+=1}}for(let ut=0;ut<L;ut++)for(let gt=0;gt<R;gt++){let Ot=h+gt+q*ut,jt=h+gt+q*(ut+1),Y=h+(gt+1)+q*(ut+1),rt=h+(gt+1)+q*ut;l.push(Ot,jt,rt),l.push(jt,Y,rt),G+=6}o.addGroup(f,G,M),f+=G,h+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Vd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Gd={clone:xs,merge:$e},Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ra=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new P,mh=new ot,gh=new ot,Xe=class extends ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gl*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ka*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,is=1,yl=class extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(ns,is,t,e);s.layers=this.layers,this.add(s);let r=new Xe(ns,is,t,e);r.layers=this.layers,this.add(r);let a=new Xe(ns,is,t,e);a.layers=this.layers,this.add(a);let o=new Xe(ns,is,t,e);o.layers=this.layers,this.add(o);let l=new Xe(ns,is,t,e);l.layers=this.layers,this.add(l);let c=new Xe(ns,is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},aa=class extends Ze{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ml=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Li(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:li});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=mn),new yl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},yo=new P,qd=new P,Yd=new Yt,Xn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yo.subVectors(n,e).cross(qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yd.getNormalMatrix(t),s=this.coplanarPoint(yo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new di,Nr=new P,js=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],b=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,h-c,g-f,_-p).normalize(),n[1].setComponents(l+r,h+c,g+f,_+p).normalize(),n[2].setComponents(l+a,h+u,g+m,_+b).normalize(),n[3].setComponents(l-a,h-u,g-m,_-b).normalize(),n[4].setComponents(l-o,h-d,g-x,_-y).normalize(),e===Yn)n[5].setComponents(l+o,h+d,g+x,_+y).normalize();else if(e===jr)n[5].setComponents(o,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nr.x=s.normal.x>0?t.max.x:t.min.x,Nr.y=s.normal.y>0?t.max.y:t.min.y,Nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $d(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Dn=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let b=p*h-a;for(let y=0;y<c;y++){let _=y*d-r;m.push(_,-b,0),x.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let y=b+c*p,_=b+c*(p+1),I=b+1+c*(p+1),A=b+1+c*p;f.push(y,_,A),f.push(_,I,A)}this.setIndex(f),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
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
#endif`,nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sf=`#ifdef USE_BATCHING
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
#endif`,rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cf=`#ifdef USE_IRIDESCENCE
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
#endif`,hf=`#ifdef USE_BUMPMAP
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vf=`#define PI 3.141592653589793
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
} // validated`,yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mf=`vec3 transformedNormal = objectNormal;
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
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Of=`#ifdef USE_GRADIENTMAP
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
}`,kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hf=`uniform bool receiveShadow;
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
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yf=`PhysicalMaterial material;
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
#endif`,$f=`struct PhysicalMaterial {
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
}`,Zf=`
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rp=`#if defined( USE_POINTS_UV )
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
#endif`,ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`#ifdef USE_MORPHTARGETS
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
#endif`,dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Up=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
}`,i0=`#define DISTANCE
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
}`,s0=`#define DISTANCE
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`uniform float scale;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#define LAMBERT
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
}`,d0=`#define LAMBERT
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
}`,f0=`#define MATCAP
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
}`,p0=`#define MATCAP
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
}`,m0=`#define NORMAL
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
}`,g0=`#define NORMAL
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
}`,x0=`#define PHONG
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
}`,_0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
}`,M0=`#define TOON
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
}`,b0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,w0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,T0=`uniform vec3 color;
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
}`,A0=`uniform float rotation;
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
}`,R0=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Zd,alphahash_pars_fragment:Jd,alphamap_fragment:jd,alphamap_pars_fragment:Kd,alphatest_fragment:Qd,alphatest_pars_fragment:tf,aomap_fragment:ef,aomap_pars_fragment:nf,batching_pars_vertex:sf,batching_vertex:rf,begin_vertex:af,beginnormal_vertex:of,bsdfs:lf,iridescence_fragment:cf,bumpmap_pars_fragment:hf,clipping_planes_fragment:uf,clipping_planes_pars_fragment:df,clipping_planes_pars_vertex:ff,clipping_planes_vertex:pf,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:xf,color_vertex:_f,common:vf,cube_uv_reflection_fragment:yf,defaultnormal_vertex:Mf,displacementmap_pars_vertex:bf,displacementmap_vertex:Sf,emissivemap_fragment:wf,emissivemap_pars_fragment:Ef,colorspace_fragment:Tf,colorspace_pars_fragment:Af,envmap_fragment:Rf,envmap_common_pars_fragment:Cf,envmap_pars_fragment:Pf,envmap_pars_vertex:Lf,envmap_physical_pars_fragment:Vf,envmap_vertex:If,fog_vertex:Df,fog_pars_vertex:Uf,fog_fragment:Nf,fog_pars_fragment:Ff,gradientmap_pars_fragment:Of,lightmap_pars_fragment:kf,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:zf,lights_pars_begin:Hf,lights_toon_fragment:Gf,lights_toon_pars_fragment:Wf,lights_phong_fragment:Xf,lights_phong_pars_fragment:qf,lights_physical_fragment:Yf,lights_physical_pars_fragment:$f,lights_fragment_begin:Zf,lights_fragment_maps:Jf,lights_fragment_end:jf,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:tp,logdepthbuf_vertex:ep,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:rp,metalnessmap_fragment:ap,metalnessmap_pars_fragment:op,morphinstance_vertex:lp,morphcolor_vertex:cp,morphnormal_vertex:hp,morphtarget_pars_vertex:up,morphtarget_vertex:dp,normal_fragment_begin:fp,normal_fragment_maps:pp,normal_pars_fragment:mp,normal_pars_vertex:gp,normal_vertex:xp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:yp,clearcoat_pars_fragment:Mp,iridescence_pars_fragment:bp,opaque_fragment:Sp,packing:wp,premultiplied_alpha_fragment:Ep,project_vertex:Tp,dithering_fragment:Ap,dithering_pars_fragment:Rp,roughnessmap_fragment:Cp,roughnessmap_pars_fragment:Pp,shadowmap_pars_fragment:Lp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Dp,shadowmask_pars_fragment:Up,skinbase_vertex:Np,skinning_pars_vertex:Fp,skinning_vertex:Op,skinnormal_vertex:kp,specularmap_fragment:Bp,specularmap_pars_fragment:zp,tonemapping_fragment:Hp,tonemapping_pars_fragment:Vp,transmission_fragment:Gp,transmission_pars_fragment:Wp,uv_pars_fragment:Xp,uv_pars_vertex:qp,uv_vertex:Yp,worldpos_vertex:$p,background_vert:Zp,background_frag:Jp,backgroundCube_vert:jp,backgroundCube_frag:Kp,cube_vert:Qp,cube_frag:t0,depth_vert:e0,depth_frag:n0,distanceRGBA_vert:i0,distanceRGBA_frag:s0,equirect_vert:r0,equirect_frag:a0,linedashed_vert:o0,linedashed_frag:l0,meshbasic_vert:c0,meshbasic_frag:h0,meshlambert_vert:u0,meshlambert_frag:d0,meshmatcap_vert:f0,meshmatcap_frag:p0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:x0,meshphong_frag:_0,meshphysical_vert:v0,meshphysical_frag:y0,meshtoon_vert:M0,meshtoon_frag:b0,points_vert:S0,points_frag:w0,shadow_vert:E0,shadow_frag:T0,sprite_vert:A0,sprite_frag:R0},ft={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Pn={basic:{uniforms:$e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:$e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:$e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:$e([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:$e([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:$e([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:$e([ft.points,ft.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:$e([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:$e([ft.common,ft.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:$e([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:$e([ft.sprite,ft.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:$e([ft.common,ft.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:$e([ft.lights,ft.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Pn.physical={uniforms:$e([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Fr={r:0,b:0,g:0},Mi=new gn,C0=new ve;function P0(i,t,e,n,s,r,a){let o=new Nt(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function m(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function x(b){let y=!1,_=m(b);_===null?p(o,l):_&&_.isColor&&(p(_,1),y=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,y){let _=m(y);_&&(_.isCubeTexture||_.mapping===Aa)?(u===void 0&&(u=new Zt(new Li(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:xs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Mi.copy(y.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(C0.makeRotationFromEuler(Mi)),u.material.toneMapped=ie.getTransfer(_.colorSpace)!==de,(d!==_||h!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=_,h=_.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Zt(new Dn(2,2),new ze({name:"BackgroundMaterial",uniforms:xs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ie.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,h=_.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(Fr,fu(i)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:x,addToRenderList:g}}function L0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(v,T,O,D,z){let q=!1,W=d(D,O,T);r!==W&&(r=W,c(r.object)),q=f(v,D,O,z),q&&m(v,D,O,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(v,T,O,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function d(v,T,O){let D=O.wireframe===!0,z=n[v.id];z===void 0&&(z={},n[v.id]=z);let q=z[T.id];q===void 0&&(q={},z[T.id]=q);let W=q[D];return W===void 0&&(W=h(l()),q[D]=W),W}function h(v){let T=[],O=[],D=[];for(let z=0;z<e;z++)T[z]=0,O[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:O,attributeDivisors:D,object:v,attributes:{},index:null}}function f(v,T,O,D){let z=r.attributes,q=T.attributes,W=0,Q=O.getAttributes();for(let G in Q)if(Q[G].location>=0){let ut=z[G],gt=q[G];if(gt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(gt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(gt=v.instanceColor)),ut===void 0||ut.attribute!==gt||gt&&ut.data!==gt.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function m(v,T,O,D){let z={},q=T.attributes,W=0,Q=O.getAttributes();for(let G in Q)if(Q[G].location>=0){let ut=q[G];ut===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ut=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ut=v.instanceColor));let gt={};gt.attribute=ut,ut&&ut.data&&(gt.data=ut.data),z[G]=gt,W++}r.attributes=z,r.attributesNum=W,r.index=D}function x(){let v=r.newAttributes;for(let T=0,O=v.length;T<O;T++)v[T]=0}function g(v){p(v,0)}function p(v,T){let O=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;O[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),z[v]!==T&&(i.vertexAttribDivisor(v,T),z[v]=T)}function b(){let v=r.newAttributes,T=r.enabledAttributes;for(let O=0,D=T.length;O<D;O++)T[O]!==v[O]&&(i.disableVertexAttribArray(O),T[O]=0)}function y(v,T,O,D,z,q,W){W===!0?i.vertexAttribIPointer(v,T,O,z,q):i.vertexAttribPointer(v,T,O,D,z,q)}function _(v,T,O,D){x();let z=D.attributes,q=O.getAttributes(),W=T.defaultAttributeValues;for(let Q in q){let G=q[Q];if(G.location>=0){let nt=z[Q];if(nt===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor)),nt!==void 0){let ut=nt.normalized,gt=nt.itemSize,Ot=t.get(nt);if(Ot===void 0)continue;let jt=Ot.buffer,Y=Ot.type,rt=Ot.bytesPerElement,Tt=Y===i.INT||Y===i.UNSIGNED_INT||nt.gpuType===sc;if(nt.isInterleavedBufferAttribute){let lt=nt.data,Ut=lt.stride,Vt=nt.offset;if(lt.isInstancedInterleavedBuffer){for(let zt=0;zt<G.locationSize;zt++)p(G.location+zt,lt.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<G.locationSize;zt++)g(G.location+zt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let zt=0;zt<G.locationSize;zt++)y(G.location+zt,gt/G.locationSize,Y,ut,Ut*rt,(Vt+gt/G.locationSize*zt)*rt,Tt)}else{if(nt.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)p(G.location+lt,nt.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let lt=0;lt<G.locationSize;lt++)y(G.location+lt,gt/G.locationSize,Y,ut,gt*rt,gt/G.locationSize*lt*rt,Tt)}}else if(W!==void 0){let ut=W[Q];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(G.location,ut);break;case 3:i.vertexAttrib3fv(G.location,ut);break;case 4:i.vertexAttrib4fv(G.location,ut);break;default:i.vertexAttrib1fv(G.location,ut)}}}}b()}function I(){L();for(let v in n){let T=n[v];for(let O in T){let D=T[O];for(let z in D)u(D[z].object),delete D[z];delete T[O]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let T=n[v.id];for(let O in T){let D=T[O];for(let z in D)u(D[z].object),delete D[z];delete T[O]}delete n[v.id]}function R(v){for(let T in n){let O=n[T];if(O[v.id]===void 0)continue;let D=O[v.id];for(let z in D)u(D[z].object),delete D[z];delete O[v.id]}}function L(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function I0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function o(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];e.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],u[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x]*h[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function D0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let L=R===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Zn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==qn&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:I,maxSamples:A}}function U0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let b=r?0:n,y=b*4,_=p.clippingState||null;l.value=_,_=u(m,h,y,f);for(let I=0;I!==y;++I)_[I]=e[I];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(d[y]).applyMatrix4(b,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function N0(i){let t=new WeakMap;function e(a,o){return o===Bo?a.mapping=fs:o===zo&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bo||o===zo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ml(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var oa=class extends ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rs=4,xh=[.125,.215,.35,.446,.526,.582],Ti=20,Mo=new oa,_h=new Nt,bo=null,So=0,wo=0,Eo=!1,Si=(1+Math.sqrt(5))/2,ss=1/Si,vh=[new P(-Si,ss,0),new P(Si,ss,0),new P(-ss,0,Si),new P(ss,0,Si),new P(0,Si,-ss),new P(0,Si,ss),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],la=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){bo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bo,So,wo),this._renderer.xr.enabled=Eo,t.scissorTest=!1,Or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Fi,format:wn,colorSpace:bs,depthBuffer:!1},s=yh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F0(r)),this._blurMaterial=O0(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Mo)}_sceneToCubeUV(t,e,n,s){let o=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(_h),u.toneMapping=ci,u.autoClear=!1;let f=new Ye({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new Zt(new Li,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(_h),x=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):b===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let y=this._cubeSize;Or(s,b*y,p>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===fs||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Or(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Mo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vh[(s-r-1)%vh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Zt(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ti-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Ti;g>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ti}`);let p=[],b=0;for(let R=0;R<Ti;++R){let L=R/x,M=Math.exp(-L*L/2);p.push(M),R===0?b+=M:R<g&&(b+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:y}=this;h.dTheta.value=m,h.mipInt.value=y-n;let _=this._sizeLods[s],I=3*_*(s>y-rs?s-y+rs:0),A=4*(this._cubeSize-_);Or(e,I,A,3*_,2*_),l.setRenderTarget(e),l.render(d,Mo)}};function F0(i){let t=[],e=[],n=[],s=i,r=i-rs+1+xh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-rs?l=xh[a-i+rs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*f),y=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,L=A>2?0:-1,M=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];b.set(M,x*m*A),y.set(h,g*m*A);let v=[A,A,A,A,A,A];_.set(v,p*m*A)}let I=new Ae;I.setAttribute("position",new Te(b,x)),I.setAttribute("uv",new Te(y,g)),I.setAttribute("faceIndex",new Te(_,p)),t.push(I),s>rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yh(i,t,e){let n=new En(i,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function O0(i,t,e){let n=new Float32Array(Ti),s=new P(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Mh(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function bh(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function k0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Bo||l===zo,u=l===fs||l===ps;if(c||u){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new la(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new la(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function B0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function z0(i,t,e,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);for(let m in h.morphAttributes){let x=h.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(d){let h=d.attributes;for(let m in h)t.update(h[m],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(d){let h=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let y=0,_=b.length;y<_;y+=3){let I=b[y+0],A=b[y+1],R=b[y+2];h.push(I,A,A,R,R,I)}}else if(m!==void 0){let b=m.array;x=m.version;for(let y=0,_=b.length/3-1;y<_;y+=3){let I=y+0,A=y+1,R=y+2;h.push(I,A,A,R,R,I)}}else return;let g=new(uu(h)?sa:ia)(h,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function H0(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,h*a,m),e.update(f,n,m))}function u(h,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(h,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*x[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function V0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function G0(i,t,e){let n=new WeakMap,s=new le;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*I*4*d),R=new ta(A,_,I,d);R.type=qn,R.needsUpdate=!0;let L=y*4;for(let v=0;v<d;v++){let T=g[v],O=p[v],D=b[v],z=_*I*4*v;for(let q=0;q<T.count;q++){let W=q*L;f===!0&&(s.fromBufferAttribute(T,q),A[z+W+0]=s.x,A[z+W+1]=s.y,A[z+W+2]=s.z,A[z+W+3]=0),m===!0&&(s.fromBufferAttribute(O,q),A[z+W+4]=s.x,A[z+W+5]=s.y,A[z+W+6]=s.z,A[z+W+7]=0),x===!0&&(s.fromBufferAttribute(D,q),A[z+W+8]=s.x,A[z+W+9]=s.y,A[z+W+10]=s.z,A[z+W+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:R,size:new ot(_,I)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function W0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ca=class extends Ze{constructor(t,e,n,s,r,a,o,l,c,u=ls){if(u!==ls&&u!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ls&&(n=Ci),n===void 0&&u===gs&&(n=ms),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mu=new Ze,Sh=new ca(1,1),gu=new ta,xu=new vl,_u=new aa,wh=[],Eh=[],Th=new Float32Array(16),Ah=new Float32Array(9),Rh=new Float32Array(4);function ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wh[s];if(r===void 0&&(r=new Float32Array(s),wh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ca(i,t){let e=Eh[t];e===void 0&&(e=new Int32Array(t),Eh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function X0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Rh.set(n),i.uniformMatrix2fv(this.addr,!1,Rh),Fe(e,n)}}function J0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Ah.set(n),i.uniformMatrix3fv(this.addr,!1,Ah),Fe(e,n)}}function j0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Th.set(n),i.uniformMatrix4fv(this.addr,!1,Th),Fe(e,n)}}function K0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sh.compareFunction=hu,r=Sh):r=mu,e.setTexture2D(t||r,s)}function om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xu,s)}function lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_u,s)}function cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gu,s)}function hm(i){switch(i){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return $0;case 35674:return Z0;case 35675:return J0;case 35676:return j0;case 5124:case 35670:return K0;case 35667:case 35671:return Q0;case 35668:case 35672:return tm;case 35669:case 35673:return em;case 5125:return nm;case 36294:return im;case 36295:return sm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return lm;case 36289:case 36303:case 36311:case 36292:return cm}}function um(i,t){i.uniform1fv(this.addr,t)}function dm(i,t){let e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function fm(i,t){let e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function pm(i,t){let e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function mm(i,t){let e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gm(i,t){let e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xm(i,t){let e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _m(i,t){i.uniform1iv(this.addr,t)}function vm(i,t){i.uniform2iv(this.addr,t)}function ym(i,t){i.uniform3iv(this.addr,t)}function Mm(i,t){i.uniform4iv(this.addr,t)}function bm(i,t){i.uniform1uiv(this.addr,t)}function Sm(i,t){i.uniform2uiv(this.addr,t)}function wm(i,t){i.uniform3uiv(this.addr,t)}function Em(i,t){i.uniform4uiv(this.addr,t)}function Tm(i,t,e){let n=this.cache,s=t.length,r=Ca(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||mu,r[a])}function Am(i,t,e){let n=this.cache,s=t.length,r=Ca(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xu,r[a])}function Rm(i,t,e){let n=this.cache,s=t.length,r=Ca(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_u,r[a])}function Cm(i,t,e){let n=this.cache,s=t.length,r=Ca(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gu,r[a])}function Pm(i){switch(i){case 5126:return um;case 35664:return dm;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return xm;case 5124:case 35670:return _m;case 35667:case 35671:return vm;case 35668:case 35672:return ym;case 35669:case 35673:return Mm;case 5125:return bm;case 36294:return Sm;case 36295:return wm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Cm}}var bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hm(e.type)}},Sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pm(e.type)}},wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},To=/(\w+)(\])?(\[|\.)?/g;function Ch(i,t){i.seq.push(t),i.map[t.id]=t}function Lm(i,t,e){let n=i.name,s=n.length;for(To.lastIndex=0;;){let r=To.exec(n),a=To.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ch(e,c===void 0?new bl(o,i,t):new Sl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new wl(o),Ch(e,d)),e=d}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Lm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ph(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Im=37297,Dm=0;function Um(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Lh=new Yt;function Nm(i){ie._getMatrix(Lh,ie.workingColorSpace,i);let t=`mat3( ${Lh.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Ra:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ih(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Um(i.getShaderSource(t),a)}else return s}function Fm(i,t){let e=Nm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Om(i,t){let e;switch(t){case ld:e="Linear";break;case cd:e="Reinhard";break;case hd:e="Cineon";break;case ud:e="ACESFilmic";break;case dd:e="AgX";break;case fd:e="Neutral";break;case ic:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kr=new P;function km(){ie.getLuminanceCoefficients(kr);let i=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function zm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gs(i){return i!==""}function Dh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(i){return i.replace(Vm,Wm)}var Gm=new Map;function Wm(i,t){let e=Wt[t];if(e===void 0){let n=Gm.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}var Xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(Xm,qm)}function qm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ym(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===tc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function $m(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fs:case ps:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ps&&(t="ENVMAP_MODE_REFRACTION"),t}function Jm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jh:t="ENVMAP_BLENDING_MULTIPLY";break;case ad:t="ENVMAP_BLENDING_MIX";break;case od:t="ENVMAP_BLENDING_ADD";break}return t}function jm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Km(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ym(e),c=$m(e),u=Zm(e),d=Jm(e),h=jm(e),f=Bm(e),m=zm(r),x=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gs).join(`
`),p.length>0&&(p+=`
`)):(g=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),p=[Fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Wt.tonemapping_pars_fragment:"",e.toneMapping!==ci?Om("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Fm("linearToOutputTexel",e.outputColorSpace),km(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a=El(a),a=Dh(a,e),a=Uh(a,e),o=El(o),o=Dh(o,e),o=Uh(o,e),a=Nh(a),o=Nh(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=b+g+a,_=b+p+o,I=Ph(s,s.VERTEX_SHADER,y),A=Ph(s,s.FRAGMENT_SHADER,_);s.attachShader(x,I),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(T){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(I).trim(),z=s.getShaderInfoLog(A).trim(),q=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,A);else{let Q=Ih(s,I,"vertex"),G=Ih(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+Q+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(D===""||z==="")&&(W=!1);W&&(T.diagnostics={runnable:q,programLog:O,vertexShader:{log:D,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(I),s.deleteShader(A),L=new hs(s,x),M=Hm(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Im)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=A,this}var Qm=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Al(t),e.set(t,n)),n}},Al=class{constructor(t){this.id=Qm++,this.code=t,this.usedTimes=0}};function tg(i,t,e,n,s,r,a){let o=new na,l=new Tl,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,v,T,O,D){let z=O.fog,q=D.geometry,W=M.isMeshStandardMaterial?O.environment:null,Q=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),G=Q&&Q.mapping===Aa?Q.image.height:null,nt=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=ut!==void 0?ut.length:0,Ot=0;q.morphAttributes.position!==void 0&&(Ot=1),q.morphAttributes.normal!==void 0&&(Ot=2),q.morphAttributes.color!==void 0&&(Ot=3);let jt,Y,rt,Tt;if(nt){let he=Pn[nt];jt=he.vertexShader,Y=he.fragmentShader}else jt=M.vertexShader,Y=M.fragmentShader,l.update(M),rt=l.getVertexShaderID(M),Tt=l.getFragmentShaderID(M);let lt=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),Vt=D.isInstancedMesh===!0,zt=D.isBatchedMesh===!0,ne=!!M.map,j=!!M.matcap,st=!!Q,C=!!M.aoMap,Lt=!!M.lightMap,et=!!M.bumpMap,St=!!M.normalMap,ht=!!M.displacementMap,kt=!!M.emissiveMap,Mt=!!M.metalnessMap,E=!!M.roughnessMap,S=M.anisotropy>0,B=M.clearcoat>0,$=M.dispersion>0,K=M.iridescence>0,Z=M.sheen>0,At=M.transmission>0,mt=S&&!!M.anisotropyMap,bt=B&&!!M.clearcoatMap,Kt=B&&!!M.clearcoatNormalMap,it=B&&!!M.clearcoatRoughnessMap,wt=K&&!!M.iridescenceMap,Bt=K&&!!M.iridescenceThicknessMap,Ht=Z&&!!M.sheenColorMap,Et=Z&&!!M.sheenRoughnessMap,te=!!M.specularMap,$t=!!M.specularColorMap,xe=!!M.specularIntensityMap,U=At&&!!M.transmissionMap,xt=At&&!!M.thicknessMap,X=!!M.gradientMap,J=!!M.alphaMap,yt=M.alphaTest>0,_t=!!M.alphaHash,Xt=!!M.extensions,Pe=ci;M.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let He={shaderID:nt,shaderType:M.type,shaderName:M.name,vertexShader:jt,fragmentShader:Y,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:Tt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:zt,batchingColor:zt&&D._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&D.instanceColor!==null,instancingMorph:Vt&&D.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:bs,alphaToCoverage:!!M.alphaToCoverage,map:ne,matcap:j,envMap:st,envMapMode:st&&Q.mapping,envMapCubeUVHeight:G,aoMap:C,lightMap:Lt,bumpMap:et,normalMap:St,displacementMap:h&&ht,emissiveMap:kt,normalMapObjectSpace:St&&M.normalMapType===xd,normalMapTangentSpace:St&&M.normalMapType===cu,metalnessMap:Mt,roughnessMap:E,anisotropy:S,anisotropyMap:mt,clearcoat:B,clearcoatMap:bt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:it,dispersion:$,iridescence:K,iridescenceMap:wt,iridescenceThicknessMap:Bt,sheen:Z,sheenColorMap:Ht,sheenRoughnessMap:Et,specularMap:te,specularColorMap:$t,specularIntensityMap:xe,transmission:At,transmissionMap:U,thicknessMap:xt,gradientMap:X,opaque:M.transparent===!1&&M.blending===os&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:yt,alphaHash:_t,combine:M.combine,mapUv:ne&&x(M.map.channel),aoMapUv:C&&x(M.aoMap.channel),lightMapUv:Lt&&x(M.lightMap.channel),bumpMapUv:et&&x(M.bumpMap.channel),normalMapUv:St&&x(M.normalMap.channel),displacementMapUv:ht&&x(M.displacementMap.channel),emissiveMapUv:kt&&x(M.emissiveMap.channel),metalnessMapUv:Mt&&x(M.metalnessMap.channel),roughnessMapUv:E&&x(M.roughnessMap.channel),anisotropyMapUv:mt&&x(M.anisotropyMap.channel),clearcoatMapUv:bt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(M.sheenRoughnessMap.channel),specularMapUv:te&&x(M.specularMap.channel),specularColorMapUv:$t&&x(M.specularColorMap.channel),specularIntensityMapUv:xe&&x(M.specularIntensityMap.channel),transmissionMapUv:U&&x(M.transmissionMap.channel),thicknessMapUv:xt&&x(M.thicknessMap.channel),alphaMapUv:J&&x(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(St||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(ne||J),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ut,skinning:D.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Ot,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:ne&&M.map.isVideoTexture===!0&&ie.getTransfer(M.map.colorSpace)===de,decodeVideoTextureEmissive:kt&&M.emissiveMap.isVideoTexture===!0&&ie.getTransfer(M.emissiveMap.colorSpace)===de,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qe,flipSided:M.side===en,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Xt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&M.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)v.push(T),v.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(b(v,M),y(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function y(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){let v=m[M.type],T;if(v){let O=Pn[v];T=Gd.clone(O.uniforms)}else T=M.uniforms;return T}function I(M,v){let T;for(let O=0,D=u.length;O<D;O++){let z=u[O];if(z.cacheKey===v){T=z,++T.usedTimes;break}}return T===void 0&&(T=new Km(i,v,M,r),u.push(T)),T}function A(M){if(--M.usedTimes===0){let v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function R(M){l.remove(M)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:L}}function eg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Oh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,h,f,m,x,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function o(d,h,f,m,x,g){let p=a(d,h,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,h,f,m,x,g){let p=a(d,h,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,h){e.length>1&&e.sort(d||ng),n.length>1&&n.sort(h||Oh),s.length>1&&s.sort(h||Oh)}function u(){for(let d=t,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function ig(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new kh,i.set(n,[a])):s>=r.length?(a=new kh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function sg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Nt};break;case"SpotLight":e={position:new P,direction:new P,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function rg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ag=0;function og(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lg(i){let t=new sg,e=rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new ve,a=new ve;function o(c){let u=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,b=0,y=0,_=0,I=0,A=0,R=0;c.sort(og);for(let M=0,v=c.length;M<v;M++){let T=c[M],O=T.color,D=T.intensity,z=T.distance,q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=O.r*D,d+=O.g*D,h+=O.b*D;else if(T.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(T.sh.coefficients[W],D);R++}else if(T.isDirectionalLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Q=T.shadow,G=e.get(T);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=T.shadow.matrix,b++}n.directional[f]=W,f++}else if(T.isSpotLight){let W=t.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(O).multiplyScalar(D),W.distance=z,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[x]=W;let Q=T.shadow;if(T.map&&(n.spotLightMap[I]=T.map,I++,Q.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[x]=Q.matrix,T.castShadow){let G=e.get(T);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=q,_++}x++}else if(T.isRectAreaLight){let W=t.get(T);W.color.copy(O).multiplyScalar(D),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=W,g++}else if(T.isPointLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let Q=T.shadow,G=e.get(T);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=T.shadow.matrix,y++}n.point[m]=W,m++}else if(T.isHemisphereLight){let W=t.get(T);W.skyColor.copy(T.color).multiplyScalar(D),W.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[p]=W,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==b||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==I||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+I-A,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=f,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=I,L.numLightProbes=R,n.version=ag++)}function l(c,u){let d=0,h=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Bh(i){let t=new lg(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function cg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bh(i),t.set(s,[o])):r>=a.length?(o=new Bh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rl=class extends Jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cl=class extends Jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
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
}`;function dg(i,t,e){let n=new js,s=new ot,r=new ot,a=new le,o=new Rl({depthPacking:gd}),l=new Cl,c={},u=e.maxTextureSize,d={[hi]:en,[en]:hi,[qe]:qe},h=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:hg,fragmentShader:ug}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ae;m.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let p=this.type;this.render=function(A,R,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),O=i.state;O.setBlending(li),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=p!==Wn&&this.type===Wn,z=p===Wn&&this.type!==Wn;for(let q=0,W=A.length;q<W;q++){let Q=A[q],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let nt=G.getFrameExtents();if(s.multiply(nt),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,G.mapSize.y=r.y)),G.map===null||D===!0||z===!0){let gt=this.type!==Wn?{minFilter:hn,magFilter:hn}:{};G.map!==null&&G.map.dispose(),G.map=new En(s.x,s.y,gt),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let ut=G.getViewportCount();for(let gt=0;gt<ut;gt++){let Ot=G.getViewport(gt);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),O.viewport(a),G.updateMatrices(Q,gt),n=G.getFrustum(),_(R,L,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Wn&&b(G,L),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,v,T)};function b(A,R){let L=t.update(x);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new En(s.x,s.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,L,h,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,L,f,x,null)}function y(A,R,L,M){let v=null,T=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)v=T;else if(v=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=v.uuid,D=R.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let q=z[D];q===void 0&&(q=v.clone(),z[D]=q,R.addEventListener("dispose",I)),v=q}if(v.visible=R.visible,v.wireframe=R.wireframe,M===Wn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:d[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=i.properties.get(v);O.light=L}return v}function _(A,R,L,M,v){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Wn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let D=t.update(A),z=A.material;if(Array.isArray(z)){let q=D.groups;for(let W=0,Q=q.length;W<Q;W++){let G=q[W],nt=z[G.materialIndex];if(nt&&nt.visible){let ut=y(A,nt,M,v);A.onBeforeShadow(i,A,R,L,D,ut,G),i.renderBufferDirect(L,null,D,ut,A,G),A.onAfterShadow(i,A,R,L,D,ut,G)}}}else if(z.visible){let q=y(A,z,M,v);A.onBeforeShadow(i,A,R,L,D,q,null),i.renderBufferDirect(L,null,D,q,A,null),A.onAfterShadow(i,A,R,L,D,q,null)}}let O=A.children;for(let D=0,z=O.length;D<z;D++)_(O[D],R,L,M,v)}function I(A){A.target.removeEventListener("dispose",I);for(let L in c){let M=c[L],v=A.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var fg={[Do]:Zs,[Uo]:Oo,[No]:ko,[ds]:Fo,[Zs]:Do,[Oo]:Uo,[ko]:No,[Fo]:ds};function pg(i,t){function e(){let U=!1,xt=new le,X=null,J=new le(0,0,0,0);return{setMask:function(yt){X!==yt&&!U&&(i.colorMask(yt,yt,yt,yt),X=yt)},setLocked:function(yt){U=yt},setClear:function(yt,_t,Xt,Pe,He){He===!0&&(yt*=Pe,_t*=Pe,Xt*=Pe),xt.set(yt,_t,Xt,Pe),J.equals(xt)===!1&&(i.clearColor(yt,_t,Xt,Pe),J.copy(xt))},reset:function(){U=!1,X=null,J.set(-1,0,0,0)}}}function n(){let U=!1,xt=!1,X=null,J=null,yt=null;return{setReversed:function(_t){if(xt!==_t){let Xt=t.get("EXT_clip_control");xt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Pe=yt;yt=null,this.setClear(Pe)}xt=_t},getReversed:function(){return xt},setTest:function(_t){_t?lt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(_t){X!==_t&&!U&&(i.depthMask(_t),X=_t)},setFunc:function(_t){if(xt&&(_t=fg[_t]),J!==_t){switch(_t){case Do:i.depthFunc(i.NEVER);break;case Zs:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=_t}},setLocked:function(_t){U=_t},setClear:function(_t){yt!==_t&&(xt&&(_t=1-_t),i.clearDepth(_t),yt=_t)},reset:function(){U=!1,X=null,J=null,yt=null,xt=!1}}}function s(){let U=!1,xt=null,X=null,J=null,yt=null,_t=null,Xt=null,Pe=null,He=null;return{setTest:function(he){U||(he?lt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(he){xt!==he&&!U&&(i.stencilMask(he),xt=he)},setFunc:function(he,vn,On){(X!==he||J!==vn||yt!==On)&&(i.stencilFunc(he,vn,On),X=he,J=vn,yt=On)},setOp:function(he,vn,On){(_t!==he||Xt!==vn||Pe!==On)&&(i.stencilOp(he,vn,On),_t=he,Xt=vn,Pe=On)},setLocked:function(he){U=he},setClear:function(he){He!==he&&(i.clearStencil(he),He=he)},reset:function(){U=!1,xt=null,X=null,J=null,yt=null,_t=null,Xt=null,Pe=null,He=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,y=null,_=null,I=null,A=null,R=new Nt(0,0,0),L=0,M=!1,v=null,T=null,O=null,D=null,z=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Q>=2);let nt=null,ut={},gt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),jt=new le().fromArray(gt),Y=new le().fromArray(Ot);function rt(U,xt,X,J){let yt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(U,_t),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<X;Xt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(xt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return _t}let Tt={};Tt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(ds),et(!1),St(Vc),lt(i.CULL_FACE),C(li);function lt(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Ut(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Vt(U,xt){return d[U]!==xt?(i.bindFramebuffer(U,xt),d[U]=xt,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xt),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function zt(U,xt){let X=f,J=!1;if(U){X=h.get(xt),X===void 0&&(X=[],h.set(xt,X));let yt=U.textures;if(X.length!==yt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Xt=yt.length;_t<Xt;_t++)X[_t]=i.COLOR_ATTACHMENT0+_t;X.length=yt.length,J=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,J=!0);J&&i.drawBuffers(X)}function ne(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let j={[wi]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};j[qu]=i.MIN,j[Yu]=i.MAX;let st={[$u]:i.ZERO,[nc]:i.ONE,[Zu]:i.SRC_COLOR,[Io]:i.SRC_ALPHA,[ed]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[$s]:i.ONE_MINUS_SRC_ALPHA,[td]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function C(U,xt,X,J,yt,_t,Xt,Pe,He,he){if(U===li){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),U!==ec){if(U!==g||he!==M){if((p!==wi||_!==wi)&&(i.blendEquation(i.FUNC_ADD),p=wi,_=wi),he)switch(U){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,y=null,I=null,A=null,R.set(0,0,0),L=0,g=U,M=he}return}yt=yt||xt,_t=_t||X,Xt=Xt||J,(xt!==p||yt!==_)&&(i.blendEquationSeparate(j[xt],j[yt]),p=xt,_=yt),(X!==b||J!==y||_t!==I||Xt!==A)&&(i.blendFuncSeparate(st[X],st[J],st[_t],st[Xt]),b=X,y=J,I=_t,A=Xt),(Pe.equals(R)===!1||He!==L)&&(i.blendColor(Pe.r,Pe.g,Pe.b,He),R.copy(Pe),L=He),g=U,M=!1}function Lt(U,xt){U.side===qe?Ut(i.CULL_FACE):lt(i.CULL_FACE);let X=U.side===en;xt&&(X=!X),et(X),U.blending===os&&U.transparent===!1?C(li):C(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let J=U.stencilWrite;o.setTest(J),J&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),kt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function St(U){U!==Vu?(lt(i.CULL_FACE),U!==T&&(U===Vc?i.cullFace(i.BACK):U===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),T=U}function ht(U){U!==O&&(W&&i.lineWidth(U),O=U)}function kt(U,xt,X){U?(lt(i.POLYGON_OFFSET_FILL),(D!==xt||z!==X)&&(i.polygonOffset(xt,X),D=xt,z=X)):Ut(i.POLYGON_OFFSET_FILL)}function Mt(U){U?lt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function E(U){U===void 0&&(U=i.TEXTURE0+q-1),nt!==U&&(i.activeTexture(U),nt=U)}function S(U,xt,X){X===void 0&&(nt===null?X=i.TEXTURE0+q-1:X=nt);let J=ut[X];J===void 0&&(J={type:void 0,texture:void 0},ut[X]=J),(J.type!==U||J.texture!==xt)&&(nt!==X&&(i.activeTexture(X),nt=X),i.bindTexture(U,xt||Tt[U]),J.type=U,J.texture=xt)}function B(){let U=ut[nt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){jt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),jt.copy(U))}function Et(U){Y.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function te(U,xt){let X=c.get(xt);X===void 0&&(X=new WeakMap,c.set(xt,X));let J=X.get(U);J===void 0&&(J=i.getUniformBlockIndex(xt,U.name),X.set(U,J))}function $t(U,xt){let J=c.get(xt).get(U);l.get(xt)!==J&&(i.uniformBlockBinding(xt,J,U.__bindingPointIndex),l.set(xt,J))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},nt=null,ut={},d={},h=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,y=null,_=null,I=null,A=null,R=new Nt(0,0,0),L=0,M=!1,v=null,T=null,O=null,D=null,z=null,jt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Ut,bindFramebuffer:Vt,drawBuffers:zt,useProgram:ne,setBlending:C,setMaterial:Lt,setFlipSided:et,setCullFace:St,setLineWidth:ht,setPolygonOffset:kt,setScissorTest:Mt,activeTexture:E,bindTexture:S,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:K,texImage2D:wt,texImage3D:Bt,updateUBOMapping:te,uniformBlockBinding:$t,texStorage2D:Kt,texStorage3D:it,texSubImage2D:Z,texSubImage3D:At,compressedTexSubImage2D:mt,compressedTexSubImage3D:bt,scissor:Ht,viewport:Et,reset:xe}}function zh(i,t,e,n){let s=mg(n);switch(e){case nu:return i*t;case su:return i*t;case ru:return i*t*2;case au:return i*t/s.components*s.byteLength;case oc:return i*t/s.components*s.byteLength;case ou:return i*t*2/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case iu:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case cc:return i*t*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:case qo:return Math.max(i,16)*Math.max(t,8)/4;case Go:case Xo:return Math.max(i,8)*Math.max(t,8)/2;case Yo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zr:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lu:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mg(i){switch(i){case Zn:case Qh:return{byteLength:1,components:1};case Js:case tu:case Fi:return{byteLength:2,components:1};case rc:case ac:return{byteLength:2,components:4};case Ci:case sc:case qn:return{byteLength:4,components:1};case eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,S){return f?new OffscreenCanvas(E,S):Kr("canvas")}function x(E,S,B){let $=1,K=Mt(E);if((K.width>B||K.height>B)&&($=B/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Z=Math.floor($*K.width),At=Math.floor($*K.height);d===void 0&&(d=m(Z,At));let mt=S?m(Z,At):d;return mt.width=Z,mt.height=At,mt.getContext("2d").drawImage(E,0,0,Z,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Z+"x"+At+")."),mt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,S,B,$,K=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Z=S;if(S===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),S===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),S===i.RGBA){let At=K?Ra:ie.getTransfer($);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=At===de?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(E,S){let B;return E?S===null||S===Ci||S===ms?B=i.DEPTH24_STENCIL8:S===qn?B=i.DEPTH32F_STENCIL8:S===Js&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ci||S===ms?B=i.DEPTH_COMPONENT24:S===qn?B=i.DEPTH_COMPONENT32F:S===Js&&(B=i.DEPTH_COMPONENT16),B}function I(E,S){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==hn&&E.minFilter!==mn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function A(E){let S=E.target;S.removeEventListener("dispose",A),L(S),S.isVideoTexture&&u.delete(S)}function R(E){let S=E.target;S.removeEventListener("dispose",R),v(S)}function L(E){let S=n.get(E);if(S.__webglInit===void 0)return;let B=E.source,$=h.get(B);if($){let K=$[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(E),Object.keys($).length===0&&h.delete(B)}n.remove(E)}function M(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let B=E.source,$=h.get(B);delete $[S.__cacheKey],a.memory.textures--}function v(E){let S=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let K=0;K<S.__webglFramebuffer[$].length;K++)i.deleteFramebuffer(S.__webglFramebuffer[$][K]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=E.textures;for(let $=0,K=B.length;$<K;$++){let Z=n.get(B[$]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[$])}n.remove(E)}let T=0;function O(){T=0}function D(){let E=T;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),T+=1,E}function z(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function q(E,S){let B=n.get(E);if(E.isVideoTexture&&ht(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,E,S);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function W(E,S){let B=n.get(E);if(E.version>0&&B.__version!==E.version){Y(B,E,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function Q(E,S){let B=n.get(E);if(E.version>0&&B.__version!==E.version){Y(B,E,S);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function G(E,S){let B=n.get(E);if(E.version>0&&B.__version!==E.version){rt(B,E,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let nt={[Ho]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},ut={[hn]:i.NEAREST,[pd]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},gt={[_d]:i.NEVER,[wd]:i.ALWAYS,[vd]:i.LESS,[hu]:i.LEQUAL,[yd]:i.EQUAL,[Sd]:i.GEQUAL,[Md]:i.GREATER,[bd]:i.NOTEQUAL};function Ot(E,S){if(S.type===qn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===mn||S.magFilter===Ja||S.magFilter===_r||S.magFilter===Ri||S.minFilter===mn||S.minFilter===Ja||S.minFilter===_r||S.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,nt[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,nt[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,nt[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ut[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ut[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,gt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==_r&&S.minFilter!==Ri||S.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function jt(E,S){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",A));let $=S.source,K=h.get($);K===void 0&&(K={},h.set($,K));let Z=z(S);if(Z!==E.__cacheKey){K[Z]===void 0&&(K[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[Z].usedTimes++;let At=K[E.__cacheKey];At!==void 0&&(K[E.__cacheKey].usedTimes--,At.usedTimes===0&&M(S)),E.__cacheKey=Z,E.__webglTexture=K[Z].texture}return B}function Y(E,S,B){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let K=jt(E,S),Z=S.source;e.bindTexture($,E.__webglTexture,i.TEXTURE0+B);let At=n.get(Z);if(Z.version!==At.__version||K===!0){e.activeTexture(i.TEXTURE0+B);let mt=ie.getPrimaries(ie.workingColorSpace),bt=S.colorSpace===Ln?null:ie.getPrimaries(S.colorSpace),Kt=S.colorSpace===Ln||mt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let it=x(S.image,!1,s.maxTextureSize);it=kt(S,it);let wt=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type),Ht=y(S.internalFormat,wt,Bt,S.colorSpace,S.isVideoTexture);Ot($,S);let Et,te=S.mipmaps,$t=S.isVideoTexture!==!0,xe=At.__version===void 0||K===!0,U=Z.dataReady,xt=I(S,it);if(S.isDepthTexture)Ht=_(S.format===gs,S.type),xe&&($t?e.texStorage2D(i.TEXTURE_2D,1,Ht,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Ht,it.width,it.height,0,wt,Bt,null));else if(S.isDataTexture)if(te.length>0){$t&&xe&&e.texStorage2D(i.TEXTURE_2D,xt,Ht,te[0].width,te[0].height);for(let X=0,J=te.length;X<J;X++)Et=te[X],$t?U&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Et.width,Et.height,wt,Bt,Et.data):e.texImage2D(i.TEXTURE_2D,X,Ht,Et.width,Et.height,0,wt,Bt,Et.data);S.generateMipmaps=!1}else $t?(xe&&e.texStorage2D(i.TEXTURE_2D,xt,Ht,it.width,it.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,wt,Bt,it.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,it.width,it.height,0,wt,Bt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$t&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Ht,te[0].width,te[0].height,it.depth);for(let X=0,J=te.length;X<J;X++)if(Et=te[X],S.format!==wn)if(wt!==null)if($t){if(U)if(S.layerUpdates.size>0){let yt=zh(Et.width,Et.height,S.format,S.type);for(let _t of S.layerUpdates){let Xt=Et.data.subarray(_t*yt/Et.data.BYTES_PER_ELEMENT,(_t+1)*yt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,_t,Et.width,Et.height,1,wt,Xt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Et.width,Et.height,it.depth,wt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Ht,Et.width,Et.height,it.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Et.width,Et.height,it.depth,wt,Bt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Ht,Et.width,Et.height,it.depth,0,wt,Bt,Et.data)}else{$t&&xe&&e.texStorage2D(i.TEXTURE_2D,xt,Ht,te[0].width,te[0].height);for(let X=0,J=te.length;X<J;X++)Et=te[X],S.format!==wn?wt!==null?$t?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Et.width,Et.height,wt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Ht,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?U&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Et.width,Et.height,wt,Bt,Et.data):e.texImage2D(i.TEXTURE_2D,X,Ht,Et.width,Et.height,0,wt,Bt,Et.data)}else if(S.isDataArrayTexture)if($t){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Ht,it.width,it.height,it.depth),U)if(S.layerUpdates.size>0){let X=zh(it.width,it.height,S.format,S.type);for(let J of S.layerUpdates){let yt=it.data.subarray(J*X/it.data.BYTES_PER_ELEMENT,(J+1)*X/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,wt,Bt,yt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,wt,Bt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,it.width,it.height,it.depth,0,wt,Bt,it.data);else if(S.isData3DTexture)$t?(xe&&e.texStorage3D(i.TEXTURE_3D,xt,Ht,it.width,it.height,it.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,wt,Bt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,it.width,it.height,it.depth,0,wt,Bt,it.data);else if(S.isFramebufferTexture){if(xe)if($t)e.texStorage2D(i.TEXTURE_2D,xt,Ht,it.width,it.height);else{let X=it.width,J=it.height;for(let yt=0;yt<xt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Ht,X,J,0,wt,Bt,null),X>>=1,J>>=1}}else if(te.length>0){if($t&&xe){let X=Mt(te[0]);e.texStorage2D(i.TEXTURE_2D,xt,Ht,X.width,X.height)}for(let X=0,J=te.length;X<J;X++)Et=te[X],$t?U&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,wt,Bt,Et):e.texImage2D(i.TEXTURE_2D,X,Ht,wt,Bt,Et);S.generateMipmaps=!1}else if($t){if(xe){let X=Mt(it);e.texStorage2D(i.TEXTURE_2D,xt,Ht,X.width,X.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Bt,it)}else e.texImage2D(i.TEXTURE_2D,0,Ht,wt,Bt,it);g(S)&&p($),At.__version=Z.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function rt(E,S,B){if(S.image.length!==6)return;let $=jt(E,S),K=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let Z=n.get(K);if(K.version!==Z.__version||$===!0){e.activeTexture(i.TEXTURE0+B);let At=ie.getPrimaries(ie.workingColorSpace),mt=S.colorSpace===Ln?null:ie.getPrimaries(S.colorSpace),bt=S.colorSpace===Ln||At===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Kt=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,wt=[];for(let J=0;J<6;J++)!Kt&&!it?wt[J]=x(S.image[J],!0,s.maxCubemapSize):wt[J]=it?S.image[J].image:S.image[J],wt[J]=kt(S,wt[J]);let Bt=wt[0],Ht=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),te=y(S.internalFormat,Ht,Et,S.colorSpace),$t=S.isVideoTexture!==!0,xe=Z.__version===void 0||$===!0,U=K.dataReady,xt=I(S,Bt);Ot(i.TEXTURE_CUBE_MAP,S);let X;if(Kt){$t&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,te,Bt.width,Bt.height);for(let J=0;J<6;J++){X=wt[J].mipmaps;for(let yt=0;yt<X.length;yt++){let _t=X[yt];S.format!==wn?Ht!==null?$t?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,_t.width,_t.height,Ht,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,te,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,_t.width,_t.height,Ht,Et,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,te,_t.width,_t.height,0,Ht,Et,_t.data)}}}else{if(X=S.mipmaps,$t&&xe){X.length>0&&xt++;let J=Mt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,te,J.width,J.height)}for(let J=0;J<6;J++)if(it){$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,wt[J].width,wt[J].height,Ht,Et,wt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,te,wt[J].width,wt[J].height,0,Ht,Et,wt[J].data);for(let yt=0;yt<X.length;yt++){let Xt=X[yt].image[J].image;$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,Xt.width,Xt.height,Ht,Et,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,te,Xt.width,Xt.height,0,Ht,Et,Xt.data)}}else{$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ht,Et,wt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,te,Ht,Et,wt[J]);for(let yt=0;yt<X.length;yt++){let _t=X[yt];$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,Ht,Et,_t.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,te,Ht,Et,_t.image[J])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),Z.__version=K.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Tt(E,S,B,$,K,Z){let At=r.convert(B.format,B.colorSpace),mt=r.convert(B.type),bt=y(B.internalFormat,At,mt,B.colorSpace),Kt=n.get(S),it=n.get(B);if(it.__renderTarget=S,!Kt.__hasExternalTextures){let wt=Math.max(1,S.width>>Z),Bt=Math.max(1,S.height>>Z);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,Z,bt,wt,Bt,S.depth,0,At,mt,null):e.texImage2D(K,Z,bt,wt,Bt,0,At,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),St(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,K,it.__webglTexture,0,et(S)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,K,it.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(E,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let $=S.depthTexture,K=$&&$.isDepthTexture?$.type:null,Z=_(S.stencilBuffer,K),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=et(S);St(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,Z,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,E)}else{let $=S.textures;for(let K=0;K<$.length;K++){let Z=$[K],At=r.convert(Z.format,Z.colorSpace),mt=r.convert(Z.type),bt=y(Z.internalFormat,At,mt,Z.colorSpace),Kt=et(S);B&&St(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,bt,S.width,S.height):St(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let K=$.__webglTexture,Z=et(S);if(S.depthTexture.format===ls)St(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(S.depthTexture.format===gs)St(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Vt(E){let S=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=$}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ut(S.__webglFramebuffer,E)}else if(B){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),lt(S.__webglDepthbuffer[$],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),lt(S.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(E,S,B){let $=n.get(E);S!==void 0&&Tt($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Vt(E)}function ne(E){let S=E.texture,B=n.get(E),$=n.get(S);E.addEventListener("dispose",R);let K=E.textures,Z=E.isWebGLCubeRenderTarget===!0,At=K.length>1;if(At||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[mt]=[];for(let bt=0;bt<S.mipmaps.length;bt++)B.__webglFramebuffer[mt][bt]=i.createFramebuffer()}else B.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)B.__webglFramebuffer[mt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(At)for(let mt=0,bt=K.length;mt<bt;mt++){let Kt=n.get(K[mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&St(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let mt=0;mt<K.length;mt++){let bt=K[mt];B.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[mt]);let Kt=r.convert(bt.format,bt.colorSpace),it=r.convert(bt.type),wt=y(bt.internalFormat,Kt,it,bt.colorSpace,E.isXRRenderTarget===!0),Bt=et(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,wt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,B.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)Tt(B.__webglFramebuffer[mt][bt],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,bt);else Tt(B.__webglFramebuffer[mt],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let mt=0,bt=K.length;mt<bt;mt++){let Kt=K[mt],it=n.get(Kt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),Ot(i.TEXTURE_2D,Kt),Tt(B.__webglFramebuffer,E,Kt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),g(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(mt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,$.__webglTexture),Ot(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)Tt(B.__webglFramebuffer[bt],E,S,i.COLOR_ATTACHMENT0,mt,bt);else Tt(B.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,mt,0);g(S)&&p(mt),e.unbindTexture()}E.depthBuffer&&Vt(E)}function j(E){let S=E.textures;for(let B=0,$=S.length;B<$;B++){let K=S[B];if(g(K)){let Z=b(E),At=n.get(K).__webglTexture;e.bindTexture(Z,At),p(Z),e.unbindTexture()}}}let st=[],C=[];function Lt(E){if(E.samples>0){if(St(E)===!1){let S=E.textures,B=E.width,$=E.height,K=i.COLOR_BUFFER_BIT,Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(E),mt=S.length>1;if(mt)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);let Kt=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,K,i.NEAREST),l===!0&&(st.length=0,C.length=0,st.push(i.COLOR_ATTACHMENT0+bt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(st.push(Z),C.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);let Kt=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function et(E){return Math.min(s.maxSamples,E.samples)}function St(E){let S=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ht(E){let S=a.render.frame;u.get(E)!==S&&(u.set(E,S),E.update())}function kt(E,S){let B=E.colorSpace,$=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==bs&&B!==Ln&&(ie.getTransfer(B)===de?($!==wn||K!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function Mt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=zt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=St}function xg(i,t){function e(n,s=Ln){let r,a=ie.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.BYTE;if(n===tu)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===sc)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===Fi)return i.HALF_FLOAT;if(n===nu)return i.ALPHA;if(n===iu)return i.RGB;if(n===wn)return i.RGBA;if(n===su)return i.LUMINANCE;if(n===ru)return i.LUMINANCE_ALPHA;if(n===ls)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===au)return i.RED;if(n===oc)return i.RED_INTEGER;if(n===ou)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===$r)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===$o||n===Zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yo||n===$o)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jo||n===jo||n===Ko||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zr||n===hl||n===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zr)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lu||n===dl||n===fl||n===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ke=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:vg,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Il=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,x=new Ll,g=e.getContextAttributes(),p=null,b=null,y=[],_=[],I=new ot,A=null,R=new Xe;R.viewport=new le;let L=new Xe;L.viewport=new le;let M=[R,L],v=new Pl,T=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let rt=y[Y];return rt===void 0&&(rt=new Ws,y[Y]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Y){let rt=y[Y];return rt===void 0&&(rt=new Ws,y[Y]=rt),rt.getGripSpace()},this.getHand=function(Y){let rt=y[Y];return rt===void 0&&(rt=new Ws,y[Y]=rt),rt.getHandSpace()};function D(Y){let rt=_.indexOf(Y.inputSource);if(rt===-1)return;let Tt=y[rt];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,c||a),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<y.length;Y++){let rt=_[Y];rt!==null&&(_[Y]=null,y[Y].disconnect(rt))}T=null,O=null,x.reset(),t.setRenderTarget(p),f=null,h=null,d=null,s=null,b=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new En(f.framebufferWidth,f.framebufferHeight,{format:wn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,Tt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?gs:ls,Tt=g.stencil?ms:Ci);let Ut={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=new XRWebGLBinding(s,e),h=d.createProjectionLayer(Ut),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new En(h.textureWidth,h.textureHeight,{format:wn,type:Zn,depthTexture:new ca(h.textureWidth,h.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(Y){for(let rt=0;rt<Y.removed.length;rt++){let Tt=Y.removed[rt],lt=_.indexOf(Tt);lt>=0&&(_[lt]=null,y[lt].disconnect(Tt))}for(let rt=0;rt<Y.added.length;rt++){let Tt=Y.added[rt],lt=_.indexOf(Tt);if(lt===-1){for(let Vt=0;Vt<y.length;Vt++)if(Vt>=_.length){_.push(Tt),lt=Vt;break}else if(_[Vt]===null){_[Vt]=Tt,lt=Vt;break}if(lt===-1)break}let Ut=y[lt];Ut&&Ut.connect(Tt)}}let W=new P,Q=new P;function G(Y,rt,Tt){W.setFromMatrixPosition(rt.matrixWorld),Q.setFromMatrixPosition(Tt.matrixWorld);let lt=W.distanceTo(Q),Ut=rt.projectionMatrix.elements,Vt=Tt.projectionMatrix.elements,zt=Ut[14]/(Ut[10]-1),ne=Ut[14]/(Ut[10]+1),j=(Ut[9]+1)/Ut[5],st=(Ut[9]-1)/Ut[5],C=(Ut[8]-1)/Ut[0],Lt=(Vt[8]+1)/Vt[0],et=zt*C,St=zt*Lt,ht=lt/(-C+Lt),kt=ht*-C;if(rt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(kt),Y.translateZ(ht),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ut[10]===-1)Y.projectionMatrix.copy(rt.projectionMatrix),Y.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Mt=zt+ht,E=ne+ht,S=et-kt,B=St+(lt-kt),$=j*ne/E*Mt,K=st*ne/E*Mt;Y.projectionMatrix.makePerspective(S,B,$,K,Mt,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function nt(Y,rt){rt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(rt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let rt=Y.near,Tt=Y.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(Tt=x.depthFar)),v.near=L.near=R.near=rt,v.far=L.far=R.far=Tt,(T!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,O=v.far),R.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,v.layers.mask=R.layers.mask|L.layers.mask;let lt=Y.parent,Ut=v.cameras;nt(v,lt);for(let Vt=0;Vt<Ut.length;Vt++)nt(Ut[Vt],lt);Ut.length===2?G(v,R,L):v.projectionMatrix.copy(R.projectionMatrix),ut(Y,v,lt)};function ut(Y,rt,Tt){Tt===null?Y.matrix.copy(rt.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(rt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(rt.projectionMatrix),Y.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=gl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let gt=null;function Ot(Y,rt){if(u=rt.getViewerPose(c||a),m=rt,u!==null){let Tt=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let lt=!1;Tt.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let Vt=0;Vt<Tt.length;Vt++){let zt=Tt[Vt],ne=null;if(f!==null)ne=f.getViewport(zt);else{let st=d.getViewSubImage(h,zt);ne=st.viewport,Vt===0&&(t.setRenderTargetTextures(b,st.colorTexture,h.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(b))}let j=M[Vt];j===void 0&&(j=new Xe,j.layers.enable(Vt),j.viewport=new le,M[Vt]=j),j.matrix.fromArray(zt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(zt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ne.x,ne.y,ne.width,ne.height),Vt===0&&(v.matrix.copy(j.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(j)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let Vt=d.getDepthInformation(Tt[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(t,Vt,s.renderState)}}for(let Tt=0;Tt<y.length;Tt++){let lt=_[Tt],Ut=y[Tt];lt!==null&&Ut!==void 0&&Ut.update(lt,rt,c||a)}gt&&gt(Y,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let jt=new pu;jt.setAnimationLoop(Ot),this.setAnimationLoop=function(Y){gt=Y},this.dispose=function(){}}},bi=new gn,Mg=new ve;function bg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,fu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,b,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===en&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===en&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),y=b.envMap,_=b.envMapRotation;y&&(g.envMap.value=y,bi.copy(_),bi.x*=-1,bi.y*=-1,bi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),g.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(bi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let _=y.program;n.uniformBlockBinding(b,_)}function c(b,y){let _=s[b.id];_===void 0&&(m(b),_=u(b),s[b.id]=_,b.addEventListener("dispose",g));let I=y.program;n.updateUBOMapping(b,I);let A=t.render.frame;r[b.id]!==A&&(h(b),r[b.id]=A)}function u(b){let y=d();b.__bindingPointIndex=y;let _=i.createBuffer(),I=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let y=s[b.id],_=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=_.length;A<R;A++){let L=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,v=L.length;M<v;M++){let T=L[M];if(f(T,A,M,I)===!0){let O=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],z=0;for(let q=0;q<D.length;q++){let W=D[q],Q=x(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,O+z,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,z),z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,y,_,I){let A=b.value,R=y+"_"+_;if(I[R]===void 0)return typeof A=="number"||typeof A=="boolean"?I[R]=A:I[R]=A.clone(),!0;{let L=I[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return I[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(b){let y=b.uniforms,_=0,I=16;for(let R=0,L=y.length;R<L;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let v=0,T=M.length;v<T;v++){let O=M[v],D=Array.isArray(O.value)?O.value:[O.value];for(let z=0,q=D.length;z<q;z++){let W=D[z],Q=x(W),G=_%I,nt=G%Q.boundary,ut=G+nt;_+=nt,ut!==0&&I-ut<Q.storage&&(_+=I-ut),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=Q.storage}}}let A=_%I;return A>0&&(_+=I-A),b.__size=_,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){let y=b.target;y.removeEventListener("dispose",g);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ha=class{constructor(t={}){let{canvas:e=Td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=ci,this.toneMappingExposure=1;let _=this,I=!1,A=0,R=0,L=null,M=-1,v=null,T=new le,O=new le,D=null,z=new Nt(0),q=0,W=e.width,Q=e.height,G=1,nt=null,ut=null,gt=new le(0,0,W,Q),Ot=new le(0,0,W,Q),jt=!1,Y=new js,rt=!1,Tt=!1,lt=new ve,Ut=new ve,Vt=new P,zt=new le,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function st(){return L===null?G:1}let C=n;function Lt(w,N){return e.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),C===null){let N="webgl2";if(C=Lt(N,w),C===null)throw Lt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let et,St,ht,kt,Mt,E,S,B,$,K,Z,At,mt,bt,Kt,it,wt,Bt,Ht,Et,te,$t,xe,U;function xt(){et=new B0(C),et.init(),$t=new xg(C,et),St=new D0(C,et,t,$t),ht=new pg(C,et),St.reverseDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),kt=new V0(C),Mt=new eg,E=new gg(C,et,ht,Mt,St,$t,kt),S=new N0(_),B=new k0(_),$=new $d(C),xe=new L0(C,$),K=new z0(C,$,kt,xe),Z=new W0(C,K,$,kt),Ht=new G0(C,St,E),it=new U0(Mt),At=new tg(_,S,B,et,St,xe,it),mt=new bg(_,Mt),bt=new ig,Kt=new cg(et),Bt=new P0(_,S,B,ht,Z,f,l),wt=new dg(_,Z,St),U=new Sg(C,kt,St,ht),Et=new I0(C,et,kt),te=new H0(C,et,kt),kt.programs=At.programs,_.capabilities=St,_.extensions=et,_.properties=Mt,_.renderLists=bt,_.shadowMap=wt,_.state=ht,_.info=kt}xt();let X=new Il(_,C);this.xr=X,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let w=et.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=et.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(W,Q,!1))},this.getSize=function(w){return w.set(W,Q)},this.setSize=function(w,N,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,Q=N,e.width=Math.floor(w*G),e.height=Math.floor(N*G),H===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(W*G,Q*G).floor()},this.setDrawingBufferSize=function(w,N,H){W=w,Q=N,G=H,e.width=Math.floor(w*H),e.height=Math.floor(N*H),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(gt)},this.setViewport=function(w,N,H,V){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,N,H,V),ht.viewport(T.copy(gt).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Ot)},this.setScissor=function(w,N,H,V){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,N,H,V),ht.scissor(O.copy(Ot).multiplyScalar(G).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(w){ht.setScissorTest(jt=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){ut=w},this.getClearColor=function(w){return w.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(w=!0,N=!0,H=!0){let V=0;if(w){let F=!1;if(L!==null){let at=L.texture.format;F=at===cc||at===lc||at===oc}if(F){let at=L.texture.type,vt=at===Zn||at===Ci||at===Js||at===ms||at===rc||at===ac,Rt=Bt.getClearColor(),Ct=Bt.getClearAlpha(),Gt=Rt.r,qt=Rt.g,Pt=Rt.b;vt?(m[0]=Gt,m[1]=qt,m[2]=Pt,m[3]=Ct,C.clearBufferuiv(C.COLOR,0,m)):(x[0]=Gt,x[1]=qt,x[2]=Pt,x[3]=Ct,C.clearBufferiv(C.COLOR,0,x))}else V|=C.COLOR_BUFFER_BIT}N&&(V|=C.DEPTH_BUFFER_BIT),H&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),bt.dispose(),Kt.dispose(),Mt.dispose(),S.dispose(),B.dispose(),Z.dispose(),xe.dispose(),U.dispose(),At.dispose(),X.dispose(),X.removeEventListener("sessionstart",Uc),X.removeEventListener("sessionend",Nc),gi.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=kt.autoReset,N=wt.enabled,H=wt.autoUpdate,V=wt.needsUpdate,F=wt.type;xt(),kt.autoReset=w,wt.enabled=N,wt.autoUpdate=H,wt.needsUpdate=V,wt.type=F}function _t(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Xt(w){let N=w.target;N.removeEventListener("dispose",Xt),Pe(N)}function Pe(w){He(w),Mt.remove(w)}function He(w){let N=Mt.get(w).programs;N!==void 0&&(N.forEach(function(H){At.releaseProgram(H)}),w.isShaderMaterial&&At.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,V,F,at){N===null&&(N=ne);let vt=F.isMesh&&F.matrixWorld.determinant()<0,Rt=Ou(w,N,H,V,F);ht.setMaterial(V,vt);let Ct=H.index,Gt=1;if(V.wireframe===!0){if(Ct=K.getWireframeAttribute(H),Ct===void 0)return;Gt=2}let qt=H.drawRange,Pt=H.attributes.position,se=qt.start*Gt,_e=(qt.start+qt.count)*Gt;at!==null&&(se=Math.max(se,at.start*Gt),_e=Math.min(_e,(at.start+at.count)*Gt)),Ct!==null?(se=Math.max(se,0),_e=Math.min(_e,Ct.count)):Pt!=null&&(se=Math.max(se,0),_e=Math.min(_e,Pt.count));let ye=_e-se;if(ye<0||ye===1/0)return;xe.setup(F,V,Rt,H,Ct);let Ke,ae=Et;if(Ct!==null&&(Ke=$.get(Ct),ae=te,ae.setIndex(Ke)),F.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*st()),ae.setMode(C.LINES)):ae.setMode(C.TRIANGLES);else if(F.isLine){let It=V.linewidth;It===void 0&&(It=1),ht.setLineWidth(It*st()),F.isLineSegments?ae.setMode(C.LINES):F.isLineLoop?ae.setMode(C.LINE_LOOP):ae.setMode(C.LINE_STRIP)}else F.isPoints?ae.setMode(C.POINTS):F.isSprite&&ae.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ae.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ae.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let It=F._multiDrawStarts,kn=F._multiDrawCounts,oe=F._multiDrawCount,yn=Ct?$.get(Ct).bytesPerElement:1,Wi=Mt.get(V).currentProgram.getUniforms();for(let on=0;on<oe;on++)Wi.setValue(C,"_gl_DrawID",on),ae.render(It[on]/yn,kn[on])}else if(F.isInstancedMesh)ae.renderInstances(se,ye,F.count);else if(H.isInstancedBufferGeometry){let It=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,kn=Math.min(H.instanceCount,It);ae.renderInstances(se,ye,kn)}else ae.render(se,ye)};function he(w,N,H){w.transparent===!0&&w.side===qe&&w.forceSinglePass===!1?(w.side=en,w.needsUpdate=!0,xr(w,N,H),w.side=hi,w.needsUpdate=!0,xr(w,N,H),w.side=qe):xr(w,N,H)}this.compile=function(w,N,H=null){H===null&&(H=w),p=Kt.get(H),p.init(N),y.push(p),H.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==H&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let V=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let at=F.material;if(at)if(Array.isArray(at))for(let vt=0;vt<at.length;vt++){let Rt=at[vt];he(Rt,H,F),V.add(Rt)}else he(at,H,F),V.add(at)}),y.pop(),p=null,V},this.compileAsync=function(w,N,H=null){let V=this.compile(w,N,H);return new Promise(F=>{function at(){if(V.forEach(function(vt){Mt.get(vt).currentProgram.isReady()&&V.delete(vt)}),V.size===0){F(w);return}setTimeout(at,10)}et.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let vn=null;function On(w){vn&&vn(w)}function Uc(){gi.stop()}function Nc(){gi.start()}let gi=new pu;gi.setAnimationLoop(On),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(w){vn=w,X.setAnimationLoop(w),w===null?gi.stop():gi.start()},X.addEventListener("sessionstart",Uc),X.addEventListener("sessionend",Nc),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,L),p=Kt.get(w,y.length),p.init(N),y.push(p),Ut.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Ut),Tt=this.localClippingEnabled,rt=it.init(this.clippingPlanes,Tt),g=bt.get(w,b.length),g.init(),b.push(g),X.enabled===!0&&X.isPresenting===!0){let at=_.xr.getDepthSensingMesh();at!==null&&Za(at,N,-1/0,_.sortObjects)}Za(w,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(nt,ut),j=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,j&&Bt.addToRenderList(g,w),this.info.render.frame++,rt===!0&&it.beginShadows();let H=p.state.shadowsArray;wt.render(H,w,N),rt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,F=g.transmissive;if(p.setupLights(),N.isArrayCamera){let at=N.cameras;if(F.length>0)for(let vt=0,Rt=at.length;vt<Rt;vt++){let Ct=at[vt];Oc(V,F,w,Ct)}j&&Bt.render(w);for(let vt=0,Rt=at.length;vt<Rt;vt++){let Ct=at[vt];Fc(g,w,Ct,Ct.viewport)}}else F.length>0&&Oc(V,F,w,N),j&&Bt.render(w),Fc(g,w,N);L!==null&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(_,w,N),xe.resetDefaultState(),M=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],rt===!0&&it.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Za(w,N,H,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){V&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ut);let vt=Z.update(w),Rt=w.material;Rt.visible&&g.push(w,vt,Rt,H,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let vt=Z.update(w),Rt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),zt.copy(vt.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(Ut)),Array.isArray(Rt)){let Ct=vt.groups;for(let Gt=0,qt=Ct.length;Gt<qt;Gt++){let Pt=Ct[Gt],se=Rt[Pt.materialIndex];se&&se.visible&&g.push(w,vt,se,H,zt.z,Pt)}}else Rt.visible&&g.push(w,vt,Rt,H,zt.z,null)}}let at=w.children;for(let vt=0,Rt=at.length;vt<Rt;vt++)Za(at[vt],N,H,V)}function Fc(w,N,H,V){let F=w.opaque,at=w.transmissive,vt=w.transparent;p.setupLightsView(H),rt===!0&&it.setGlobalState(_.clippingPlanes,H),V&&ht.viewport(T.copy(V)),F.length>0&&gr(F,N,H),at.length>0&&gr(at,N,H),vt.length>0&&gr(vt,N,H),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Oc(w,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new En(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Fi:Zn,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let at=p.state.transmissionRenderTarget[V.id],vt=V.viewport||T;at.setSize(vt.z,vt.w);let Rt=_.getRenderTarget();_.setRenderTarget(at),_.getClearColor(z),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),j&&Bt.render(H);let Ct=_.toneMapping;_.toneMapping=ci;let Gt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),rt===!0&&it.setGlobalState(_.clippingPlanes,V),gr(w,H,V),E.updateMultisampleRenderTarget(at),E.updateRenderTargetMipmap(at),et.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Pt=0,se=N.length;Pt<se;Pt++){let _e=N[Pt],ye=_e.object,Ke=_e.geometry,ae=_e.material,It=_e.group;if(ae.side===qe&&ye.layers.test(V.layers)){let kn=ae.side;ae.side=en,ae.needsUpdate=!0,kc(ye,H,V,Ke,ae,It),ae.side=kn,ae.needsUpdate=!0,qt=!0}}qt===!0&&(E.updateMultisampleRenderTarget(at),E.updateRenderTargetMipmap(at))}_.setRenderTarget(Rt),_.setClearColor(z,q),Gt!==void 0&&(V.viewport=Gt),_.toneMapping=Ct}function gr(w,N,H){let V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,at=w.length;F<at;F++){let vt=w[F],Rt=vt.object,Ct=vt.geometry,Gt=V===null?vt.material:V,qt=vt.group;Rt.layers.test(H.layers)&&kc(Rt,N,H,Ct,Gt,qt)}}function kc(w,N,H,V,F,at){w.onBeforeRender(_,N,H,V,F,at),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(_,N,H,V,w,at),F.transparent===!0&&F.side===qe&&F.forceSinglePass===!1?(F.side=en,F.needsUpdate=!0,_.renderBufferDirect(H,N,V,F,w,at),F.side=hi,F.needsUpdate=!0,_.renderBufferDirect(H,N,V,F,w,at),F.side=qe):_.renderBufferDirect(H,N,V,F,w,at),w.onAfterRender(_,N,H,V,F,at)}function xr(w,N,H){N.isScene!==!0&&(N=ne);let V=Mt.get(w),F=p.state.lights,at=p.state.shadowsArray,vt=F.state.version,Rt=At.getParameters(w,F.state,at,N,H),Ct=At.getProgramCacheKey(Rt),Gt=V.programs;V.environment=w.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(w.isMeshStandardMaterial?B:S).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Gt===void 0&&(w.addEventListener("dispose",Xt),Gt=new Map,V.programs=Gt);let qt=Gt.get(Ct);if(qt!==void 0){if(V.currentProgram===qt&&V.lightsStateVersion===vt)return zc(w,Rt),qt}else Rt.uniforms=At.getUniforms(w),w.onBeforeCompile(Rt,_),qt=At.acquireProgram(Rt,Ct),Gt.set(Ct,qt),V.uniforms=Rt.uniforms;let Pt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=it.uniform),zc(w,Rt),V.needsLights=Bu(w),V.lightsStateVersion=vt,V.needsLights&&(Pt.ambientLightColor.value=F.state.ambient,Pt.lightProbe.value=F.state.probe,Pt.directionalLights.value=F.state.directional,Pt.directionalLightShadows.value=F.state.directionalShadow,Pt.spotLights.value=F.state.spot,Pt.spotLightShadows.value=F.state.spotShadow,Pt.rectAreaLights.value=F.state.rectArea,Pt.ltc_1.value=F.state.rectAreaLTC1,Pt.ltc_2.value=F.state.rectAreaLTC2,Pt.pointLights.value=F.state.point,Pt.pointLightShadows.value=F.state.pointShadow,Pt.hemisphereLights.value=F.state.hemi,Pt.directionalShadowMap.value=F.state.directionalShadowMap,Pt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Pt.spotShadowMap.value=F.state.spotShadowMap,Pt.spotLightMatrix.value=F.state.spotLightMatrix,Pt.spotLightMap.value=F.state.spotLightMap,Pt.pointShadowMap.value=F.state.pointShadowMap,Pt.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=qt,V.uniformsList=null,qt}function Bc(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=hs.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function zc(w,N){let H=Mt.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Ou(w,N,H,V,F){N.isScene!==!0&&(N=ne),E.resetTextureUnits();let at=N.fog,vt=V.isMeshStandardMaterial?N.environment:null,Rt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:bs,Ct=(V.isMeshStandardMaterial?B:S).get(V.envMap||vt),Gt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,qt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pt=!!H.morphAttributes.position,se=!!H.morphAttributes.normal,_e=!!H.morphAttributes.color,ye=ci;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ye=_.toneMapping);let Ke=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ae=Ke!==void 0?Ke.length:0,It=Mt.get(V),kn=p.state.lights;if(rt===!0&&(Tt===!0||w!==v)){let fn=w===v&&V.id===M;it.setState(V,w,fn)}let oe=!1;V.version===It.__version?(It.needsLights&&It.lightsStateVersion!==kn.state.version||It.outputColorSpace!==Rt||F.isBatchedMesh&&It.batching===!1||!F.isBatchedMesh&&It.batching===!0||F.isBatchedMesh&&It.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&It.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&It.instancing===!1||!F.isInstancedMesh&&It.instancing===!0||F.isSkinnedMesh&&It.skinning===!1||!F.isSkinnedMesh&&It.skinning===!0||F.isInstancedMesh&&It.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&It.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&It.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&It.instancingMorph===!1&&F.morphTexture!==null||It.envMap!==Ct||V.fog===!0&&It.fog!==at||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==it.numPlanes||It.numIntersection!==it.numIntersection)||It.vertexAlphas!==Gt||It.vertexTangents!==qt||It.morphTargets!==Pt||It.morphNormals!==se||It.morphColors!==_e||It.toneMapping!==ye||It.morphTargetsCount!==ae)&&(oe=!0):(oe=!0,It.__version=V.version);let yn=It.currentProgram;oe===!0&&(yn=xr(V,N,F));let Wi=!1,on=!1,Us=!1,Me=yn.getUniforms(),Cn=It.uniforms;if(ht.useProgram(yn.program)&&(Wi=!0,on=!0,Us=!0),V.id!==M&&(M=V.id,on=!0),Wi||v!==w){ht.buffers.depth.getReversed()?(lt.copy(w.projectionMatrix),Rd(lt),Cd(lt),Me.setValue(C,"projectionMatrix",lt)):Me.setValue(C,"projectionMatrix",w.projectionMatrix),Me.setValue(C,"viewMatrix",w.matrixWorldInverse);let ti=Me.map.cameraPosition;ti!==void 0&&ti.setValue(C,Vt.setFromMatrixPosition(w.matrixWorld)),St.logarithmicDepthBuffer&&Me.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Me.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,on=!0,Us=!0)}if(F.isSkinnedMesh){Me.setOptional(C,F,"bindMatrix"),Me.setOptional(C,F,"bindMatrixInverse");let fn=F.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Me.setValue(C,"boneTexture",fn.boneTexture,E))}F.isBatchedMesh&&(Me.setOptional(C,F,"batchingTexture"),Me.setValue(C,"batchingTexture",F._matricesTexture,E),Me.setOptional(C,F,"batchingIdTexture"),Me.setValue(C,"batchingIdTexture",F._indirectTexture,E),Me.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&Me.setValue(C,"batchingColorTexture",F._colorsTexture,E));let Ns=H.morphAttributes;if((Ns.position!==void 0||Ns.normal!==void 0||Ns.color!==void 0)&&Ht.update(F,H,yn),(on||It.receiveShadow!==F.receiveShadow)&&(It.receiveShadow=F.receiveShadow,Me.setValue(C,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Cn.envMap.value=Ct,Cn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Cn.envMapIntensity.value=N.environmentIntensity),on&&(Me.setValue(C,"toneMappingExposure",_.toneMappingExposure),It.needsLights&&ku(Cn,Us),at&&V.fog===!0&&mt.refreshFogUniforms(Cn,at),mt.refreshMaterialUniforms(Cn,V,G,Q,p.state.transmissionRenderTarget[w.id]),hs.upload(C,Bc(It),Cn,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(hs.upload(C,Bc(It),Cn,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Me.setValue(C,"center",F.center),Me.setValue(C,"modelViewMatrix",F.modelViewMatrix),Me.setValue(C,"normalMatrix",F.normalMatrix),Me.setValue(C,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let fn=V.uniformsGroups;for(let ti=0,ei=fn.length;ti<ei;ti++){let Hc=fn[ti];U.update(Hc,yn),U.bind(Hc,yn)}}return yn}function ku(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Bu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,N,H){Mt.get(w.texture).__webglTexture=N,Mt.get(w.depthTexture).__webglTexture=H;let V=Mt.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let H=Mt.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,H=0){L=w,A=N,R=H;let V=!0,F=null,at=!1,vt=!1;if(w){let Ct=Mt.get(w);if(Ct.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(Ct.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(Ct.__hasExternalTextures)E.rebindTextures(w,Mt.get(w.texture).__webglTexture,Mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Pt=w.depthTexture;if(Ct.__boundDepthTexture!==Pt){if(Pt!==null&&Mt.has(Pt)&&(w.width!==Pt.image.width||w.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Gt=w.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(vt=!0);let qt=Mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[N])?F=qt[N][H]:F=qt[N],at=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?F=Mt.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?F=qt[H]:F=qt,T.copy(w.viewport),O.copy(w.scissor),D=w.scissorTest}else T.copy(gt).multiplyScalar(G).floor(),O.copy(Ot).multiplyScalar(G).floor(),D=jt;if(ht.bindFramebuffer(C.FRAMEBUFFER,F)&&V&&ht.drawBuffers(w,F),ht.viewport(T),ht.scissor(O),ht.setScissorTest(D),at){let Ct=Mt.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ct.__webglTexture,H)}else if(vt){let Ct=Mt.get(w.texture),Gt=N||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ct.__webglTexture,H||0,Gt)}M=-1},this.readRenderTargetPixels=function(w,N,H,V,F,at,vt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&vt!==void 0&&(Rt=Rt[vt]),Rt){ht.bindFramebuffer(C.FRAMEBUFFER,Rt);try{let Ct=w.texture,Gt=Ct.format,qt=Ct.type;if(!St.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&H>=0&&H<=w.height-F&&C.readPixels(N,H,V,F,$t.convert(Gt),$t.convert(qt),at)}finally{let Ct=L!==null?Mt.get(L).__webglFramebuffer:null;ht.bindFramebuffer(C.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,V,F,at,vt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&vt!==void 0&&(Rt=Rt[vt]),Rt){let Ct=w.texture,Gt=Ct.format,qt=Ct.type;if(!St.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-V&&H>=0&&H<=w.height-F){ht.bindFramebuffer(C.FRAMEBUFFER,Rt);let Pt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Pt),C.bufferData(C.PIXEL_PACK_BUFFER,at.byteLength,C.STREAM_READ),C.readPixels(N,H,V,F,$t.convert(Gt),$t.convert(qt),0);let se=L!==null?Mt.get(L).__webglFramebuffer:null;ht.bindFramebuffer(C.FRAMEBUFFER,se);let _e=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ad(C,_e,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Pt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,at),C.deleteBuffer(Pt),C.deleteSync(_e),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,H=0){w.isTexture!==!0&&(Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-H),F=Math.floor(w.image.width*V),at=Math.floor(w.image.height*V),vt=N!==null?N.x:0,Rt=N!==null?N.y:0;E.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,vt,Rt,F,at),ht.unbindTexture()},this.copyTextureToTexture=function(w,N,H=null,V=null,F=0){w.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],N=arguments[2],F=arguments[3]||0,H=null);let at,vt,Rt,Ct,Gt,qt,Pt,se,_e,ye=w.isCompressedTexture?w.mipmaps[F]:w.image;H!==null?(at=H.max.x-H.min.x,vt=H.max.y-H.min.y,Rt=H.isBox3?H.max.z-H.min.z:1,Ct=H.min.x,Gt=H.min.y,qt=H.isBox3?H.min.z:0):(at=ye.width,vt=ye.height,Rt=ye.depth||1,Ct=0,Gt=0,qt=0),V!==null?(Pt=V.x,se=V.y,_e=V.z):(Pt=0,se=0,_e=0);let Ke=$t.convert(N.format),ae=$t.convert(N.type),It;N.isData3DTexture?(E.setTexture3D(N,0),It=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),It=C.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),It=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let kn=C.getParameter(C.UNPACK_ROW_LENGTH),oe=C.getParameter(C.UNPACK_IMAGE_HEIGHT),yn=C.getParameter(C.UNPACK_SKIP_PIXELS),Wi=C.getParameter(C.UNPACK_SKIP_ROWS),on=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ye.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ye.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ct),C.pixelStorei(C.UNPACK_SKIP_ROWS,Gt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,qt);let Us=w.isDataArrayTexture||w.isData3DTexture,Me=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Cn=Mt.get(w),Ns=Mt.get(N),fn=Mt.get(Cn.__renderTarget),ti=Mt.get(Ns.__renderTarget);ht.bindFramebuffer(C.READ_FRAMEBUFFER,fn.__webglFramebuffer),ht.bindFramebuffer(C.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<Rt;ei++)Us&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mt.get(w).__webglTexture,F,qt+ei),w.isDepthTexture?(Me&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mt.get(N).__webglTexture,F,_e+ei),C.blitFramebuffer(Ct,Gt,at,vt,Pt,se,at,vt,C.DEPTH_BUFFER_BIT,C.NEAREST)):Me?C.copyTexSubImage3D(It,F,Pt,se,_e+ei,Ct,Gt,at,vt):C.copyTexSubImage2D(It,F,Pt,se,_e+ei,Ct,Gt,at,vt);ht.bindFramebuffer(C.READ_FRAMEBUFFER,null),ht.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Me?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(It,F,Pt,se,_e,at,vt,Rt,Ke,ae,ye.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(It,F,Pt,se,_e,at,vt,Rt,Ke,ye.data):C.texSubImage3D(It,F,Pt,se,_e,at,vt,Rt,Ke,ae,ye):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,F,Pt,se,at,vt,Ke,ae,ye.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,F,Pt,se,ye.width,ye.height,Ke,ye.data):C.texSubImage2D(C.TEXTURE_2D,F,Pt,se,at,vt,Ke,ae,ye);C.pixelStorei(C.UNPACK_ROW_LENGTH,kn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,oe),C.pixelStorei(C.UNPACK_SKIP_PIXELS,yn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,on),F===0&&N.generateMipmaps&&C.generateMipmap(It),ht.unbindTexture()},this.copyTextureToTexture3D=function(w,N,H=null,V=null,F=0){return w.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,H,V,F)},this.initRenderTarget=function(w){Mt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),ht.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,ht.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ks=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Dl=class extends Jn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hh=new ve,Ul=new ea,Br=new di,zr=new P,ua=class extends be{constructor(t=new Ae,e=new Dl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;Hh.copy(s).invert(),Ul.copy(t.ray).applyMatrix4(Hh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,x=f;m<x;m++){let g=c.getX(m);zr.fromBufferAttribute(d,g),Vh(zr,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,x=f;m<x;m++)zr.fromBufferAttribute(d,m),Vh(zr,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vh(i,t,e,n,s,r,a){let o=Ul.distanceSqToPoint(i);if(o<e){let l=new P;Ul.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var _s=class extends Ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],a=[],o=new P,l=new ve;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(We(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(We(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qs=class extends xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nl=class extends Qs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Hr=new P,Ao=new uc,Ro=new uc,Co=new uc,Ii=class extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Hr.subVectors(s[0],s[1]).add(s[0]),c=Hr);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Hr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Hr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ao.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,x,g),Ro.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,x,g),Co.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Ao.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Ro.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Co.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Ao.calc(l),Ro.calc(l),Co.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function wg(i,t){let e=1-i;return e*e*t}function Eg(i,t){return 2*(1-i)*i*t}function Tg(i,t){return i*i*t}function Xs(i,t,e,n){return wg(i,t)+Eg(i,e)+Tg(i,n)}function Ag(i,t){let e=1-i;return e*e*e*t}function Rg(i,t){let e=1-i;return 3*e*e*i*t}function Cg(i,t){return 3*(1-i)*i*i*t}function Pg(i,t){return i*i*i*t}function qs(i,t,e,n,s){return Ag(i,t)+Rg(i,e)+Cg(i,n)+Pg(i,s)}var da=class extends xn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(t,s.x,r.x,a.x,o.x),qs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends xn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(t,s.x,r.x,a.x,o.x),qs(t,s.y,r.y,a.y,o.y),qs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends xn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends xn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends xn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(t,s.x,r.x,a.x),Xs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends xn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(t,s.x,r.x,a.x),Xs(t,s.y,r.y,a.y),Xs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Gh(o,l.x,c.x,u.x,d.x),Gh(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},xa=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:Ii,CubicBezierCurve:da,CubicBezierCurve3:Fl,EllipseCurve:Qs,LineCurve:fa,LineCurve3:Ol,QuadraticBezierCurve:pa,QuadraticBezierCurve3:ma,SplineCurve:ga}),kl=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xa[s.type]().fromJSON(s))}return this}},_a=class extends kl{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pa(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new da(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Qs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Bl=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new P,_=new P,I=new P;for(let A=0;A<e.length;A+=3)f(e[A+0],y),f(e[A+1],_),f(e[A+2],I),l(y,_,I,b)}function l(b,y,_,I){let A=I+1,R=[];for(let L=0;L<=A;L++){R[L]=[];let M=b.clone().lerp(_,L/A),v=y.clone().lerp(_,L/A),T=A-L;for(let O=0;O<=T;O++)O===0&&L===A?R[L][O]=M:R[L][O]=M.clone().lerp(v,O/T)}for(let L=0;L<A;L++)for(let M=0;M<2*(A-L)-1;M++){let v=Math.floor(M/2);M%2===0?(h(R[L][v+1]),h(R[L+1][v]),h(R[L][v])):(h(R[L][v+1]),h(R[L+1][v+1]),h(R[L+1][v]))}}function c(b){let y=new P;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(b),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let b=new P;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let _=g(b)/2/Math.PI+.5,I=p(b)/Math.PI+.5;a.push(_,1-I)}m(),d()}function d(){for(let b=0;b<a.length;b+=6){let y=a[b+0],_=a[b+2],I=a[b+4],A=Math.max(y,_,I),R=Math.min(y,_,I);A>.9&&R<.1&&(y<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),I<.2&&(a[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function f(b,y){let _=b*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){let b=new P,y=new P,_=new P,I=new P,A=new ot,R=new ot,L=new ot;for(let M=0,v=0;M<r.length;M+=9,v+=6){b.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),A.set(a[v+0],a[v+1]),R.set(a[v+2],a[v+3]),L.set(a[v+4],a[v+5]),I.copy(b).add(y).add(_).divideScalar(3);let T=g(I);x(A,v+0,b,T),x(R,v+2,y,T),x(L,v+4,_,T)}}function x(b,y,_,I){I<0&&b.x===1&&(a[y]=b.x-1),_.x===0&&_.z===0&&(a[y]=I/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},tr=class i extends Bl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var er=class extends _a{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _a().fromJSON(s))}return this}},Lg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,d,h,f;if(n&&(r=Fg(i,t,r,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let m=e;m<s;m+=e)d=i[m],h=i[m+1],d<o&&(o=d),h<l&&(l=h),d>c&&(c=d),h>u&&(u=h);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return nr(r,a,e,o,l,f,0),a}};function vu(i,t,e,n,s){let r,a;if(s===Yg(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Wh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Wh(r,i[r],i[r+1],a);return a&&Pa(a,a.next)&&(sr(a),a=a.next),a}function Di(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pa(e,e.next)||Re(e.prev,e,e.next)===0)){if(sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function nr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Hg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Dg(i,n,s,r):Ig(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),sr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ug(Di(i),t,e),nr(i,t,e,n,s,r,2)):a===2&&Ng(i,t,e,n,s,r):nr(Di(i),t,e,n,s,r,1);break}}}function Ig(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,h=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&as(s,o,r,l,a,c,m.x,m.y)&&Re(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Dg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Re(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=o<l?o<c?o:c:l<c?l:c,m=u<d?u<h?u:h:d<h?d:h,x=o>l?o>c?o:c:l>c?l:c,g=u>d?u>h?u:h:d>h?d:h,p=zl(f,m,t,e,n),b=zl(x,g,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&as(o,u,l,d,c,h,y.x,y.y)&&Re(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&as(o,u,l,d,c,h,_.x,_.y)&&Re(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&as(o,u,l,d,c,h,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&as(o,u,l,d,c,h,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ug(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Pa(s,r)&&yu(s,n,n.next,r)&&ir(s,r)&&ir(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),sr(n),sr(n.next),n=i=r),n=n.next}while(n!==i);return Di(n)}function Ng(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wg(a,o)){let l=Mu(a,o);a=Di(a,a.next),l=Di(l,l.next),nr(a,t,e,n,s,r,0),nr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fg(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=vu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Gg(c));for(s.sort(Og),r=0;r<s.length;r++)e=kg(s[r],e);return e}function Og(i,t){return i.x-t.x}function kg(i,t){let e=Bg(i,t);if(!e)return t;let n=Mu(e,i);return Di(n,n.next),Di(e,e.next)}function Bg(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&as(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),ir(e,i)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&zg(s,e)))&&(s=e,u=d)),e=e.next;while(e!==o);return s}function zg(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function Hg(i,t,e,n){let s=i;do s.z===0&&(s.z=zl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vg(s)}function Vg(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function zl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function as(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Wg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xg(i,t)&&(ir(i,t)&&ir(t,i)&&qg(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||Pa(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pa(i,t){return i.x===t.x&&i.y===t.y}function yu(i,t,e,n){let s=Gr(Re(i,t,e)),r=Gr(Re(i,t,n)),a=Gr(Re(e,n,i)),o=Gr(Re(e,n,t));return!!(s!==r&&a!==o||s===0&&Vr(i,e,t)||r===0&&Vr(i,n,t)||a===0&&Vr(e,i,n)||o===0&&Vr(e,t,n))}function Vr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Gr(i){return i>0?1:i<0?-1:0}function Xg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ir(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function qg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mu(i,t){let e=new Hl(i.i,i.x,i.y),n=new Hl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wh(i,t,e,n){let s=new Hl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ys=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Xh(t),qh(n,t);let a=t.length;e.forEach(Xh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,qh(n,e[l]);let o=Lg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Xh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var va=class i extends Ae{constructor(t=new er([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:$g,y,_=!1,I,A,R,L;p&&(y=p.getSpacedPoints(u),_=!0,h=!1,I=p.computeFrenetFrames(u,!1),A=new P,R=new P,L=new P),h||(g=0,f=0,m=0,x=0);let M=o.extractPoints(c),v=M.shape,T=M.holes;if(!Ys.isClockWise(v)){v=v.reverse();for(let j=0,st=T.length;j<st;j++){let C=T[j];Ys.isClockWise(C)&&(T[j]=C.reverse())}}let D=Ys.triangulateShape(v,T),z=v;for(let j=0,st=T.length;j<st;j++){let C=T[j];v=v.concat(C)}function q(j,st,C){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(st,C)}let W=v.length,Q=D.length;function G(j,st,C){let Lt,et,St,ht=j.x-st.x,kt=j.y-st.y,Mt=C.x-j.x,E=C.y-j.y,S=ht*ht+kt*kt,B=ht*E-kt*Mt;if(Math.abs(B)>Number.EPSILON){let $=Math.sqrt(S),K=Math.sqrt(Mt*Mt+E*E),Z=st.x-kt/$,At=st.y+ht/$,mt=C.x-E/K,bt=C.y+Mt/K,Kt=((mt-Z)*E-(bt-At)*Mt)/(ht*E-kt*Mt);Lt=Z+ht*Kt-j.x,et=At+kt*Kt-j.y;let it=Lt*Lt+et*et;if(it<=2)return new ot(Lt,et);St=Math.sqrt(it/2)}else{let $=!1;ht>Number.EPSILON?Mt>Number.EPSILON&&($=!0):ht<-Number.EPSILON?Mt<-Number.EPSILON&&($=!0):Math.sign(kt)===Math.sign(E)&&($=!0),$?(Lt=-kt,et=ht,St=Math.sqrt(S)):(Lt=ht,et=kt,St=Math.sqrt(S/2))}return new ot(Lt/St,et/St)}let nt=[];for(let j=0,st=z.length,C=st-1,Lt=j+1;j<st;j++,C++,Lt++)C===st&&(C=0),Lt===st&&(Lt=0),nt[j]=G(z[j],z[C],z[Lt]);let ut=[],gt,Ot=nt.concat();for(let j=0,st=T.length;j<st;j++){let C=T[j];gt=[];for(let Lt=0,et=C.length,St=et-1,ht=Lt+1;Lt<et;Lt++,St++,ht++)St===et&&(St=0),ht===et&&(ht=0),gt[Lt]=G(C[Lt],C[St],C[ht]);ut.push(gt),Ot=Ot.concat(gt)}for(let j=0;j<g;j++){let st=j/g,C=f*Math.cos(st*Math.PI/2),Lt=m*Math.sin(st*Math.PI/2)+x;for(let et=0,St=z.length;et<St;et++){let ht=q(z[et],nt[et],Lt);lt(ht.x,ht.y,-C)}for(let et=0,St=T.length;et<St;et++){let ht=T[et];gt=ut[et];for(let kt=0,Mt=ht.length;kt<Mt;kt++){let E=q(ht[kt],gt[kt],Lt);lt(E.x,E.y,-C)}}}let jt=m+x;for(let j=0;j<W;j++){let st=h?q(v[j],Ot[j],jt):v[j];_?(R.copy(I.normals[0]).multiplyScalar(st.x),A.copy(I.binormals[0]).multiplyScalar(st.y),L.copy(y[0]).add(R).add(A),lt(L.x,L.y,L.z)):lt(st.x,st.y,0)}for(let j=1;j<=u;j++)for(let st=0;st<W;st++){let C=h?q(v[st],Ot[st],jt):v[st];_?(R.copy(I.normals[j]).multiplyScalar(C.x),A.copy(I.binormals[j]).multiplyScalar(C.y),L.copy(y[j]).add(R).add(A),lt(L.x,L.y,L.z)):lt(C.x,C.y,d/u*j)}for(let j=g-1;j>=0;j--){let st=j/g,C=f*Math.cos(st*Math.PI/2),Lt=m*Math.sin(st*Math.PI/2)+x;for(let et=0,St=z.length;et<St;et++){let ht=q(z[et],nt[et],Lt);lt(ht.x,ht.y,d+C)}for(let et=0,St=T.length;et<St;et++){let ht=T[et];gt=ut[et];for(let kt=0,Mt=ht.length;kt<Mt;kt++){let E=q(ht[kt],gt[kt],Lt);_?lt(E.x,E.y+y[u-1].y,y[u-1].x+C):lt(E.x,E.y,d+C)}}}Y(),rt();function Y(){let j=s.length/3;if(h){let st=0,C=W*st;for(let Lt=0;Lt<Q;Lt++){let et=D[Lt];Ut(et[2]+C,et[1]+C,et[0]+C)}st=u+g*2,C=W*st;for(let Lt=0;Lt<Q;Lt++){let et=D[Lt];Ut(et[0]+C,et[1]+C,et[2]+C)}}else{for(let st=0;st<Q;st++){let C=D[st];Ut(C[2],C[1],C[0])}for(let st=0;st<Q;st++){let C=D[st];Ut(C[0]+W*u,C[1]+W*u,C[2]+W*u)}}n.addGroup(j,s.length/3-j,0)}function rt(){let j=s.length/3,st=0;Tt(z,st),st+=z.length;for(let C=0,Lt=T.length;C<Lt;C++){let et=T[C];Tt(et,st),st+=et.length}n.addGroup(j,s.length/3-j,1)}function Tt(j,st){let C=j.length;for(;--C>=0;){let Lt=C,et=C-1;et<0&&(et=j.length-1);for(let St=0,ht=u+g*2;St<ht;St++){let kt=W*St,Mt=W*(St+1),E=st+Lt+kt,S=st+et+kt,B=st+et+Mt,$=st+Lt+Mt;Vt(E,S,B,$)}}}function lt(j,st,C){l.push(j),l.push(st),l.push(C)}function Ut(j,st,C){zt(j),zt(st),zt(C);let Lt=s.length/3,et=b.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);ne(et[0]),ne(et[1]),ne(et[2])}function Vt(j,st,C,Lt){zt(j),zt(st),zt(Lt),zt(st),zt(C),zt(Lt);let et=s.length/3,St=b.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);ne(St[0]),ne(St[1]),ne(St[3]),ne(St[1]),ne(St[2]),ne(St[3])}function zt(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function ne(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xa[s.type]().fromJSON(s)),new i(n,t.options)}},$g={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-d),new ot(h,1-m),new ot(x,1-p)]:[new ot(o,1-l),new ot(u,1-d),new ot(f,1-m),new ot(g,1-p)]}};function Zg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var rr=class i extends Ae{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=t,h=(e-t)/s,f=new P,m=new ot;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}d+=h}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let b=p+g,y=b,_=b+n+1,I=b+n+2,A=b+1;o.push(y,_,A),o.push(_,I,A)}}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vs=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new P,h=new P,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let b=[],y=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let A=I/e;d.x=-t*Math.cos(s+A*r)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(s+A*r)*Math.sin(a+y*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),g.push(A+_,1-y),b.push(c++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let y=u[p][b+1],_=u[p][b],I=u[p+1][b],A=u[p+1][b+1];(p!==0||a>0)&&f.push(y,_,A),(p!==n-1||l<Math.PI)&&f.push(_,I,A)}this.setIndex(f),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ys=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new P,d=new P,h=new P;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;a.push(x,g,b),a.push(g,p,b)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ya=class i extends Ae{constructor(t=new ma(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ot,u=new P,d=[],h=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),b(),p()}function g(y){u=t.getPointAt(y/e,u);let _=a.normals[y],I=a.binormals[y];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,L=Math.sin(R),M=-Math.cos(R);l.x=M*_.x+L*I.x,l.y=M*_.y+L*I.y,l.z=M*_.z+L*I.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let I=(s+1)*(y-1)+(_-1),A=(s+1)*y+(_-1),R=(s+1)*y+_,L=(s+1)*(y-1)+_;m.push(I,A,L),m.push(A,R,L)}}function b(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new xa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ma=class extends Jn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Nt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var _n=class extends Jn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qc:r=t,o=2*e-n;break;case Yc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:a=t,l=2*n-e;break;case Yc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-h*g+2*h*x-h*m,b=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let I=0;I!==o;++I)r[I]=p*a[u+I]+b*a[c+I]+y*a[l+I]+_*a[d+I];return r}},Gl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Wl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case ml:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Jg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[h+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=ml;var Ui=class extends Tn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Jr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Tn{};Xl.prototype.ValueTypeName="color";var ql=class extends Tn{};ql.prototype.ValueTypeName="number";var Yl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},ba=class extends Tn{InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Tn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Jr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Tn{};$l.prototype.ValueTypeName="vector";var Zl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}},jg=new Zl,Jl=class{constructor(t){this.manager=t!==void 0?t:jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Sa=class extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Po=new ve,Yh=new P,$h=new P,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),$h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($h),e.updateMatrixWorld(),Po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zh=new ve,Hs=new P,Lo=new P,jl=class extends wa{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Hs),Lo.copy(n.position),Lo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Lo),n.updateMatrixWorld(),s.makeTranslation(-Hs.x,-Hs.y,-Hs.z),Zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh)}},Ea=class extends ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Kl=class extends wa{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ta=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new Kl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var dc="\\[\\]\\.:\\/",Kg=new RegExp("["+dc+"]","g"),fc="[^"+dc+"]",Qg="[^"+dc.replace("\\.","")+"]",t1=/((?:WC+[\/:])*)/.source.replace("WC",fc),e1=/(WCOD+)?/.source.replace("WCOD",Qg),n1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),i1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),s1=new RegExp("^"+t1+e1+n1+i1+"$"),r1=["material","materials","bones","map"],Ql=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kg,"")}static parseTrackName(t){let e=s1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);r1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Ql;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var pc={butte:{cam:{pos:[0,-21.5,10.6],look:[0,3.2,3.6],fov:36},lamps:[{g:"L0",p:[-2.9,5.2,3.3]},{g:"L1",p:[3,-2.6,3.3]},{g:"L2",p:[-1.9,15.2,6.7]}],groups:["L0","L1","L2"],fog:["#d88f8c",30,120,.7,0],walk:[[[-5.6,-8,0],[5.6,-8,0],[6.4,0,0],[-6.2,0,0]],[[-6.2,0,0],[6.4,0,0],[7.6,6,0],[-7.4,6,0]],[[-1.9,6,0],[1.9,6,0],[1.9,13.2,3.6],[-1.9,13.2,3.6]],[[-7,13.2,3.6],[7,13.2,3.6],[7,17.3,3.6],[-7,17.3,3.6]],[[-7.4,6,0],[-2.8,6,0],[-2.8,7.8,0],[-7.4,7.8,0]],[[2.8,6,0],[7.6,6,0],[7.6,7.8,0],[2.8,7.8,0]],[[-2.4,-9.6,0],[3,-9.6,0],[3,-8,0],[-2.4,-8,0]]],block:[[-7.241,-1.381,.75],[-5.892,-.01,.75],[-4.998,-1.51,.75],[9.038,-1.155,.6],[-3.6,2.9,1.15],[4.1,3.1,1.25],[-6.2,4.8,.5],[-5.5,5.1,.5],[6.6,5.6,.85],[5.6,6.6,.5],[4.5,7.2,.6],[-3.5,7.2,.45],[-4.5,7.2,.55],[-2.9,5.2,.32],[3,-2.6,.32],[-1.9,15.2,.32]],pts:{porte:[6.615,2.028,0],moulin:[4.6,18.95,9.6],fontaine:[4.1,3.1,1.6],start:[0,0,0],coffre:[5.6,16.4,3.6],mere:[4.9,-.4,0],pnj1:[-4.2,-1.6,0],pnj2:[.9,4,0],pnj3:[-5,15.6,3.6]},exits:{quais:[.3,-9.2,1.6]},sun:[-.75,.35,.42]},quais:{cam:{pos:[0,-21,10.4],look:[0,3.6,3.1],fov:37},lamps:[{g:"L0",p:[-3.6,4.7,3.4]},{g:"L1",p:[5.9,4.6,3.4]},{g:"L2",p:[1.9,-4.8,3.4]}],groups:["L0","L1","L2"],fog:["#75669c",32,95,.6],walk:[[[-5.2,-8.4,0],[6.2,-8.4,0],[7.6,-2,0],[-7.6,-2,0]],[[-7.6,-2,0],[7.6,-2,0],[8.6,5.2,0],[-10.2,5.2,0]]],block:[[-11.402,-4.021,.75],[-11.847,-4.686,.75],[-10.956,-3.357,.75],[-10.009,-1.945,.75],[-10.455,-2.609,.75],[-9.564,-1.281,.75],[-8.617,.131,.75],[-9.062,-.533,.75],[-8.171,.796,.75],[-7.224,2.207,.75],[-7.67,1.543,.75],[-6.778,2.872,.75],[-4.751,3.92,1.1],[-6.84,.625,.35],[7.027,3.181,.9],[-3.6,4.7,.32],[5.9,4.6,.32],[1.9,-4.8,.32],[2.6,4.5,.8],[-5.7,4.5,.7],[3.6,4.2,.4]],pts:{libraire:[-7.537,-.593,0],start:[0,-6.4,0],seraphine:[-1.4,4.4,0],pecheur:[4.6,5.1,0],bateau:[-2.2,5,0],coffre:[-8.6,4.4,0],enfant:[-4.6,-4.2,0],passage:[8,4.7,0]},exits:{cata:[8.671,.317,1],butte:[-.5,-8.6,1.5]},sun:[.55,.5,.5]},atelier:{cam:{pos:[0,-14.6,7.6],look:[0,1,1.55],fov:31},lamps:[{g:"L0",p:[-3.2,3.9,.75]}],groups:["L0"],fog:null,walk:[[[-4.2,-5.6,0],[4.2,-5.6,0],[5.6,0,0],[-5.6,0,0]],[[-5.6,0,0],[5.6,0,0],[5.9,3.6,0],[-5.9,3.6,0]]],block:[[-3.2,4.2,1.4],[1,4.3,.9],[2,4.3,.9],[3,4.3,.9],[4,4.3,.9],[4.8,4.3,.9],[-5.662,1.589,.85],[5.93,1.043,.7],[6.886,-1.802,.7],[5.586,2.193,.7],[6.303,-.202,.7],[2.9,-1.4,1],[3.9,-1.3,.4],[-4.9,1.9,.85],[5.3,2.6,.6]],pts:{start:[-3.9,-.9,0],mere:[1.6,1.9,0],coffre:[-4.6,3.6,0]},exits:{butte:[-6.388,-1.534,1]},sun:null},galerie:{cam:{pos:[0,-20,9.6],look:[0,3.6,2.6],fov:37},lamps:[{g:"L0",p:[-5.6,1.8,1.85]},{g:"L1",p:[0,3.9,1.85]},{g:"L2",p:[5.6,1.8,1.85]}],groups:["L0","L1","L2"],fog:["#a0689a",34,170,.85,0],walk:[[[-5.8,-8.2,0],[5.8,-8.2,0],[7,-2,0],[-7,-2,0]],[[-7,-2,0],[7,-2,0],[8,4.4,0],[-8,4.4,0]]],block:[[-5.6,1.8,.62],[0,3.9,.62],[5.6,1.8,.62],[0,.6,1.3],[8.2,3,1.2],[-8.2,3.6,1.5]],pts:{socle:[0,.6,.72],start:[-5.6,-2.6,0],coffre:[6.8,3.6,0],plaque:[0,-1.2,0]},exits:{quais:[-6.9,-2.4,1.3]},sun:[-.5,-.35,.75]},cata:{cam:{pos:[0,-18.6,10.2],look:[0,1.6,1.4],fov:36},lamps:[{g:"L0",p:[-3.6,2.6,2.9]},{g:"L1",p:[3.6,2.6,2.9]},{g:"L2",p:[-3.4,-4.6,2.9]}],groups:["L0","L1","L2"],fog:["#0f3a40",20,45,.5],walk:[[[-5.6,-8.4,0],[5.6,-8.4,0],[6.9,-2,0],[-6.9,-2,0]],[[-6.9,-2,0],[6.9,-2,0],[7.7,5.1,0],[-7.7,5.1,0]]],block:[[3.4,-3.4,1.55],[4.6,-3.4,1.7],[5.8,-3.4,1.55],[-7.6,-6.6,1],[7.6,-6.6,1],[-8.2,3.9,.66],[7.6,-1.3,.55],[8.2,4.4,.715],[-7.2,-5.2,.44],[2.6,-5.2,.275],[0,7.1,.9],[-3.6,2.6,.32],[3.6,2.6,.32],[-3.4,-4.6,.32]],pts:{autel:[0,7.1,1.15],start:[-6.2,.6,0],coffre:[5.6,4.3,0],grille:[0,5.8,0],coffre2:[-6.4,4.2,0]},exits:{quais:[-8.425,.372,1.2]},sun:null},tour:{cam:{pos:[0,-20.5,9.4],look:[0,3.4,2.9],fov:37},lamps:[{g:"L0",p:[-6,-.4,1.6]},{g:"L1",p:[6,-.4,1.6]},{g:"L2",p:[0,-6.4,1.6]}],groups:["L0","L1","L2"],fog:["#5a3478",36,190,.8,0],walk:[[[-7.6,-7.6,0],[7.6,-7.6,0],[8.6,-1,0],[-8.6,-1,0]],[[-8.6,-1,0],[8.6,-1,0],[7.4,4.2,0],[-7.4,4.2,0]]],block:[[-8.8,4.6,1.9],[8.8,4.6,1.9],[0,5,2.4],[-3.6,5.6,1.1],[3.8,5.6,1.1],[-4.9,5.7,.7],[4.9,5.7,.7],[-6,-.4,.62],[6,-.4,.62],[0,-6.4,.62]],pts:{start:[0,-4.6,0],baron:[0,1.6,0],phare:[0,5,3.6]},exits:{descendre:[0,-8.2,1.2]},sun:[.4,-.5,.7]},b_butte:{cam:{pos:[7.2,-9.5,3.3],look:[-1.2,1.9,1.9],fov:40},lamps:[{g:"L0",p:[-2.9,5.2,3.3]},{g:"L1",p:[6.9,3.6,3.3]},{g:"L2",p:[-1.9,15.2,6.7]}],groups:["L0","L1","L2"],fog:["#d88f8c",22,110,.6,0],walk:[[[-5.6,-8,0],[5.6,-8,0],[6.4,0,0],[-6.2,0,0]],[[-6.2,0,0],[6.4,0,0],[7.6,6,0],[-7.4,6,0]],[[-1.9,6,0],[1.9,6,0],[1.9,13.2,3.6],[-1.9,13.2,3.6]],[[-7,13.2,3.6],[7,13.2,3.6],[7,17.3,3.6],[-7,17.3,3.6]],[[-7.4,6,0],[-2.8,6,0],[-2.8,7.8,0],[-7.4,7.8,0]],[[2.8,6,0],[7.6,6,0],[7.6,7.8,0],[2.8,7.8,0]],[[-2.4,-9.6,0],[3,-9.6,0],[3,-8,0],[-2.4,-8,0]]],block:[[-7.241,-1.381,.75],[-5.892,-.01,.75],[-4.998,-1.51,.75],[9.038,-1.155,.6],[-3.6,2.9,1.15],[4.1,3.1,1.25],[-6.2,4.8,.5],[-5.5,5.1,.5],[6.6,5.6,.85],[5.6,6.6,.5],[4.5,7.2,.6],[-3.5,7.2,.45],[-4.5,7.2,.55],[-2.9,5.2,.32],[6.9,3.6,.32],[-1.9,15.2,.32]],pts:{porte:[6.615,2.028,0],moulin:[4.6,18.95,9.6],fontaine:[4.1,3.1,1.6],start:[0,0,0],coffre:[5.6,16.4,3.6],mere:[4.9,-.4,0],pnj1:[-4.2,-1.6,0],pnj2:[.9,4,0],pnj3:[-5,15.6,3.6]},exits:{quais:[.3,-9.2,1.6]},sun:[-.75,.35,.42]},b_quais:{cam:{pos:[6.6,-10.2,3.2],look:[-1.6,3.2,2.5],fov:42},lamps:[{g:"L0",p:[-3.6,4.7,3.4]},{g:"L1",p:[5.9,4.6,3.4]},{g:"L2",p:[-6.3,-2.6,3.4]}],groups:["L0","L1","L2"],fog:["#75669c",25,90,.55],walk:[[[-5.2,-8.4,0],[6.2,-8.4,0],[7.6,-2,0],[-7.6,-2,0]],[[-7.6,-2,0],[7.6,-2,0],[8.6,5.2,0],[-10.2,5.2,0]]],block:[[-11.402,-4.021,.75],[-11.847,-4.686,.75],[-10.956,-3.357,.75],[-10.009,-1.945,.75],[-10.455,-2.609,.75],[-9.564,-1.281,.75],[-8.617,.131,.75],[-9.062,-.533,.75],[-8.171,.796,.75],[-7.224,2.207,.75],[-7.67,1.543,.75],[-6.778,2.872,.75],[-4.751,3.92,1.1],[-6.84,.625,.35],[7.027,3.181,.9],[-3.6,4.7,.32],[5.9,4.6,.32],[-6.3,-2.6,.32],[2.6,4.5,.8],[-5.7,4.5,.7],[3.6,4.2,.4]],pts:{libraire:[-7.537,-.593,0],start:[0,-6.4,0],seraphine:[-1.4,4.4,0],pecheur:[4.6,5.1,0],bateau:[-2.2,5,0],coffre:[-8.6,4.4,0],enfant:[-4.6,-4.2,0],passage:[8,4.7,0]},exits:{cata:[8.671,.317,1],butte:[-.5,-8.6,1.5]},sun:[.55,.5,.5]},b_galerie:{cam:{pos:[-5.8,-9.4,3.1],look:[1.4,3.4,2.4],fov:42},lamps:[{g:"L0",p:[-5.6,1.8,1.85]},{g:"L1",p:[0,3.9,1.85]},{g:"L2",p:[5.6,1.8,1.85]}],groups:["L0","L1","L2"],fog:["#a0689a",26,150,.85,0],walk:[[[-5.8,-8.2,0],[5.8,-8.2,0],[7,-2,0],[-7,-2,0]],[[-7,-2,0],[7,-2,0],[8,4.4,0],[-8,4.4,0]]],block:[[-5.6,1.8,.62],[0,3.9,.62],[5.6,1.8,.62],[0,.6,1.3],[8.2,3,1.2],[-8.2,3.6,1.5]],pts:{socle:[0,.6,.72],start:[-5.6,-2.6,0],coffre:[6.8,3.6,0],plaque:[0,-1.2,0]},exits:{quais:[-6.9,-2.4,1.3]},sun:[-.5,-.35,.75]},b_cata:{cam:{pos:[6.2,-8.6,2.9],look:[-1.6,3.4,2],fov:42},lamps:[{g:"L0",p:[-3.6,2.6,2.9]},{g:"L1",p:[3.6,2.6,2.9]},{g:"L2",p:[-6.6,-.8,2.9]}],groups:["L0","L1","L2"],fog:["#0f3a40",10,40,.5],walk:[[[-5.6,-8.4,0],[5.6,-8.4,0],[6.9,-2,0],[-6.9,-2,0]],[[-6.9,-2,0],[6.9,-2,0],[7.7,5.1,0],[-7.7,5.1,0]]],block:[[3.4,-3.4,1.55],[4.6,-3.4,1.7],[5.8,-3.4,1.55],[-7.6,-6.6,1],[7.6,-6.6,1],[-8.2,3.9,.66],[7.6,-1.3,.55],[8.2,4.4,.715],[-7.2,-5.2,.44],[2.6,-5.2,.275],[0,7.1,.9],[-3.6,2.6,.32],[3.6,2.6,.32],[-6.6,-.8,.32]],pts:{autel:[0,7.1,1.15],start:[-6.2,.6,0],coffre:[5.6,4.3,0],grille:[0,5.8,0],coffre2:[-6.4,4.2,0]},exits:{quais:[-8.425,.372,1.2]},sun:null},b_tour:{cam:{pos:[5.8,-10.4,2.9],look:[-1,3.6,2.9],fov:44},lamps:[{g:"L0",p:[-6,-.4,1.6]},{g:"L1",p:[6,-.4,1.6]},{g:"L2",p:[0,-6.4,1.6]}],groups:["L0","L1","L2"],fog:["#5a3478",30,170,.8,0],walk:[[[-7.6,-7.6,0],[7.6,-7.6,0],[8.6,-1,0],[-8.6,-1,0]],[[-8.6,-1,0],[8.6,-1,0],[7.4,4.2,0],[-7.4,4.2,0]]],block:[[-8.8,4.6,1.9],[8.8,4.6,1.9],[0,5,2.4],[-3.6,5.6,1.1],[3.8,5.6,1.1],[-4.9,5.7,.7],[4.9,5.7,.7],[-6,-.4,.62],[6,-.4,.62],[0,-6.4,.62]],pts:{start:[0,-4.6,0],baron:[0,1.6,0],phare:[0,5,3.6]},exits:{descendre:[0,-8.2,1.2]},sun:[.4,-.5,.7]},pano:{cam:{pos:[0,-24,22],look:[3,44,9.5],fov:36},lamps:[{g:"L0",p:[-16,42,3.2]},{g:"L0",p:[0,12,3.2]},{g:"L0",p:[-12,16,3.2]},{g:"L0",p:[12,12,3.2]},{g:"L0",p:[30,20,3.2]},{g:"L0",p:[-30,32,3.2]},{g:"L0",p:[-24,22,3.2]},{g:"L0",p:[40,38,3.2]},{g:"L0",p:[-6,32,3.2]},{g:"L0",p:[8,34,3.2]},{g:"L0",p:[20,8,3.2]},{g:"L0",p:[-20,6,3.2]},{g:"L0",p:[-38,18,3.2]},{g:"L0",p:[36,10,3.2]},{g:"L0",p:[0,48,3.2]},{g:"L0",p:[-30,58,3.2]},{g:"L0",p:[10,68,3.2]},{g:"L0",p:[22,70,13]}],groups:["L0"],fog:["#9a6a9c",60,230,.85,0],walk:[],block:[],pts:{},exits:{}},louvre:{cam:{pos:[0,-21.5,10.6],look:[0,3.6,3.3],fov:37},lamps:[{g:"L0",p:[-3.9,4.6,3.4]},{g:"L1",p:[3.9,4.6,3.4]},{g:"L2",p:[5.4,-5.2,3.4]}],groups:["L0","L1","L2"],fog:["#8a7aa8",34,100,.5,0],walk:[[[-6.6,-8.4,0],[6.6,-8.4,0],[8.2,-2,0],[-8.2,-2,0]],[[-8.2,-2,0],[8.2,-2,0],[9.2,7.2,0],[-9.2,7.2,0]]],block:[[0,1.6,2.9],[-1.9,-.3,1.2],[1.9,-.3,1.2],[-5.6,-1.6,1.9],[5.6,-1.6,1.9],[-3.9,4.6,.32],[3.9,4.6,.32],[5.4,-5.2,.32],[-8.6,-6,.55],[-7.396,4.8,.55],[8.6,-6,.55],[7.396,4.8,.55],[-3.4,-5.6,.75],[-7.4,2.2,.75]],pts:{pyramide:[0,1.6,2],start:[0,-6.6,0]},exits:{sortie:[0,-9,1]},sun:[.6,.45,.5]},opera:{cam:{pos:[0,-24,11.6],look:[0,4,5.9],fov:40},lamps:[{g:"L0",p:[-5.2,1.4,3.5]},{g:"L1",p:[5.2,1.4,3.5]},{g:"L2",p:[-3.4,-5,3.5]}],groups:["L0","L1","L2"],fog:["#8a7aa8",34,100,.45,0],walk:[[[-6.6,-8.4,0],[6.6,-8.4,0],[7.6,-2,0],[-7.6,-2,0]],[[-7.6,-2,0],[7.6,-2,0],[7.6,3,0],[-7.6,3,0]],[[-7.6,3,0],[7.6,3,0],[7.6,6.2,1.28],[-7.6,6.2,1.28]],[[-7.6,6.2,1.28],[7.6,6.2,1.28],[7.6,8.3,1.28],[-7.6,8.3,1.28]]],block:[[-8.2,2.7,.8],[8.2,2.7,.8],[-5.2,1.4,.32],[5.2,1.4,.32],[-3.4,-5,.32],[6.6,-4.6,.8],[-7.6,-1.2,.8],[-4.7,-3.3,1.75],[-6.9,-6.8,.75],[4.7,-3.3,1.75],[6.9,-6.8,.75]],pts:{start:[0,-6.6,0],porte:[0,7.9,1.28]},exits:{sortie:[0,-9,1]},sun:[-.55,.4,.55]},opint:{cam:{pos:[0,-20,11],look:[0,2.2,2.9],fov:36},lamps:[{g:"L0",p:[-2.6,-.5,2.75]},{g:"L1",p:[2.6,-.5,2.75]},{g:"L2",p:[0,7.2,3.95]}],groups:["L0","L1","L2"],fog:null,walk:[[[-6,-8.2,0],[6,-8.2,0],[6.8,-2,0],[-6.8,-2,0]],[[-6.8,-2,0],[6.8,-2,0],[6.8,0,0],[-6.8,0,0]],[[-6.8,0,0],[-2.9,0,0],[-2.9,3.8,0],[-6.8,3.8,0]],[[2.9,0,0],[6.8,0,0],[6.8,3.8,0],[2.9,3.8,0]],[[-2.25,0,0],[2.25,0,0],[2.25,4.4,2.2],[-2.25,4.4,2.2]],[[-6.4,4.4,2.2],[6.4,4.4,2.2],[6.4,7.6,2.2],[-6.4,7.6,2.2]]],block:[[-2.6,-.5,.6],[-2.6,.6,.35],[-2.6,1.6,.35],[-2.6,2.6,.35],[-2.6,3.6,.35],[2.6,-.5,.6],[2.6,.6,.35],[2.6,1.6,.35],[2.6,2.6,.35],[2.6,3.6,.35],[0,7.2,.45],[-5.6,-6.6,.55],[-5.4,1.6,.75],[5.6,-6.6,.55],[5.4,1.6,.75]],pts:{start:[0,-6.4,0]},exits:{sortie:[0,-8,1]},sun:null},arc:{cam:{pos:[0,-22,10.8],look:[0,4.2,4.4],fov:38},lamps:[{g:"L0",p:[-5.6,-3.4,3.5]},{g:"L1",p:[5.6,1.6,3.5]},{g:"L2",p:[-5.6,6.4,3.5]}],groups:["L0","L1","L2"],fog:["#9a80a8",36,110,.6,0],walk:[[[-6.3,-8.4,0],[6.3,-8.4,0],[6.5,-2,0],[-6.5,-2,0]],[[-6.5,-2,0],[6.5,-2,0],[6.5,9.5,0],[-6.5,9.5,0]]],block:[[-9.2,-7.5,.6],[-9.2,-2.5,.6],[-9.2,2.5,.6],[-9.2,7.5,.6],[9.2,-7.5,.6],[9.2,-2.5,.6],[9.2,2.5,.6],[9.2,7.5,.6],[-5.6,-3.4,.32],[5.6,1.6,.32],[-5.6,6.4,.32]],pts:{start:[0,-6.6,0]},exits:{sortie:[0,-9,1]},sun:[.5,.55,.5]},sacre:{cam:{pos:[0,-24,11.6],look:[0,4,6.2],fov:40},lamps:[{g:"L0",p:[-6.9,1.2,3.4]},{g:"L1",p:[6.9,1.2,3.4]},{g:"L2",p:[-3.4,-5,3.4]}],groups:["L0","L1","L2"],fog:["#d88f8c",34,120,.55,0],walk:[[[-6.6,-8.4,0],[6.6,-8.4,0],[8.4,-2,0],[-8.4,-2,0]],[[-8.4,-2,0],[8.4,-2,0],[8.4,3,0],[-8.4,3,0]],[[-5.2,3,0],[5.2,3,0],[5.2,7.94,2.34],[-5.2,7.94,2.34]],[[-8,7.94,2.34],[8,7.94,2.34],[8,10.6,2.34],[-8,10.6,2.34]]],block:[[-11.4,-3.6,1],[11.4,-3.6,1],[-6.9,1.2,.32],[6.9,1.2,.32],[-3.4,-5,.32],[4.6,-5.4,.75],[-8.2,-1.6,.75],[7.6,-6.2,.45]],pts:{start:[0,-6.6,0]},exits:{sortie:[0,-9,1]},sun:[-.7,.35,.45]},champ:{cam:{pos:[0,-22,10.8],look:[0,4.4,4.6],fov:38},lamps:[{g:"L0",p:[-3.5,-2.4,3.5]},{g:"L1",p:[3.5,3,3.5]},{g:"L2",p:[-3.5,7.6,3.5]}],groups:["L0","L1","L2"],fog:["#9a80ac",40,130,.6,0],walk:[[[-6.6,-8.4,0],[6.6,-8.4,0],[8.2,-2,0],[-8.2,-2,0]],[[-8.2,-2,0],[8.2,-2,0],[9,9,0],[-9,9,0]]],block:[[-7.4,-6.5,1.5],[-7.4,-1,1.5],[-7.4,4.5,1.5],[7.4,-6.5,1.5],[7.4,-1,1.5],[7.4,4.5,1.5],[-3.5,-2.4,.32],[3.5,3,.32],[-3.5,7.6,.32],[3.4,-4.6,.75],[-3.4,2.6,.75],[5.6,-7,.8]],pts:{start:[0,-6.6,0],tour:[0,8.4,0]},exits:{sortie:[0,-9,1]},sun:[-.5,.5,.5]},rivoli:{cam:{pos:[0,-21.5,10.6],look:[0,3.4,3.3],fov:37},lamps:[{g:"L0",p:[-6.4,3.4,3.5]},{g:"L1",p:[6.4,3.4,3.5]},{g:"L2",p:[-2.6,-6.9,3.5]}],groups:["L0","L1","L2"],fog:["#8a7aa8",34,110,.5,0],walk:[[[-10,-7.6,0],[10,-7.6,0],[10,5.6,0],[-10,5.6,0]],[[-1.7,5.6,0],[1.7,5.6,0],[1.7,11,0],[-1.7,11,0]]],block:[[-6.4,3.4,.32],[6.4,3.4,.32],[-2.6,-6.9,.32],[-14,3.4,.32],[14,3.4,.32],[4.2,-6.9,.8],[-7.2,4.9,.75],[8.6,4.9,.75]],pts:{fond:[0,9.8,0],start:[-8.4,-1,0]},exits:{},sun:[.55,.5,.5]},avenue:{cam:{pos:[0,-21.5,10.6],look:[0,3.4,3.3],fov:37},lamps:[{g:"L0",p:[-6.6,3.3,3.5]},{g:"L1",p:[7.6,3.3,3.5]},{g:"L2",p:[-1.4,-6.9,3.5]}],groups:["L0","L1","L2"],fog:["#8a7aa8",34,110,.5,0],walk:[[[-10,-7.6,0],[10,-7.6,0],[10,5.6,0],[-10,5.6,0]],[[1.4,5.6,0],[4.8,5.6,0],[4.8,11.5,0],[1.4,11.5,0]]],block:[[-6.6,3.3,.32],[7.6,3.3,.32],[-1.4,-6.9,.32],[-15.5,3.3,.32],[15.5,3.3,.32],[-13.2,4.6,.75],[-11.2,4.6,.75],[-9.4,4.6,.75],[8.2,4.7,.75],[10.4,4.7,.75],[-4.6,-7,.8],[12.4,3.6,.8],[5.2,-7,.75],[-8.6,-7,.75],[16.6,5.7,.6]],pts:{fond:[3.1,10.2,0],start:[-8.4,-1,0]},exits:{},sun:[.55,.5,.5]},lepic:{cam:{pos:[0,-21.5,10.6],look:[0,3.4,3.3],fov:37},lamps:[{g:"L0",p:[-6.6,5,3.3]},{g:"L1",p:[5.2,5,3.3]},{g:"L2",p:[-1.2,-5.4,3.3]}],groups:["L0","L1","L2"],fog:["#d88f8c",30,120,.6,0],walk:[[[-10,-7.6,0],[10,-7.6,0],[10,5.6,0],[-10,5.6,0]],[[-4.9,5.6,0],[-2.1,5.6,0],[-2.1,6.9,0],[-4.9,6.9,0]]],block:[[-6.6,5,.32],[5.2,5,.32],[-1.2,-5.4,.32],[.2,4.3,.75],[2.4,4.3,.75],[11.7,5.9,.7],[-11.6,5.9,.4]],pts:{fond:[-3.5,6.2,0],start:[-8.4,-1,0]},exits:{},sun:[-.72,.36,.44]},tertre:{cam:{pos:[0,-21.5,10.6],look:[0,3.2,3.5],fov:37},lamps:[{g:"L0",p:[-2.4,6.1,3.3]},{g:"L1",p:[2.4,6.1,3.3]},{g:"L2",p:[0,-4.4,3.3]}],groups:["L0","L1","L2"],fog:["#d88f8c",30,120,.6,0],walk:[[[-6.6,-8.2,0],[6.6,-8.2,0],[8.4,-1,0],[-8.4,-1,0]],[[-8.4,-1,0],[8.4,-1,0],[8,7.2,0],[-8,7.2,0]],[[-1.5,7.2,0],[1.5,7.2,0],[1.5,11.5,0],[-1.5,11.5,0]]],block:[[-3.3,3,1.1],[3.3,3,1.1],[-3.9,-2.6,1.1],[3.9,-2.6,1.1],[-1.3,1,.5],[1.4,1.6,.5],[-.2,-2,.5],[-5.9,-4.9,.5],[5.6,-5.2,.5],[1.9,-3.6,.5],[-6.4,5.5,.85],[-4.2,6.3,.85],[4.3,6.3,.85],[6.5,5.4,.85],[-7,1.6,.85],[7,1.6,.85],[-7.4,-1.2,.85],[-2.4,6.1,.32],[2.4,6.1,.32],[0,-4.4,.32],[-8.4,4.9,.45],[8.4,4.9,.45]],pts:{fond:[0,10.2,0],start:[-8.4,-1,0]},exits:{},sun:[-.72,.36,.44]},pont:{cam:{pos:[0,-21.5,10.6],look:[0,3.6,2.6],fov:37},lamps:[{g:"L0",p:[-7,3.57,4.45]},{g:"L1",p:[0,3.57,4.45]},{g:"L2",p:[7,3.57,4.45]}],groups:["L0","L1","L2"],fog:["#75669c",32,110,.6,0],walk:[[[-10,-3,0],[10,-3,0],[10,2.9,0],[-10,2.9,0]]],block:[[-3.6,2.75,.75],[4.2,2.75,.75]],pts:{start:[-8.4,-1,0]},exits:{},sun:[.55,.5,.5]},parvis:{cam:{pos:[0,-24,11.6],look:[0,4,6.2],fov:40},lamps:[{g:"L0",p:[-3.6,8.2,3.5]},{g:"L1",p:[3.6,8.2,3.5]},{g:"L2",p:[-1.6,-5.2,3.5]}],groups:["L0","L1","L2"],fog:["#8a7aa8",36,110,.45,0],walk:[[[-7,-8.2,0],[7,-8.2,0],[9.2,-1,0],[-9.2,-1,0]],[[-9.2,-1,0],[9.2,-1,0],[9.2,9,0],[-9.2,9,0]]],block:[[-10.2,5.6,1.1],[10.2,5.6,1.1],[-.8,0,.78],[0,0,.78],[.8,0,.78],[-.8,0,.78],[0,0,.78],[.8,0,.78],[-.8,0,.78],[0,0,.78],[.8,0,.78],[-.8,0,.78],[0,0,.78],[.8,0,.78],[6.3,-2.6,1.15],[-3.6,8.2,.32],[3.6,8.2,.32],[-1.6,-5.2,.32],[1.8,-6.6,.75],[-8.2,6.6,.75],[8.6,7.4,.8],[1.2,.8,1.65],[-8.9,-6.4,.5],[8.9,-6.4,.5]],pts:{etal_fleurs:[-4.977,4.541,.5],etal_livres:[-5.241,-1.01,1.1],etal_fruits:[4.635,5.771,-.45],etal_marrons:[-1.87,7.894,.1],ballon:[6.3,-2.6,0],start:[0,-6.6,0],porte:[0,9,0]},exits:{},sun:[.55,.5,.5]}};var fi=(i,t,e)=>new P(i,t,e),La=new Nt;function mc(i,t){let e=new Ae;return e.setAttribute("position",new re(i,3)),e.setIndex(t),e.computeVertexNormals(),e}function ct(i,t={}){let e=t.seg||20,n=t.a0??0,s=t.a1??Math.PI*2,r=Math.abs(s-n-Math.PI*2)<1e-6,a=r?e:e+1,o=[],l=[];for(let[u,d,h=d,f=0,m=0,x=1]of i)for(let g=0;g<a;g++){let p=n+(s-n)*g/e,b=Math.cos(p),y=Math.sin(p),_=t.waveC?1+t.waveC[0]*Math.sin(p*t.waveC[1]):t.wave?1+t.wave[0]*Math.sin(p*t.wave[1])*Math.max(0,Math.min(1,(i[0][0]>u?i[0][0]-u:u-i[0][0])/Math.abs(i[i.length-1][0]-i[0][0]))):1;o.push(f+d*_*Math.sign(y)*Math.abs(y)**x,u,m+h*_*Math.sign(b)*Math.abs(b)**x)}let c=i[i.length-1][0]>i[0][0];for(let u=0;u<i.length-1;u++)for(let d=0;d<e;d++){let h=u*a+d,f=u*a+(d+1)%a,m=h+a,x=f+a;c?l.push(h,f,x,h,x,m):l.push(h,x,f,h,m,x)}if(r&&t.cap!==!1)for(let[u,d]of[[0,c],[i.length-1,!c]]){let h=i[u],f=o.length/3;o.push(h[3]||0,h[0],h[4]||0);let m=o.length/3;for(let x=0;x<e;x++)o.push(o[(u*a+x)*3],o[(u*a+x)*3+1],o[(u*a+x)*3+2]);for(let x=0;x<e;x++){let g=m+x,p=m+(x+1)%e;d?l.push(f,p,g):l.push(f,g,p)}}return mc(o,l)}function tt(i=1,t=1,e=1,n=1,s=null,r=24,a=18){let o=[],l=[];for(let c=0;c<=a;c++)for(let u=0;u<r;u++){let d=Math.PI*c/a,h=2*Math.PI*u/r,f=fi(Math.sin(d)*Math.sin(h),Math.cos(d),Math.sin(d)*Math.cos(h));s&&(f=s(f)||f),o.push(f.x*i*t,f.y*i*e,f.z*i*n)}for(let c=0;c<a;c++)for(let u=0;u<r;u++){let d=c*r+u,h=c*r+(u+1)%r,f=d+r,m=h+r;c&&l.push(d,m,h),c<a&&l.push(d,f,m)}return mc(o,l)}function dt(i,t,e={}){let n=e.seg||10,s=e.n||i.length*4,r=new Ii(i.map(h=>h.isVector3?h:fi(...h))),a=[],o=[],l=e.flat||1,c=h=>{if(typeof t=="number")return t;let f=h*(t.length-1),m=Math.min(t.length-2,Math.floor(f));return t[m]+(t[m+1]-t[m])*(f-m)},u=r.getTangent(0),d=fi(...e.up||(Math.abs(u.y)<.9?[0,1,0]:[0,0,1]));for(let h=0;h<=s;h++){let f=h/s,m=r.getPoint(f);u=r.getTangent(f),d.addScaledVector(u,-d.dot(u)).normalize();let x=fi().crossVectors(u,d),g=c(f);for(let p=0;p<n;p++){let b=p/n*Math.PI*2,y=Math.cos(b)*g*l,_=Math.sin(b)*g;a.push(m.x+d.x*y+x.x*_,m.y+d.y*y+x.y*_,m.z+d.z*y+x.z*_)}}for(let h=0;h<s;h++)for(let f=0;f<n;f++){let m=h*n+f,x=h*n+(f+1)%n;o.push(m,x,x+n,m,x+n,m+n)}for(let[h,f]of[[0,1],[s,0]]){let m=a.length/3,x=r.getPoint(h/s);a.push(x.x,x.y,x.z);for(let g=0;g<n;g++){let p=h*n+g,b=h*n+(g+1)%n;f?o.push(m,b,p):o.push(m,p,b)}}return mc(a,o)}function Je(i,t,e,n=.15){let s=tt(1,1,1,1,r=>{let a=n<.3?.28:.5,o=c=>Math.sign(c)*Math.abs(c)**a;return fi(o(r.x),o(r.y),o(r.z))},20,12);return s.scale(i/2,t/2,e/2),s.computeVertexNormals(),s}var ue=(i,t,e=24,n=1)=>{let s=new ys(i,t,8,e);return s.rotateX(Math.PI/2),s.scale(1,n,1),s.deleteAttribute("uv"),s};function Be(i,t){let e=new er(i.map(s=>new ot(s[0],s[1]))),n=new va(e,{depth:t,bevelEnabled:!0,bevelSize:t*.35,bevelThickness:t*.35,bevelSegments:2,steps:1,curveSegments:6});return n.translate(0,0,-t/2),n.deleteAttribute("uv"),n}function k(i,t=0,e=0,n=0,s=0,r=0,a=0,o=1){let l=new ve().compose(fi(t,e,n),new In().setFromEuler(new gn(s,r,a)),typeof o=="number"?fi(o,o,o):fi(...o));return i.applyMatrix4(l),i}function bu(i){let t=i.clone();if(t.scale(-1,1,1),t.index){let e=t.index.array;for(let n=0;n<e.length;n+=3){let s=e[n];e[n]=e[n+1],e[n+1]=s}}else{let e=t.attributes.position.array;for(let n=0;n<e.length;n+=9)for(let s=0;s<3;s++){let r=e[n+s];e[n+s]=e[n+3+s],e[n+3+s]=r}}return t.computeVertexNormals(),t}var o1=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`,gc={value:new Nt(.5,.6,1)};function l1(i="cloth",t={}){let e={cloth:[.85,0,24,.22,.5],skin:[.6,0,8,.05,.25],metal:[.3,.85,12,.18,.1],stone:[.9,0,9,.5,1.1],gloss:[.28,.05,10,.12,.15],hair:[.5,0,14,.2,.3],soot:[1,0,10,.6,1.2]}[i],n=new _n({vertexColors:!0,roughness:e[0],metalness:e[1],side:qe});return n.userData.u={uRim:gc,uFlash:{value:new Nt(0,0,0)},uStone:{value:0},uDis:{value:0}},n.onBeforeCompile=s=>{Object.assign(s.uniforms,n.userData.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform vec3 uRim;uniform vec3 uFlash;uniform float uStone;uniform float uDis;${o1}`).replace("#include <color_fragment>",`#include <color_fragment>
        float nz=n3(vO*${e[2].toFixed(1)})*.6+n3(vO*${(e[2]*3.1).toFixed(1)})*.4; diffuseColor.rgb*=1.+${e[3].toFixed(2)}*(nz-.5)*2.;
        if(uStone>0.){float l=dot(diffuseColor.rgb,vec3(.3,.6,.1));float q=n3(vO*13.)*.6+n3(vO*41.)*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.36,.37)*(.45+l*.9)*(.55+q*.9),uStone);}
        if(uDis>0.&&n3(vO*16.)<uDis)discard;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {float e=.012;vec3 q=vO*${(e[2]*1.7).toFixed(1)};float b=n3(q),bx=n3(q+vec3(.35,0,0)),by=n3(q+vec3(0,.35,0)),bz=n3(q+vec3(0,0,.35));normal=normalize(normal-${e[4].toFixed(2)}*.28*(vec3(bx,by,bz)-b));}`).replace("#include <opaque_fragment>",`{float f=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=uRim*f*(.25+.75*clamp(normal.y*.6+.5,0.,1.))*(.25+diffuseColor.rgb);outgoingLight+=uFlash;}
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>i,n}var nn=class{constructor(){this.g=new ke,this.j={},this.parts=new Map,this.mats={},this.rest={}}joint(t,e,n=0,s=0,r=0){let a=new ke;return a.position.set(n,s,r),(e?this.j[e]:this.g).add(a),this.j[t]=a,this.rest[t]=a.position.clone(),a}add(t,e,n,s="cloth",r=null){if(Array.isArray(e))return e.forEach(m=>this.add(t,m,n,s,r)),this;e=e.index?e:(()=>{let m=e.attributes.position.count;return e.setIndex([...Array(m).keys()]),e})(),e.computeBoundingBox();let a=e.attributes.position,o=a.count,l=new Float32Array(o*3),c=new Nt(n),u=new Nt(r||n),d=e.boundingBox.min.y,h=e.boundingBox.max.y-d||1;for(let m=0;m<o;m++){let x=(a.getY(m)-d)/h;La.copy(c).lerp(u,1-x),l[m*3]=La.r,l[m*3+1]=La.g,l[m*3+2]=La.b}e.setAttribute("color",new Te(l,3));let f=t+"|"+s;return this.parts.has(f)||this.parts.set(f,[]),this.parts.get(f).push(e),this}both(t,e,n,s,r){return this.add(t+"R",bu(e),n,s,r),this.add(t+"L",e,n,s,r),this}sym(t,e,n,s,r){return this.add(t,bu(e),n,s,r),this.add(t,e,n,s,r),this}build(t=!0){for(let[e,n]of this.parts){let[s,r]=e.split("|"),a=0,o=0;n.forEach(g=>{a+=g.attributes.position.count,o+=g.index.count});let l=new Float32Array(a*3),c=new Float32Array(a*3),u=new Float32Array(a*3),d=new Uint32Array(o),h=0,f=0;for(let g of n){l.set(g.attributes.position.array,h*3),c.set(g.attributes.normal.array,h*3),u.set(g.attributes.color.array,h*3);let p=g.index.array;for(let b=0;b<p.length;b++)d[f++]=p[b]+h;h+=g.attributes.position.count}let m=new Ae;m.setAttribute("position",new Te(l,3)),m.setAttribute("normal",new Te(c,3)),m.setAttribute("color",new Te(u,3)),m.setIndex(new Te(d,1));let x=new Zt(m,this.mats[r]||=l1(r));x.castShadow=t,x.frustumCulled=!1,this.j[s].add(x)}return this.parts.clear(),this}each(t){Object.values(this.mats).forEach(t),this.faceMat&&t(this.faceMat,!0)}flash(t,e,n){this.each(s=>s.userData.u?.uFlash.value.setRGB(t,e,n))}set stone(t){this.each(e=>{e.userData.u&&(e.userData.u.uStone.value=t)}),this.face&&(this.face.visible=t<.5)}set dissolve(t){this.each(e=>{e.userData.u&&(e.userData.u.uDis.value=t)}),this.face&&(this.face.visible=t<.1)}};var Ia=1400,Da=class{constructor(t){this.n=0,this.P=[];let e=this.geo=new Ae;this.pos=new Float32Array(Ia*3),this.col=new Float32Array(Ia*4),this.sz=new Float32Array(Ia*2),e.setAttribute("position",new Te(this.pos,3)),e.setAttribute("col",new Te(this.col,4)),e.setAttribute("sz",new Te(this.sz,2)),e.boundingSphere=new di(new P,1e4),this.mat=new ze({transparent:!0,depthWrite:!1,blending:ec,blendSrc:nc,blendDst:$s,uniforms:{H:{value:800}},vertexShader:"attribute vec4 col;attribute vec2 sz;varying vec4 c;varying float k;uniform float H;void main(){c=col;k=sz.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(512.,sz.x*H/-p.z);}",fragmentShader:`varying vec4 c;varying float k;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q),a;int s=int(k+.5);
        if(s==0)a=pow(max(0.,1.-r),2.2)*1.3+pow(max(0.,1.-r*2.6),2.)*1.2; else if(s==1)a=smoothstep(1.,.2,r)*.55; else if(s==2){float x=abs(q.x*q.y);a=max(0.,1.-r)*(smoothstep(.05,.0,x)+.35*pow(max(0.,1.-r),3.));} else if(s==3){a=smoothstep(1.,.75,r)*smoothstep(.45,.75,r);} else {vec2 l=vec2(q.x*.9+q.y*.5,q.y*.9-q.x*.5);a=step(abs(l.x)*1.7+l.y*l.y,.7);}
        if(a<.004)discard;float ad=(s==1||s==4)?1.:0.;vec3 o=c.rgb*a*c.a;gl_FragColor=vec4(o,a*c.a*ad);
        #include <colorspace_fragment>
        }`});let n=new ua(e,this.mat);n.frustumCulled=!1,n.renderOrder=20,t.add(n),this.mesh=n,this.meshes=[],this.scene=t,this.bolts=[]}emit(t){this.P.length>=Ia&&this.P.shift(),this.P.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,d:0,l:1,t:0,s:.2,s1:null,k:0,c:[1,1,1],a:1,w:0,...t})}burst(t,e){for(let n=0;n<t;n++)this.emit(e(n,n/t))}clear(){this.P.length=0;for(let t of this.meshes)this.scene.remove(t.o);this.meshes.length=0}mesh3(t,e,n){this.scene.add(t),this.meshes.push({o:t,t:0,dur:e,f:n})}update(t,e){this.mat.uniforms.H.value=e;let n=0,s=this.P;for(let a=0;a<s.length;a++){let o=s[a];if(o.t+=t,o.t>=o.l)continue;if(o.t<0){s[n++]=o;continue}o.vy+=o.g*t;let l=1-o.d*t;o.vx*=l,o.vy*=l,o.vz*=l;let c=o.w?Math.sin(o.t*3+o.x*9)*o.w*t:0;o.x+=o.vx*t+c,o.y+=o.vy*t,o.z+=o.vz*t,s[n++]=o}s.length=n;let r=0;for(let a of s){if(a.t<0)continue;let o=a.t/a.l,l=a.a*Math.min(1,o*8)*(1-o)**.8,c=r++;this.pos[c*3]=a.x,this.pos[c*3+1]=a.y,this.pos[c*3+2]=a.z,this.col[c*4]=a.c[0],this.col[c*4+1]=a.c[1],this.col[c*4+2]=a.c[2],this.col[c*4+3]=l,this.sz[c*2]=a.s1==null?a.s:a.s+(a.s1-a.s)*o,this.sz[c*2+1]=a.k}this.geo.setDrawRange(0,r);for(let a of["position","col","sz"])this.geo.attributes[a].needsUpdate=!0;this.meshes=this.meshes.filter(a=>{a.t+=t;let o=Math.min(1,a.t/a.dur);return a.f(a.o,o,a.t),o>=1?(this.scene.remove(a.o),a.o.geometry?.dispose(),!1):!0})}flame(t,e,n,s=1,r=null){let a=Math.random;this.emit({x:t+(a()-.5)*.16*s,y:e,z:n+(a()-.5)*.16*s,vx:(a()-.5)*.2*s,vy:(.7+a()*.9)*s,l:.35+a()*.35,s:(.34+a()*.2)*s,s1:.04*s,c:r||(a()<.4?[1,.72,.25]:[1,.36,.07]),a:.55})}smoke(t,e,n,s=1,r=[.05,.04,.06],a=.5){let o=Math.random;this.emit({x:t+(o()-.5)*.3*s,y:e,z:n+(o()-.5)*.3*s,vy:.4+o()*.5,vx:(o()-.5)*.3,l:.8+o(),s:.3*s,s1:1*s,c:r,a,k:1})}spark(t,e,n,s=[1,.75,.35],r=12,a=3){this.burst(r,()=>{let o=Math.random()*6.28,l=Math.random()*2-.6,c=a*(.4+Math.random()*.6);return{x:t,y:e,z:n,vx:Math.cos(o)*c,vy:l*c*.8+1,vz:Math.sin(o)*c*.7,g:-6,d:1.5,l:.35+Math.random()*.4,s:.16,s1:.03,c:s}})}impact(t,e,n,s){this.emit({x:t,y:e,z:n,s:s?2.6:1.5,s1:.3,l:.16,c:[1,.95,.8],k:2,a:1.2}),this.emit({x:t,y:e,z:n,s:.3,s1:s?2.6:1.5,l:.28,c:[1,.85,.6],k:3,a:.7}),this.spark(t,e,n,[1,.85,.5],s?26:14,s?5:3.4)}slash(t,e,n,s,r=[1,.9,.7],a){let o=new rr(.62,.95,30,1,-.5,2.3),l=new Zt(o,new ze({transparent:!0,depthWrite:!1,depthTest:!1,side:qe,blending:us,uniforms:{u:{value:0},c:{value:new Nt(...r)}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float u;uniform vec3 c;void main(){float a=(atan(p.y,p.x)+.5)/2.3,r=length(p);float h=1.-u*1.6;float k=smoothstep(h-.5,h,a)*smoothstep(h+.45,h,a);k*=smoothstep(.62,.9,r)*smoothstep(.96,.93,r)*(1.-u);gl_FragColor=vec4(c*k*2.6,k);}"}));l.position.set(t,e,n),l.quaternion.copy(a.quaternion),l.rotateZ(s),l.scale.setScalar(1.25),l.renderOrder=22,this.mesh3(l,.26,(c,u)=>{c.material.uniforms.u.value=u})}bolt(t,e,n,s=[.7,.85,1]){for(let r=0;r<4;r++){let a=[],o=t+(Math.random()-.5)*.8,l=n;for(let d=0;d<=14;d++){let h=d/14;a.push(new P(o*(1-h)+t*h+(d&&d<14?(Math.random()-.5)*.5:0),e+6.5*(1-h),l))}let c=new Ii(a,!1,"catmullrom",0),u=new Zt(new ya(c,28,r?.018:.045,5),new Ye({color:new Nt(...s).multiplyScalar(r?2:5),transparent:!0,blending:us,depthWrite:!1}));u.renderOrder=21,this.mesh3(u,.12+r*.09,(d,h)=>{d.material.opacity=(1-h)*(Math.random()>.25?1:.3)})}this.emit({x:t,y:e+.2,z:n,s:4.5,s1:1,l:.3,c:s,a:1}),this.spark(t,e+.1,n,[.6,.8,1],24,4.5)}circle(t,e,n,s,r=1,a=.9){let o=new Zt(new rr(0,1,48),new ze({transparent:!0,depthWrite:!1,side:qe,blending:us,uniforms:{u:{value:0},c:{value:new Nt(...s)}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float u;uniform vec3 c;void main(){float r=length(p),a=atan(p.y,p.x)+u*2.;float k=smoothstep(.03,.0,abs(r-.95))+smoothstep(.02,.0,abs(r-.78))+smoothstep(.02,.0,abs(r-.4));float n=abs(fract(a*12./6.2832)-.5);k+=step(.8,r)*step(r,.93)*smoothstep(.42,.3,n)*.6;float s=cos(a*3.)*.5+.5;k+=smoothstep(.03,.0,abs(r-.4-.36*s))*.8;k+=.15*(1.-r);float e=smoothstep(0.,.2,u)*smoothstep(1.,.65,u);gl_FragColor=vec4(c*k*e*1.6,1.);}"}));o.rotation.x=-Math.PI/2,o.position.set(t,e+.04,n),o.renderOrder=4,o.scale.setScalar(r),o.material.depthTest=!1,this.mesh3(o,a,(l,c)=>{l.material.uniforms.u.value=c,l.scale.setScalar(r*(.6+.4*Math.min(1,c*4)))})}};var Un=2048,An=1152,Se=(i,t,e=0)=>new P(i,e,-t),c1="vec3 CustomToneMapping(vec3 x){x*=toneMappingExposure;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}";Wt.tonemapping_pars_fragment=Wt.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\(\s*vec3 color\s*\)\s*\{\s*return color;\s*\}/,c1);var xc={butte:["#d8b4d8","#8a5c48",1.5,"#ffbe88",2.3,[-.75,-.5,.8],"#ff9c70"],quais:["#9fb0f0","#4c4660",1.35,"#b9c6ff",1.7,[.5,-.6,.8],"#7d9cff"],atelier:["#ffcf9c","#6b3a24",1.5,"#ffd6a0",1.9,[-.3,-.8,.7],"#ffa560"],galerie:["#a9b4f4","#6a6274",1.4,"#c4d2ff",2.1,[-.45,-.5,.8],"#b48cff"],cata:["#7fd0cc","#2e4a44",1,"#a8eadc",1.3,[.2,-.7,.8],"#48ffd8"],tour:["#a890e8","#5b3a5a",1.35,"#cfc6ff",2,[.4,-.6,.75],"#d070ff"],louvre:["#a9b4f4","#6a5c60",1.4,"#c4d0ff",1.9,[.5,-.6,.8],"#ffb070"],opera:["#a9b0f0","#5c5068",1.4,"#c0ccff",1.9,[-.5,-.6,.8],"#ffb070"],opint:["#ffd9a8","#7a4a34",1.6,"#ffe0b0",1.8,[0,-.8,.8],"#ffb060"],arc:["#a9b4f4","#5c5068",1.4,"#c4d0ff",1.9,[.5,-.6,.8],"#ffb070"],sacre:["#d8b4d8","#8a6c58",1.5,"#ffc090",2.3,[-.7,-.5,.7],"#ff9c70"],champ:["#a9b4f4","#4c6048",1.4,"#c4d0ff",1.9,[-.5,-.6,.8],"#ffb070"],rivoli:["#a9b4f4","#5c5068",1.4,"#c4d0ff",1.9,[.5,-.6,.8],"#ffb070"],avenue:["#a9b4f4","#5c5068",1.4,"#c4d0ff",1.9,[.5,-.6,.8],"#ffb070"],pont:["#a9b4f4","#5c5068",1.4,"#c4d0ff",1.9,[.5,-.6,.8],"#ffb070"],parvis:["#a9b4f4","#5c5068",1.4,"#c4d0ff",1.9,[.5,-.6,.8],"#ffb070"],lepic:["#d8b4d8","#8a5c48",1.5,"#ffbe88",2.3,[-.75,-.5,.8],"#ff9c70"],tertre:["#d8b4d8","#8a5c48",1.5,"#ffbe88",2.3,[-.75,-.5,.8],"#ff9c70"],pano:["#c0a8e8","#8a5a70",1.5,"#ffc0a0",2.2,[-.6,-.5,.5],"#ff90a0"]},Ua=class{constructor(t){let e=this.R=new ha({canvas:t,antialias:!0,powerPreference:"high-performance"});e.toneMapping=ic,e.shadowMap.enabled=!0,e.shadowMap.type=tc,e.autoClear=!0,e.setClearColor(0);let n=this.S=new Ks;this.cam=new Xe(36,Un/An,.5,400),this.view={x:Un/2,y:An/2,z:1.2},this.want={x:Un/2,y:An/2,z:1.2},this.ease=4,this.lampW=[0,0,0],this.lampT=[0,0,0],this.dark=1,this.darkT=1,this.shake=0,this.t=0,this.cache=new Map,this.u={tB:{value:null},tL0:{value:null},tL1:{value:null},tL2:{value:null},tD:{value:null},w:{value:new P},rect:{value:new le(0,0,1,1)},pz:{value:new ot},time:{value:0},dark:{value:1},tint:{value:new P(1,1,1)}},this.bg=new Zt(new Dn(2,2),new ze({uniforms:this.u,depthFunc:Zs,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D tB,tL0,tL1,tL2,tD;uniform vec3 w,tint;uniform vec4 rect;uniform vec2 pz;uniform float time,dark;
      vec3 dec(vec4 c){return pow(c.rgb,vec3(2.2))*4.;}
      float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 p=rect.xy+q*rect.zw;vec4 D=texture2D(tD,p);float iz=(D.r*255.*256.+D.g*255.)/65535.;float d=1./(iz*(.5-.0025)+.0025);vec2 r=p;
        if(D.b>.5){vec2 o=vec2(sin(p.y*150.+time*1.5)*.0011+sin(p.y*310.-time*2.1+p.x*22.)*.0006,sin(p.x*70.+time*1.1+p.y*90.)*.0006);r=p+o;if(texture2D(tD,r).b<.5)r=p;}
        vec3 c=dec(texture2D(tB,r));vec3 l=vec3(0.);if(w.x>.002)l+=dec(texture2D(tL0,r))*w.x;if(w.y>.002)l+=dec(texture2D(tL1,r))*w.y;if(w.z>.002)l+=dec(texture2D(tL2,r))*w.z;
        c=(c+l)*dark*tint;
        gl_FragColor=vec4(c,1.);gl_FragDepth=clamp(((pz.x*-d+pz.y)/d)*.5+.5,0.,.999999);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(hs(gl_FragCoord.xy+fract(time))-.5)/190.;}`})),this.bg.frustumCulled=!1,this.bg.renderOrder=-100,n.add(this.bg),this.hemi=new Sa,n.add(this.hemi);let s=this.key=new Ta;s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.radius=5,s.shadow.bias=-.002,s.shadow.normalBias=.03;let r=s.shadow.camera;r.left=r.bottom=-7,r.right=r.top=7,r.near=1,r.far=40,n.add(s,s.target),this.pl=[0,1,2].map(()=>{let c=new Ea("#ff9a48",0,12,1.7);return n.add(c),c}),this.ground=new ke,n.add(this.ground),this.actors=new ke,n.add(this.actors),this.props=new ke,n.add(this.props),this.fx=new Da(n),this.focus=Se(0,0),this.sh=new Ma({opacity:.42,color:"#0a0618",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-60,depthWrite:!1});let a=document.createElement("canvas");a.width=a.height=64;let o=a.getContext("2d"),l=o.createRadialGradient(32,32,2,32,32,31);l.addColorStop(0,"rgba(6,3,14,.85)"),l.addColorStop(.5,"rgba(6,3,14,.42)"),l.addColorStop(1,"rgba(6,3,14,0)"),o.fillStyle=l,o.fillRect(0,0,64,64),this.blobT=new _s(a),this.resize()}blob(t,e=.42){let n=new Zt(new Dn(e*2,e*2),new Ye({map:this.blobT,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-90,toneMapped:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.02,n.renderOrder=-5,t.add(n),n}resize(){let t=this.w=innerWidth,e=this.h=innerHeight-(this.inset||0);this.R.domElement.style.height=e+"px",this.R.setPixelRatio(Math.min(devicePixelRatio||1,this.dpr||2)),this.R.setSize(t,e,!1)}async tex(t,e=!0,n=!1){let s=await fetch(t);if(!s.ok)throw new Error(t+" "+s.status);let r=await createImageBitmap(await s.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"flipY"}),a=new Ze(r);return a.flipY=!1,a.colorSpace=Ln,a.generateMipmaps=!1,a.minFilter=a.magFilter=n?hn:mn,a.needsUpdate=!0,a}load(t){if(!this.cache.has(t)){let e=pc[t],n=Promise.all([this.tex(`a/${t}_b.webp`),this.tex(`a/${t}_d.webp`,!0,!0),...e.groups.map((s,r)=>this.tex(`a/${t}_${r}.webp`))]);for(n.catch(()=>this.cache.delete(t)),this.cache.set(t,n);this.cache.size>4;){let s=[...this.cache.keys()].find(r=>r!==t&&r!==this.name);this.cache.get(s).then(r=>r.forEach(a=>a.dispose()),()=>0),this.cache.delete(s)}}return this.cache.get(t)}async plate(t){let e=await this.load(t),n=this.m=pc[t];this.name=t,this.u.tB.value=e[0],this.u.tD.value=e[1];for(let l=0;l<3;l++)this.u["tL"+l].value=e[2+l]||e[0],this.lampW[l]=this.lampT[l]=0;this.hasL=n.groups.length;let s=n.cam;this.cam.fov=s.fov,this.cam.aspect=Un/An,this.cam.position.copy(Se(...s.pos)),this.cam.up.set(0,1,0),this.cam.lookAt(Se(...s.look)),this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.full=this.cam.clone(),this.full.updateMatrixWorld();let r=this.cam.projectionMatrix.elements;this.u.pz.value.set(r[10],r[14]);let a=xc[t.replace("b_","")];this.hemi.color.set(a[0]),this.hemi.groundColor.set(a[1]),this.hemi.intensity=a[2],this.key.color.set(a[3]),this.key.intensity=a[4],this.kd=Se(...a[5]).normalize().multiplyScalar(16),gc.value.set(a[6]).multiplyScalar(.55),this.pl.forEach((l,c)=>{let u=n.lamps.filter(d=>d.g==="L"+c)[0];u&&t!=="pano"&&l.position.copy(Se(...u.p)),l.userData.on=u&&t!=="pano"?1:0,l.intensity=0}),this.ground.clear();let o=l=>{let c=new Ae().setFromPoints([0,1,2,0,2,3].map(d=>Se(l[d][0],l[d][1],l[d][2]+.015)));c.computeVertexNormals();let u=new Zt(c,this.sh);u.receiveShadow=!0,u.renderOrder=-4,this.ground.add(u)};o([[-14,-12,0],[14,-12,0],[14,7.9,0],[-14,7.9,0]]),(n.walk||[]).filter(l=>l.some(c=>c[2]>.1)).forEach(o),this.tint(1,1,1),this.dark=this.darkT=1,this.fx.clear()}tint(t,e,n){this.u.tint.value.set(t,e,n)}lamps(t,e){for(let n=0;n<3;n++)this.lampT[n]=t[n]||0,e&&(this.lampW[n]=this.lampT[n])}px(t){let e=t.clone().project(this.full);return{x:(e.x*.5+.5)*Un,y:(.5-e.y*.5)*An}}screen(t){let e=this.px(t),n=this.r;return{x:(e.x-n.x)*n.s,y:(e.y-n.y)*n.s}}look(t,e,n){let s=this.px(t);this.want={x:s.x,y:s.y,z:e},n&&(this.view={...this.want})}frame(t){this.t+=t;let e=1-Math.exp(-t*this.ease),n=this.view,s=this.want;for(let h of"xyz")n[h]+=(s[h]-n[h])*e;let r=Math.max(this.w/Un,this.h/An)*Math.max(1,n.z),a=this.w/r,o=this.h/r;this.shake*=Math.exp(-t*7);let l=this.shake,c=n.x-a/2+Math.sin(this.t*71)*l,u=n.y-o/2+Math.sin(this.t*93)*l;if(c=Math.max(0,Math.min(Un-a,c)),u=Math.max(0,Math.min(An-o,u)),this.r={x:c,y:u,s:r,vw:a,vh:o},!this.m)return;this.cam.setViewOffset(Un,An,c,u,a,o),this.u.rect.value.set(c/Un,1-(u+o)/An,a/Un,o/An),this.u.time.value=this.t%1e3,this.dark+=(this.darkT-this.dark)*(1-Math.exp(-t*3)),this.u.dark.value=this.dark;let d=1-Math.exp(-t*5);for(let h=0;h<3;h++){this.lampW[h]+=(this.lampT[h]-this.lampW[h])*d;let f=1+.05*Math.sin(this.t*9+h*2)+.04*Math.sin(this.t*23+h*5);this.u.w.value.setComponent(h,h<this.hasL?this.lampW[h]*f:0),this.pl[h].intensity=this.pl[h].userData.on?this.lampW[h]*26*f*this.dark:0}this.hemi.intensity=xc[this.name.replace("b_","")][2]*(.35+.65*this.dark),this.key.intensity=xc[this.name.replace("b_","")][4]*this.dark,this.key.target.position.copy(this.focus),this.key.position.copy(this.focus).add(this.kd),this.fx.update(t,this.R.domElement.height/(2*Math.tan(this.cam.fov*Math.PI/360))*(An/o)),this.noRender||this.R.render(this.S,this.cam)}async swirl(t){let e=this.R,n=e.getDrawingBufferSize(new ot),s=new En(n.x,n.y,{type:Fi});e.setRenderTarget(s),e.render(this.S,this.cam),e.setRenderTarget(null),this.noRender=!0;let r=new Zt(new Dn(2,2),new ze({depthTest:!1,uniforms:{t:{value:s.texture},u:{value:0},a:{value:n.x/n.y}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D t;uniform float u,a;void main(){vec3 c=vec3(0.);for(int i=0;i<9;i++){float k=u+float(i)*.012*u;vec2 p=(q-.5)*vec2(a,1.);float r=length(p);float g=k*k*9.*exp(-r*2.2);float z=1.-k*.72;p=mat2(cos(g),-sin(g),sin(g),cos(g))*p*z;c+=texture2D(t,clamp(p/vec2(a,1.)+.5,0.,1.)).rgb;}c/=9.;c=mix(c,vec3(2.4,2.2,1.8),smoothstep(.1,.0,abs(u-.1))*.6);c*=1.-smoothstep(.72,1.,u);gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),a=new Ks;r.frustumCulled=!1,a.add(r);let o=performance.now(),l=950;await new Promise(c=>{let u=()=>{let d=Math.min(1,(performance.now()-o)/l);r.material.uniforms.u.value=d,e.render(a,this.cam),d<1?requestAnimationFrame(u):c()};u()}),await t,this.noRender=!1,s.dispose(),r.geometry.dispose(),r.material.dispose()}};var Bi={};Hu(Bi,{augustin:()=>A1,aurele:()=>_c,balloonModel:()=>vc,baron:()=>T1,barque:()=>f1,cadence:()=>m1,chat:()=>y1,enfant:()=>v1,libraire:()=>g1,mouchette:()=>M1,moufle:()=>p1,ossifer:()=>S1,pecheur:()=>x1,rat:()=>b1,seraphine:()=>u1,serveur:()=>_1,stryge:()=>w1,tison:()=>d1,veilleur:()=>E1});var Ie=Math.PI;function h1(i,t){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=l=>{let c=256+l*(i.gap||88),u=i.ey||268,d=i.ew||46,h=i.eh||62;if(s.save(),s.translate(c,u),s.scale(l,1),i.tilt&&s.rotate(i.tilt),t==="blink"||t==="smile")s.strokeStyle=i.lash||"#2a1712",s.lineWidth=11,s.lineCap="round",s.beginPath(),t==="smile"?(s.moveTo(-d*.9,14),s.quadraticCurveTo(0,-34,d*.95,12)):(s.moveTo(-d*.9,4),s.quadraticCurveTo(0,30,d*.95,2)),s.stroke();else{s.beginPath(),s.moveTo(-d,4),s.bezierCurveTo(-d*.8,-h*.95,d*.7,-h*1.05,d*1.05,-h*.1),s.bezierCurveTo(d*.9,h*.75,-d*.6,h*.85,-d,4),s.closePath(),s.fillStyle="#fffaf2",s.fill(),s.save(),s.clip();let x=s.createLinearGradient(0,-h,0,h*.8);x.addColorStop(0,i.iris1),x.addColorStop(1,i.iris2),s.fillStyle=x,s.beginPath(),s.ellipse(-2,-4,d*.68,h*.72,0,0,7),s.fill(),s.strokeStyle="rgba(20,10,20,.7)",s.lineWidth=5,s.stroke(),s.fillStyle="#120b12",s.beginPath(),s.ellipse(-2,-6,d*.32,h*.38,0,0,7),s.fill(),s.fillStyle="rgba(255,255,255,.95)",s.beginPath(),s.ellipse(-d*.28,-h*.36,d*.22,h*.18,-.4,0,7),s.fill(),s.fillStyle="rgba(255,255,255,.5)",s.beginPath(),s.ellipse(d*.22,h*.26,d*.16,h*.1,0,0,7),s.fill(),s.fillStyle="rgba(40,10,30,.35)",s.fillRect(-d*1.2,-h*1.2,d*2.6,h*.62),s.restore(),s.strokeStyle=i.lash||"#2a1712",s.lineWidth=12,s.lineCap="round",s.beginPath(),s.moveTo(-d,6),s.bezierCurveTo(-d*.8,-h*.95,d*.7,-h*1.05,d*1.1,-h*.08),s.stroke(),i.lashes&&(s.lineWidth=7,s.beginPath(),s.moveTo(d*.95,-h*.25),s.lineTo(d*1.4,-h*.5),s.moveTo(d*.7,-h*.58),s.lineTo(d*1.1,-h*.92),s.stroke()),s.lineWidth=4,s.globalAlpha=.55,s.beginPath(),s.moveTo(d*.9,h*.25),s.quadraticCurveTo(d*.2,h*.78,-d*.5,h*.5),s.stroke(),s.globalAlpha=1}s.restore(),s.strokeStyle=i.brow,s.lineWidth=i.bw||15,s.lineCap="round",s.beginPath();let f=u-h-24,m=t==="angry"?24:t==="sad"?-20:i.bt||4;s.moveTo(c-l*d*.9,f+m*.9),s.quadraticCurveTo(c,f-16,c+l*d*1.1,f-m*.3+4),s.stroke()};for(let l of[-1,1]){let c=s.createRadialGradient(256+l*128,352,4,256+l*128,352,52);if(c.addColorStop(0,i.blush||"rgba(235,90,70,.42)"),c.addColorStop(1,"rgba(235,90,70,0)"),s.fillStyle=c,s.fillRect(0,280,512,140),r(l),i.freckles){s.fillStyle="rgba(160,80,40,.6)";for(let[u,d]of[[96,334],[116,346],[136,332],[78,350],[108,364]])s.beginPath(),s.arc(256+l*u,d,4.2,0,7),s.fill()}if(i.wrinkles){s.strokeStyle="rgba(120,60,40,.4)",s.lineWidth=4;for(let u=0;u<2;u++)s.beginPath(),s.moveTo(256+l*(52+u*6),318+u*14),s.quadraticCurveTo(256+l*90,336+u*14,256+l*128,322+u*14),s.stroke()}}s.strokeStyle="rgba(110,40,30,.95)",s.fillStyle="#8a2f2c",s.lineWidth=8,s.lineCap="round";let a=i.my||408;i.nomouth||(s.beginPath(),t==="talk"?(s.ellipse(256,a,24,20,0,0,7),s.fill(),s.fillStyle="#e58a80",s.beginPath(),s.ellipse(256,a+10,15,8,0,0,7),s.fill()):t==="smile"?(s.moveTo(212,a-10),s.quadraticCurveTo(256,a+42,300,a-10),s.closePath(),s.fill()):t==="sad"||t==="angry"?(s.moveTo(228,a+8),s.quadraticCurveTo(256,a-10,284,a+8),s.stroke()):(s.moveTo(226,a-2),s.quadraticCurveTo(256,a+14,286,a-2),s.stroke()),i.lips&&(s.strokeStyle="rgba(200,70,70,.6)",s.lineWidth=6,s.beginPath(),s.moveTo(236,a+16),s.quadraticCurveTo(256,a+24,276,a+16),s.stroke())),s.strokeStyle="rgba(150,70,50,.55)",s.lineWidth=6,s.beginPath(),s.moveTo(246,350),s.quadraticCurveTo(256,358,266,350),s.stroke();let o=new _s(n);return o.colorSpace=tn,o.anisotropy=4,o.generateMipmaps=!0,o}var Na=(i=.3)=>t=>{let e=Math.max(0,-t.y);t.x*=1-i*e**1.5,t.z>0?(t.z*=.92,t.z+=.1*e*e):t.z*=1.04;let n=Math.exp(-((Math.abs(t.x)-.55)**2+(t.y+.38)**2+(t.z-.55)**2)*9)*.06;return t.x+=Math.sign(t.x)*n,t.z+=n,t};function Es(i,t){let e=t.r||.25,n=Na(t.jaw),s=tt(e,.96,1.04,.98,n,36,28);i.add("head",s,t.skin,"skin",t.skin2||t.skin),i.add("head",tt(e*.085,1,.9,1.1),t.nose||t.skin2||t.skin,"skin");let r=i.parts.get("head|skin");k(r[r.length-1],0,-e*.3,e*.97),i.sym("head",k(tt(e*.17,.5,1,.8),e*.93,-e*.12,-e*.02,0,.3,0),t.skin,"skin"),i.add("head",k(ct([[-.12,.075],[.02,.065]]),0,-e*.9,-.02),t.skin2||t.skin,"skin");let a=tt(e,.96,1.04,.98,Na(t.jaw),72,56),o=a.attributes.position,l=a.attributes.normal,c=a.index.array,u=[],d=new Float32Array(o.count*2);for(let h=0;h<o.count;h++)d[h*2]=.5+o.getX(h)/(2*e),d[h*2+1]=.5+o.getY(h)/(2.08*e),o.setXYZ(h,o.getX(h)+l.getX(h)*.0022,o.getY(h)+l.getY(h)*.0022,o.getZ(h)+l.getZ(h)*.0022);for(let h=0;h<c.length;h+=3)o.getZ(c[h])>e*.12&&o.getZ(c[h+1])>e*.12&&o.getZ(c[h+2])>e*.12&&u.push(c[h],c[h+1],c[h+2]);a.setAttribute("uv",new Te(d,2)),a.setIndex(u),i.tex={};for(let h of["open","blink","talk","smile","angry","sad"])i.tex[h]=h1(t.face,h);i.faceMat=new _n({map:i.tex.open,transparent:!0,roughness:.45,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),i.face=new Zt(a,i.faceMat),i.face.renderOrder=2,i.j.head.add(i.face)}function Ts(i={}){let t=new nn,e=i.leg||.27,n=e*2+.08,s=i.tor||.4,r=i.sh||.165;t.hipY=n,t.kind="human",t.h=n+s+.55,t.joint("hips",null,0,n,0),t.joint("coat","hips",0,0,0),t.joint("chest","hips",0,.1,0),t.joint("neck","chest",0,s-.08,0),t.joint("head","neck",0,(i.r||.25)*.92+.03,.015),t.joint("hairB","head",0,0,0),t.joint("scarf","chest",0,s-.1,-.08);for(let[a,o]of[["L",1],["R",-1]])t.joint("arm"+a,"chest",o*r,s-.14,0),t.joint("fore"+a,"arm"+a,0,-.19,0),t.joint("hand"+a,"fore"+a,0,-.17,0),t.joint("leg"+a,"hips",o*.085,-.02,0),t.joint("shin"+a,"leg"+a,0,-e,0),t.joint("foot"+a,"shin"+a,0,-e+.02,0);return t.joint("weapon","handR",0,-.05,.02),t}var or=(i,t,e,n,s=1,r="cloth")=>{i.both("arm",ct([[.045,.02],[.03,.062*s],[-.06,.062*s],[-.2,.05*s]]),t,"cloth",e),i.both("fore",ct([[.02,.05*s],[-.06,.055*s],[-.15,.066*s],[-.165,.05*s]]),t,"cloth",e),Su(i,n,r)},Su=(i,t,e="cloth",n=1)=>{i.both("hand",k(tt(.058*n,.8,1.05,1),0,-.045,0),t,e),i.both("hand",dt([[0,-.02,.03*n],[-.01,-.05,.065*n],[-.015,-.085,.062*n]],[.024*n,.022*n,.014*n],{seg:8}),t,e);for(let s=0;s<4;s++)i.both("hand",dt([[0,-.07,-.034+s*.021],[-.006,-.105,-.036+s*.022],[-.022,-.128,-.034+s*.02]],[.02*n,.018*n,.012*n],{seg:7}),t,e)},As=(i,t,e,n,s=.27,r=1,a=.16)=>{i.both("leg",ct([[.04,.09*r],[-.1,.085*r],[-s,.062*r]]),t,"cloth"),i.both("shin",ct([[.02,.06*r],[-.06,.06*r],[-s+.06,.05*r]]),t,"cloth"),i.both("shin",ct([[-s+a,.078*r],[-s+a-.03,.074*r],[-s+.03,.058*r]],{cap:!1}),e,"cloth",n),i.both("shin",k(ue(.078*r,.013),0,-s+a,0),n,"cloth"),i.both("foot",k(tt(.1,.72,.62,1.35,o=>(o.y<-.55&&(o.y=-.55),o)),0,-.02,.035),e,"cloth",n),i.both("foot",k(Je(.135,.03,.255),0,-.068,.035),"#1d1411","cloth")},wu=(i,t,e,n="#e8b04a",s=.013)=>e.forEach(r=>i.add(t,k(tt(s,1,1,.6,null,10,8),...r),n,"metal")),Rs=(i,t,e,n,s)=>e.forEach(([r,a,o,l,c=.5])=>i.add(t,dt([r,a,o],[l,l*.85,.002],{flat:c,seg:8,n:9}),n,"hair",s));function _c(){let i=Ts(),t="#b5482a",e="#6e2418",n="#2c4470",s="#172544";As(i,"#57483f","#7a4526","#432414",.27,1,.19),i.add("hips",ct([[-.06,.12,.1],[.02,.135,.105],[.12,.125,.1]]),"#57483f"),i.add("chest",ct([[-.02,.125,.1],[.08,.135,.108],[.2,.15,.112],[.29,.13,.1],[.335,.07,.07]]),n,"cloth",s),i.add("chest",ct([[-.01,.1285,.108],[.1,.139,.117],[.22,.14,.118],[.3,.1,.1]],{a0:-.5,a1:.5,seg:8}),"#e9dcc0","cloth","#c9b48c"),i.add("coat",ct([[.1,.134,.112],[0,.165,.15],[-.16,.205,.2],[-.33,.25,.245]],{a0:.42,a1:2*Ie-.42,seg:30,wave:[.05,7]}),n,"cloth",s),i.add("coat",ct([[-.3,.247,.242],[-.338,.258,.253]],{a0:.42,a1:2*Ie-.42,seg:30,waveC:[.05,7]}),"#d89a3c","metal"),i.sym("chest",Be([[0,0],[.07,.03],[.085,.14],[.02,.16]],.014),s,"cloth");{let a=i.parts.get("chest|cloth");k(a[a.length-1],.06,.13,.112,0,.35,0),k(a[a.length-2],-.06,.13,.112,0,-.35,0)}i.add("hips",k(ue(.142,.02,24,1.2),0,.075,0,0,0,0,[1,1,.82]),"#5b3018"),i.add("hips",k(Je(.06,.05,.02),0,.075,.12),"#e8b04a","metal"),i.add("hips",k(Je(.08,.09,.05),.13,.02,.06,0,.9,0),"#6b3a1d"),wu(i,"chest",[[.095,.05,.098],[.1,.12,.1],[-.095,.05,.098],[-.1,.12,.1]]),or(i,n,s,"#8a5a30"),i.both("fore",k(ue(.066,.013,18,1.4),0,-.14,0),"#d89a3c","metal"),i.both("arm",k(tt(.075,1.05,.6,1.05),0,.03,0),s);for(let[a,o,l]of[[.3,.098,.04],[.335,.09,.036]])i.add("chest",k(ue(o,l,22,1),0,a,0,.12,0,0),"#e2a52c","cloth","#b86f1c");i.add("scarf",dt([[0,.02,0],[.03,-.06,-.07],[0,-.2,-.12],[.05,-.36,-.13]],[.035,.05,.06,.065],{flat:.22,seg:10,up:[0,0,1]}),"#e2a52c","cloth","#b86f1c");for(let a=0;a<4;a++)i.add("scarf",dt([[.005+a*.03,-.35,-.13],[0+a*.034,-.41,-.135]],.008,{seg:5}),"#b86f1c");Es(i,{skin:"#f3c49c",skin2:"#dd9c74",nose:"#e8a37e",face:{iris1:"#1f6b4a",iris2:"#7fd08a",brow:e,freckles:!0}}),i.add("head",tt(.262,.98,1,1.02,a=>(a.z>.25&&a.y<.42&&(a.z*=.6,a.y=Math.max(a.y,.25),a.x*=.9),a.y<-.35&&(a.y=-.35+(a.y+.35)*.25),a)),t,"hair",e);{let a=i.parts.get("head|hair");k(a[a.length-1],0,.02,-.02)}Rs(i,"head",[[[.03,.2,.2],[.1,.13,.28],[.13,.04,.265],.055],[[-.06,.2,.19],[-.02,.14,.285],[.04,.075,.275],.055],[[-.1,.19,.17],[-.15,.1,.25],[-.175,0,.215],.055],[[.15,.15,.13],[.23,.08,.14],[.245,-.03,.12],.05],[[-.18,.12,.1],[-.245,.05,.1],[-.25,-.06,.09],.05],[[.2,.08,0],[.27,0,0],[.285,-.1,.01],.06],[[-.2,.08,-.02],[-.27,0,-.02],[-.29,-.1,-.03],.06],[[.12,-.02,-.2],[.17,-.1,-.24],[.19,-.18,-.22],.07],[[-.12,-.02,-.2],[-.17,-.1,-.24],[-.2,-.19,-.22],.07],[[0,0,-.24],[.02,-.1,-.28],[.03,-.2,-.25],.075],[[.07,-.04,-.22],[.09,-.14,-.25],[.08,-.22,-.21],.06],[[-.06,-.04,-.22],[-.09,-.14,-.25],[-.1,-.23,-.2],.06]],t,e),i.add("head",k(ct([[0,.262,.27],[.05,.315,.325],[.1,.325,.34],[.155,.26,.28],[.185,.12,.13],[.19,.02]],{seg:32,wave:[.018,8]}),-.015,.115,-.02,-.16,0,.1),"#7d4a35","cloth","#4a2820"),i.add("head",k(ue(.262,.022,30),-.01,.125,-.015,-.16,0,.1),"#4a2820"),i.add("head",k(tt(.2,1.02,.1,.75,a=>(a.z<0&&(a.z*=.1),a.y-=.55*a.z*a.z,a)),0,.15,.2,.18,0,.05),"#5d3426"),i.add("head",k(tt(.026),-.02,.315,-.045),"#e8b04a","metal");let r="weapon";i.add(r,dt([[0,-.55,0],[0,1.05,0]],.017,{seg:8}),"#8a5a30");for(let a of[-.5,.12,.55,.98])i.add(r,k(ue(.02,.009,12,2),0,a,0),"#e8b04a","metal");return i.add(r,dt([[0,1.02,0],[0,1.2,0],[0,1.28,.07],[0,1.22,.16],[0,1.13,.15]],[.02,.018,.016,.014,.006],{seg:7}),"#e8b04a","metal"),i.add(r,ct([[1.03,.03],[1.1,.045],[1.12,.012],[1.36,.004]],{seg:10}),"#c9d2da","metal"),i.add(r,k(ct([[0,.012],[.01,.05],[.03,.05]],{seg:6}),0,.95,.15),"#e8b04a","metal"),i.add(r,k(ct([[.12,.06],[.15,.03],[.18,.008]],{seg:6}),0,.95,.15),"#e8b04a","metal"),i.flame=new be,i.flame.position.set(0,1.03,.15),i.j.weapon.add(i.flame),i.build()}function u1(){let i=Ts({tor:.39,sh:.15}),t="#37264f",e="#1c1230",n="#a8694a",s="#874a34";As(i,"#d9c39a","#6b3524","#3c1c16",.27,1,.22),i.both("leg",k(tt(.11,.95,1.1,1),.005,-.12,0),"#d9c39a","cloth","#b1935f"),i.add("hips",ct([[-.07,.125,.11],[.02,.14,.115],[.1,.105,.088]]),"#d9c39a","cloth","#b1935f"),i.add("chest",ct([[-.02,.1,.085],[.08,.105,.09],[.18,.128,.112],[.27,.118,.095],[.32,.06,.06]]),"#f3e6cd","cloth","#d8bf95"),i.add("chest",ct([[-.06,.115,.098],[.06,.109,.096],[.17,.131,.12],[.2,.125,.112]],{seg:24,cap:!1}),"#b3312f","cloth","#6e1a22");for(let a=0;a<4;a++)i.add("chest",dt([[-.03,-.02+a*.05,.1+a*.006],[.03,0+a*.05,.1+a*.006]],.005,{seg:5}),"#e8b04a","metal");i.sym("chest",dt([[.07,.18,.105],[.085,.29,.075],[.07,.31,-.04],[.06,.15,-.1]],.014,{seg:7,flat:.6}),"#6b3524"),i.add("hips",k(ue(.135,.02,24,1.3),0,.07,0,0,0,.12,[1,1,.85]),"#6b3524"),i.add("hips",k(Je(.055,.05,.02),.03,.075,.12),"#e8b04a","metal"),i.add("hips",k(Je(.09,.1,.06),-.15,.02,.02,0,0,.1),"#8a4a2a"),i.add("hips",k(Je(.07,.08,.05),.15,.03,-.02),"#8a4a2a"),or(i,"#f3e6cd","#d8bf95","#5d2f20"),i.both("arm",k(tt(.085,1,.95,1),.005,-.03,0),"#f3e6cd","cloth","#d8bf95"),i.both("fore",ct([[-.04,.068],[-.06,.07],[-.16,.056]],{cap:!1}),"#5d2f20"),i.add("chest",k(ue(.075,.028,20),0,.315,.005,.1,0,0),"#2f6fa0","cloth","#1c4368"),i.add("chest",dt([[.03,.31,.07],[.06,.24,.13],[.05,.17,.145]],[.02,.03,.03],{flat:.3}),"#2f6fa0"),i.add("chest",k(Je(.2,.22,.12),0,.15,-.16),"#8a4a2a","cloth","#57291a"),i.sym("chest",k(ct([[-.1,.03],[-.09,.038],[.09,.038],[.1,.03]]),.115,.15,-.17),"#e8b04a","metal"),i.add("chest",dt([[0,.26,-.16],[0,.42,-.2]],.012,{seg:6}),"#e8b04a","metal"),i.joint("prop","chest",0,.42,-.2);for(let a=0;a<3;a++)i.add("prop",k(tt(.13,1,.07,.3),Math.cos(a*2.094)*.13,0,Math.sin(a*2.094)*.13,.25,-a*2.094,0),"#b8c4cc","metal");i.add("prop",tt(.025),"#e8b04a","metal"),Es(i,{skin:n,skin2:s,jaw:.34,face:{iris1:"#6a3410",iris2:"#f0a83c",brow:e,lash:"#150b12",lashes:!0,lips:!0,bw:12,blush:"rgba(225,80,60,.4)"}}),i.add("head",tt(.268,1,1,1.04,a=>(a.z>.22&&a.y<.5&&(a.z*=.55,a.y=Math.max(a.y,.3),a.x*=.9),a.y<-.5&&(a.y=-.5+(a.y+.5)*.2),a)),t,"hair",e);{let a=i.parts.get("head|hair");k(a[a.length-1],0,.025,-.025)}Rs(i,"head",[[[-.02,.23,.18],[.1,.17,.27],[.19,.05,.22],.07],[[-.04,.23,.18],[-.12,.16,.26],[-.2,.06,.2],.065],[[.17,.12,.1],[.265,-.02,.12],[.2,-.2,.16],.075],[[-.17,.12,.1],[-.265,-.02,.12],[-.2,-.2,.16],.075],[[.2,.05,-.04],[.28,-.1,-.02],[.21,-.25,.05],.08],[[-.2,.05,-.04],[-.28,-.1,-.02],[-.21,-.25,.05],.08],[[.12,0,-.2],[.18,-.15,-.2],[.13,-.27,-.12],.09],[[-.12,0,-.2],[-.18,-.15,-.2],[-.13,-.27,-.12],.09],[[0,0,-.24],[0,-.17,-.24],[0,-.28,-.15],.09]],t,e),i.add("head",k(ue(.27,.018,32,1.5),0,.13,-.02,-.12,0,0),"#6b3524"),i.sym("head",k(ct([[0,.075],[.035,.07],[.045,.058]],{seg:20}),.083,.165,.215,Ie/2-.45,0,-.25),"#e8b04a","metal"),i.sym("head",k(tt(.06,1,1,.4),.088,.185,.252,-.45,.25,0),"#58c4d8","gloss"),i.add("head",dt([[-.03,.18,.245],[.03,.18,.245]],.012),"#e8b04a","metal"),i.sym("head",k(tt(.024),.245,-.1,.02),"#e8b04a","metal");let r="weapon";return i.add(r,dt([[0,-.2,0],[0,.62,0]],.022,{flat:.6}),"#8d9aa5","metal"),i.add(r,dt([[0,-.14,0],[0,.1,0]],.03),"#b3312f"),i.add(r,k(Be([[-.05,-.06],[.05,-.06],[.12,.03],[.12,.16],[.055,.2],[.045,.08],[-.045,.08],[-.055,.2],[-.12,.16],[-.12,.03]],.05),0,.66,0,0,Ie/2,0),"#aeb9c2","metal"),i.add(r,k(tt(.035,1,1,1),0,.64,0),"#e8b04a","metal"),i.build()}function d1(){let i=Ts({leg:.15,tor:.27,sh:.125,r:.235}),t="#33254a",e="#150f22",n="#8b8fc4",s="#5f5f99",r="#e0632c";i.h=1.42,As(i,"#241b2c","#7a3524","#3f1a14",.15,.95,.08),i.add("coat",ct([[.1,.13,.12],[0,.18,.17],[-.13,.235,.22],[-.22,.26,.245]],{seg:36,wave:[.05,8]}),t,"cloth",e),i.add("coat",ct([[-.19,.259,.244],[-.228,.27,.255]],{seg:36,waveC:[.05,8],cap:!1}),r,"cloth"),i.add("chest",ct([[-.04,.14,.125],[.08,.15,.13],[.16,.125,.1],[.2,.06,.06]]),t,"cloth",e);for(let l=0;l<3;l++)i.add("chest",k(tt(.021,1,1,.6,null,10,8),0,-.02+l*.065,.13),"#f0c060","metal");for(let l=0;l<11;l++){let c=l*2.4;i.add("coat",k(Be([[0,.02],[.006,.006],[.02,0],[.006,-.006],[0,-.02],[-.006,-.006],[-.02,0],[-.006,.006]],.004),Math.sin(c)*(.205+l%3*.022),-.05-l%3*.05,Math.cos(c)*(.195+l%3*.022),-.4,c,0),"#f3d795","metal")}i.both("arm",ct([[.04,.02],[.02,.06],[-.1,.065],[-.2,.07]]),t,"cloth",e),i.both("fore",ct([[.02,.06],[-.08,.085],[-.19,.115],[-.195,.09]]),t,"cloth",e),i.both("fore",k(ue(.113,.014,22),0,-.185,0),r,"cloth"),Su(i,"#efe2c8","cloth",.8),i.add("chest",ct([[.12,.15,.14],[.2,.2,.185],[.27,.225,.2],[.3,.215,.19]],{seg:30,a0:.5,a1:2*Ie-.5,wave:[.03,9]}),"#a8322c","cloth","#5c1720"),i.add("scarf",dt([[0,-.03,-.06],[-.05,-.14,-.12],[-.02,-.28,-.15]],[.05,.06,.05],{flat:.25,up:[0,0,1]}),"#a8322c","cloth","#5c1720"),Es(i,{r:.235,skin:n,skin2:s,jaw:.16,nose:"#a3a5d6",face:{iris1:"#a8431a",iris2:"#ffcf6a",brow:"#4a4470",lash:"#241d3c",eh:70,ew:50,gap:86,ey:276,blush:"rgba(255,120,80,.45)"}}),i.add("head",tt(.246,1,.98,1.02,l=>(l.z>.2&&l.y<.45&&(l.z*=.55,l.y=Math.max(l.y,.28),l.x*=.9),l.y<-.3&&(l.y=-.3+(l.y+.3)*.2),l)),"#e9e6f2","hair","#b3add0"),Rs(i,"head",[[[.02,.19,.17],[.1,.13,.26],[.19,.05,.2],.055],[[-.02,.19,.17],[-.09,.14,.26],[-.15,.07,.23],.05],[[.16,.1,.08],[.26,.04,.08],[.35,.08,.04],.06],[[-.16,.1,.08],[-.26,.04,.08],[-.35,.08,.04],.06],[[.17,0,-.02],[.27,-.07,-.02],[.36,-.05,-.06],.065],[[-.17,0,-.02],[-.27,-.07,-.02],[-.36,-.05,-.06],.065],[[.1,0,-.18],[.16,-.1,-.27],[.22,-.1,-.36],.07],[[-.1,0,-.18],[-.16,-.1,-.27],[-.22,-.1,-.36],.07],[[0,-.02,-.2],[0,-.13,-.29],[.02,-.14,-.39],.07]],"#f1eef8","#a9a3cc");let a=[ct([[0,.24],[.03,.262],[.06,.255],[.075,.2],[.17,.176],[.25,.162],[.262,.195],[.3,.2],[.312,.175]],{seg:26,wave:[.01,5]})];for(let l of a)i.add("head",k(l,.015,.135,-.03,-.14,0,-.13),"#c8683c","stone","#8a3e28");i.add("head",k(ue(.2,.018,26),.035,.24,-.045,-.14,0,-.13),"#a8322c","cloth"),i.add("head",k(Be([[0,.05],[.013,.015],[.05,0],[.013,-.015],[0,-.05],[-.013,-.015],[-.05,0],[-.013,.015]],.012),.045,.285,.142,-.2,.1,-.13),"#f0c060","metal"),i.smoke=new be,i.smoke.position.set(.06,.46,-.08),i.j.head.add(i.smoke);let o="weapon";return i.add(o,dt([[0,-.3,0],[.008,.3,0],[0,.78,0]],.022,{seg:7,flat:.9}),"#d8b27a","cloth","#9a6a3a"),i.add(o,k(tt(.055,.9,1.45,.9),0,.82,0),"#b3261f","cloth","#4a1014"),i.flame=new be,i.flame.position.set(0,.9,0),i.j.weapon.add(i.flame),i.build()}function f1(){let i=new nn;i.kind="bateau",i.joint("hips",null,0,0,0);let t=18,e=7,n=[],s=(c,u,d)=>{let h=-1+2*c/t,f=(.62-d)*(1-Math.abs(h)**2.6)+.03,m=.62+.38*Math.abs(h)**3*(h>0?1.4:1),x=u/(e-1)*Ie;return[h*1.75,m-Math.sin(x)**.6*(m+.25-d),-Math.cos(x)*f]};for(let c of[0,.06]){let u=new Ae,d=[],h=[];for(let f=0;f<=t;f++)for(let m=0;m<e;m++)d.push(...s(f,m,c));for(let f=0;f<t;f++)for(let m=0;m<e-1;m++){let x=f*e+m;h.push(x,x+e,x+e+1,x,x+e+1,x+1)}u.setAttribute("position",new re(d,3)),u.setIndex(h),u.computeVertexNormals(),i.add("hips",u,c?"#9a6a3e":"#2f5f7c","cloth",c?"#5b3a20":"#1a3346")}for(let c of[0,e-1])i.add("hips",dt([...Array(10)].map((u,d)=>s(d*2,c,0)),.035,{seg:6,n:30}),"#d89a3c","cloth");i.add("hips",k(Je(2.5,.05,.95),0,.12,0),"#7a4f2c"),i.add("hips",k(Je(.22,.06,1),-.9,.42,0),"#8a5a30"),i.add("hips",dt([[.35,.1,0],[.35,2.9,0]],.045),"#6b4328"),i.add("hips",dt([[.42,.78,.02],[-1.25,.86,.02]],.032),"#6b4328");let r=new Ae,a=[],o=[],l=10;for(let c=0;c<=l;c++)for(let u=0;u<=l;u++){let d=c/l,h=u/l,f=.88+h*1.9,m=.32-d*(1-h)*1.5;a.push(m,f-d*(1-h)*0,Math.sin(d*Ie*.9)*(1-h)*.3+.03)}for(let c=0;c<l;c++)for(let u=0;u<l;u++){let d=c*(l+1)+u;o.push(d,d+1,d+l+2,d,d+l+2,d+l+1)}return r.setAttribute("position",new re(a,3)),r.setIndex(o),r.computeVertexNormals(),i.add("hips",r,"#f0dfb8","cloth","#d9a35c"),i.add("hips",k(ct([[0,.07],[.18,.11]],{seg:6}),1.55,1.2,0),"#ffd890","gloss"),i.add("hips",k(ct([[.18,.14],[.28,.02]],{seg:6}),1.55,1.2,0),"#2a3236","metal"),i.add("hips",dt([[1.6,.9,0],[1.72,1.35,0],[1.55,1.52,0]],.018),"#2a3236","metal"),i.add("hips",k(Je(.4,.3,.4),-.35,.3,.1),"#8a4a2a"),i.add("hips",k(tt(.17,1,1.1,1),-.45,.3,-.25),"#cdb88e"),i.build()}function p1(){let i=new nn,t="#8d97a6",e="#596274",n="stone";i.kind="beast",i.h=1.12,i.hipY=.34,i.joint("hips",null,0,.34,0),i.joint("chest","hips",0,.08,0),i.joint("neck","chest",0,.26,.04),i.joint("head","neck",0,.17,.05);for(let[r,a]of[["L",1],["R",-1]])i.joint("arm"+r,"chest",a*.2,.2,.02),i.joint("fore"+r,"arm"+r,0,-.15,0),i.joint("hand"+r,"fore"+r,0,-.13,0),i.joint("leg"+r,"hips",a*.13,-.05,0),i.joint("shin"+r,"leg"+r,0,-.13,.03),i.joint("foot"+r,"shin"+r,0,-.12,0),i.joint("wing"+r,"chest",a*.1,.2,-.14);i.joint("tail","hips",0,0,-.17),i.joint("weapon","handR",0,0,0),i.joint("coat","hips"),i.joint("scarf","chest"),i.add("hips",k(tt(.23,1,.9,.95),0,.02,0),t,n,e),i.add("chest",k(tt(.22,1.02,1.02,.9),0,.1,0),t,n,e),i.add("hips",k(tt(.2,.88,1.05,.6),0,.05,.115),"#b3b7b4",n,t);for(let r=0;r<4;r++)i.add("hips",dt([[-.13,-.06+r*.06,.195-Math.abs(r-1.6)*.012],[0,-.075+r*.06,.24-Math.abs(r-1.5)*.014],[.13,-.06+r*.06,.195-Math.abs(r-1.6)*.012]],.007,{seg:5}),e,n);i.both("arm",ct([[.05,.04],[.02,.085],[-.08,.07],[-.16,.055]]),t,n,e),i.both("fore",ct([[.03,.056],[-.06,.07],[-.13,.062]]),t,n,e),i.both("hand",k(tt(.075,.95,.9,1.05),0,-.04,.01),t,n);for(let r=0;r<3;r++)i.both("hand",dt([[-.035+r*.035,-.08,.04],[-.04+r*.04,-.12,.07],[-.04+r*.04,-.155,.065]],[.028,.02,.003],{seg:7}),"#d8d0b8",n);i.both("leg",k(tt(.12,.95,1.1,1.1),0,-.04,.02),t,n,e),i.both("shin",ct([[.03,.07],[-.1,.055]]),t,n,e),i.both("foot",k(tt(.095,1,.55,1.35),0,0,.04),t,n,e);for(let r=0;r<3;r++)i.both("foot",dt([[-.05+r*.05,.01,.13],[-.055+r*.055,0,.18],[-.055+r*.055,-.03,.205]],[.028,.022,.003],{seg:7}),"#d8d0b8",n);i.add("head",tt(.26,1.12,.92,.95,r=>(r.z>.2&&r.y<.05&&(r.z+=.18*(1-Math.abs(r.x))*Math.min(1,-r.y+.25)),r)),t,n,e),i.add("head",k(tt(.15,1.35,.62,.8),0,-.1,.18),"#9ea6b0",n,e),i.sym("head",k(tt(.045,1,.8,1),.05,-.045,.3),e,n),i.add("head",dt([[-.17,-.1,.22],[-.08,-.135,.305],[0,-.125,.32],[.08,-.135,.305],[.17,-.1,.22]],.01,{seg:6}),"#2b303c",n),i.sym("head",k(ct([[-.07,.0015],[0,.022]],{seg:8}),.105,-.1,.285,2.9,0,0),"#efe6cf",n),i.sym("head",dt([[.13,.16,0],[.24,.29,0],[.25,.42,.05],[.2,.5,.1]],[.065,.055,.038,.003],{seg:10}),"#6b5f58",n,"#3f3a3c");for(let r=0;r<4;r++)i.sym("head",k(ue(.056-r*.008,.008,14),.165+r*.028,.2+r*.055,.002+r*.006,.1,0,-.75+r*.13),"#3f3a3c",n);i.sym("head",dt([[.22,.04,-.02],[.4,.1,-.05],[.5,.02,-.08]],[.07,.06,.003],{flat:.3,up:[0,0,1]}),t,n,e),i.sym("head",k(tt(.09,1.1,.38,.8),.105,.105,.19,0,0,.28),e,n),i.eyeM=new Ye({color:new Nt(1.6,.85,.16)}),i.pupM=new Ye({color:"#1a0d06"});for(let r of[-1,1]){let a=new Zt(tt(.058,1,1,.6),i.eyeM),o=new Zt(tt(.022,.7,1.5,.5),i.pupM);a.position.set(r*.105,.035,.218),a.rotation.y=r*.3,o.position.set(0,0,.03),a.add(o),i.j.head.add(a),(i.eyes||=[]).push(a)}for(let r=0;r<26;r++){let a=r*2.4,o=Math.sqrt(r/26);i.add("head",k(tt(.03+r%3*.012,1,.5,1,null,8,6),Math.cos(a)*o*.16,.225-o*o*.05,Math.sin(a)*o*.13-.02),r%4?"#6d8f3c":"#93b04a","cloth")}for(let r=0;r<12;r++)i.sym("chest",k(tt(.026+r%3*.01,1,.5,1,null,8,6),.13+r%4*.025,.255-r%4*.02,-.06+(r/4|0)*.045),r%3?"#6d8f3c":"#93b04a","cloth");i.add("head",dt([[.03,.23,0],[.05,.3,0],[.07,.33,.01]],.006,{seg:5}),"#6d8f3c"),i.add("head",k(tt(.03,1,.5,1),.07,.335,.01),"#f2e7d0");let s=[[0,0],[.1,.2],[.3,.28],[.42,.16],[.33,.1],[.3,-.02],[.2,0],[.14,-.1],[.06,-.05]];i.add("wingL",Be(s,.02),e,n,"#454d5e");{let r=Be(s.map(([a,o])=>[-a,o]).reverse(),.02);i.add("wingR",r,e,n,"#454d5e")}for(let r of[[.42,.16],[.3,-.02],[.14,-.1]])i.add("wingL",dt([[0,0,.01],[.11,.21,.015],[r[0],r[1],.015]],[.02,.018,.006],{seg:6}),t,n),i.add("wingR",dt([[0,0,.01],[-.11,.21,.015],[-r[0],r[1],.015]],[.02,.018,.006],{seg:6}),t,n);return i.add("tail",dt([[0,0,0],[.04,-.12,-.14],[.02,-.14,-.32],[-.06,-.02,-.4],[-.05,.1,-.38]],[.07,.055,.04,.026,.015]),t,n,e),i.add("tail",k(Be([[0,-.05],[.07,.02],[0,.13],[-.07,.02]],.025),-.05,.12,-.38),e,n),i.build()}function m1(){let i=Ts({leg:.2,tor:.38,sh:.16}),t="#6b4a7d",e="#3c2650";As(i,"#4a3a3a","#3c2620","#241510",.2,1,.1),i.add("coat",ct([[.12,.15,.13],[0,.19,.175],[-.18,.25,.235],[-.38,.3,.285]],{seg:36,wave:[.035,11]}),"#34566b","cloth","#1d3345"),i.add("coat",k(ct([[.1,.16,.145],[-.05,.215,.205],[-.3,.28,.28]],{a0:-.6,a1:.6,seg:10}),0,0,.022),"#efe2c6","cloth","#cdb88e"),i.add("chest",ct([[-.02,.155,.135],[.1,.165,.145],[.2,.155,.13],[.29,.12,.1],[.32,.06,.06]]),"#34566b"),i.add("chest",ct([[.34,.08,.08],[.27,.17,.15],[.14,.215,.19],[0,.235,.2]],{seg:34,wave:[.05,9],cap:!1}),t,"cloth",e);for(let n=0;n<20;n++){let s=n/20*2*Ie;i.add("chest",dt([[Math.sin(s)*.232,0,Math.cos(s)*.2],[Math.sin(s)*.245,-.05,Math.cos(s)*.212]],.007,{seg:5}),"#d8a24a")}or(i,"#34566b","#1d3345","#edc3a0",1,"skin"),i.add("chest",k(tt(.034,1,1,.5),0,.24,.165),"#e8b04a","metal"),i.add("chest",k(tt(.02,1,1,.5),0,.24,.18),"#d8443c","gloss"),Es(i,{r:.245,skin:"#f0c6a4",skin2:"#d59a7a",jaw:.2,face:{iris1:"#274b66",iris2:"#7fb4d0",brow:"#d9d6d2",wrinkles:!0,eh:46,ew:40,lash:"#5a4038"}}),i.add("head",tt(.262,1.02,1,1.03,n=>(n.z>.25&&n.y<.5&&(n.z*=.55,n.y=Math.max(n.y,.3),n.x*=.92),n.y<-.4&&(n.y=-.4+(n.y+.4)*.2),n)),"#ece8e2","hair","#b9b3b2");{let n=i.parts.get("head|hair");k(n[n.length-1],0,.02,-.02)}return i.add("head",k(tt(.14,1.1,.95,1.05),0,.28,-.08),"#f4f1ec","hair","#c6c0be"),i.add("head",k(ue(.1,.022,20),0,.2,-.06,-.2,0,0),"#8b5a94"),Rs(i,"head",[[[0,.23,.18],[.12,.18,.25],[.22,.02,.16],.06],[[0,.23,.18],[-.12,.18,.25],[-.22,.02,.16],.06]],"#f4f1ec","#c6c0be"),i.add("head",dt([[-.2,.34,-.06],[.2,.24,-.1]],.009,{seg:6}),"#e8b04a","metal"),i.add("head",k(Be([[0,-.03],[.02,0],[0,.06],[-.02,0]],.008),-.22,.35,-.06,0,0,1.3),"#e8b04a","metal"),i.add("head",dt([[.14,.4,-.05],[-.1,.18,-.12]],.009,{seg:6}),"#e8b04a","metal"),i.sym("head",k(new ys(.056,.007,8,24).deleteAttribute("uv"),.085,-.025,.243,0,.28,0),"#e8b04a","metal"),i.add("head",dt([[-.032,-.02,.257],[0,-.012,.264],[.032,-.02,.257]],.006,{seg:5}),"#e8b04a","metal"),i.add("weapon",dt([[0,-.5,0],[0,.06,0],[0,.14,.05],[0,.1,.12]],.017),"#5b3018"),i.add("weapon",k(tt(.028),0,.1,.12),"#e8b04a","metal"),i.old=!0,i.build()}function Fa(i){let t=Ts({leg:i.leg||.27,tor:i.tor||.4,sh:i.sh||.165,r:i.r||.24}),e=i.fat||1;if(As(t,i.pants,i.boots||"#3c2620","#1f1310",i.leg||.27,i.lw||1,i.hi||.1),t.add("hips",ct([[-.06,.12*e,.1*e],[.02,.135*e,.11*e],[.12,.13*e,.105*e]]),i.pants),t.add("chest",ct([[-.02,.13*e,.11*e],[.1,.14*e,.125*e],[.22,.145,.112*Math.sqrt(e)],[.3,.12,.09],[.34,.06,.06]]),i.top,"cloth",i.top2),i.coat&&(t.add("coat",ct([[.12,.14*e,.12*e],[0,.17*e,.155*e],[-.2,.205*e,.2*e],[-.38,.23*e,.235*e]],{a0:.35,a1:2*Ie-.35,seg:28,wave:[.04,7]}),i.coat,"cloth",i.coat2),t.add("chest",ct([[0,.145*e,.13*e],[.12,.155*e,.135*e],[.24,.16,.122],[.31,.13,.1],[.335,.09,.08]],{a0:.45,a1:2*Ie-.45,seg:26}),i.coat,"cloth",i.coat2)),i.apron&&t.add("coat",k(ct([[.2,.13*e,.13*e],[.05,.15*e,.145*e],[-.3,.18*e,.19*e]],{a0:-.9,a1:.9,seg:12}),0,0,.006),i.apron,"cloth"),or(t,i.coat||i.sleeve||i.top,i.coat2||i.top2,i.glove||i.skin,i.aw||1,i.glove?"cloth":"skin"),Es(t,{r:i.r||.24,skin:i.skin,skin2:i.skin2,jaw:i.jaw,nose:i.nose,face:{iris1:"#3a2a20",iris2:"#9a7650",brow:i.hair,eh:48,ew:38,...i.face}}),!i.bald){t.add("head",tt(.252,1.02,1,1.04,s=>(s.z>.2&&s.y<.5&&(s.z*=.5,s.y=Math.max(s.y,.32),s.x*=.92),s.y<-.4&&(s.y=-.4+(s.y+.4)*.2),s)),i.hair,"hair",i.hair2);let n=t.parts.get("head|hair");k(n[n.length-1],0,.02,-.02)}return i.mous&&t.sym("head",dt([[0,-.095,.25],[.06,-.1,.25],[.12,-.085,.22],[.16,-.04,.19]],[.022,.024,.014,.003],{flat:.7}),i.mous,"hair"),i.extra?.(t),t.build()}var g1=()=>Fa({leg:.31,tor:.44,pants:"#4a4038",top:"#e6d9bd",top2:"#bba77c",coat:"#3c6b52",coat2:"#1c3b30",skin:"#efc3a0",skin2:"#d19474",hair:"#5a4638",hair2:"#33261f",mous:"#4a382c",jaw:.36,extra:i=>{i.add("head",k(tt(.27,1.1,.34,1.05,t=>(t.x+=t.y*.3,t)),.03,.17,-.02,-.15,0,-.15),"#8c2f38","cloth","#561a24"),i.add("head",k(dt([[0,0,0],[.01,.05,0]],.01),.05,.255,-.04),"#561a24"),i.add("chest",k(ue(.075,.026),0,.32,0),"#c98f2c"),i.add("foreL",k(Je(.15,.2,.05),.02,-.13,.07),"#7a3026"),i.add("foreL",k(Je(.135,.185,.04),.02,-.13,.078),"#eadcb8")}}),x1=()=>Fa({leg:.22,fat:1.35,lw:1.15,aw:1.2,r:.25,pants:"#3a4a5c",boots:"#6a7a3c",hi:.17,top:"#f0ead8",top2:"#cfc6ac",coat:"#e0a92e",coat2:"#a86c18",skin:"#e0a47e",skin2:"#c07a58",nose:"#d8705a",hair:"#c9c4bc",hair2:"#8d8780",jaw:.12,extra:i=>{for(let t=0;t<5;t++)i.add("chest",ct([[0+t*.05,.176+t*.003,.152+t*.003],[.022+t*.05,.177+t*.003,.153+t*.003]],{a0:-.5,a1:.5,seg:8}),"#31507a");i.add("head",k(ct([[0,.4,.42],[.02,.3,.31],[.05,.26,.27],[.15,.24,.25],[.21,.15,.16],[.23,.02]],{seg:28}),0,.1,-.02,-.1,0,0),"#e0a92e","cloth","#a86c18");for(let t=0;t<30;t++){let e=-1.5+t*.1034;i.add("head",dt([[Math.sin(e)*.2,-.13,Math.cos(e)*.2],[Math.sin(e)*.25,-.22,Math.cos(e)*.25-.01],[Math.sin(e)*.2,-.33-Math.cos(e)*.07,Math.cos(e)*.22]],[.04,.045,.004],{seg:6,n:6}),t%3?"#d6d1c9":"#b7b1a8","hair")}i.add("head",dt([[.05,-.12,.24],[.1,-.15,.33],[.11,-.13,.35]],.012),"#5b3018"),i.add("head",k(ct([[0,.022],[.05,.028]]),.112,-.135,.355),"#5b3018")}}),_1=()=>Fa({leg:.29,pants:"#25222a",top:"#f4efe4",top2:"#d6ccb8",sleeve:"#f4efe4",skin:"#c98e66",skin2:"#a56a48",hair:"#1f1a1e",hair2:"#0f0c10",mous:"#1f1a1e",apron:"#f0e8d6",jaw:.34,extra:i=>{i.add("chest",ct([[-.02,.136,.118],[.1,.146,.131],[.22,.15,.118],[.28,.132,.1]],{a0:.25,a1:2*Ie-.25,seg:24}),"#2b2a36"),i.sym("chest",k(Be([[0,0],[.05,.025],[.05,-.025]],.015),0,.31,.075),"#b3312f"),i.add("handL",k(ct([[0,.16],[.012,.17],[.02,.165]],{seg:24}),0,-.13,.06,0,0,0),"#c9d2da","metal")}}),v1=()=>{let i=Ts({leg:.17,tor:.3,sh:.12,r:.235});As(i,"#e9d9c0","#8c2f38","#561a24",.17,.85,.08),i.add("coat",ct([[.1,.1,.09],[0,.15,.14],[-.17,.22,.21]],{seg:30,wave:[.05,9]}),"#e8806a","cloth","#c14e4a"),i.add("chest",ct([[0,.1,.09],[.12,.11,.095],[.2,.09,.075],[.24,.05,.05]]),"#e8806a"),i.add("chest",k(ue(.085,.03),0,.215,0),"#fff3dc"),or(i,"#fff3dc","#e2cfa8","#f3c9a8",.85,"skin"),Es(i,{r:.235,skin:"#f6cfae",skin2:"#e3a27e",jaw:.2,face:{iris1:"#2c4f8a",iris2:"#8cc0f0",brow:"#8a5a24",lashes:!0,eh:66,ew:48}}),i.add("head",tt(.25,1.02,1,1.04,t=>(t.z>.25&&t.y<.42&&(t.z*=.6,t.y=Math.max(t.y,.25),t.x*=.9),t.y<-.4&&(t.y=-.4+(t.y+.4)*.2),t)),"#e0a63c","hair","#a8681e");{let t=i.parts.get("head|hair");k(t[t.length-1],0,.02,-.02)}for(let t of[-1,1]){for(let e=0;e<4;e++)i.add("head",k(tt(.05-e*.004),t*(.25+e*.02),-.02-e*.075,-.04),"#e0a63c","hair","#a8681e");i.add("head",k(tt(.04,1.6,.7,.7),t*.25,.04,-.04),"#b3312f")}return Rs(i,"head",[[[0,.22,.17],[.09,.15,.25],[.17,.06,.2],.06],[[0,.22,.17],[-.09,.15,.25],[-.17,.06,.2],.06],[[0,.22,.18],[0,.15,.27],[.02,.08,.25],.05]],"#e0a63c","#a8681e"),i.build()};function y1(){let i=new nn,t="#2b2733",e="#151219",n="cloth";i.kind="cat",i.h=.62,i.hipY=.16,i.joint("hips",null,0,.16,0),i.joint("chest","hips",0,.06,.04),i.joint("neck","chest",0,.13,.04),i.joint("head","neck",0,.08,.03),i.joint("tail","hips",0,-.05,-.13),i.add("hips",k(tt(.14,1,.95,1),0,0,-.03),t,n,e),i.add("chest",k(tt(.11,.95,1.3,.9),0,.02,0),t,n,e),i.add("chest",k(tt(.07,.9,1.1,.6),0,.03,.065),"#efe6da"),i.sym("chest",dt([[.05,0,.06],[.055,-.12,.09],[.05,-.2,.1]],[.04,.032,.035]),t,n,e),i.sym("chest",k(tt(.04,1,.6,1.3),.05,-.205,.115),"#efe6da"),i.sym("hips",k(tt(.08,.7,1,1.1),.1,-.06,0),t,n),i.add("head",tt(.13,1.12,.92,.95),t,n,e),i.sym("head",k(ct([[0,.052,.025],[.1,.004]],{seg:10}),.085,.085,0,0,0,-.25),t,n),i.sym("head",k(tt(.035,1,.75,.8),.025,-.04,.115),"#efe6da"),i.add("head",k(tt(.014),0,-.018,.142),"#d87a74"),i.add("neck",k(ue(.085,.014),0,0,.01,.2,0,0),"#b3312f"),i.add("neck",k(tt(.025),0,-.02,.1),"#e8b04a","metal");for(let s of[-1,1]){let r=new Zt(tt(.032,1,1.15,.6),new Ye({color:new Nt(1.3,1.1,.25)})),a=new Zt(tt(.016,.55,1.5,.5),new Ye({color:"#0c0808"}));r.position.set(s*.055,.015,.105),r.rotation.y=s*.4,a.position.z=.014,r.add(a),i.j.head.add(r),(i.eyes||=[]).push(r)}return i.add("tail",dt([[0,0,0],[0,-.04,-.13],[0,.06,-.22],[0,.25,-.2],[0,.36,-.14]],[.035,.034,.03,.026,.018]),t,n),i.flame=new be,i.flame.position.set(0,.42,-.12),i.j.tail.add(i.flame),i.build()}var ki=(i,t,e)=>new Ye({color:new Nt(i,t,e)}),lr=(i,t,e,n,s,r,a,o=1)=>{let l=new Zt(tt(e,1,o,.7),a);return l.position.set(n,s,r),i.j[t].add(l),(i.eyes||=[]).push(l),l};function M1(){let i=new nn;i.kind="fly",i.h=1.1,i.hipY=.75,i.joint("hips",null,0,.75,0),i.joint("chest","hips"),i.joint("head","chest",0,.12,0),i.joint("wingL","chest",.16,.08,-.08),i.joint("wingR","chest",-.16,.08,-.08),i.joint("tail","hips",0,-.12,-.02),i.add("chest",tt(.23,1,.95,1),"#3b3346","soot","#17131f");for(let s=0;s<40;s++){let r=Math.acos(1-2*(s+.5)/40),a=s*2.4,o=[Math.sin(r)*Math.cos(a),Math.cos(r),Math.sin(r)*Math.sin(a)];o[2]>.65||i.add("chest",dt([[o[0]*.2,o[1]*.19,o[2]*.2],[o[0]*.29,o[1]*.27-.02,o[2]*.29],[o[0]*.33,o[1]*.3-.06,o[2]*.33]],[.035,.025,.002],{seg:6,n:5}),"#2a2433","soot")}i.add("head",ct([[0,.25],[.02,.255],[.08,.2],[.2,.13],[.33,.075],[.36,.03]],{seg:26}),"#e0a03a","metal","#7d4a18"),i.add("head",ue(.252,.02,28),"#f2c56a","metal"),i.add("head",k(ue(.13,.012,20),0,.2,0),"#8a3c2c","metal"),i.add("head",dt([[0,.35,0],[.02,.48,-.06],[0,.55,-.2],[-.04,.5,-.32]],[.018,.016,.014,.02]),"#e0a03a","metal"),i.add("head",k(ue(.05,.012,16),-.05,.47,-.37,Ie/2,0,0),"#e0a03a","metal");let t=[[0,0],[.14,.17],[.36,.2],[.3,.08],[.33,-.06],[.2,-.05],[.1,-.12]];i.add("wingL",Be(t,.012),"#4a3f5c","soot"),i.add("wingR",Be(t.map(([s,r])=>[-s,r]).reverse(),.012),"#4a3f5c","soot");let e=ki(2.2,.45,.25);lr(i,"chest",.075,0,.035,.19,e,1.15),i.add("chest",k(tt(.1,1,1.1,.5),0,.035,.17),"#0d0a10","gloss");let n=new Zt(tt(.026,.5,1.6,.5),ki(.05,0,0));return n.position.set(0,0,.042),i.eyes[0].add(n),i.add("tail",dt([[0,0,0],[.03,-.14,-.05],[-.02,-.26,-.02],[.03,-.38,.02]],[.09,.06,.035,.003]),"#2a2433","soot"),i.build()}function b1(){let i=new nn;i.kind="quad",i.h=1.1,i.hipY=.36;let t="#ead9b4",e="#b79a66",n="gloss";i.joint("hips",null,0,.36,0),i.joint("chest","hips",0,.02,.2),i.joint("neck","chest",0,.08,.16),i.joint("head","neck",0,.04,.1),i.joint("tail","hips",0,.04,-.24);for(let[r,a]of[["L",1],["R",-1]])i.joint("arm"+r,"chest",a*.14,-.06,.02),i.joint("leg"+r,"hips",a*.16,-.06,-.1);i.add("hips",k(tt(.26,.95,.88,1.2),0,.02,0),t,n,e),i.add("chest",tt(.2,1,.95,1.1),t,n,e),i.add("head",k(tt(.16,.95,.88,1.4,r=>(r.z>0&&(r.x*=1-.6*r.z,r.y*=1-.5*r.z),r)),0,0,.05),t,n,e),i.add("head",k(tt(.035),0,-.01,.275),"#b3473e",n),i.sym("head",k(tt(.1,1,1,.25),.12,.13,-.03,.1,.4,0),t,n,e),i.sym("head",k(tt(.07,1,1,.2),.125,.13,-.005,.1,.4,0),"#d08a78",n);for(let r of[-1,1])for(let a=0;a<3;a++)i.add("head",dt([[r*.04,-.02,.22],[r*.16,-.04+a*.03,.25],[r*.24,-.07+a*.06,.22]],.004,{seg:4}),"#4a3a2a");i.sym("head",k(ct([[-.07,.004],[0,.016]],{seg:6}),.016,-.07,.22),"#fff6dc",n);for(let r of["armL","armR","legL","legR"]){let a=r[0]==="l";i.add(r,ct([[.05,.07],[-.08,a?.085:.055],[-.22,.04],[-.25,.05]]),t,n,e),i.add(r,k(tt(.06,.9,.5,1.4),0,-.265,.04),"#d08a78",n)}i.add("tail",dt([[0,0,0],[.05,-.05,-.2],[-.04,0,-.4],[.04,.12,-.55]],[.05,.035,.025,.006]),"#d08a78",n);for(let[r,a,o,l]of[[0,-.02,.38,.085],[.13,-.12,.24,.06],[-.13,.04,.28,.06]]){i.add("hips",k(ct([[0,l*1.5],[.03,l*1.05],[o,l],[o+.02,l*.8],[o+.01,l*.4]],{seg:14,wave:[.06,5]}),r,.2,a),"#f6ead0",n,"#d8bd88"),i.add("hips",dt([[r,.2+o,a],[r+.005,.25+o,a]],.008,{seg:5}),"#1a1210");for(let c=0;c<4;c++)i.add("hips",dt([[r+Math.cos(c*1.7)*l,.19+o,a+Math.sin(c*1.7)*l],[r+Math.cos(c*1.7)*l*1.15,.12+o-c*.03,a+Math.sin(c*1.7)*l*1.15]],[.014,.02],{seg:6}),"#fff4dc",n)}let s=ki(1.8,.3,.2);for(let r of[-1,1])lr(i,"head",.026,r*.075,.045,.15,s);return i.wick=new be,i.wick.position.set(0,.66,-.02),i.j.hips.add(i.wick),i.build()}var Rn=(i,t,e)=>[dt([i,t],[e,e*.75,e*.75,e],{seg:8,n:8}),k(tt(e*1.5,1,1,1,null,10,8),...i),k(tt(e*1.5,1,1,1,null,10,8),...t)],Ce="#e6d8b0",sn="#a38c5c",Eu=(i,t,e,n)=>{i.add(t,tt(.2*e,.95,1,1.08,s=>(s.y<-.4&&(s.y=-.4+(s.y+.4)*.4,s.x*=.8),s)),Ce,"gloss",sn),i.add(t,k(Je(.21*e,.12*e,.16*e),0,-.15*e,.08*e),Ce,"gloss",sn);for(let s=0;s<5;s++)i.add(t,k(Je(.034*e,.06*e,.03*e),(-.07+s*.035)*e,-.17*e,.16*e),"#f6ecd0","gloss");i.sym(t,k(tt(.062*e,1,1.1,.6),.078*e,-.015*e,.165*e),"#120c0c","soot"),i.add(t,k(Be([[0,.04],[.022,-.02],[-.022,-.02]],.02),0,-.08*e,.195*e,0,0,0,e),"#120c0c","soot");for(let s of[-1,1])lr(i,t,.026*e,s*.078*e,-.015*e,.2*e,n)};function S1(){let i=new nn;i.kind="human",i.h=1.35,i.hipY=.52,i.joint("hips",null,0,.52,0),i.joint("coat","hips"),i.joint("chest","hips",0,.08,0),i.joint("scarf","chest"),i.joint("neck","chest",0,.36,0),i.joint("head","neck",0,.2,.02);for(let[e,n]of[["L",1],["R",-1]])i.joint("arm"+e,"chest",n*.17,.27,0),i.joint("fore"+e,"arm"+e,0,-.2,0),i.joint("hand"+e,"fore"+e,0,-.19,0),i.joint("leg"+e,"hips",n*.08,0,0),i.joint("shin"+e,"leg"+e,0,-.25,0),i.joint("foot"+e,"shin"+e,0,-.24,0);i.joint("weapon","handR",0,-.03,.02),i.add("hips",k(tt(.1,1.2,.5,.8),0,0,0),Ce,"gloss",sn),i.add("chest",Rn([0,-.05,-.03],[0,.36,-.02],.03),Ce,"gloss");for(let e=0;e<4;e++)i.sym("chest",dt([[0,.08+e*.065,-.04],[.12+e*.008,.09+e*.065,0],[.06,.06+e*.065,.115],[.005,.07+e*.065,.12]],.013,{seg:6}),Ce,"gloss");for(let e of"LR"){i.add("arm"+e,Rn([0,0,0],[0,-.19,0],.022),Ce,"gloss"),i.add("fore"+e,Rn([0,0,0],[0,-.17,0],.019),Ce,"gloss");for(let n=0;n<3;n++)i.add("hand"+e,dt([[0,0,-.02+n*.02],[0,-.06,-.03+n*.03],[.01,-.11,-.02+n*.03]],[.014,.012,.005],{seg:5}),Ce,"gloss");i.add("leg"+e,Rn([0,0,0],[0,-.24,0],.026),Ce,"gloss"),i.add("shin"+e,Rn([0,0,0],[0,-.22,0],.022),Ce,"gloss"),i.add("foot"+e,k(tt(.065,.75,.45,1.5),0,-.01,.03),Ce,"gloss")}return Eu(i,"head",1,ki(.35,2,1.7)),i.add("chest",ct([[.36,.06,.06],[.31,.2,.17],[.16,.23,.2],[-.04,.26,.21]],{seg:30,a0:.6,a1:2*Ie-.6,wave:[.08,8]}),"#2d5a5c","cloth","#132e33"),i.add("weapon",dt([[0,-.15,0],[0,.3,0],[0,.42,.1],[0,.36,.2]],.014),"#39424a","metal"),i.add("weapon",k(ct([[0,.05],[.16,.08]],{seg:6}),0,.15,.2),"#9af0dc","gloss"),i.add("weapon",k(ct([[.16,.1],[.24,.02]],{seg:6}),0,.15,.2),"#39424a","metal"),i.flameC=new be,i.flameC.position.set(0,.22,.2),i.j.weapon.add(i.flameC),i.build()}function w1(){let i=new nn;i.kind="bird",i.h=2.6,i.hipY=1;let t="#3a3350",e="#120f1c";i.joint("hips",null,0,1,0),i.joint("chest","hips",0,.3,.05),i.joint("neck","chest",0,.55,.12),i.joint("head","neck",0,.28,.12),i.joint("tail","hips",0,-.1,-.4);for(let[o,l]of[["L",1],["R",-1]])i.joint("wing"+o,"chest",l*.38,.4,-.1),i.joint("tip"+o,"wing"+o,l*.85,.45,0),i.joint("leg"+o,"hips",l*.24,-.3,0);i.add("hips",tt(.48,1,1.05,1),t,"soot",e),i.add("chest",k(tt(.5,1,1.15,.9),0,.1,0),t,"soot",e),i.add("neck",ct([[-.2,.34],[0,.28],[.25,.22]]),t,"soot");for(let o=0;o<90;o++){let l=o*2.4,c=-.35+o/90*1.15,u=.5-Math.abs(c-.1)*.22;Math.cos(l)>.97||i.add(c>.35?"chest":"hips",k(dt([[0,0,0],[0,-.1,.06],[0,-.24,.06]],[.06,.06,.003],{flat:.35,seg:6,n:5}),Math.sin(l)*u,c>.35?c-.3:c,Math.cos(l)*u*.92,0,l,0),o%3?"#2d2740":"#554a72","soot")}i.add("head",tt(.32,1.1,.95,1.05),t,"soot",e),i.add("head",dt([[0,.02,.26],[0,0,.5],[0,-.14,.62],[0,-.24,.58]],[.13,.1,.05,.003],{seg:12}),"#e0a03a","metal","#7d4a18"),i.add("head",dt([[0,-.12,.26],[0,-.16,.42],[0,-.2,.48]],[.08,.05,.003]),"#a86c24","metal"),i.sym("head",dt([[.17,.2,.05],[.32,.42,-.02],[.38,.68,-.18]],[.09,.06,.003]),"#c98f35","metal","#5d3414");for(let o=0;o<9;o++)i.add("head",dt([[(o-4)*.05,.22,-.05],[(o-4)*.07,.36,-.2],[(o-4)*.09,.38,-.42]],[.05,.04,.003],{flat:.4}),"#554a72","soot");i.sym("head",k(tt(.13,1,1,.5),.16,.07,.23,0,.45,0),"#0a080f","gloss");let n=ki(2.6,.7,.15);for(let o of[-1,1])lr(i,"head",.085,o*.17,.07,.26,n);let s=[[0,0],[.4,.42],[.9,.5],[.98,.3],[.9,-.1],[.74,.05],[.66,-.34],[.46,-.12],[.34,-.5],[.16,-.2],[.02,-.42]],r=[[0,.05],[.35,.18],[.95,.1],[.78,-.02],[.9,-.3],[.55,-.14],[.5,-.52],[.26,-.24],[.1,-.62],[-.06,-.35]],a=o=>o.map(([l,c])=>[-l,c]).reverse();i.add("wingL",Be(s,.04),t,"soot",e),i.add("wingR",Be(a(s),.04),t,"soot",e),i.add("tipL",Be(r,.035),t,"soot",e),i.add("tipR",Be(a(r),.035),t,"soot",e);for(let o of[1,-1]){let l=o>0?"L":"R";i.add("wing"+l,dt([[0,0,.02],[o*.42,.4,.04],[o*.9,.48,.03]],[.09,.07,.05]),"#554a72","soot"),i.add("tip"+l,dt([[0,.05,.02],[o*.4,.18,.03],[o*.95,.1,.02]],[.05,.04,.004]),"#554a72","soot"),i.add("leg"+l,ct([[.1,.16],[-.15,.12],[-.35,.06],[-.6,.045]]),e,"soot");for(let c=0;c<3;c++)i.add("leg"+l,dt([[0,-.6,0],[(c-1)*.1,-.62,.16],[(c-1)*.13,-.69,.25]],[.045,.04,.004]),"#e0a03a","metal")}for(let o=0;o<7;o++)i.add("tail",dt([[0,0,.1],[(o-3)*.1,-.2,-.35],[(o-3)*.18,-.35,-.8]],[.09,.1,.004],{flat:.25,up:[0,1,0]}),o%2?t:"#554a72","soot");return i.build()}function E1(){let i=new nn;i.kind="human",i.big=!0,i.h=3.1,i.hipY=1.1,i.joint("hips",null,0,1.1,0),i.joint("coat","hips"),i.joint("chest","hips",0,.2,0),i.joint("scarf","chest"),i.joint("neck","chest",0,.85,.15),i.joint("head","neck",0,.3,.12);for(let[e,n]of[["L",1],["R",-1]])i.joint("arm"+e,"chest",n*.62,.72,0),i.joint("fore"+e,"arm"+e,0,-.6,0),i.joint("hand"+e,"fore"+e,0,-.58,0),i.joint("leg"+e,"hips",n*.28,0,0),i.joint("shin"+e,"leg"+e,0,-.52,0),i.joint("foot"+e,"shin"+e,0,-.5,0);i.joint("weapon","handR",0,-.08,.05),i.add("hips",k(tt(.28,1.3,.6,.9),0,0,0),Ce,"gloss",sn),i.add("chest",Rn([0,-.15,-.1],[0,.85,-.05],.1),Ce,"gloss");for(let e=0;e<5;e++)i.sym("chest",dt([[0,.14+e*.155,-.14],[.36+e*.035,.17+e*.155,0],[.2,.08+e*.155,.36],[.02,.1+e*.155,.38]],[.05,.05,.045,.04],{seg:8}),Ce,"gloss",sn);i.sym("chest",k(tt(.2,1.1,.8,1),.6,.76,0),Ce,"gloss",sn),i.sym("chest",k(tt(.12,.95,1,1.08),.62,.95,.05),Ce,"gloss",sn),i.sym("chest",k(tt(.04),.58,.94,.16),"#120c0c","soot"),i.sym("chest",k(tt(.04),.67,.94,.155),"#120c0c","soot");for(let e of"LR"){i.add("arm"+e,Rn([0,0,0],[0,-.56,0],.085),Ce,"gloss",sn),i.add("fore"+e,Rn([.04,0,0],[.03,-.52,0],.06),Ce,"gloss",sn),i.add("fore"+e,Rn([-.05,0,0],[-.04,-.52,0],.05),Ce,"gloss",sn);for(let n=0;n<4;n++)i.add("hand"+e,dt([[0,0,-.09+n*.06],[0,-.16,-.12+n*.08],[.03,-.3,-.09+n*.07]],[.045,.04,.012],{seg:6}),Ce,"gloss");i.add("leg"+e,Rn([0,0,0],[0,-.5,0],.1),Ce,"gloss",sn),i.add("shin"+e,Rn([0,0,0],[0,-.46,0],.08),Ce,"gloss",sn),i.add("foot"+e,k(tt(.2,.8,.42,1.5),0,-.02,.1),Ce,"gloss",sn)}Eu(i,"head",1.75,ki(.4,2.4,2)),i.sym("head",dt([[.2,.22,-.05],[.46,.4,-.05],[.5,.74,.05]],[.085,.06,.004]),sn,"gloss","#54452c");for(let e=0;e<7;e++)i.add("head",k(ct([[0,.035],[.12+e%3*.05,.03],[.13+e%3*.05,.01]],{seg:8}),Math.sin(e*.9)*.16,.3,Math.cos(e*.9)*.16-.04),"#f0e6cc","gloss");i.add("chest",ct([[.95,.3,.3],[.84,.66,.42],[.5,.78,.5],[.1,.8,.56],[-.5,.85,.6]],{seg:40,a0:.95,a1:2*Ie-.95,wave:[.08,11]}),"#27484c","cloth","#0c2126"),i.add("hips",ct([[.08,.4,.3],[-.2,.43,.34],[-.5,.42,.36]],{seg:30,wave:[.12,9],cap:!1}),"#27484c","cloth","#0c2126");let t="weapon";i.add(t,dt([[0,-.6,0],[0,1.7,0]],.05),"#2a3236","metal"),i.add(t,k(ct([[0,.09],[.4,.16]],{seg:6}),0,1.75,0),"#9af0dc","gloss"),i.add(t,k(ct([[.4,.22],[.5,.12],[.62,.03],[.72,.05],[.82,.003]],{seg:8}),0,1.75,0),"#2a3236","metal");for(let e of[-.55,.4,1,1.7])i.add(t,k(ue(.06,.025,14,1.5),0,e,0),"#4d5a60","metal");return i.flameC=new be,i.flameC.position.set(0,1.95,0),i.j.weapon.add(i.flameC),i.build()}function T1(){let i=new nn,t="#2b2238",e="#0c0913";i.kind="human",i.h=2.75,i.hipY=1.15,i.float=!0,i.joint("hips",null,0,1.15,0),i.joint("coat","hips"),i.joint("chest","hips",0,.14,0),i.joint("scarf","chest",0,.7,-.1),i.joint("neck","chest",0,.72,.04),i.joint("head","neck",0,.25,.03);for(let[r,a]of[["L",1],["R",-1]])i.joint("arm"+r,"chest",a*.27,.6,0),i.joint("fore"+r,"arm"+r,0,-.48,0),i.joint("hand"+r,"fore"+r,0,-.46,0),i.joint("leg"+r,"hips",a*.1,0,0),i.joint("shin"+r,"leg"+r,0,-.5,0),i.joint("foot"+r,"shin"+r,0,-.5,0);i.joint("weapon","handR",0,-.06,.03),i.add("chest",ct([[-.05,.15,.12],[.2,.17,.14],[.5,.25,.17],[.66,.2,.14],[.74,.09,.08]]),"#4a1f3a","cloth",e),wu(i,"chest",[0,1,2,3,4,5].flatMap(r=>[[.05,.05+r*.1,.145+r*.006],[-.05,.05+r*.1,.145+r*.006]]),"#e8c06a",.018);for(let r=0;r<5;r++)i.add("chest",dt([[-.05,.05+r*.1,.15+r*.006],[.05,.05+r*.1,.15+r*.006]],.006,{seg:5}),"#e8c06a","metal");i.add("coat",ct([[.14,.17,.14],[-.1,.22,.2],[-.5,.34,.32],[-.85,.46,.44],[-1.1,.54,.5]],{seg:44,wave:[.09,9],cap:!1}),t,"cloth",e),i.add("coat",ct([[.1,.178,.15],[-.1,.23,.208],[-.5,.35,.33],[-.95,.5,.47]],{seg:10,a0:-.28,a1:.28}),"#6d2848","cloth","#260d20"),i.add("scarf",ct([[.1,.2,.16],[-.02,.42,.28],[-.3,.5,.36],[-.8,.62,.5],[-1.5,.8,.68]],{seg:46,a0:1,a1:2*Ie-1,wave:[.08,13]}),t,"cloth",e),i.add("scarf",ct([[.09,.19,.15],[-.02,.41,.27],[-.3,.49,.35],[-.8,.6,.48],[-1.45,.78,.66]],{seg:46,a0:1.02,a1:2*Ie-1.02,wave:[.08,13]}),"#7d2a4c","cloth","#2b0d22");for(let r=0;r<26;r++){let a=.8+r/25*(2*Ie-1.6);i.add("scarf",dt([[Math.sin(a)*.22,.04,Math.cos(a)*.18],[Math.sin(a)*.34,.14,Math.cos(a)*.28],[Math.sin(a)*.42,.3,Math.cos(a)*.36]],[.07,.06,.004],{flat:.5,n:6,seg:7}),r%2?"#1a1524":"#3a3048","soot")}i.both("arm",ct([[.08,.04],[.04,.12],[-.1,.1],[-.5,.06]]),t,"cloth",e),i.both("fore",ct([[.02,.06],[-.3,.075],[-.44,.12],[-.46,.1]]),t,"cloth",e),i.both("fore",k(ue(.115,.015,20),0,-.44,0),"#e8c06a","metal"),i.both("hand",k(tt(.065,.8,1.1,1),0,-.04,0),"#efe9e2","cloth");for(let r=0;r<4;r++)i.both("hand",dt([[0,-.06,-.045+r*.03],[-.005,-.17,-.06+r*.04],[-.05,-.29,-.05+r*.034]],[.022,.017,.003],{seg:7}),"#efe9e2");i.both("hand",dt([[0,-.02,.05],[-.01,-.09,.1],[-.04,-.16,.1]],[.02,.016,.003]),"#efe9e2"),i.both("leg",ct([[0,.08],[-.5,.05]]),e),i.both("shin",ct([[0,.05],[-.46,.04]]),e),i.both("foot",k(tt(.1,.6,.5,1.7),0,0,.07),e,"gloss"),i.add("head",tt(.23,.92,1.12,.95,Na(.3)),"#15111c","cloth"),i.add("head",k(tt(.225,.9,1.16,.9,r=>(Na(.36)(r),r.z<.05&&(r.z=.05),r),36,28),0,-.01,.03),"#f7f2ec","gloss","#cfc6d0"),i.sym("head",k(tt(.058,1.15,.62,.5),.085,.02,.2,0,.3,.22),"#0b0810","soot"),i.add("head",dt([[-.07,-.14,.2],[-.03,-.155,.225],[0,-.15,.23],[.03,-.155,.225],[.07,-.14,.2]],.008),"#5d1a2c"),i.sym("head",dt([[.09,-.02,.222],[.1,-.08,.212],[.095,-.15,.18]],[.014,.01,.002]),"#1c1424","gloss"),i.add("head",dt([[0,.03,.228],[0,-.07,.255],[0,-.09,.238]],[.014,.02,.012]),"#f7f2ec","gloss"),i.add("head",k(Be([[0,-.035],[.022,0],[0,.05],[-.022,0]],.01),0,.115,.205,-.3,0,0),"#e8c06a","metal");let n=ki(2.3,.5,1.6);for(let r of[-1,1])lr(i,"head",.022,r*.085,.015,.225,n);i.add("head",k(ct([[0,.36],[.025,.37],[.07,.28],[.2,.21],[.45,.15],[.62,.12],[.66,.05]],{seg:34}),0,.13,-.02,-.12,0,.06),"#c79a4a","metal","#5a3a1c"),i.add("head",k(ue(.365,.024,36),0,.14,-.02,-.12,0,.06),"#f0cd80","metal"),i.add("head",k(ue(.205,.016,30),-.01,.34,-.045,-.12,0,.06),"#7d2a4c","metal"),i.add("head",dt([[-.035,.78,-.1],[.02,.92,-.14],[0,1.02,-.28],[-.05,.95,-.42]],[.024,.022,.02,.028]),"#c79a4a","metal"),i.add("head",k(ue(.065,.016,18),-.06,.9,-.47,Ie/2,0,0),"#c79a4a","metal");let s="weapon";i.add(s,dt([[0,-1,0],[0,1.15,0],[0,1.4,.08],[0,1.45,.3]],.024),"#3a2f48","metal"),i.add(s,k(ct([[-.3,.2],[-.28,.205],[-.15,.12],[0,.03]],{seg:24}),0,1.43,.3),"#c79a4a","metal","#5a3a1c");for(let r of[-.9,0,.6,1.1])i.add(s,k(ue(.03,.014,12,1.6),0,r,0),"#e8c06a","metal");return i.old=!0,i.build()}var vc=()=>{let i=new nn;i.joint("hips",null,0,0,0),i.kind="balloon";let t=[[-1.52,.42],[-1.3,.62],[-.95,.86],[-.45,1],[0,1.04],[.42,.98],[.78,.8],[1.03,.5],[1.13,.2],[1.15,.02]];for(let e=0;e<16;e++){let n=e/16*2*Ie,s=(e+1)/16*2*Ie;i.add("hips",ct(t.map(([r,a])=>[r,a]),{seg:4,a0:n,a1:s}),e%2?"#b8342c":"#f2e4c6","cloth")}i.add("hips",ct([[-.36,1.02],[0,1.055],[.33,1.015]],{seg:40,cap:!1}),"#2c4c94","gloss");for(let e of[-.37,.34])i.add("hips",k(ue(1.02,.03,40),0,e,0),"#e8b04a","metal");for(let e=0;e<8;e++){let n=e*Ie/4;i.add("hips",dt([[Math.cos(n)*.42,-1.5,Math.sin(n)*.42],[Math.cos(n)*.27,-2.2,Math.sin(n)*.27]],.008,{seg:4}),"#d8c8a4")}return i.add("hips",k(ct([[0,.25],[.2,.31],[.42,.34],[.44,.3]],{seg:20}),0,-2.6,0),"#8a5a30","cloth","#57351c"),i.add("hips",k(ue(.34,.03,24),0,-2.18,0),"#6b3a1d"),i.flame=new be,i.flame.position.set(0,-1.75,0),i.j.hips.add(i.flame),i.build()},A1=()=>Fa({leg:.27,tor:.42,pants:"#3a3340",top:"#6d2848",top2:"#3a1428",coat:"#2b2238",coat2:"#120d1a",skin:"#eebf9c",skin2:"#cf9070",hair:"#e9e5df",hair2:"#b5afab",mous:"#f1eee9",jaw:.28,face:{wrinkles:!0,iris1:"#1f6b4a",iris2:"#7fd08a",eh:44,ew:38},extra:i=>{i.old=!0,i.add("chest",k(ue(.088,.034),0,.33,0),"#e2a52c","cloth","#b86f1c"),i.add("scarf",dt([[0,0,0],[.03,-.08,-.07],[0,-.24,-.1]],[.035,.05,.05],{flat:.25,up:[0,0,1]}),"#e2a52c","cloth","#b86f1c"),Rs(i,"head",[[[.05,.2,.18],[.12,.17,.24],[.2,.08,.2],.05],[[-.02,.22,.18],[-.1,.18,.24],[-.18,.1,.21],.05]],"#f1eee9","#b5afab")}});var pt=Math.sin,cr=Math.cos,hr=Math.PI,Nn=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Oa=i=>i*i*(3-2*i),rn=(i,t)=>{let e=0;for(;e<t.length-2&&i>t[e+1][0];)e++;let[n,s]=t[e],[r,a]=t[e+1];return s+(a-s)*Oa(Nn((i-n)/(r-n)))},Fn=class{constructor(t,e={}){this.rig=t,this.g=t.g,this.st="idle",this.t=Math.random()*9,this.p=0,this.dur=1,this.cur={},this.off=[0,0,0],this.lean=[0,0,0],this.seed=Math.random()*9,this.blink=2,this.talk=0,this.mood=null,this.speed=1,this.dir=0,this.base={y:0},this.armed=e.armed??!1,t.j.weapon&&(t.j.weapon.visible=this.armed),this.baseScale=t.g.scale.x}set arm(t){this.armed=t,this.rig.j.weapon&&(this.rig.j.weapon.visible=t)}play(t,e=1){return this.st=t,this.p=0,this.dur=e,new Promise(n=>{this.done?.(),this.done=n})}set(t){this.st!==t&&(this.st=t,this.p=0,this.dur=0)}update(t){if(this.t+=t,this.dur&&(this.p+=t/this.dur,this.p>=1&&this.done)){let x=this.done;this.done=null,x()}let e=this.rig,n={},s=[0,0,0],r=[0,0,0],a=Nn(this.p),o=this.st,l=this.t,c=e.kind,u=1+.012*pt(l*2.1+this.seed),d=14,h=(x,g=0,p=0,b=0)=>{let y=n[x]||=[0,0,0];y[0]+=g,y[1]+=p,y[2]+=b},f=o==="ko";if(c==="human"){let x=o==="walk"||o==="run",g=o==="run"?10.5:7.2,p=o==="run"?.85:.5,b=l*g*this.speed;h("armL",0,0,.16),h("armR",0,0,-.16),h("foreL",-.15),h("foreR",-.15),h("head",.02*pt(l*1.3+this.seed),.12*pt(l*.6+this.seed)),h("scarf",.12+.1*pt(l*2.2)),e.old&&!x&&(h("chest",.12),h("head",-.08)),x&&(h("legL",-p*pt(b)),h("legR",p*pt(b)),h("shinL",p*1.15*Nn(cr(b)+.25,0,1.3)),h("shinR",p*1.15*Nn(-cr(b)+.25,0,1.3)),h("armL",p*1*pt(b)),h("armR",-p*1*pt(b)*(this.armed?.4:1)),h("foreL",-.35*p*2),h("foreR",-.35*p*2),s[1]=Math.abs(cr(b))*.045*(p+.3)-.02,h("chest",o==="run"?.2:.05,.12*pt(b)),h("hips",0,-.1*pt(b)),h("coat",.12*p+.1*pt(b*2),0,.08*pt(b)),h("scarf",-.75*p-.15*pt(b*2)),h("head",o==="run"?-.15:0,-.12*pt(b))),this.talk>0&&!x&&(h("armR",-.5-.25*pt(l*5),0,-.15),h("foreR",-.9-.3*pt(l*6.3)),h("head",.08*pt(l*7),.1*pt(l*3.1)));let y=()=>{let _=pt(l*2.6+this.seed);h("legL",-.42,.2,.06),h("shinL",.5),h("legR",.28,-.2,-.06),h("shinR",.35),s[1]=-.05+.012*_,h("chest",.16,.42),h("head",-.06,-.34),h("armR",-.75+.05*_,0,-.28),h("foreR",-.85),h("armL",-.5,0,.3),h("foreL",-.75),h("weapon",.65,0,.2),h("coat",.05*_)};if(o==="ready")y();else if(o==="weak")h("legL",-1.2),h("shinL",1.5),h("legR",.15),h("shinR",1.45),s[1]=-(e.hipY*.42),h("chest",.5+.05*pt(l*3)),h("head",.25),h("armL",-.3,0,.1),h("armR",-.7),h("weapon",.7);else if(o==="attack"){d=26;let _=rn(a,[[0,0],[.3,1],[.48,-1],[.7,-1],[1,0]]),I=Math.max(0,_),A=Math.max(0,-_);h("legL",-.3-.5*A),h("shinL",.3+.3*A),h("legR",.3+.35*A),h("shinR",.3),s[1]=-.04-.1*A,h("chest",-.25*I+.55*A,-.7*I+.8*A),h("head",0,.5*I-.5*A),h("armR",-2.6*I-1*A-.4,0,-.5*I+.25*A),h("foreR",-.9*I-.1*A),h("armL",-1.2*I+.6*A,0,.5),h("weapon",.5+.6*I+1.1*A),h("coat",-.3*A,.3*I),h("scarf",-.8*A)}else if(o==="cast"){let _=rn(a,[[0,0],[.3,1],[.75,1],[1,0]]);s[1]=.02*_,h("chest",-.18*_),h("head",-.25*_),h("armR",-2.5*_,0,-.25),h("armL",-2.1*_,0,.35),h("foreR",-.2),h("foreL",-.3),h("weapon",-.9*_),h("coat",.2*_+.08*pt(l*14)*_),h("scarf",-1.2*_),h("legL",-.15),h("legR",.15)}else if(o==="lamp"){let _=rn(a,[[0,0],[.3,1],[.8,1],[1,0]]);h("armR",-2.35*_,0,-.1),h("foreR",-.25*_),h("weapon",2.1*_-.2),h("chest",-.15*_),h("head",-.4*_),s[1]=.015*_}else if(o==="hit"){d=26;let _=rn(a,[[0,0],[.2,1],[1,0]]);h("chest",-.55*_),h("head",.5*_),h("armL",-.9*_,0,.5*_),h("armR",-.9*_,0,-.5*_),h("legL",-.4*_),h("shinL",.4*_),s[2]=-.12*_}else if(o==="guard")h("armL",-1.5,0,-.5),h("armR",-1.5,0,.5),h("foreL",-1.4),h("foreR",-1.4),h("legL",-.6),h("shinL",.9),h("legR",.1),h("shinR",.8),s[1]=-.12,h("chest",.3),h("weapon",1.2);else if(o==="win"){let _=Math.abs(pt(l*5));s[1]=.09*_,h("armR",-2.7,0,-.25),h("foreR",-.3*_),h("weapon",-.2),h("armL",-.3,0,.6),h("foreL",-1.8),h("head",-.15),h("legL",-.1),h("legR",.1),h("scarf",-.5*_)}else if(o==="bow"){let _=rn(a,[[0,0],[.35,1],[.65,1],[1,0]]);h("chest",.9*_),h("head",.3*_),h("armR",-.6*_,0,.8*_)}else o==="sad"?(h("chest",.3),h("head",.45),h("armL",0,0,-.08),h("armR",0,0,.08)):o==="sit"?(h("legL",-1.5),h("legR",-1.5),h("shinL",1.4),h("shinR",1.4),s[1]=-e.hipY+.5,h("armL",-.7),h("armR",-.7),h("foreL",-.8),h("foreR",-.8)):o==="stand"&&(h("weapon",.12,0,.05),h("armR",-.35,0,-.2),h("foreR",-.35));if(f){let _=Oa(Nn(a*1.3));r[0]=-hr/2*_,s[1]=-e.hipY*.9*_*(e.big?.9:1),h("armL",0,0,1*_),h("armR",0,0,-.8*_),h("legL",.15,0,.15),h("head",-.1,.5)}e.float&&(s[1]+=.14+.07*pt(l*1.6),h("coat",.06*pt(l*1.4),0,.05*pt(l*1.1)),h("scarf",.12+.07*pt(l*1.7)),!x&&o!=="attack"&&o!=="cast"&&(h("armR",-.35,0,-.62),h("foreR",-.55),h("weapon",.75,0,-.35),h("head",-.3))),e.big&&h("chest",.18),!this.armed&&n.weapon&&(n.weapon=[0,0,0])}else if(c==="beast"){let x=o==="walk"||o==="run",g=l*9*this.speed;h("armL",-.2,0,.3),h("armR",-.2,0,-.3),h("foreL",-.5),h("foreR",-.5),h("tail",.1*pt(l*2),.5*pt(l*1.8));let p=o==="cast"?.7*pt(l*22):o==="win"?.6*pt(l*18):x?.4*pt(l*14):.08*pt(l*2);if(h("wingL",0,-.2+p),h("wingR",0,.2-p),h("head",.03*pt(l*1.7),.15*pt(l*.7)),x&&(h("legL",-.7*pt(g)),h("legR",.7*pt(g)),h("shinL",.5*Nn(cr(g))),h("shinR",.5*Nn(-cr(g))),h("armL",.6*pt(g)),h("armR",-.6*pt(g)),s[1]=Math.abs(pt(g))*.04,h("hips",0,0,.1*pt(g))),this.talk>0&&(h("head",.12*pt(l*8)),h("armR",-1-.2*pt(l*5))),o==="ready"&&(h("chest",.25),h("head",-.2),h("armL",-.6,0,.35),h("armR",-.6,0,-.35),h("foreL",-.5),h("foreR",-.5),s[1]=-.03+.015*pt(l*3),h("legL",-.2,0,.15),h("legR",.1,0,-.15)),o==="weak"&&(h("chest",.5),h("head",.3),s[1]=-.1,h("legL",-1),h("legR",-1),h("shinL",1),h("shinR",1)),o==="attack"){d=26;let b=rn(a,[[0,0],[.3,1],[.48,-1],[.7,-1],[1,0]]),y=Math.max(0,b),_=Math.max(0,-b);h("chest",-.3*y+.6*_,.6*y-.6*_),h("armR",-2.4*y-.8*_,0,-.5),h("armL",-.5*y-1*_),h("head",.2*_),s[1]=.12*y,h("wingL",0,-.8*y),h("wingR",0,.8*y)}if(o==="cast"){let b=rn(a,[[0,0],[.3,1],[.75,1],[1,0]]);h("armL",-2.3*b,0,.3),h("armR",-2.3*b,0,-.3),h("head",-.35*b),s[1]=.12*b}if(o==="hit"){d=26;let b=rn(a,[[0,0],[.2,1],[1,0]]);h("chest",-.5*b),h("head",.4*b),s[2]=-.1*b}if(o==="guard"&&(h("armL",-1.5,0,-.4),h("armR",-1.5,0,.4),h("wingL",0,-1),h("wingR",0,1),h("head",.3),s[1]=-.05),o==="win"&&(s[1]=.12*Math.abs(pt(l*6)),h("armL",-2.6,0,.4),h("armR",-2.6,0,-.4)),f){let b=Oa(Nn(a*1.3));r[0]=-hr/2*b,s[1]=-.12*b}if(o==="statue"){for(let b in n)n[b]=[0,0,0];h("chest",.35),h("head",.15),h("armL",-.5,0,.1),h("armR",-.5,0,-.1),h("foreL",-.4),h("foreR",-.4),h("wingL",0,-.5),h("wingR",0,.5),u=1}}else if(c==="fly"||c==="bird"){let x=c==="bird",g=x?4.2:17,p=pt(l*g),b=o==="attack"?rn(a,[[0,0],[.35,1],[.5,-1],[.7,-1],[1,0]]):0;if(s[1]=x?.35+.16*pt(l*g-1):.1*pt(l*2.6+this.seed),h("wingL",0,x?.12:0,(x?.42:.55)*p+.15+.6*Math.max(0,b)),h("wingR",0,0,-(x?.42:.55)*p-.15-.6*Math.max(0,b)),h("tipL",0,0,.4*pt(l*g-.9)),h("tipR",0,0,-.4*pt(l*g-.9)),h("tail",.25*pt(l*3),0,.2*pt(l*2.2)),h("head",.06*pt(l*2),.14*pt(l*1.1)),h("legL",.3+.1*pt(l*3)),h("legR",.35+.1*pt(l*2.7)),h("hips",x?.12:0,0,.06*pt(l*1.7)),b&&(d=24,h("hips",-.5*Math.max(0,b)+.7*Math.max(0,-b)),s[1]+=.35*Math.max(0,b)-.25*Math.max(0,-b),x&&(h("legL",-.9*Math.max(0,-b)),h("legR",-.9*Math.max(0,-b)))),o==="cast"){let y=rn(a,[[0,0],[.3,1],[.8,1],[1,0]]);h("head",-.5*y),h("hips",-.3*y),s[1]+=.2*y}if(o==="hit"){d=26;let y=rn(a,[[0,0],[.2,1],[1,0]]);h("hips",-.6*y,.5*y),s[2]=-.2*y}if(f){let y=Nn(a);s[1]=-e.hipY*.75*y,h("hips",0,0,1.2*y)}}else if(c==="quad"){let x=o==="walk"||o==="run",g=l*12;if(h("tail",.1*pt(l*3),.5*pt(l*2.3)),h("head",.06*pt(l*5),.18*pt(l*1.3)),s[1]=.01*pt(l*4),x){for(let[p,b]of[["armL",0],["legR",.4],["armR",hr],["legL",hr+.4]])h(p,.6*pt(g+b));s[1]=.03*Math.abs(pt(g))}if(o==="attack"){d=26;let p=rn(a,[[0,0],[.3,1],[.48,-1],[.7,-.6],[1,0]]),b=Math.max(0,p),y=Math.max(0,-p);h("hips",-.55*b+.2*y),h("head",-.4*b+.4*y),h("armL",-.8*b),h("armR",-.8*b),s[1]+=.2*b}if(o==="cast"){let p=rn(a,[[0,0],[.3,1],[.8,1],[1,0]]);h("hips",-.3*p),h("head",-.5*p)}if(o==="hit"){d=26;let p=rn(a,[[0,0],[.2,1],[1,0]]);h("hips",-.3*p,0,.3*p),s[2]=-.15*p}if(f){let p=Oa(Nn(a*1.4));r[2]=hr/2*p,s[1]=-.1*p}}else c==="bateau"?(s[1]=.05*pt(l*1.3),h("hips",.03*pt(l*1.1),0,.035*pt(l*.9))):c==="cat"&&(h("tail",.12*pt(l*1.7),0,.28*pt(l*1.3)),h("head",.05*pt(l*1.1),.3*pt(l*.5),.05*pt(l*.8)),this.talk>0&&h("head",.12*pt(l*9)),o==="win"&&(s[1]=.1*Math.abs(pt(l*6))));let m=1-Math.exp(-t*d);for(let x in e.j){if(x==="prop"){e.j.prop.rotation.y+=t*(o==="run"||o==="cast"?30:3);continue}let g=n[x]||[0,0,0],p=this.cur[x]||=[0,0,0],b=e.j[x].rotation;for(let y=0;y<3;y++)p[y]+=(g[y]-p[y])*m;b.set(p[0],p[1],p[2])}for(let x=0;x<3;x++)this.off[x]+=(s[x]-this.off[x])*m,this.lean[x]+=(r[x]-this.lean[x])*m;if(e.j.hips){let x=e.rest.hips;e.j.hips.position.set(x.x+this.off[0],x.y+this.off[1],x.z+this.off[2]),e.j.hips.rotation.x+=this.lean[0],e.j.hips.rotation.z+=this.lean[2],e.j.chest&&(e.j.chest.scale.y=u)}if(this.talk>0&&(this.talk-=t),this.blink-=t,this.blink<-.12&&(this.blink=1.5+Math.random()*3.5),e.tex){let x=f?"blink":this.talk>0&&pt(l*22)>0?"talk":this.mood&&!(this.mood!=="smile"&&this.blink<0)?this.mood:this.blink<0?"blink":o==="win"?"smile":o==="attack"||o==="ready"?"angry":"open",g=e.tex[o==="hit"?"sad":x];e.faceMat.map!==g&&(e.faceMat.map=g)}else if(e.eyes)for(let x of e.eyes)x.scale.y=f?.08:this.blink<0?.12:1}};var fe,zi,ka,Cs,yc=!0;function Hi(){if(fe){fe.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;fe=new i,zi=fe.createGain(),zi.gain.value=yc?.8:0;let t=fe.createDynamicsCompressor();t.threshold.value=-16,zi.connect(t).connect(fe.destination),ka=fe.createConvolver();let e=fe.sampleRate*2.4,n=fe.createBuffer(2,e,fe.sampleRate);for(let a=0;a<2;a++){let o=n.getChannelData(a),l=0;for(let c=0;c<e;c++)l+=(Math.random()*2-1-l)*.45,o[c]=l*(1-c/e)**2.6}ka.buffer=n;let s=fe.createGain();s.gain.value=.5,ka.connect(s).connect(zi),Cs=fe.createGain(),Cs.gain.value=.55,Cs.connect(zi);let r=fe.createGain();r.gain.value=.3,Cs.connect(r).connect(ka),fe.resume()}var Tu=i=>{yc=i,zi&&zi.gain.setTargetAtTime(i?.8:0,fe.currentTime,.05)},Mc=()=>yc,Au=i=>{fe&&(i?fe.suspend():fe.resume())},Ba,R1=()=>{if(!Ba){Ba=fe.createBuffer(1,fe.sampleRate,fe.sampleRate);let t=Ba.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}let i=fe.createBufferSource();return i.buffer=Ba,i.loop=!0,i};var C1={win:"elan",flamme:"fire",objet:"chest",lampe:"tinte",repos:"heal",perdu:"dark"},Ru=i=>Dt(C1[i]);function Dt(i){if(!fe)return;let t=fe.currentTime,e=(r,a,o=.002)=>{let l=fe.createGain();return l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(r,t+o),l.gain.exponentialRampToValueAtTime(5e-4,t+a),l.connect(Cs),l},n=(r,a,o,l,c,u=1,d)=>{let h=R1(),f=fe.createBiquadFilter();f.type=r,f.Q.value=u,f.frequency.setValueAtTime(a,t),f.frequency.exponentialRampToValueAtTime(o,t+c),h.connect(f).connect(e(l,c,d)),h.start(t),h.stop(t+c)},s=(r,a,o,l,c,u=0)=>{let d=fe.createOscillator();d.type=r,d.frequency.setValueAtTime(a,t+u),d.frequency.exponentialRampToValueAtTime(o,t+u+c);let h=fe.createGain();h.gain.setValueAtTime(0,t),h.gain.setValueAtTime(l,t+u+.001),h.gain.exponentialRampToValueAtTime(5e-4,t+u+c),h.connect(Cs),d.connect(h),d.start(t+u),d.stop(t+u+c)};({ok:()=>s("sine",880,1180,.18,.09),move:()=>s("sine",620,640,.1,.05),no:()=>s("square",190,130,.1,.16),blip:()=>s("triangle",420+Math.random()*90,400,.05,.04),pas:()=>n("lowpass",900,240,.09,.07),swing:()=>n("bandpass",500,2600,.5,.18,1.4,.05),hit:()=>{n("lowpass",2600,200,.9,.16),s("square",180,50,.35,.13)},crit:()=>{n("lowpass",4200,150,1.1,.3),s("square",240,38,.5,.26),s("sine",1400,600,.2,.2)},fire:()=>{n("lowpass",300,2600,.9,.7,1,.2),s("sawtooth",90,50,.2,.6)},wind:()=>n("bandpass",400,1900,1,.9,3,.3),bolt:()=>{n("highpass",900,5e3,.9,.12),n("lowpass",3e3,90,1.2,.8)},rock:()=>{n("lowpass",500,60,1.6,.9),s("sine",70,34,.7,.7)},heal:()=>{s("sine",620,1240,.16,.7),n("highpass",5200,8200,.12,.7,1,.2)},buff:()=>{s("triangle",260,780,.14,.5),n("bandpass",900,3600,.2,.5,2,.15)},dark:()=>{s("sawtooth",220,40,.35,1),n("lowpass",1200,80,.7,1)},die:()=>{n("bandpass",1800,200,.6,.6,1),s("triangle",500,70,.25,.6)},swirl:()=>{n("bandpass",300,4200,.9,.9,2,.1),s("sawtooth",110,880,.2,.8)},door:()=>{n("lowpass",500,120,.6,.25),s("square",90,60,.15,.2)},chest:()=>{n("bandpass",700,1500,.4,.25,4)},off:()=>{n("highpass",3500,900,.35,.5)},trans:()=>{n("lowpass",400,5200,.8,.9,1,.3),s("sawtooth",80,320,.16,.8)},elan:()=>n("bandpass",700,3e3,.5,.6,1.5,.2),tinte:()=>{s("sine",2300,2280,.1,.5),n("lowpass",500,2200,.5,.4,1,.1)}}[i]||(()=>0))()}var Jt=i=>document.querySelector(i),ce=(i,t)=>{let e=document.createElement("template");e.innerHTML=i.trim();let n=e.content.firstChild;return t?.append(n),n},we=i=>new Promise(t=>setTimeout(t,window.__fast?i/8:i)),Le={stage:null,waiting:null,root:null},bc=()=>Jt("#ui"),ur=null,Ps=()=>ur?(ur(),!0):!1;async function Cu(i,t,e={}){let n=ce(`<div class="win bulle ${e.narr?"narr":""}"><div class="nom"></div><p></p><i class="queue"></i><b class="suite"></b></div>`,bc()),s=n.querySelector("p"),r=n.querySelector(".nom");i?r.textContent=i:r.remove();let a=document.createElement("span");a.textContent=t,a.className="fant";let o=document.createElement("span");o.className="txt",s.append(a,o);let l=e.actor;l&&(l.talk=9,l.mood=e.mood||null);let c=()=>{if(!n.isConnected)return;let h=Le.stage;if(l&&h.r&&!e.narr){let f=l.g.position.clone();f.y+=l.rig.h*l.g.scale.y+(l.rig.float?.2:.06);let m=h.screen(f),x=n.offsetWidth,g=n.offsetHeight,p=m.y-g-26<8,b=Math.max(8,Math.min(innerWidth-x-8,m.x-x/2)),y=Math.max(8,Math.min(innerHeight-g-12,p?m.y+l.rig.h*l.g.scale.y*80*h.r.s+30:m.y-g-18));n.style.transform=`translate(${b}px,${y}px)`,n.style.setProperty("--q",Math.max(24,Math.min(x-24,m.x-b))+"px"),n.classList.toggle("sous",p)}requestAnimationFrame(c)};c();let u=0,d=!1;await new Promise(h=>{ur=()=>{if(!d){d=!0;return}ur=null,Dt("ok"),h()},window.__auto&&setTimeout(()=>{d=!0,setTimeout(()=>ur?.(),30)},20);let f=performance.now(),m=()=>{if(n.isConnected){if(u=d?t.length:Math.min(t.length,(performance.now()-f)/24|0),o.textContent=t.slice(0,u),!d&&u%3===0&&l&&Dt("blip"),u>=t.length){d=!0,l&&(l.talk=0),n.classList.add("fini");return}setTimeout(m,24)}};m()}),l&&(l.talk=0,l.mood=null),n.remove()}function Pu(i,t,e={}){return new Promise(n=>{let s=ce('<div class="win choix"><h3></h3><div></div></div>',bc());s.querySelector("h3").textContent=i;let r=s.querySelector("div");t.forEach((a,o)=>{let l=ce('<button class="li"></button>',r);l.textContent=a,l.onclick=c=>{c.stopPropagation(),Dt("ok"),s.remove(),Le.list=null,n(o)}}),an(r),window.__auto&&setTimeout(()=>r.children[e.auto||0]?.click(),30)})}function an(i,t="button"){let e=0,n=()=>[...i.querySelectorAll(t)].filter(r=>!r.disabled),s=()=>n().forEach((r,a)=>r.classList.toggle("cur",a===e));s(),Le.list={d:i,mv(r){let a=n().length;a&&(e=(e+r+a)%a,s(),n()[e].scrollIntoView({block:"nearest"}),Dt("move"))},ok(){n()[e]?.click()}},i.addEventListener("pointerover",r=>{let a=r.target.closest(t),o=n().indexOf(a);o>=0&&r.pointerType==="mouse"&&(e=o,s())})}var Ls=(i,t=2300)=>{let e=ce(`<div class="win toast">${i}</div>`,Jt("#toasts"));setTimeout(()=>e.classList.add("out"),t),setTimeout(()=>e.remove(),t+450)},Sc=(i,t)=>{Jt(".lieu")?.remove();let e=ce(`<div class="lieu"><h2>${i}</h2><p>${t}</p></div>`,bc());setTimeout(()=>e.remove(),4200)};async function je(i,t=450,e="#05030a"){let n=Jt("#fade");n.style.background=e,n.style.transition=`opacity ${window.__fast?20:t}ms`,n.style.opacity=i?1:0,await we(t+30)}var za=(i,t,e)=>`<i class="bar ${e}"><i style="width:${Math.max(0,Math.min(100,i/t*100))}%"></i></i>`;var jn={croissant:{n:"Croissant dor\xE9",d:"Rend 90 PV \xE0 un alli\xE9.",hp:90,px:40},cafe:{n:"Grand caf\xE9 cr\xE8me",d:"Rend 260 PV \xE0 un alli\xE9.",hp:260,px:120},macaron:{n:"Macaron \xE0 la violette",d:"Rend 35 PM \xE0 un alli\xE9.",pm:35,px:110},sels:{n:"Sels de r\xE9veil",d:"Rel\xE8ve un alli\xE9 \xE0 terre avec la moiti\xE9 de ses PV.",rev:.5,px:150},festin:{n:"Panier de M\xE8re Cadence",d:"Rend 220 PV \xE0 toute l\u2019\xE9quipe.",hp:220,all:1,px:400}},dr={perche2:{n:"Perche en fer puddl\xE9",w:"aurele",atk:9,px:420,d:"Forg\xE9e avec une poutrelle de la tour. Attaque +9."},cle2:{n:"Cl\xE9 de Montgolfier",w:"seraphine",atk:8,mag:4,px:420,d:"Attaque +8, magie +4."},allu2:{n:"Allumette des f\xE9es",w:"tison",mag:8,px:420,d:"Elle ne s\u2019\xE9teint jamais. Magie +8."},griffe2:{n:"Griffes de granit noir",w:"moufle",atk:9,mag:3,d:"Attaque +9, magie +3."},ruban:{n:"Ruban de l\u2019Aube",w:"aurele",spd:5,mag:5,d:"Vitesse +5, magie +5."}},un={etincelle:{n:"\xC9tincelle",pm:4,el:"feu",p:1.5,mag:1,t:"one",d:"Une lueur ardente frappe un ennemi."},tourbillon:{n:"Coup de perche",pm:6,p:1.75,t:"one",d:"Attaque puissante, remplit l\u2019Embrasement.",emb:14},brasier:{n:"Grand brasier",pm:14,el:"feu",p:1.45,mag:1,t:"all",d:"Le feu de tous les r\xE9verb\xE8res de Paris.",lv:4},souffle:{n:"Souffle chaud",pm:6,heal:2.6,t:"ally",d:"L\u2019air du br\xFBleur soigne un alli\xE9."},bourrasque:{n:"Bourrasque",pm:9,el:"vent",p:1.15,mag:1,t:"all",d:"Une rafale balaie tous les ennemis."},pression:{n:"Sous pression",pm:10,buff:"hate",t:"team",d:"Toute l\u2019\xE9quipe agit plus vite.",lv:4},ascension:{n:"Grande ascension",pm:16,heal:1.9,t:"team",d:"Soigne toute l\u2019\xE9quipe.",lv:5},braise:{n:"Braise",pm:5,el:"feu",p:1.65,mag:1,t:"one",d:"La premi\xE8re le\xE7on de tout mage noir."},givre:{n:"Givre",pm:6,el:"froid",p:1.75,mag:1,t:"one",d:"Le froid des toits en janvier."},cendres:{n:"Pluie de cendres",pm:12,el:"feu",p:1.2,mag:1,t:"all",d:"Des cendres br\xFBlantes tombent sur tous les ennemis.",lv:3},etoile:{n:"\xC9toile noire",pm:20,el:"ombre",p:2.7,mag:1,t:"one",d:"Un sort interdit. Tison ferme les yeux quand il le lance.",lv:6},foudre:{n:"Foudre de goutti\xE8re",pm:7,el:"foudre",p:1.85,mag:1,t:"one",d:"L\u2019orage des toits s\u2019abat sur un ennemi."},granit:{n:"Peau de granit",pm:8,buff:"mur",t:"team",d:"R\xE9duit les d\xE9g\xE2ts subis par l\u2019\xE9quipe."},eboulis:{n:"Grand \xE9boulis",pm:15,el:"pierre",p:1.5,mag:1,t:"all",d:"Sept si\xE8cles de ma\xE7onnerie d\u2019un coup.",lv:5}},Kn={aurele:{n:"Aur\xE8le",r:"Jeune marinier",b:{hp:150,pm:28,atk:15,mag:11,def:8,spd:14},g:{hp:26,pm:5,atk:2.6,mag:1.9,def:1.6,spd:.6},sk:["etincelle","tourbillon","brasier"],w:"Perche de grand-p\xE8re"},tison:{n:"Tison",r:"Petit mage noir",b:{hp:105,pm:46,atk:8,mag:17,def:5,spd:12},g:{hp:18,pm:8,atk:1.3,mag:3,def:1.2,spd:.5},sk:["braise","givre","cendres","etoile"],w:"Allumette g\xE9ante"},seraphine:{n:"S\xE9raphine",r:"A\xE9ronaute",b:{hp:130,pm:40,atk:13,mag:14,def:7,spd:16},g:{hp:22,pm:7,atk:2.2,mag:2.6,def:1.4,spd:.7},sk:["souffle","bourrasque","pression","ascension"],w:"Cl\xE9 de treize"},moufle:{n:"Moufle",r:"Gargouille de Notre-Dame",b:{hp:185,pm:34,atk:16,mag:13,def:12,spd:10},g:{hp:33,pm:5,atk:2.7,mag:2.3,def:2.1,spd:.4},sk:["foudre","granit","eboulis"],w:"Griffes de calcaire"}},Is={mouchette:{n:"Mouchette",hp:58,atk:13,mag:9,def:4,spd:13,weak:"feu",xp:16,so:14,dr:["croissant",.3],ai:[["att",4],["souffle",1]]},rat:{n:"Rat de cire",hp:84,atk:16,mag:8,def:6,spd:11,weak:"feu",xp:24,so:20,dr:["croissant",.35],ai:[["att",4],["cire",1]]},ossifer:{n:"Ossifer",hp:150,atk:22,mag:18,def:9,spd:11,weak:"pierre",xp:48,so:34,dr:["macaron",.25],ai:[["att",3],["froide",2]]},stryge:{n:"Stryge de suie",hp:950,atk:23,mag:17,def:9,spd:13,weak:"foudre",xp:320,so:260,boss:1,ai:[["att",3],["nuee",2],["serres",2]]},veilleur:{n:"Veilleur d\u2019Os",hp:1750,atk:31,mag:24,def:13,spd:11,weak:"feu",xp:640,so:400,boss:1,ai:[["att",3],["macabre",2],["massue",2]]},baron:{n:"Baron \xC9teignoir",hp:1800,atk:33,mag:30,def:14,spd:14,weak:"vent",xp:0,so:0,boss:1,ai:[["att",3],["eteindre",2],["nuit",2]]},baron2:{n:"Baron du Soleil noir",hp:2500,atk:36,mag:34,def:15,spd:15,weak:"feu",xp:0,so:0,boss:1,ai:[["att",3],["eteindre",2],["nuit",2],["eclipse",2]]}},Ha={att:{n:null,p:1,t:1},souffle:{n:"Souffle \xE9teint",p:.8,mag:1,t:1,fx:"dark",pm:6},cire:{n:"Cire br\xFBlante",p:1.2,mag:1,t:1,fx:"feu"},froide:{n:"Lueur froide",p:1.25,mag:1,t:1,fx:"froid"},nuee:{n:"Nu\xE9e de suie",p:.85,mag:1,t:"all",fx:"dark"},serres:{n:"Serres du clocher",p:1.5,t:1},macabre:{n:"Danse macabre",p:.9,mag:1,t:"all",fx:"froid"},massue:{n:"Coup de r\xE9verb\xE8re",p:1.6,t:1},eteindre:{n:"\xC9touffoir",p:1.35,mag:1,t:1,fx:"dark",pm:10},nuit:{n:"Nuit blanche",p:.88,mag:1,t:"all",fx:"dark"},eclipse:{n:"Extinction totale",p:2.1,mag:1,t:"all",fx:"eclipse",charge:1}},Ft={v:1,scene:"quais",f:{},lamps:{},party:{},team:[],items:{},gear:[],so:0,time:0,chests:{}},Ds=i=>Math.round(45*i**1.75);function pi(i){let t=Kn[i],e=Ft.party[i].lv-1,n={};for(let s in t.b)n[s]=Math.round(t.b[s]+t.g[s]*e);for(let s of Ft.gear)if(dr[s].w===i)for(let r of["atk","mag","spd","def"])n[r]+=dr[s][r]||0;return n}var Vi=i=>Kn[i].sk.filter(t=>(un[t].lv||1)<=Ft.party[i].lv),fr=(i,t=1)=>{Ft.items[i]=(Ft.items[i]||0)+t,Ft.items[i]<=0&&delete Ft.items[i]},wc=()=>{try{return localStorage.setItem("lueurs1",JSON.stringify(Ft)),!0}catch{return!1}},Lu=()=>{try{return JSON.parse(localStorage.getItem("lueurs1"))}catch{return null}},Ec=i=>{for(let t in Ft)delete Ft[t];Object.assign(Ft,structuredClone(i))};var Va=class{constructor(t){this.S=t,this.pos=[0,0],this.h=0,this.npcs={},this.things=[],this.exits=[],this.input={x:0,y:0},this.lock=1,this.steps=0,this.next=16,this.hero=new Fn(_c(),{armed:!0}),this.hero.arm=!0,t.actors.add(this.hero.g),t.blob(this.hero.g),this.tag=ce('<div class="bulleA"></div>',Jt("#ui")),this.tag.hidden=!0,this.amb=null,this.z=1.3}clear(){for(let t in this.npcs)this.S.actors.remove(this.npcs[t].g);this.npcs={},this.things=[],this.exits=[],this.S.props.clear(),this.near=null,this.upd=[],this.amb=null}npc(t,e,n,s,r={}){let a=new Fn(Bi[e](),{armed:r.armed});return a.x=n,a.y=s,a.zz=this.height(n,s,r.z??0),a.g.position.copy(Se(n,s,r.z??a.zz)),a.g.rotation.y=r.ry??0,a.ry0=r.ry??0,a.solid=r.solid??.38,a.st=r.st||"idle",r.scale&&a.g.scale.setScalar(r.scale),this.S.actors.add(a.g),r.noblob||this.S.blob(a.g,e==="chat"?.28:.42),this.npcs[t]=a,r.talk&&this.things.push({a,r:1.5,label:r.label||"Parler",fn:r.talk}),a}del(t){let e=this.npcs[t];e&&(this.S.actors.remove(e.g),this.things=this.things.filter(n=>n.a!==e),delete this.npcs[t])}thing(t,e,n,s,r,a){let o={x:t,y:e,r:n*1.15,label:s,fn:r,when:a};return this.things.push(o),o}polys(t,e){return this.S.m.walk.filter(n=>{let s=0;for(let r=0;r<n.length;r++){let a=n[r],o=n[(r+1)%n.length],l=(o[0]-a[0])*(e-a[1])-(o[1]-a[1])*(t-a[0]);if(!(Math.abs(l)<1e-6)){if(s&&Math.sign(l)!==s)return!1;s=Math.sign(l)}}return!0})}height(t,e,n=this.h){let s=null;for(let r of this.polys(t,e)){let[a,o,l]=r,c=[o[0]-a[0],o[1]-a[1],o[2]-a[2]],u=[l[0]-a[0],l[1]-a[1],l[2]-a[2]],d=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],h=a[2]-(d[0]*(t-a[0])+d[1]*(e-a[1]))/d[2];(s===null||Math.abs(h-n)<Math.abs(s-n))&&(s=h)}return s??0}place(t,e,n,s){this.pos=[t,e],this.h=n??this.height(t,e,0),this.hero.g.position.copy(Se(t,e,this.h)),s!=null&&(this.hero.g.rotation.y=s),this.follow(!0)}follow(t){let e=this.hero.g.position.clone();e.y+=1,this.S.focus.copy(this.hero.g.position),this.S.look(e,innerWidth/innerHeight<.8?1.04:this.z,t)}can(t,e){if(!this.polys(t,e).length)return!1;let s=this.height(t,e);return Math.abs(s-this.h)<.5}blocks(){let t=this.S.m.block.map(e=>[e[0],e[1],e[2]+.16]);for(let e in this.npcs){let n=this.npcs[e];n.solid&&Math.abs(n.zz-this.h)<1&&t.push([n.x,n.y,n.solid+.18])}return t}step(t){let e=this.input,n=Math.min(1,Math.hypot(e.x,e.y)),s=this.hero;if(this.lock||n<.15){(!this.lock||s.st==="run")&&(s.st==="walk"||s.st==="run")&&s.set("idle"),this.mv=!1;return}let r=n>.6?3.9:1.9,a=Math.atan2(e.x,-e.y),o=this.pos[0]+e.x/n*r*t,l=this.pos[1]+e.y/n*r*t,c=(m,x)=>this.can(m,x);for(let[m,x,g]of this.blocks()){let p=o-m,b=l-x,y=Math.hypot(p,b);y<g&&y>1e-4&&(o=m+p/y*g,l=x+b/y*g)}c(o,l)||(c(o,this.pos[1])?l=this.pos[1]:c(this.pos[0],l)?o=this.pos[0]:(o=this.pos[0],l=this.pos[1]));let u=Math.hypot(o-this.pos[0],l-this.pos[1]);this.pos=[o,l],this.h=this.height(o,l),s.g.position.copy(Se(o,l,this.h));let d=Math.atan2(e.x,-e.y),h=s.g.rotation,f=d-h.y;f=Math.atan2(Math.sin(f),Math.cos(f)),h.y+=f*(1-Math.exp(-t*14)),s.set(n>.6?"run":"walk"),this.mv=u>.001,this.steps+=u,this.foot=(this.foot||0)+u,this.foot>(n>.6?1.15:.7)&&(this.foot=0,Dt("pas"));for(let m of this.exits)Math.hypot(o-m.x,l-m.y)<m.r?m.in||(m.in=!0,this.trigger(m.fn)):m.in=!1;if(this.enc&&this.steps>this.next){this.steps=0,this.next=17+Math.random()*16;let m=this.enc();m&&this.trigger(m)}}trigger(t){if(!this.lock)return this.lock++,this.hero.set("idle"),this.input.x=this.input.y=0,this.tag.hidden=!0,Promise.resolve(t()).catch(e=>console.error("ERR scene",e)).finally(()=>{this.lock--})}act(){if(!this.lock&&this.near){let t=this.near;return Dt("ok"),this.trigger(async()=>{if(t.a){this.face(this.hero,t.a);let e=t.a.g.rotation.y;t.a.rig.kind!=="cat"&&this.face(t.a,this.hero),await t.fn(t.a),t.a.g.rotation.y=t.a.ry0??e}else{let e=t.x-this.pos[0],n=t.y-this.pos[1];Math.hypot(e,n)>.1&&(this.hero.g.rotation.y=Math.atan2(e,-n)),await t.fn()}}),!0}return!1}face(t,e){let n=t.g.position,s=e.g?e.g.position:e;t.g.rotation.y=Math.atan2(s.x-n.x,s.z-n.z)}async walk(t,e,n,s="walk",r=2.1){let a=t===this.hero,o=t.g.position,l=o.clone(),c=this.height(e,n,o.y),u=Se(e,n,c),d=l.distanceTo(u)/(s==="run"?3.8:r)*(window.__fast?100:1e3),h=performance.now();this.face(t,u),t.set(s),await new Promise(f=>{let m=()=>{let x=Math.min(1,(performance.now()-h)/d);o.lerpVectors(l,u,x),a&&(this.pos=[o.x,-o.z],this.h=o.y,this.follow()),x<1?requestAnimationFrame(m):f()};m()}),t.set("idle"),a?(this.pos=[e,n],this.h=c):(t.x=e,t.y=n,t.zz=c)}update(t){this.step(t),(!this.lock||this.camF)&&this.follow(),this.hero.update(t);let e=this.S.fx,n=this.v||=new P;this.hero.armed&&Math.random()<t*30&&(this.hero.rig.flame.getWorldPosition(n),e.flame(n.x,n.y,n.z,.3));for(let a in this.npcs){let o=this.npcs[a];o.update(t),o.rig.smoke&&Math.random()<t*7&&(o.rig.smoke.getWorldPosition(n),e.smoke(n.x,n.y,n.z,.32,[.2,.17,.24],.4)),o.rig.kind==="cat"&&Math.random()<t*34&&(o.rig.flame.getWorldPosition(n),e.flame(n.x,n.y,n.z,.42,[.45,.75,1]))}this.upd?.forEach(a=>a(t)),this.amb?.(t);let s=null,r=9;if(!this.lock)for(let a of this.things){if(a.when&&!a.when())continue;let o=a.a?a.a.x:a.x,l=a.a?a.a.y:a.y,c=Math.hypot(o-this.pos[0],l-this.pos[1]);c<a.r&&c<r&&(!a.a||Math.abs(a.a.zz-this.h)<1)&&(r=c,s=a)}if(this.near=s,this.tag.hidden=!s,s){let a=this.hero.g.position.clone();a.y+=2.02;let o=this.S.screen(a);this.tag.style.transform=`translate(${o.x}px,${o.y}px)`,this.tag.textContent!==s.label&&(this.tag.textContent=s.label),Jt("#bA").textContent=s.label.length<11?s.label:"Agir"}Jt("#bA").classList.toggle("actif",!!s)}};var me=Math.random,pe=(i,t)=>i+me()*(t-i),Tc=i=>i[me()*i.length|0],Ga=class{constructor(t){this.S=t}async run({foes:t,plate:e,boss:n=!1,flee:s=!0,onBaron:r=null}){if(window.__nofight)return"win";let a=this.S,o={name:a.name,lamps:[...a.lampT],view:{...a.want},ease:a.ease};this.boss=n,this.flee=s&&!n,this.over=null,this.q=[],this.sel=null,this.busy=!1,this.t=0,this.units=[],this.root=null,this.onBaron=r,Jt("#hud").hidden=!0,Dt("swirl");let l=a.load(e);window.__fast?await l:await a.swirl(l),await je(!0,1);let c=[a.actors.visible,a.props.visible];a.actors.visible=a.props.visible=!1;let u=innerWidth/innerHeight<.8;a.inset=u?Math.min(310,innerHeight*.36):0,a.resize(),await a.plate(e),a.lamps(o.lamps,!0),this.G3=new ke,a.S.add(this.G3);let d=a.m.cam,h=d.look[0]-d.pos[0],f=d.look[1]-d.pos[1],m=Math.hypot(h,f),x=[h/m,f/m],g=[x[1],-x[0]],p=innerWidth/(innerHeight-a.inset),b=Math.min(1.15,Math.max(.46,p*.68));u&&(b=.56);let y=u?.5:Math.max(0,Math.min(1.9,(1e3-innerHeight)/130));this.gp=(v,T)=>(v+=y,Se(d.pos[0]+x[0]*v+g[0]*T*b,d.pos[1]+x[1]*v+g[1]*T*b,0));let _=Ft.team,I=_.length;_.forEach((v,T)=>{let O=Ft.party[v],D=new Fn(Bi[v](),{armed:!0}),z=this.gp(10.7+[0,1.2,.1,1.35][T],I===1?2.2:[.55,1.75,2.85,3.95][T]+(I===2?.8:I===3?.4:0)+(e==="b_galerie"?.75:0));this.add(D,z,{side:0,id:v,n:Kn[v].n,p:O,s:pi(v),lv:O.lv,atb:pe(25,60)})});let A=t.length;t.forEach((v,T)=>{let O=Is[v],D=new Fn(Bi[v==="baron2"?"baron":v](),{armed:!0}),z=n?this.gp(e==="b_galerie"?11.7:13.6,-1.75/Math.max(.7,b)*.9):this.gp(12.8+T%2*1.5,-1.75-(A>1?(T-(A-1)/2)*1.75:0));this.add(D,z,{side:1,id:v,n:O.n+(t.filter(q=>q===v).length>1?" "+"ABC"[t.slice(0,T).filter(q=>q===v).length]:""),s:{...O},f:O,hp:O.hp,lv:1,atb:pe(0,30)})});let R=e==="b_tour"&&this.game?.soleil,L=R&&[R.position.clone(),R.parent,R.s];R&&(this.G3.add(R),R.position.copy(Se(d.pos[0]+x[0]*30-g[0]*3.2,d.pos[1]+x[1]*30-g[1]*3.2,10.2)),R.s=1.9),this.sun=R,this.units.forEach(v=>this.face(v)),a.focus=this.gp(11.6,0),this.home(!0),a.view.z=1.7,a.view.x+=180,a.ease=1.8,this.ui(),this.tick=v=>this.update(v),await je(!1,350),await we(650),a.ease=4,this.units.filter(v=>!v.side).forEach(v=>v.a.set("ready")),this.live=!0;let M=await new Promise(v=>{this.end=v});this.live=!1,this.closeMenu(),M==="win"?await this.victory():M==="flee"?(Ls("Vous prenez la fuite !"),await we(500)):M==="lose"&&await we(1200),await je(!0,400),this.root.remove(),this.tick=null,R&&(L[1]?.add(R),R.position.copy(L[0]),R.s=L[2],this.sun=null),a.S.remove(this.G3),a.fx.clear(),this.units=[];for(let v of _){let T=Ft.party[v];M!=="lose"&&T.hp<=0&&(T.hp=1)}return a.inset=0,a.resize(),M!=="lose"&&(await a.plate(o.name),a.lamps(o.lamps,!0),a.want=o.view,a.view={...o.view},a.ease=o.ease),[a.actors.visible,a.props.visible]=c,Jt("#hud").hidden=!1,M!=="lose"&&await je(!1,350),M}add(t,e,n){let s={a:t,home:e.clone(),st:{},...n};return t.g.position.copy(e),(s.id==="mouchette"||s.id==="rat")&&t.g.scale.setScalar(1.12),this.G3.add(t.g),this.S.blob(t.g,s.f?.boss?1.1:s.side?.5:.42),this.units.push(s),s}get heroes(){return this.units.filter(t=>!t.side)}get foes(){return this.units.filter(t=>t.side)}hp(t){return t.side?t.hp:t.p.hp}alive(t){return this.units.filter(e=>e.side===t&&this.hp(e)>0)}face(t,e){let n=e||this.gp(t.side?10.4:13,t.side?1.4:-1.2);t.a.g.rotation.y=Math.atan2(n.x-t.a.g.position.x,n.z-t.a.g.position.z),t.side&&!e&&(t.a.g.rotation.y+=.12)}home(t){let e=this.gp(12,.35);e.y=1.15,this.S.look(e,innerWidth/innerHeight<.8?1.16:1.06,t)}cam(t,e=1.35){let n=(t.a||t).position?t.position.clone():t.a.g.position.clone();n.lerp(this.gp(12,.2),.35),n.y=1.1,this.S.look(n,e)}ui(){this.root=ce('<div id="combat"><div class="win act"></div><div class="win eq"></div><div class="annonce"></div></div>',Jt("#ui")),this.act=this.root.querySelector(".act"),this.act.hidden=!0,this.eq=this.root.querySelector(".eq"),this.heroes.forEach(t=>{t.el=ce(`<div class="h"><b>${t.n}</b><span class="pv"></span><span class="pm"></span><i class="bar atb"><i></i></i><i class="bar emb"><i></i></i></div>`,this.eq)}),this.cur=ce('<div class="viseur"></div>',this.root),this.cur.hidden=!0,this.root.style.setProperty("--eqh",this.eq.offsetHeight+"px")}draw(){for(let e of this.heroes){let n=e.el,s=`${e.p.hp}/${e.p.pm}`;e.k!==s&&(e.k=s,n.children[1].innerHTML=`${e.p.hp}<small>/${e.s.hp}</small>`,n.children[2].innerHTML=`${e.p.pm}<small> PM</small>`,n.classList.toggle("mal",e.p.hp<e.s.hp*.28),n.classList.toggle("ko",e.p.hp<=0)),n.children[3].firstChild.style.transform=`scaleX(${e.atb/100})`,n.children[3].classList.toggle("plein",e.atb>=100),n.children[4].firstChild.style.transform=`scaleX(${e.st.emb?e.st.emb/4:e.p.emb/100})`,n.children[4].classList.toggle("feu",!!e.st.emb),n.classList.toggle("tour",this.sel===e)}let t=this.point||(this.sel&&!this.point?this.sel:null);if(this.cur.hidden=!t,t){let e=t.a.g.position.clone();e.y+=t.a.rig.h*t.a.g.scale.y+(t.a.rig.kind==="bird"?.9:.28);let n=this.S.screen(e);this.cur.style.transform=`translate(${n.x}px,${Math.max(40,n.y)}px)`}}update(t){this.t+=t,this.sun&&this.game.sunUp(t);let e=this.S.fx;for(let r of this.units){r.a.update(t);let a=r.a.g.position,o=r.a.rig.flame;o&&r.a.armed&&me()<t*40&&!r.gone&&(o.getWorldPosition(this.v||=new P),e.flame(this.v.x,this.v.y,this.v.z,.34)),r.a.rig.smoke&&!r.gone&&me()<t*8&&(r.a.rig.smoke.getWorldPosition(this.v||=new P),e.smoke(this.v.x,this.v.y,this.v.z,.34,[.2,.17,.24],.4));let l=r.a.rig.flameC;if(l&&!r.gone&&me()<t*26&&(l.getWorldPosition(this.v||=new P),e.flame(this.v.x,this.v.y,this.v.z,r.f?.boss?1.1:.5,[.2,1,.8])),r.st.emb&&this.hp(r)>0){for(let u=0;u<2;u++)if(me()<t*45){let d=me()*6.28;e.emit({x:a.x+Math.cos(d)*.42,y:a.y+me()*.4,z:a.z+Math.sin(d)*.42,vy:1.6+me(),l:.6,s:.22,s1:.02,c:me()<.5?[1,.55,.12]:[1,.85,.4],a:.8})}let c=.07+.05*Math.sin(this.t*8);r.a.rig.flash(c,c*.55,c*.1)}if(r.side&&r.f.boss&&r.id!=="veilleur"&&me()<t*18&&this.hp(r)>0&&e.smoke(a.x+pe(-.7,.7),a.y+pe(.1,1.2),a.z+pe(-.4,.2),1.1,r.id==="baron2"?[.22,.02,.13]:[.05,.03,.08],.45),r.st.charge&&me()<t*60){let c=me()*6.28,u=me()*3;e.emit({x:a.x+Math.cos(c)*2.6,y:a.y+u,z:a.z+Math.sin(c)*1.6,vx:-Math.cos(c)*3.2,vy:(1.7-u)*1.2,vz:-Math.sin(c)*2,l:.75,s:.3,s1:.05,c:[1,.5,.9]})}}if(!this.live){this.draw();return}let n=!!this.sel,s=this.busy||this.sub?0:n?.3:1;if(s)for(let r of this.units){if(this.hp(r)<=0){r.atb=0;continue}r.atb<100&&!r.cmd&&(r.atb=Math.min(100,r.atb+t*s*(15+r.s.spd*1.55)*(r.st.hate?1.55:1)*(r.f?.boss?.92:1)*(window.__fast?6:1)),r.atb>=100&&r.side&&this.think(r))}if(!this.sel&&!this.busy){let r=this.heroes.find(a=>a.atb>=100&&!a.cmd&&a.p.hp>0);r&&this.command(r)}if(!this.busy&&this.q.length){let r=this.q.shift();this.hp(r.u)>0?(this.busy=!0,this.exec(r).catch(a=>console.error("ERR combat",a)).then(()=>{this.busy=!1,r.u.atb=0,r.u.cmd=null,this.tickSt(r.u),this.check()})):r.u.cmd=null}this.draw()}check(){if(!this.over){if(this.alive(1).length)this.alive(0).length||(this.over="lose");else{let t=this.foes[0];if(t.id==="baron"&&!t.went){t.went=1,this.phase2(t);return}this.over="win"}if(this.over){this.closeMenu(),this.live=!1;let t=this.over;setTimeout(()=>this.end(t),500)}}}tickSt(t){for(let e of["hate","mur","emb"])t.st[e]&&--t.st[e]<=0&&(delete t.st[e],e==="emb"&&t.a.rig.flash(0,0,0));!t.side&&this.hp(t)>0&&t.a.st!=="guard"&&t.a.set(t.p.hp<t.s.hp*.28?"weak":"ready")}async phase2(t){this.busy=!0,this.live=!1,this.closeMenu(),await we(500),await this.onBaron?.(t.a),Object.assign(t,{id:"baron2",n:Is.baron2.n,f:Is.baron2,s:{...Is.baron2},hp:Is.baron2.hp,atb:20,gone:!1}),t.a.set("idle"),this.S.shake=14,Dt("dark"),this.S.fx.burst(60,()=>({x:t.a.g.position.x,y:1.5,z:t.a.g.position.z,vx:pe(-5,5),vy:pe(-2,5),vz:pe(-3,3),d:1,l:1,s:.8,s1:.1,c:[1,.2,.7]})),t.a.g.scale.setScalar(1.16),this.S.tint(1.12,.82,.98);for(let e of this.heroes)e.p.hp=Math.min(e.s.hp,Math.max(e.p.hp,0)+Math.round(e.s.hp*.45)),e.p.pm=Math.min(e.s.pm,e.p.pm+30),e.atb=40,e.cmd=null,e.a.set("ready");this.say("Les trois Flammes veillent sur l\u2019\xE9quipe"),Dt("heal"),await we(1300),this.say("Baron du Soleil noir"),await we(700),this.busy=!1,this.live=!0}say(t){let e=this.root.querySelector(".annonce");e.innerHTML=`<span class="win">${t}</span>`,clearTimeout(this.sT),this.sT=setTimeout(()=>{e.innerHTML=""},1700)}command(t){if(this.sel=t,this.sub=!1,this.point=null,Dt("move"),window.__auto){this.bot(t);return}let e=this.act;e.hidden=!1,e.innerHTML=`<h3>${t.n}</h3>`;let n=(r,a,o="")=>{let l=ce(`<button class="li">${r}</button>`,e);l.onclick=c=>{c.stopPropagation(),Dt("ok"),a()},o&&(l.disabled=!0)};n("Attaquer",()=>this.target(t,1,r=>this.go(t,{k:"att",t:r}))),n("Pouvoirs",()=>this.list(t,Vi(t.id).map(r=>({t:un[r].n,r:un[r].pm+" PM",d:un[r].d,off:un[r].pm>t.p.pm,f:()=>{let a=un[r];a.t==="one"?this.target(t,1,o=>this.go(t,{k:"sk",s:r,t:o})):a.t==="ally"?this.target(t,0,o=>this.go(t,{k:"sk",s:r,t:o})):this.go(t,{k:"sk",s:r})}}))));let s=Object.keys(Ft.items);n("Objets",()=>this.list(t,s.map(r=>({t:jn[r].n,r:"\xD7"+Ft.items[r],d:jn[r].d,f:()=>jn[r].all?this.go(t,{k:"it",i:r}):this.target(t,0,a=>this.go(t,{k:"it",i:r,t:a}),!!jn[r].rev)}))),s.length?"":1),n("Se d\xE9fendre",()=>this.go(t,{k:"def"})),this.flee&&n("Fuir",()=>this.go(t,{k:"fuir"})),an(e)}list(t,e){this.sub=!0;let n=this.act;n.innerHTML='<div class="desc"></div>';let s=n.querySelector(".desc");e.forEach(r=>{let a=ce(`<button class="li"><span>${r.t}</span><em>${r.r}</em></button>`,n);a.disabled=r.off,a.onpointerenter=()=>{s.textContent=r.d},a.onclick=o=>{o.stopPropagation(),Dt("ok"),r.f()}}),s.textContent=e[0]?.d||"",this.back(t),an(n)}back(t){let e=ce('<button class="li ret">Retour</button>',this.act);e.onclick=n=>{n.stopPropagation(),Dt("no"),this.command(t)}}target(t,e,n,s){this.sub=!0;let r=this.act,a=e?this.alive(1):this.heroes.filter(c=>s?c.p.hp<=0:c.p.hp>0);r.innerHTML=`<h3>${e?"Quelle cible ?":"Pour qui ?"}</h3>`;let o=c=>{this.pickT=null,this.point=null,n(c)};a.forEach(c=>{let u=ce(`<button class="li"><span>${c.n}</span>${e?"":`<em>${c.p.hp}/${c.s.hp}</em>`}</button>`,r);u.onpointerenter=()=>{this.point=c},u.onclick=d=>{d.stopPropagation(),o(c)}}),a.length||ce('<p class="desc">Personne n\u2019en a besoin.</p>',r),this.point=a[0],this.pickT={L:a,ok:o},this.back(t),an(r);let l=Le.list.mv;Le.list.mv=c=>{l(c);let u=[...r.querySelectorAll("button")].findIndex(d=>d.classList.contains("cur"));a[u]&&(this.point=a[u])}}tap(t,e){if(!this.pickT)return;let n=null,s=90;for(let r of this.pickT.L){let a=r.a.g.position.clone();a.y+=r.a.rig.h*.5;let o=this.S.screen(a),l=Math.hypot(o.x-t,o.y-e)/(r.f?.boss?2:1);l<s&&(s=l,n=r)}n&&(Dt("ok"),this.pickT.ok(n))}closeMenu(){this.sel=null,this.sub=!1,this.point=null,this.pickT=null,this.act&&(this.act.hidden=!0),Le.list=null}go(t,e){if(t.cmd=e,this.closeMenu(),e.k==="def"){t.st.def=1,t.a.set("guard"),t.atb=0,t.cmd=null,t.p.pm=Math.min(t.s.pm,t.p.pm+3);return}this.q.push({u:t,...e})}bot(t){let e=this.alive(0),n=this.alive(1),s=e.find(l=>l.p.hp<l.s.hp*.45),r=this.heroes.find(l=>l.p.hp<=0),a=l=>Vi(t.id).includes(l)&&t.p.pm>=un[l].pm,o;n.some(l=>l.st.charge)?o={k:"def"}:r&&Ft.items.sels?o={k:"it",i:"sels",t:r}:s&&a("souffle")?o={k:"sk",s:"souffle",t:s}:s&&Ft.items.cafe?o={k:"it",i:"cafe",t:s}:s&&Ft.items.croissant?o={k:"it",i:"croissant",t:s}:t.id==="moufle"&&a("foudre")&&this.boss?o={k:"sk",s:"foudre",t:n[0]}:t.id==="tison"&&n.length>1&&a("cendres")?o={k:"sk",s:"cendres"}:t.id==="tison"&&a("braise")&&n[0].s.weak==="feu"?o={k:"sk",s:"braise",t:n[0]}:t.id==="tison"&&a("givre")?o={k:"sk",s:"givre",t:n[0]}:s&&Ft.items.festin?o={k:"it",i:"festin"}:t.id==="aurele"&&a("etincelle")&&n[0].s.weak==="feu"?o={k:"sk",s:"etincelle",t:n[0]}:o={k:"att",t:n[0]},window.__log?.(`${t.n} ${o.s||o.i||o.k}`),this.sel=t,setTimeout(()=>this.live&&this.go(t,o),10)}think(t){let e=this.alive(0);if(!e.length)return;if(t.st.charge){t.cmd={k:"e",e:"eclipse"},delete t.st.charge,this.q.push({u:t,...t.cmd});return}let n=t.f.ai,s=n.reduce((o,l)=>o+l[1],0),r=me()*s,a="att";for(let[o,l]of n)if(r-=l,r<0){a=o;break}a==="eclipse"&&t.lastE==="eclipse"&&(a="att"),t.lastE=a,t.cmd={k:"e",e:a==="eclipse"?"charge":a,t:Tc(e)},this.q.push({u:t,...t.cmd})}async move(t,e,n,s="run"){let r=t.a.g.position,a=r.clone(),o=performance.now(),l=window.__fast?40:n;s&&t.a.set(s),this.face(t,e),await new Promise(c=>{let u=()=>{let d=Math.min(1,(performance.now()-o)/l);r.lerpVectors(a,e,d*d*(3-2*d)),d<1?requestAnimationFrame(u):c()};u()})}play(t,e,n){return t.a.play(e,window.__fast?n/8:n)}hurt(t,e,n={}){e=Math.max(1,Math.round(e)),t.side?t.hp=Math.max(0,t.hp-e):(t.p.hp=Math.max(0,t.p.hp-e),t.st.emb||(t.p.emb=Math.min(100,t.p.emb+e/t.s.hp*105))),this.num(t,e,n.crit?"crit":n.weak?"fort":""),t.a.rig.flash(.22,.1,.07),setTimeout(()=>t.a.rig.flash(0,0,0),110);let s=t.a.g.position;if(this.hp(t)<=0)if(t.side)if(t.id==="baron"||t.id==="baron2")t.gone=!0,t.a.set("weak");else{Dt("die"),t.gone=!0,t.a.play("ko",.8);let r=performance.now(),a=t.f.boss?2200:800,o=()=>{let l=(performance.now()-r)/a;t.a.rig.dissolve=Math.min(1,l),me()<.7&&this.S.fx.smoke(s.x+pe(-.4,.4),s.y+pe(.1,t.a.rig.h*.7),s.z,t.f.boss?1.6:.9),me()<.6&&this.S.fx.emit({x:s.x+pe(-.4,.4),y:s.y+pe(.1,t.a.rig.h*.7),z:s.z,vy:1.4,l:1,s:.2,s1:.05,c:[1,.75,.3]}),l<1?requestAnimationFrame(o):t.a.g.visible=!1};o()}else t.a.play("ko",.8),Dt("die"),delete t.st.emb,t.a.rig.flash(0,0,0),t.atb=0;else t.a.st==="guard"||this.play(t,"hit",.42).then(()=>{this.hp(t)>0&&t.a.st==="hit"&&t.a.set(t.side?"idle":t.p.hp<t.s.hp*.28?"weak":"ready")});!t.side&&t.p.emb>=100&&!t.st.emb&&t.p.hp>0&&(t.p.emb=0,t.st.emb=4,Dt("trans"),this.say(`${t.n} s\u2019embrase !`),this.S.fx.circle(s.x,s.y,s.z,[1,.6,.15],1.3,1.2),this.S.fx.burst(40,()=>({x:s.x,y:s.y+.8,z:s.z,vx:pe(-3,3),vy:pe(0,5),vz:pe(-3,3),d:2,l:.9,s:.35,s1:.03,c:[1,.6,.15]})))}num(t,e,n=""){let s=t.a.g.position.clone();s.y+=t.a.rig.h*t.a.g.scale.y*.62;let r=this.S.screen(s),a=ce(`<div class="num ${n}" style="left:${r.x+pe(-14,14)}px;top:${r.y}px">${String(e).split("").map((o,l)=>`<i style="animation-delay:${l*35}ms">${o}</i>`).join("")}</div>`,this.root);n==="fort"&&ce("<small>Faiblesse</small>",a),setTimeout(()=>a.remove(),1100)}dmg(t,e,n,s,r){let a=s?t.s.mag*1.12:t.s.atk,o=!s&&me()<.09,l=(a*2.35+(t.side?0:t.lv*1.6))*n*pe(.92,1.08)-e.s.def*(s?.8:1.35),c=r&&e.s.weak===r;return c&&(l*=1.6),o&&(l*=1.7),t.st.emb&&(l*=1.5),e.st.mur&&(l*=.62),e.a.st==="guard"&&(l*=.42),[Math.max(2,l),{crit:o,weak:c}]}async exec(t){let{u:e}=t,n=this.S,s=n.fx,r=f=>f.a.g.position;e.st.def=0,e.side||e.a.set("ready");let a=f=>f&&this.hp(f)>0?f:Tc(this.alive(e.side?0:1));if(t.k==="fuir"){if(this.say("Tentative de fuite\u2026"),this.heroes.forEach(f=>{f.p.hp>0&&(f.a.g.rotation.y+=Math.PI,f.a.set("run"))}),await we(900),me()<.75){this.over="flee",this.live=!1,setTimeout(()=>this.end("flee"),50);return}this.heroes.forEach(f=>{f.p.hp>0&&(this.face(f),f.a.set("ready"))}),this.say("Impossible de fuir !");return}if(t.k==="e"&&t.e==="charge"){this.say("Le Baron aspire toute la lumi\xE8re\u2026"),e.st.charge=1,n.darkT=.42,Dt("dark"),await this.play(e,"cast",1.5),e.a.set("idle");return}if(t.k==="att"||t.k==="e"&&!Ha[t.e].fx||t.k==="sk"&&t.s==="tourbillon"){let f=a(t.t);if(!f)return;let m=t.k==="e"?Ha[t.e]:t.s?un[t.s]:{p:1};t.s&&(e.p.pm-=m.pm),m.n&&this.say(m.n),this.cam(f,1.28);let x=r(f).clone().sub(e.home).normalize(),g=.75+(f.f?.boss?.65:.15)+(e.f?.boss?.75:.1),p=r(f).clone().addScaledVector(x,-g);await this.move(e,p,e.f?.boss?560:380),this.face(e,r(f));let b=t.s==="tourbillon"||e.st.emb&&!e.side?2:1;for(let y=0;y<b&&!(this.hp(f)<=0);y++){let _=this.play(e,"attack",e.f?.boss?.85:.58);Dt("swing"),await we(e.f?.boss?380:250);let[I,A]=this.dmg(e,f,m.p*(t.s?.62:1),0,null),R=r(f),L=R.y+f.a.rig.h*.5;s.slash(R.x,L,R.z,y?2.4:.4,e.side?[1,.4,.5]:e.id==="moufle"?[.6,.85,1]:[1,.85,.5],n.cam),s.impact(R.x,L,R.z,A.crit||m.p>1.4),Dt(A.crit?"crit":"hit"),n.shake=A.crit||m.p>1.4?16:7,this.hurt(f,I,A),await _}t.s==="tourbillon"&&(e.p.emb=Math.min(100,e.p.emb+14)),await this.move(e,e.home,360),this.face(e),e.a.set(e.side?"idle":"ready"),this.home();return}if(t.k==="it"){let f=jn[t.i];fr(t.i,-1),this.say(f.n),this.play(e,"cast",.9).then(()=>this.hp(e)>0&&e.a.set("ready")),await we(420);for(let m of f.all?this.alive(0):[t.t])this.cure(m,f);Dt("heal"),await we(750);return}let o=t.k==="e"?Ha[t.e]:un[t.s],l={feu:[1,.45,.1],vent:[.5,1,.75],foudre:[.6,.8,1],pierre:[.9,.7,.45],dark:[.75,.2,.7],froid:[.25,1,.85],ombre:[.6,.25,1],eclipse:[1,.3,.75]}[o.el||o.fx]||[.6,1,.6];e.side||(e.p.pm-=o.pm),this.say(o.n),this.cam(e,1.3);let c=r(e);if(s.circle(c.x,c.y,c.z,l,e.f?.boss?2:1.15,1.2),this.play(e,"cast",1.15).then(()=>this.hp(e)>0&&e.a.set(e.side?"idle":"ready")),s.burst(22,f=>{let m=f*.6;return{t:-f*.018,x:c.x+Math.cos(m)*.7,y:c.y+.1,z:c.z+Math.sin(m)*.7,vy:2.2,l:.7,s:.2,s1:.02,c:l}}),Dt("buff"),await we(620),o.heal||o.buff){this.home();let f=o.t==="ally"?[t.t]:this.alive(0);for(let m of f)if(o.heal)this.cure(m,{hp:e.s.mag*o.heal*(e.st.emb?1.4:1)*pe(.95,1.05)+18});else{m.st[o.buff]=4;let x=r(m);if(s.circle(x.x,x.y,x.z,o.buff==="mur"?[.8,.7,.5]:[.5,.8,1],1,1),o.buff==="mur")for(let g=0;g<6;g++){let p=g*1.047,b=new Zt(new tr(.14),new _n({color:"#8d97a6",roughness:.9}));s.mesh3(b,1,(y,_)=>{y.position.set(x.x+Math.cos(p+_*4)*.75,x.y+.3+_*1.1,x.z+Math.sin(p+_*4)*.75),y.rotation.set(_*5,_*4,0),y.scale.setScalar(Math.sin(_*3.14))})}}Dt(o.heal?"heal":"buff"),await we(800);return}let d=o.t==="all"?this.alive(e.side?0:1):[a(t.t)].filter(Boolean);if(!d.length)return;o.t==="all"?this.home():this.cam(d[0],1.32),await we(140);let h=o.el||o.fx;h==="eclipse"&&(n.darkT=.12,Dt("dark"),await we(700),n.darkT=1,n.shake=34,Dt("crit"),await this.flashScreen("#ffd9f2"));for(let f of d){let m=r(f),x=f.a.rig.h*f.a.g.scale.y;this.spell(h,m,x)}await we(h==="foudre"?120:h==="eclipse"?60:480),n.shake=o.t==="all"?16:10;for(let f of d){let[m,x]=this.dmg(e,f,o.p,o.mag,o.el);this.hurt(f,m,x),o.pm&&e.side&&!f.side&&(f.p.pm=Math.max(0,f.p.pm-o.pm))}Dt("hit"),await we(650),this.home(),await we(150)}async flashScreen(t){let e=ce(`<div style="position:fixed;inset:0;background:${t};z-index:30;pointer-events:none;transition:opacity .6s"></div>`,document.body);await we(60),e.style.opacity=0,setTimeout(()=>e.remove(),700)}cure(t,e){let n=t.a.g.position,s=this.S.fx;if(e.rev){if(t.p.hp>0)return;t.p.hp=Math.round(t.s.hp*e.rev),t.a.set("ready"),t.atb=0,this.num(t,t.p.hp,"soin")}if(!(t.p.hp<=0)){if(e.hp){let r=Math.round(Math.min(e.hp,t.s.hp-t.p.hp));t.p.hp+=r,this.num(t,r,"soin")}if(e.pm){let r=Math.min(e.pm,t.s.pm-t.p.pm);t.p.pm+=r,this.num(t,r,"pmn")}t.a.st==="weak"&&t.p.hp>t.s.hp*.28&&t.a.set("ready"),s.burst(30,r=>{let a=r*.9;return{t:-r*.02,x:n.x+Math.cos(a)*.5,y:n.y+.05,z:n.z+Math.sin(a)*.5,vy:1.7,l:.9,s:.24,s1:.04,k:r%3?0:2,c:e.pm?[.4,.6,1]:[.45,1,.55]}})}}spell(t,e,n){let s=this.S.fx,r=e.x,a=e.y,o=e.z;if(t==="feu")Dt("fire"),s.burst(110,l=>{let c=l*.35,u=.75*(1-l/150);return{t:-l*.006,x:r+Math.cos(c)*u,y:a+l%20*.015,z:o+Math.sin(c)*u,vx:-Math.cos(c)*.5,vy:2+me()*2.6,vz:-Math.sin(c)*.5,l:.5+me()*.35,s:.62,s1:.06,c:me()<.3?[1,.8,.3]:[1,.34,.05],a:.6}}),s.emit({x:r,y:a+n*.5,z:o,t:-.3,s:4,s1:1.5,l:.5,c:[1,.4,.1],a:.7});else if(t==="foudre")Dt("bolt"),s.bolt(r,a,o),setTimeout(()=>s.bolt(r+.2,a,o),160),this.flashScreen("rgba(190,215,255,.55)");else if(t==="vent")Dt("wind"),s.burst(120,l=>{let c=l*.42,u=.25+l%40/40*.95;return{t:-l*.006,x:r+Math.cos(c)*u,y:a+l%40/40*2,z:o+Math.sin(c)*u,vx:-Math.sin(c)*4.5,vz:Math.cos(c)*4.5,vy:1.2,d:1,l:.45,s:.3,s1:.05,c:l%4?[.5,1,.8]:[1,1,1],a:.7}}),s.burst(14,l=>({t:-l*.04,x:r+pe(-1,1),y:a+pe(.2,1.6),z:o,vx:3,vy:1,w:3,l:.8,s:.28,k:4,c:[.85,.4,.12]}));else if(t==="pierre"){Dt("rock");for(let l=0;l<12;l++){let c=new Zt(new tr(pe(.14,.36)),new _n({color:Tc(["#b9ab92","#8d8375","#a2978a"]),roughness:1})),u=pe(-.8,.8),d=pe(-.5,.5),h=me()*.35;s.mesh3(c,.95,(f,m)=>{let x=Math.max(0,(m-h)/(1-h));f.visible=m>h,f.position.set(r+u,a+5*(1-Math.min(1,x*1.7))**1.5+.1,o+d),f.rotation.set(m*6,m*5,0),f.scale.setScalar(x>.8?(1-x)*5:1)})}setTimeout(()=>s.burst(26,()=>({x:r+pe(-.8,.8),y:a+.1,z:o+pe(-.5,.5),vx:pe(-1.5,1.5),vy:pe(.5,2),l:.9,s:.5,s1:1.2,k:1,c:[.45,.38,.3],a:.45})),420)}else if(t==="froid")Dt("wind"),s.burst(70,l=>{let c=l*.7;return{t:-l*.006,x:r+Math.cos(c)*.6,y:a+me()*n,z:o+Math.sin(c)*.6,vy:.6,l:.8,s:.32,s1:.05,k:l%3?0:2,c:[.2,1,.85]}}),s.circle(r,a,o,[.2,1,.85],1.2,.8);else if(t==="ombre"){Dt("dark");let l=new Zt(new vs(.7,24,18),new Ye({color:"#05020a"}));l.position.set(r,a+n*.55,o),s.mesh3(l,1,(c,u)=>c.scale.setScalar(u<.7?u*1.7:Math.max(.01,(1-u)*4))),s.burst(140,c=>{let u=c*.37,d=1.9-c%30*.02;return{t:-c*.004,x:r+Math.cos(u)*d,y:a+n*.55+Math.sin(u*1.7)*1.2,z:o+Math.sin(u)*d*.6,vx:-Math.cos(u)*3.4,vy:-Math.sin(u*1.7)*2.2,vz:-Math.sin(u)*2,l:.55,s:.4,s1:.05,k:c%5?0:2,c:c%3?[.5,.15,1]:[1,.6,.95]}}),setTimeout(()=>this.S.fx.impact(r,a+n*.55,o,1),520)}else Dt("dark"),s.burst(60,l=>{let c=l*.5;return{t:-l*.006,x:r+Math.cos(c)*1.3,y:a+me()*n*1.1,z:o+Math.sin(c)*1.3,vx:-Math.cos(c)*2.4,vz:-Math.sin(c)*2.4,l:.6,s:.5,s1:.1,c:[.65,.12,.6]}}),s.burst(18,()=>({x:r+pe(-.4,.4),y:a+me()*n,z:o,vy:.6,l:1,s:.5,s1:1.3,k:1,c:[.05,.02,.07],a:.6}))}async victory(){let t=this.foes,e=t.reduce((l,c)=>l+c.f.xp,0),n=t.reduce((l,c)=>l+c.f.so,0),s=t.filter(l=>l.f.dr&&me()<l.f.dr[1]).map(l=>l.f.dr[0]);if(!e)return;Ru("win"),this.heroes.forEach(l=>{l.p.hp>0&&(l.a.set("win"),l.a.g.rotation.y=.25)});let r=this.gp(10.6,1.9);r.y=1,this.S.ease=2,this.S.look(r,1.7),await we(1300),Ft.so+=n,s.forEach(l=>fr(l));let a=[];for(let l of this.heroes){let c=l.p;if(!(c.hp<=0))for(c.xp+=e;c.xp>=Ds(c.lv);){c.xp-=Ds(c.lv);let u=Vi(l.id).length;c.lv++;let d=pi(l.id);c.hp=Math.min(d.hp,c.hp+40),c.pm=Math.min(d.pm,c.pm+10);let h=Vi(l.id);a.push(`<b>${l.n}</b> passe au niveau ${c.lv}${h.length>u?` et apprend <b>${un[h[h.length-1]].n}</b>`:""}`)}}let o=ce(`<div class="win bilan"><h3>Victoire</h3><p>${e} points d\u2019exp\xE9rience<br>${n} sous${s.map(l=>`<br>${jn[l].n}`).join("")}</p>${a.map(l=>`<p class="up">${l}</p>`).join("")}<button class="li cur">Continuer</button></div>`,Jt("#ui"));a.length&&Dt("trans"),await new Promise(l=>{let c=()=>{o.remove(),Le.list=null,Dt("ok"),l()};o.querySelector("button").onclick=u=>{u.stopPropagation(),c()},Le.list={mv(){},ok:c},window.__auto&&setTimeout(c,40)})}};var ge=Math.PI,Qt=Math.random;function Iu(i){let{S:t,F:e}=i,n=e.hero,s=[4.6,8.4,-1.5],r=(M,v=.8)=>new _n({color:M,roughness:v}),a=()=>e.upd.push(M=>{let v=Ft.scene==="galerie";t.m.lamps.forEach(T=>{let O=+T.g[1];if(!t.hasL||t.lampW[O]<.2)return;let D=Se(...T.p);if(v)for(let z=0;z<2;z++)Qt()<M*60&&t.fx.flame(D.x+(Qt()-.5)*.4,D.y-.45,D.z+(Qt()-.5)*.4,1.15);else Qt()<M*3&&t.fx.emit({x:D.x+(Qt()-.5)*.9,y:D.y-Qt()*.3,z:D.z+.2,vy:.25,vx:(Qt()-.5)*.3,w:.5,l:2,s:.09,s1:.02,c:[1,.8,.4]})})});function o(){let M=new ke,v=r("#7a4d2c",.7),T=new _n({color:"#e9dcc0",roughness:.9,side:qe}),O=(W,Q,G,nt,ut,gt,Ot)=>{let jt=new Zt(new Li(W,Q,G),Ot);return jt.position.set(nt,ut,gt),jt};for(let W=0;W<4;W++){let Q=new ke;Q.rotation.z=W*ge/2+.5,Q.add(O(.12,3.5,.1,0,1.75,0,v),O(.05,2.7,.05,.62,2,0,v));for(let nt=0;nt<9;nt++)Q.add(O(.64,.05,.05,.31,.7+nt*.33,0,v));let G=new Zt(new Dn(.56,2.62),T);G.position.set(.33,2.02,-.035),Q.add(G),M.add(Q)}M.add(new Zt(new vs(.2,16,12),v));let[D,z,q]=t.m.pts.moulin;M.position.copy(Se(D,z-.1,q)),t.props.add(M),e.upd.push(W=>{M.rotation.z-=.6*W})}let l=(M,v=3,T=.1)=>O=>{if(Qt()<O*v){let D=n.g.position;t.fx.emit({x:D.x+(Qt()-.5)*15,y:D.y+Qt()*3.5,z:D.z+(Qt()-.6)*9,vy:.14,vx:(Qt()-.5)*.3,w:.8,l:5,s:T,c:M,a:.7})}},c=M=>v=>{if(Qt()<v*2.2){let T=n.g.position;t.fx.emit({x:T.x+(Qt()-.5)*16,y:T.y+4+Qt()*3,z:T.z+(Qt()-.6)*9,vx:.5+Qt()*.6,vy:-.75,w:2.4,l:6,s:.17,k:4,c:Qt()<.5?[.8,.35,.1]:[.75,.5,.15],a:1})}M?.(v)};async function u(){let M=e.npcs.barque,[v,T,O]=s;n.g.visible=!0,n.set("stand");let D=0,z=!0;for(e.upd.push(nt=>{if(!z)return;D=Math.min(1,D+nt/(window.__fast?.4:7));let ut=1-(1-D)**2,gt=7.4+(v-7.4)*ut,Ot=21+(T-21)*ut,jt=-2.1+(O+2.1)*Math.max(0,(D-.45)/.55)**1.5;M.g.position.copy(Se(gt,Ot,jt)),n.g.position.copy(Se(gt+.05,Ot-.05,jt+.17+M.off[1])),n.g.rotation.y=-.25,M.g.rotation.y=-2.2+2.32*ut*ut,t.focus.copy(n.g.position);let Y=n.g.position.clone();Y.y+=1,t.look(Y,innerWidth>innerHeight*.8?1.45:1.1),D<.95&&Qt()<nt*20&&t.fx.emit({x:gt+(Qt()-.5),y:-2,z:-Ot-1.2,vz:-.6,vx:(Qt()-.5)*.4,vy:.15,l:1.2,s:.2,s1:.5,k:1,c:[.6,.7,.9],a:.25})});D<1;)await we(60);await we(400),z=!1,t.ease=3;let q=n.g.position.clone(),W=Se(4.3,4.5,0),Q=performance.now(),G=window.__fast?60:750;n.set("run"),e.face(n,W),Dt("swing"),await new Promise(nt=>{let ut=()=>{let gt=Math.min(1,(performance.now()-Q)/G);n.g.position.lerpVectors(q,W,gt),n.g.position.y+=Math.sin(gt*ge)*1.1,gt<1?requestAnimationFrame(ut):nt()};ut()}),Dt("pas"),n.set("idle"),e.place(4.3,4.5,0,0),t.ease=4,Ft.f.arr=1,Ft.at=[...e.pos],wc()}async function d(){await je(!0),Jt("#hud").hidden=!0,n.g.visible=!1,await t.plate("pano"),t.lamps([1],!0),t.ease=.5;let M=new Fn(vc());M.g.scale.setScalar(1.25),t.S.add(M.g);let v=0,T=window.__fast?1:24;for(e.clear(),e.upd=[O=>{v+=O,M.update(O);let D=Math.min(1,v/T),z=D*D*(3-2*D);M.g.position.copy(Se(-16+z*30,2+Math.sin(z*ge)*16+z*6,13+Math.sin(z*ge)*9+Math.sin(v*.8)*.25)),M.g.rotation.y=v*.12;let q=M.rig.flame.getWorldPosition(new P);Qt()<O*50&&t.fx.flame(q.x,q.y,q.z,1.1),t.look(M.g.position.clone(),innerWidth>innerHeight?1.3:1.05)}],t.view={x:300,y:600,z:1.3},await je(!1,900),Sc("Paris vu du ciel","Promenade en ballon");v<T;)await we(100);await je(!0,900),t.S.remove(M.g),n.g.visible=!0,t.ease=4,await R("parvis",[4.4,-4.6],.6)}let h=(M,v)=>e.upd.push(T=>{if(Qt()<T*7){let O=Se(M+(Qt()-.5)*1.6,v+(Qt()-.5)*1.2,.1);t.fx.emit({x:O.x,y:O.y,z:O.z,vy:.7+Qt()*.5,l:1.6,s:.16,s1:.03,k:Qt()<.3?2:0,c:[1,.85,.45],a:.9})}}),f=(M,v,T,O,D=M,z=v)=>{e.exits.push({x:M,y:v,r:T,fn:()=>R(...O)}),h(D,z)},m=(M,v,T=[-6.4,-3.2,0,3.2,5])=>{for(let O of T)e.exits.push({x:M*10.8,y:O,r:1.9,fn:()=>R(...v)});h(M*9.5,(T[0]+T[T.length-1])/2-1),h(M*9.5,(T[0]+T[T.length-1])/2+1.5)},x=[-8.2,-1],g=[8.2,-1],p=M=>f(0,-9.2,1.9,M,0,-8),b=(M,v,T=5.8)=>f(M*T,-8.7,1.35,v,M*(T-.3),-7.9),y=l([.7,.7,1],2),_=c(l([1,.6,.35],1.5)),I=(M,v,T,O,D,z)=>e.npc("m_"+M,v,T,O,{ry:D,talk:q=>Cu(M,z,{actor:q,mood:"smile"})}),A={quais:{t:["Les quais de Seine","Les bouquinistes"],start:[0,-6.6],ry:ge,set(){a(),e.amb=c(y),e.npc("barque","barque",s[0],s[1],{z:s[2],solid:0,noblob:1,ry:.12});let[M,v]=t.m.exits.cata;e.thing(M,v,1.9,"Entrer",async()=>{Dt("door"),await R("cata")}),f(-.2,-9,1.7,["rivoli",x,ge/2],-.2,-8),b(1,["pont",[-8.2,0],ge/2],5.5)}},rivoli:{t:["Rue de Rivoli","Sous les arcades du Louvre"],start:x,ry:ge/2,set(){a(),e.amb=y,m(-1,["quais",[-.3,-6.6],0]),m(1,["arc",[0,-6.4],0]),f(0,11.4,1.4,["louvre",[0,-6.4],0],0,9.6)}},louvre:{t:["Le Louvre","La cour et sa pyramide"],start:[0,-6.4],ry:0,set(){a(),e.amb=l([1,.8,.5],3),p(["rivoli",[0,8.2],ge]),b(1,["avenue",x,ge/2])}},avenue:{t:["Avenue de l\u2019Op\xE9ra","Caf\xE9s et boutiques"],start:x,ry:ge/2,set(){a(),e.amb=y,m(-1,["louvre",[4.6,-6.2],0]),m(1,["lepic",x,ge/2]);let[M]=t.m.pts.fond;f(M,11.9,1.4,["opera",[0,-6.4],0],M,10)}},opera:{t:["L\u2019Op\xE9ra","La place et le grand perron"],start:[0,-6.4],ry:0,set(){a(),e.amb=c(y);let[M,v]=t.m.pts.porte;e.thing(M,v,1.4,"Entrer",async()=>{Dt("door"),await R("opint")}),p(["avenue",[3.1,8.6],ge])}},opint:{t:["L\u2019Op\xE9ra","Le grand escalier"],start:[0,-6.4],ry:0,set(){e.amb=l([1,.8,.4],4,.08),e.upd.push(M=>t.m.lamps.forEach(v=>{let T=Se(...v.p);Qt()<M*30&&t.fx.flame(T.x+(Qt()-.5)*.5,T.y-.1,T.z+(Qt()-.5)*.5,.3)})),e.thing(0,-7.8,1.4,"Sortir",async()=>{Dt("door"),await R("opera",[0,7.4],ge)})}},arc:{t:["L\u2019Arc de Triomphe","En haut des Champs-\xC9lys\xE9es"],start:[0,-6.4],ry:0,set(){a(),e.amb=c(y),e.upd.push(M=>{for(let v=0;v<2;v++)Qt()<M*50&&t.fx.flame((Qt()-.5)*.5,.7,-19.7+(Qt()-.5)*.5,1.5)}),p(["rivoli",g,-ge/2]),b(-1,["champ",[0,-6.4],0])}},champ:{t:["Le Champ-de-Mars","Au pied de la tour Eiffel"],start:[0,-6.4],ry:0,set(){a(),e.amb=c(y);let[M,v]=t.m.pts.tour;e.thing(M,v,1.6,"Monter",()=>R("tour")),p(["arc",[-4.4,-6],0])}},tour:{t:["La tour Eiffel","Le sommet"],start:[0,-4.4],ry:ge,set(){a(),e.amb=l([1,.4,.9],8,.12);for(let M of[-4.5,4.5])e.thing(M,-7.2,1.3,"Redescendre",()=>R("champ",[0,6.6],ge))}},lepic:{t:["La rue qui monte","Vers la Butte Montmartre"],start:x,ry:ge/2,set(){a(),e.amb=_,m(-1,["avenue",g,-ge/2]),m(1,["tertre",[-4.6,-6],0]);let[M]=t.m.pts.fond;f(M,7.2,1.35,["butte",[.3,-7.4],0],M,6.2)}},butte:{t:["La Butte Montmartre","La place du Moulin"],start:[.3,-7.4],ry:0,set(){o(),a(),e.amb=_;let[M,v]=t.m.pts.porte;e.thing(M,v,1.35,"Entrer",async()=>{Dt("door"),await R("atelier")}),f(.3,-9.3,1.9,["lepic",[-3.5,4.4],ge],.3,-8.2),e.thing(0,17,1.5,"Monter",()=>R("tertre",[4.6,-6],0)),h(0,16.4)}},atelier:{t:["Horlogerie Cadence","Quarante-deux pendules, aucune \xE0 l\u2019heure"],start:[-4.2,-1],ry:1.2,set(){e.amb=M=>{let v=Se(...t.m.lamps[0].p);Qt()<M*45&&t.fx.flame(v.x+(Qt()-.5)*.7,v.y-.4,v.z-.25,.75),l([1,.75,.4],2,.07)(M)},e.thing(-5,-1.4,1.5,"Sortir",async()=>{Dt("door"),await R("butte",[4.9,-.4],.4)})}},tertre:{t:["La place du Tertre","Caf\xE9s, parasols et chevalets"],start:[-4.6,-6],ry:0,set(){a(),e.amb=_,b(-1,["lepic",g,-ge/2],5.6),b(1,["butte",[0,15.4],ge],5.6),f(0,11.9,1.4,["sacre",[0,-6.4],0],0,10)}},sacre:{t:["Le Sacr\xE9-C\u0153ur","Le parvis"],start:[0,-6.4],ry:0,set(){a(),e.amb=_,p(["tertre",[0,8.6],ge])}},pont:{t:["Le pont","Entre les quais et l\u2019\xEEle de la Cit\xE9"],start:[-8.2,0],ry:ge/2,set(){a(),e.amb=y,m(-1,["quais",[4.4,-6.2],0],[-2,0,2]),m(1,["parvis",[0,-6.4],0],[-2,0,2])}},parvis:{t:["Notre-Dame","Le parvis et son march\xE9"],start:[0,-6.4],ry:0,set(){a(),e.amb=c(y),p(["pont",[8.2,0],-ge/2]);let[M,v]=t.m.pts.porte;e.thing(M,v-.4,1.5,"Monter aux tours",async()=>{Dt("door"),await R("galerie")});let[T,O]=t.m.pts.ballon;e.thing(T-.9,O-1.2,1.6,"Promenade en ballon",d);let D=[["Rosalie","cadence",-5.6,3.4,.5,"Des violettes de d\xE9cembre, mon grand. Elles sentent la neige."],["Anatole","libraire",-6.4,-1.6,1.1,"Feuillette, feuillette. Les livres n\u2019ont pas peur des doigts."],["Gaspard","serveur",5.2,4.6,-.45,"Pommes du Limousin, poires de Touraine. Go\xFBte-moi \xE7a."],["P\xE8re Goujon","pecheur",-2,6.6,.1,"Marrons chauds ! \xC7a r\xE9chauffe les mains et le moral."]];for(let[z,q,W,Q,G,nt]of D)I(z,q,W-.95*Math.sin(G),Q+.95*Math.cos(G),-G,nt)}},galerie:{t:["Notre-Dame","Galerie des Chim\xE8res"],start:[-5.4,-2.6],ry:1.3,set(){a(),e.amb=l([.8,.7,1],3),e.thing(-6.6,-2.6,1.3,"Redescendre",()=>R("parvis",[0,7.2],ge))}},cata:{t:["Les catacombes","L\u2019Empire des Ombres"],start:[-6.2,.4],ry:1.2,set(){a(),e.amb=l([.3,1,.85],7,.12),e.thing(-7.2,.6,1.2,"Remonter",()=>R("quais",[5.4,-1.2],-.8))}}};async function R(M,v,T){await je(!0,380),Jt("#hud").hidden=!1,Jt("#but").hidden=!0,e.clear(),e.enc=null;let O=A[M]||A.quais;A[M]||(M="quais",v=null),Ft.scene=M,await t.plate(M),t.m.block=t.m.block.filter(q=>!q.id),t.lamps([1,1,1],!0),n.arm=!1,n.g.visible=!0,n.set("idle"),e.z=M==="atelier"?1.12:M==="tour"?1.02:1.3;let D=v||O.start;e.h=0,O.set();let z=M==="quais"&&!Ft.f.arr;z&&e.npcs.barque.g.position.copy(Se(7.4,21,-2.1)),e.place(D[0],D[1],e.height(D[0],D[1],D[1]>6?3:0),M==="atelier"?1.2:Math.atan2(-D[0],D[1]-1)),t.view.z=e.z*1.12;for(let q of e.exits)q.in=Math.hypot(D[0]-q.x,D[1]-q.y)<q.r;Ft.at=[D[0],D[1]],wc(),Jt("#bA").textContent="Agir",z&&(n.g.visible=!1),await je(!1,420),Sc(...O.t),z&&(e.lock++,u().catch(q=>console.error("ERR arrivee",q)).finally(()=>{e.lock--}))}return{go:R,intro:()=>R("quais",[4.3,4.5],ge),Z:A}}var Ue=new Ua(Jt("#jeu"));Le.stage=Ue;var ee=new Va(Ue),mi=new Ga(Ue),mr={S:Ue,F:ee,battle:mi},P1=JSON.stringify(Ft),qa=Iu(mr);mr.story=qa;mi.game=mr;window.__g={G:Ft,S:Ue,F:ee,battle:mi,story:qa,game:mr};var Ac=0,Rc=0,Wa=0;function Uu(i){requestAnimationFrame(Uu);let t=Math.min(.05,(i-Ac)/1e3||.016),e=i-Ac;if(Ac=i,L1(i),!window.__pause){try{mi.tick?mi.tick(t*(window.__fast?2:1)):Ue.m&&ee.update(t),Ue.frame(t)}catch(n){console.error("ERR boucle",n)}Ue.m&&!Jt("#ui .titre")&&(Ft.time+=t),e<200&&(Wa=Wa*.97+e*.03,Wa>27&&++Rc>120&&(Ue.dpr||2)>1?(Ue.dpr=Math.max(1,(Ue.dpr||Math.min(2,devicePixelRatio))-.25),Ue.resize(),Rc=0):Wa<=27&&(Rc=0))}}var pr={},Du=0,Xa=!1;function L1(i){let t=null;try{for(let c of navigator.getGamepads?.()||[])if(c&&c.connected){t=c;break}}catch{}if(!t){Xa&&(Xa=!1,ee.input.x=ee.input.y=0);return}let e=c=>!!t.buttons[c]?.pressed,n=c=>Math.abs(c)<.25?0:c,s=c=>{let u=e(c),d=pr[c];return pr[c]=u,u&&!d},r=n(t.axes[0]||0)+(e(15)?1:0)-(e(14)?1:0),a=-n(t.axes[1]||0)+(e(12)?1:0)-(e(13)?1:0),o=Math.hypot(r,a);if(o>1&&(r/=o,a/=o),s(0)&&(Hi(),Ps()||(Le.list?Le.list.ok():ee.act())),s(1)&&Jt("#ui .ret")?.click(),s(9)){let c=Jt("#ui .ret");c?c.click():Lc()}let l=Le.list?a>.5||r<-.5?-1:a<-.5||r>.5?1:0:0;l&&(l!==pr.d||i>Du)&&(Le.list.mv(l),Du=i+(l!==pr.d?380:150)),pr.d=l,Qn===null&&(o>0||Xa)&&(ee.input.x=Le.list?0:r,ee.input.y=Le.list?0:a),Xa=o>0}addEventListener("gamepadconnected",()=>Ls("<b>Manette connect\xE9e</b><br>Stick ou croix pour bouger, A pour agir, B pour revenir, Start pour le menu",4200));requestAnimationFrame(Uu);addEventListener("resize",()=>Ue.resize());document.addEventListener("visibilitychange",()=>Au(document.hidden));var dn={},Ya=Jt("#joy"),Nu=Jt("#joy i"),Qn=null,Cc=0,Pc=0;var Fu=()=>{if(Qn!==null)return;let i=(dn.ArrowRight||dn.KeyD?1:0)-(dn.ArrowLeft||dn.KeyA?1:0),t=(dn.ArrowUp||dn.KeyW?1:0)-(dn.ArrowDown||dn.KeyS?1:0),e=Math.hypot(i,t)||1,n=dn.ShiftLeft?.5:1;ee.input.x=Le.list?0:i/e*n,ee.input.y=Le.list?0:t/e*n};addEventListener("keydown",i=>{if(i.repeat&&!/Arrow/.test(i.code))return;dn[i.code]=1;let t=Le.list;if(/Arrow|Space/.test(i.code)&&i.preventDefault(),/Enter|Space|KeyE/.test(i.code)){if(Hi(),i.preventDefault(),Ps())return;if(t)return t.ok();ee.act()}else if(t&&/ArrowUp|ArrowLeft|KeyW/.test(i.code))t.mv(-1);else if(t&&/ArrowDown|ArrowRight|KeyS/.test(i.code))t.mv(1);else if(/Escape|KeyM|Backspace/.test(i.code)){let e=Jt("#ui .ret");e?e.click():Lc()}Fu()});addEventListener("keyup",i=>{dn[i.code]=0,Fu()});addEventListener("blur",()=>{for(let i in dn)dn[i]=0;Qn=null,Ya.hidden=!0,ee.input.x=ee.input.y=0});var $a=Jt("#jeu");$a.addEventListener("pointerdown",i=>{if(Hi(),!Ps()){if(mi.tick){mi.tap(i.clientX,i.clientY);return}ee.lock||Qn!==null||(Qn=i.pointerId,$a.setPointerCapture?.(Qn),Cc=i.clientX,Pc=i.clientY,Ya.hidden=!1,Ya.style.transform=`translate(${Cc}px,${Pc}px)`,Nu.style.transform="")}});$a.addEventListener("pointermove",i=>{if(i.pointerId!==Qn)return;let t=i.clientX-Cc,e=i.clientY-Pc,n=Math.hypot(t,e),s=52;n>s&&(t*=s/n,e*=s/n),Nu.style.transform=`translate(${t}px,${e}px)`,ee.input.x=t/s,ee.input.y=-e/s});var I1=i=>{i.pointerId===Qn&&(Qn=null,Ya.hidden=!0,ee.input.x=ee.input.y=0)};for(let i of["pointerup","pointercancel","lostpointercapture"])$a.addEventListener(i,I1);Jt("#ui").addEventListener("pointerdown",i=>{Hi(),i.target.closest(".bulle")&&Ps()});Jt("#bA").addEventListener("pointerdown",i=>{i.preventDefault(),Hi(),Ps()||ee.act()});Jt("#bM").addEventListener("click",()=>Lc());document.addEventListener("contextmenu",i=>i.preventDefault());function Lc(){if(ee.lock||mi.tick||Jt(".modal"))return;ee.lock++,ee.input.x=ee.input.y=0,Dt("ok");let i=ce('<div class="modal"><div class="win menu"><nav></nav><section></section></div></div>',Jt("#ui")),t=i.querySelector("nav"),e=i.querySelector("section"),n=()=>{i.remove(),Le.list=null,ee.lock--},s={\u00C9quipe(){e.innerHTML=Ft.team.map(l=>{let c=pi(l),u=Ft.party[l],d=Ft.gear.filter(h=>dr[h].w===l).map(h=>dr[h].n);return`<article><header><h3>${Kn[l].n}</h3><span>${Kn[l].r}, niveau ${u.lv}</span></header><div class="jauges"><label>PV ${u.hp}/${c.hp}${za(u.hp,c.hp,"pv")}</label><label>PM ${u.pm}/${c.pm}${za(u.pm,c.pm,"pm")}</label><label>Exp. ${u.xp}/${Ds(u.lv)}${za(u.xp,Ds(u.lv),"xp")}</label></div><p>Attaque ${c.atk}, magie ${c.mag}, d\xE9fense ${c.def}, vitesse ${c.spd}</p><p>${[Kn[l].w,...d].slice(d.length?1:0).join(", ")}</p><p class="pouv">${Vi(l).map(h=>un[h].n).join(", ")}</p></article>`}).join("")},Objets(){e.innerHTML=`<p class="so">${Ft.so} sous</p>`;let l=Object.keys(Ft.items);l.length||(e.innerHTML+="<p>Le sac est vide. Anatole, sur les quais, vend de quoi le remplir.</p>");for(let c of l){let u=jn[c],d=ce(`<button class="li"><span>${u.n}<small>${u.d}</small></span><em>\xD7${Ft.items[c]}</em></button>`,e);d.onclick=async()=>{let h=f=>{let m=pi(f),x=Ft.party[f];u.hp&&(x.hp=Math.min(m.hp,x.hp+u.hp)),u.pm&&(x.pm=Math.min(m.pm,x.pm+u.pm)),u.rev&&(x.hp=Math.max(x.hp,Math.round(m.hp*.5)))};if(u.all)Ft.team.forEach(h);else{i.style.visibility="hidden";let f=await Pu(`${u.n} : pour qui ?`,[...Ft.team.map(m=>`${Kn[m].n} (${Ft.party[m].hp}/${pi(m).hp} PV, ${Ft.party[m].pm}/${pi(m).pm} PM)`),"Annuler"]);if(i.style.visibility="",f>=Ft.team.length){s.Objets(),an(i);return}h(Ft.team[f])}fr(c,-1),Dt("heal"),s.Objets(),an(i)}}},Qu\u00EAte(){let l=Ft.f,c=(u,d,h)=>`<li class="${u?"fait":""}"><b>${d}</b><span>${h}</span></li>`;e.innerHTML=`<p class="so">${Jt("#but").textContent}</p><ul class="quete">${c(l.flb,"Flamme de la Butte",l.flb?"Retrouv\xE9e au moulin de Montmartre":"\xC0 Montmartre, d\u2019apr\xE8s M\xE8re Cadence")}${c(l.flc,"Flamme de la Cit\xE9",l.flc?"Reprise \xE0 la Stryge de suie":"Quelque part \xE0 Notre-Dame")}${c(l.flo,"Flamme des Ombres",l.flo?"Confi\xE9e par le Veilleur d\u2019Os":"Sous la terre de Paris")}${c(l.fin,"Le Grand Phare",l.fin?"Rallum\xE9, avec le Baron":"Au sommet de la tour Eiffel")}${l.enf?c(l.rub,"Les lucioles de Lison",l.rub?"Rendues \xE0 Lison":`${["lu_butte","lu_galerie","lu_cata"].filter(u=>l[u]).length} sur 3 retrouv\xE9es`):""}</ul>`},Options(){e.innerHTML="";let l=(c,u)=>{let d=ce(`<button class="li">${c}</button>`,e);d.onclick=u};l(Mc()?"Couper les bruitages":"Remettre les bruitages",()=>{Tu(!Mc()),s.Options(),an(i)}),document.fullscreenEnabled&&l(document.fullscreenElement?"Quitter le plein \xE9cran":"Passer en plein \xE9cran",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{Ls("Le plein \xE9cran n\u2019est pas autoris\xE9 ici.")}s.Options(),an(i)}),l("Retour \xE0 l\u2019\xE9cran-titre",async()=>{n(),ee.lock++,await je(!0),ee.lock--,Ic()}),ce('<p class="aide">Au doigt : glisser n\u2019importe o\xF9 sur le d\xE9cor pour marcher ou courir, bouton de droite pour agir. Au clavier : fl\xE8ches, Entr\xE9e, \xC9chap. \xC0 la manette : stick ou croix, A pour agir, B pour revenir, Start pour le menu. Les lueurs dor\xE9es au sol marquent les passages vers les autres lieux. La position se sauvegarde \xE0 chaque changement de lieu.</p>',e)}};for(let l of["\xC9quipe","Objets","Qu\xEAte"])delete s[l];let r=null,a=l=>{r=l,[...t.children].forEach(c=>c.classList.toggle("on",c.textContent===l)),s[l](),an(i)};Object.keys(s).forEach(l=>{let c=ce(`<button>${l}</button>`,t);c.onclick=()=>{Dt("move"),a(l)}});let o=ce('<button class="ret">Fermer</button>',t);o.onclick=()=>{Dt("no"),n()},i.onclick=l=>{l.target===i&&n()},a("Options")}async function Ic(){Jt("#hud").hidden=!0,ee.clear(),ee.hero.g.visible=!1,ee.lock=1,ee.enc=null,await Ue.plate("pano"),Ue.lamps([1],!0),Ue.ease=.25,Ue.view={x:1130,y:500,z:1},Ue.want={x:1260,y:470,z:1.14};let t=Lu(),e=0;ee.upd=[o=>{e+=o,Ue.lampT[0]=.72+.28*Math.sin(e*.5),Math.random()<o*3&&Ue.fx.emit({x:(Math.random()-.5)*50,y:4+Math.random()*6,z:-20-Math.random()*30,vy:.6,w:2,l:7,s:.45,s1:.1,c:[1,.75,.35],a:.7})}];let n=ce('<div class="titre"><div><h1>Lueurs <small>de</small> Lut\xE8ce</h1><p>Promenade dans Paris</p></div><div class="m"></div></div>',Jt("#ui")),s=n.querySelector(".m"),r=(o,l)=>{let c=ce(`<button class="li win">${o}</button>`,s);c.onclick=async()=>{Hi(),Dt("ok"),Le.list=null,s.remove(),await je(!0,600),n.remove(),l()}};t&&r("Continuer",async()=>{Ec(t),await qa.go(Ft.scene,Ft.at),ee.lock=0}),r("Nouvelle partie",async()=>{Ec(JSON.parse(P1)),await qa.intro(),ee.lock=Math.max(0,ee.lock-1)});let a=ce('<button class="li win">Installer le jeu</button>',s);a.hidden=!Gi,Dc=()=>{a.hidden=!Gi,s.isConnected&&an(s)},a.onclick=async()=>{if(!Gi)return;Dt("ok");let o=Gi;Gi=null,a.hidden=!0,an(s);try{await o.prompt()}catch{}},an(s),Jt("#charge")?.remove(),await je(!1,900)}var Gi=null,Dc=null;addEventListener("beforeinstallprompt",i=>{i.preventDefault(),Gi=i,Dc?.()});addEventListener("appinstalled",()=>{Gi=null,Dc?.(),Ls("<b>Jeu install\xE9</b>")});try{"serviceWorker"in navigator&&window.top===window&&location.protocol!=="file:"&&navigator.serviceWorker.register("sw.js").catch(()=>0)}catch{}mr.title=Ic;Ic().catch(i=>{console.error("ERR titre",i);let t=Jt("#charge");t&&(t.innerHTML="<p>Le d\xE9cor n\u2019a pas pu se charger. V\xE9rifiez la connexion, puis rechargez la page.</p>")});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
