(()=>{var Vu=Object.defineProperty;var Gu=(i,e)=>{for(var t in e)Vu(i,t,{get:e[t],enumerable:!0})};var Wu=0,Xc=1,qu=2;var eu=1,lc=2,ei=3,vi=0,sn=1,Zt=2,xi=0,ms=1,yi=2,Yc=3,$c=4,cc=5,Ui=100,Xu=101,Yu=102,$u=103,ju=104,Zu=200,hc=201,Ju=202,Ku=203,zo=204,er=205,Qu=206,ed=207,td=208,nd=209,id=210,sd=211,rd=212,ad=213,od=214,Ho=0,tr=1,Vo=2,vs=3,Go=4,Wo=5,qo=6,Xo=7,tu=0,ld=1,cd=2,_i=0,hd=1,ud=2,dd=3,fd=4,uc=5,pd=6,md=7;var nu=300,ys=301,Ms=302,Yo=303,$o=304,Ua=306,jo=1e3,Oi=1001,Zo=1002,fn=1003,gd=1004;var Er=1005;var vn=1006,so=1007;var ki=1008;var ri=1009,iu=1010,su=1011,nr=1012,dc=1013,Bi=1014,ni=1015,Xi=1016,fc=1017,pc=1018,bs=1020,ru=35902,au=1021,ou=1022,Cn=1023,lu=1024,cu=1025,gs=1026,ws=1027,hu=1028,mc=1029,uu=1030,gc=1031;var xc=1033,Kr=33776,Qr=33777,ea=33778,ta=33779,Jo=35840,Ko=35841,Qo=35842,el=35843,tl=36196,nl=37492,il=37496,sl=37808,rl=37809,al=37810,ol=37811,ll=37812,cl=37813,hl=37814,ul=37815,dl=37816,fl=37817,pl=37818,ml=37819,gl=37820,xl=37821,na=36492,_l=36494,vl=36495,du=36283,yl=36284,Ml=36285,bl=36286;var ia=2300,wl=2301,ro=2302,jc=2400,Zc=2401,Jc=2402;var xd=3200,_d=3201;var fu=0,vd=1,Bn="",nn="srgb",Rs="srgb-linear",Na="linear",gt="srgb";var Qi=7680;var Kc=519,yd=512,Md=513,bd=514,pu=515,wd=516,Sd=517,Ed=518,Td=519,Qc=35044;var eh="300 es",ii=2e3,sa=2001,Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ao=Math.PI/180,Sl=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function $t(i,e,t){return Math.max(e,Math.min(t,i))}function Ad(i,e){return(i%e+e)%e}function oo(i,e,t){return(1-t)*i+t*e}function Vs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],M=s[1],v=s[4],_=s[7],N=s[2],T=s[5],C=s[8];return r[0]=a*x+o*M+l*N,r[3]=a*g+o*v+l*T,r[6]=a*p+o*_+l*C,r[1]=c*x+u*M+d*N,r[4]=c*g+u*v+d*T,r[7]=c*p+u*_+d*C,r[2]=h*x+f*M+m*N,r[5]=h*g+f*v+m*T,r[8]=h*p+f*_+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=t*d+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(lo.makeScale(e,t)),this}rotate(e){return this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lo=new tt;function mu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){let i=ra("canvas");return i.style.display="block",i}var th={};function $s(i){i in th||(th[i]=!0,console.warn(i))}function Cd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Pd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Id(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ct={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===gt&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===gt&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bn?Na:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nh=[.64,.33,.3,.6,.15,.06],ih=[.2126,.7152,.0722],sh=[.3127,.329],rh=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[Rs]:{primaries:nh,whitePoint:sh,transfer:Na,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:ih,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:nh,whitePoint:sh,transfer:gt,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:ih,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var es,El=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{es===void 0&&(es=ra("canvas")),es.width=e.width,es.height=e.height;let n=es.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ld=0,aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(co(s[a].image)):r.push(co(s[a]))}else r=co(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dd=0,Kt=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=vn,a=ki,o=Cn,l=ri,c=i.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Cs(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jo:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jo:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=nu;Kt.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(f+1)/2,N=(p+1)/2,T=(u+h)/4,C=(d+x)/4,D=(m+g)/4;return v>_&&v>N?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=C/n):_>N?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=D/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=C/r,s=D/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-x)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends Mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new aa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oa=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(d!==x||l!==h||c!==f||u!==m){let g=1-o,p=l*h+c*f+u*m+d*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let N=Math.sqrt(v),T=Math.atan2(N,p*M);g=Math.sin(g*T)/N,o=Math.sin(o*T)/N}let _=o*M;if(l=l*g+h*_,c=c*g+f*_,u=u*g+m*_,d=d*g+x*_,g===1-o){let N=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=N,c*=N,u*=N,d*=N}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-o*f,e[t+2]=c*m+u*f+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ho.copy(this).projectOnVector(e),this.sub(ho)}reflect(e){return this.sub(ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ho=new I,oh=new zn,zi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),Ar.subVectors(this.max,Gs),ts.subVectors(e.a,Gs),ns.subVectors(e.b,Gs),is.subVectors(e.c,Gs),ui.subVectors(ns,ts),di.subVectors(is,ns),Ai.subVectors(ts,is);let t=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ai.z,Ai.y,ui.z,0,-ui.x,di.z,0,-di.x,Ai.z,0,-Ai.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ai.y,Ai.x,0];return!uo(t,ts,ns,is,Ar)||(t=[1,0,0,0,1,0,0,0,1],!uo(t,ts,ns,is,Ar))?!1:(Rr.crossVectors(ui,di),t=[Rr.x,Rr.y,Rr.z],uo(t,ts,ns,is,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},jn=[new I,new I,new I,new I,new I,new I,new I,new I],Tn=new I,Tr=new zi,ts=new I,ns=new I,is=new I,ui=new I,di=new I,Ai=new I,Gs=new I,Ar=new I,Rr=new I,Ri=new I;function uo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),u=n.dot(Ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ud=new zi,Ws=new I,fo=new I,bi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ud.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);let t=Ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(fo)),this.expandByPoint(Ws.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new I,po=new I,Cr=new I,fi=new I,mo=new I,Pr=new I,go=new I,la=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){po.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(po);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Cr),o=fi.dot(this.direction),l=-fi.dot(Cr),c=fi.lengthSq(),u=Math.abs(1-a*a),d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(po).addScaledVector(Cr,h),f}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){mo.subVectors(t,e),Pr.subVectors(n,e),go.crossVectors(mo,Pr);let a=this.direction.dot(go),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fi.subVectors(this.origin,e);let l=o*this.direction.dot(Pr.crossVectors(fi,Pr));if(l<0)return null;let c=o*this.direction.dot(mo.cross(fi));if(c<0||l+c>a)return null;let u=-o*fi.dot(go);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,m,x,g)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),a=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,m=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,m=c*u,x=c*d;t[0]=h+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,m=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,m=o*u,x=o*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=m*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nd,e,Fd)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),pi.crossVectors(n,un),pi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),pi.crossVectors(n,un)),pi.normalize(),Ir.crossVectors(un,pi),s[0]=pi.x,s[4]=Ir.x,s[8]=un.x,s[1]=pi.y,s[5]=Ir.y,s[9]=un.y,s[2]=pi.z,s[6]=Ir.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],v=n[7],_=n[11],N=n[15],T=s[0],C=s[4],D=s[8],S=s[12],y=s[1],P=s[5],W=s[9],z=s[13],q=s[2],ne=s[6],j=s[10],oe=s[14],Z=s[3],ye=s[7],Ce=s[11],De=s[15];return r[0]=a*T+o*y+l*q+c*Z,r[4]=a*C+o*P+l*ne+c*ye,r[8]=a*D+o*W+l*j+c*Ce,r[12]=a*S+o*z+l*oe+c*De,r[1]=u*T+d*y+h*q+f*Z,r[5]=u*C+d*P+h*ne+f*ye,r[9]=u*D+d*W+h*j+f*Ce,r[13]=u*S+d*z+h*oe+f*De,r[2]=m*T+x*y+g*q+p*Z,r[6]=m*C+x*P+g*ne+p*ye,r[10]=m*D+x*W+g*j+p*Ce,r[14]=m*S+x*z+g*oe+p*De,r[3]=M*T+v*y+_*q+N*Z,r[7]=M*C+v*P+_*ne+N*ye,r[11]=M*D+v*W+_*j+N*Ce,r[15]=M*S+v*z+_*oe+N*De,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*d-s*c*d-r*o*h+n*c*h+s*o*f-n*l*f)+x*(+t*l*f-t*c*h+r*a*h-s*a*f+s*c*u-r*l*u)+g*(+t*c*d-t*o*f-r*a*d+n*a*f+r*o*u-n*c*u)+p*(-s*o*u-t*l*d+t*o*h+s*a*d-n*a*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],M=d*g*c-x*h*c+x*l*f-o*g*f-d*l*p+o*h*p,v=m*h*c-u*g*c-m*l*f+a*g*f+u*l*p-a*h*p,_=u*x*c-m*d*c+m*o*f-a*x*f-u*o*p+a*d*p,N=m*d*l-u*x*l-m*o*h+a*x*h+u*o*g-a*d*g,T=t*M+n*v+s*_+r*N;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=M*C,e[1]=(x*h*r-d*g*r-x*s*f+n*g*f+d*s*p-n*h*p)*C,e[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*C,e[3]=(d*l*r-o*h*r-d*s*c+n*h*c+o*s*f-n*l*f)*C,e[4]=v*C,e[5]=(u*g*r-m*h*r+m*s*f-t*g*f-u*s*p+t*h*p)*C,e[6]=(m*l*r-a*g*r-m*s*c+t*g*c+a*s*p-t*l*p)*C,e[7]=(a*h*r-u*l*r+u*s*c-t*h*c-a*s*f+t*l*f)*C,e[8]=_*C,e[9]=(m*d*r-u*x*r-m*n*f+t*x*f+u*n*p-t*d*p)*C,e[10]=(a*x*r-m*o*r+m*n*c-t*x*c-a*n*p+t*o*p)*C,e[11]=(u*o*r-a*d*r-u*n*c+t*d*c+a*n*f-t*o*f)*C,e[12]=N*C,e[13]=(u*x*s-m*d*s+m*n*h-t*x*h-u*n*g+t*d*g)*C,e[14]=(m*o*s-a*x*s-m*n*l+t*x*l+a*n*g-t*o*g)*C,e[15]=(a*d*s-u*o*s+u*n*l-t*d*l-a*n*h+t*o*h)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,x=a*u,g=a*d,p=o*d,M=l*c,v=l*u,_=l*d,N=n.x,T=n.y,C=n.z;return s[0]=(1-(x+p))*N,s[1]=(f+_)*N,s[2]=(m-v)*N,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(h+p))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(m+v)*C,s[9]=(g-M)*C,s[10]=(1-(h+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ss.set(s[0],s[1],s[2]).length(),a=ss.set(s[4],s[5],s[6]).length(),o=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],An.copy(this);let c=1/r,u=1/a,d=1/o;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,t.setFromRotationMatrix(An),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ii){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),f,m;if(o===ii)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===sa)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ii){let l=this.elements,c=1/(t-e),u=1/(n-s),d=1/(a-r),h=(t+e)*c,f=(n+s)*u,m,x;if(o===ii)m=(a+r)*d,x=-2*d;else if(o===sa)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new I,An=new bt,Nd=new I(0,0,0),Fd=new I(1,1,1),pi=new I,Ir=new I,un=new I,lh=new bt,ch=new zn,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Od=0,hh=new I,rs=new zn,Jn=new bt,Lr=new I,qs=new I,kd=new I,Bd=new zn,uh=new I(1,0,0),dh=new I(0,1,0),fh=new I(0,0,1),ph={type:"added"},zd={type:"removed"},as={type:"childadded",child:null},xo={type:"childremoved",child:null},Et=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new yn,n=new zn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new tt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(uh,e)}rotateY(e){return this.rotateOnAxis(dh,e)}rotateZ(e){return this.rotateOnAxis(fh,e)}translateOnAxis(e,t){return hh.copy(e).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uh,e)}translateY(e){return this.translateOnAxis(dh,e)}translateZ(e){return this.translateOnAxis(fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(qs,Lr,this.up):Jn.lookAt(Lr,qs,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Jn),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ph),as.child=e,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zd),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ph),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Bd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Et.DEFAULT_UP=new I(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new I,Kn=new I,_o=new I,Qn=new I,os=new I,ls=new I,mh=new I,vo=new I,yo=new I,Mo=new I,bo=new pt,wo=new pt,So=new pt,Ni=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),Kn.subVectors(n,t),_o.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(Kn),l=Rn.dot(_o),c=Kn.dot(Kn),u=Kn.dot(_o),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return bo.setScalar(0),wo.setScalar(0),So.setScalar(0),bo.fromBufferAttribute(e,t),wo.fromBufferAttribute(e,n),So.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bo,r.x),a.addScaledVector(wo,r.y),a.addScaledVector(So,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),Kn.subVectors(e,t),Rn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Rn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;os.subVectors(s,n),ls.subVectors(r,n),vo.subVectors(e,n);let l=os.dot(vo),c=ls.dot(vo);if(l<=0&&c<=0)return t.copy(n);yo.subVectors(e,s);let u=os.dot(yo),d=ls.dot(yo);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(os,a);Mo.subVectors(e,r);let f=os.dot(Mo),m=ls.dot(Mo);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ls,o);let g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return mh.subVectors(r,s),o=(d-u)/(d-u+(f-m)),t.copy(s).addScaledVector(mh,o);let p=1/(g+x+h);return a=x*p,o=h*p,t.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Eo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Ad(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Eo(a,r,e+1/3),this.g=Eo(a,r,e),this.b=Eo(a,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=gu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return ct.fromWorkingColorSpace(Yt.copy(this),e),Math.round($t(Yt.r*255,0,255))*65536+Math.round($t(Yt.g*255,0,255))*256+Math.round($t(Yt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=nn){ct.fromWorkingColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Dr);let n=oo(mi.h,Dr.h,t),s=oo(mi.s,Dr.s,t),r=oo(mi.l,Dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new qe;qe.NAMES=gu;var Hd=0,ai=class extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Cs(),this.name="",this.blending=ms,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=er,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==er&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gt=class extends ai{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new I,Ur=new xe,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vs(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vs(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vs(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}};var ha=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vd=0,_n=new bt,To=new Et,cs=new I,dn=new zi,Xs=new zi,Vt=new I,Tt=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mu(e)?ua:ha)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(dn.min,Xs.min),dn.expandByPoint(Vt),Vt.addVectors(dn.max,Xs.max),dn.expandByPoint(Vt)):(dn.expandByPoint(Xs.min),dn.expandByPoint(Xs.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Vt.fromBufferAttribute(o,c),l&&(cs.fromBufferAttribute(e,c),Vt.add(cs)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new I,l[D]=new I;let c=new I,u=new I,d=new I,h=new xe,f=new xe,m=new xe,x=new I,g=new I;function p(D,S,y){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),h.fromBufferAttribute(r,D),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,y),u.sub(c),d.sub(c),f.sub(h),m.sub(h);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(P),o[D].add(x),o[S].add(x),o[y].add(x),l[D].add(g),l[S].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,S=M.length;D<S;++D){let y=M[D],P=y.start,W=y.count;for(let z=P,q=P+W;z<q;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let v=new I,_=new I,N=new I,T=new I;function C(D){N.fromBufferAttribute(s,D),T.copy(N);let S=o[D];v.copy(S),v.sub(N.multiplyScalar(N.dot(S))).normalize(),_.crossVectors(T,S);let P=_.dot(l[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,P)}for(let D=0,S=M.length;D<S;++D){let y=M[D],P=y.start,W=y.count;for(let z=P,q=P+W;z<q;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,d=new I;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new Pt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gh=new bt,Ci=new la,Nr=new bi,xh=new I,Fr=new I,Or=new I,kr=new I,Ao=new I,Br=new I,_h=new I,zr=new I,je=class extends Et{constructor(e=new Tt,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Ao.fromBufferAttribute(d,e),a?Br.addScaledVector(Ao,u):Br.addScaledVector(Ao.sub(t),u))}t.add(Br)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(Nr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Nr,xh)===null||Ci.origin.distanceToSquared(xh)>(e.far-e.near)**2))&&(gh.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(gh),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,N=v;_<N;_+=3){let T=o.getX(_),C=o.getX(_+1),D=o.getX(_+2);s=Hr(this,p,e,n,c,u,d,T,C,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let M=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);s=Hr(this,a,e,n,c,u,d,M,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,N=v;_<N;_+=3){let T=_,C=_+1,D=_+2;s=Hr(this,p,e,n,c,u,d,T,C,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let M=g,v=g+1,_=g+2;s=Hr(this,a,e,n,c,u,d,M,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Gd(i,e,t,n,s,r,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===vi,o),l===null)return null;zr.copy(o),zr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zr);return c<t.near||c>t.far?null:{distance:c,point:zr.clone(),object:i}}function Hr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Fr),i.getVertexPosition(l,Or),i.getVertexPosition(c,kr);let u=Gd(i,e,t,n,Fr,Or,kr,_h);if(u){let d=new I;Ni.getBarycoord(_h,Fr,Or,kr,d),s&&(u.uv=Ni.getInterpolatedAttribute(s,o,l,c,d,new xe)),r&&(u.uv1=Ni.getInterpolatedAttribute(r,o,l,c,d,new xe)),a&&(u.normal=Ni.getInterpolatedAttribute(a,o,l,c,d,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};Ni.getNormal(Fr,Or,kr,h.normal),u.face=h,u.barycoord=d}return u}var Hn=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function m(x,g,p,M,v,_,N,T,C,D,S){let y=_/C,P=N/D,W=_/2,z=N/2,q=T/2,ne=C+1,j=D+1,oe=0,Z=0,ye=new I;for(let Ce=0;Ce<j;Ce++){let De=Ce*P-z;for(let $e=0;$e<ne;$e++){let lt=$e*y-W;ye[x]=lt*M,ye[g]=De*v,ye[p]=q,c.push(ye.x,ye.y,ye.z),ye[x]=0,ye[g]=0,ye[p]=T>0?1:-1,u.push(ye.x,ye.y,ye.z),d.push($e/C),d.push(1-Ce/D),oe+=1}}for(let Ce=0;Ce<D;Ce++)for(let De=0;De<C;De++){let $e=h+De+ne*Ce,lt=h+De+ne*(Ce+1),te=h+(De+1)+ne*(Ce+1),fe=h+(De+1)+ne*Ce;l.push($e,lt,fe),l.push(lt,te,fe),Z+=6}o.addGroup(f,Z,S),f+=Z,h+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Ss(i[t]);for(let s in n)e[s]=n[s]}return e}function Wd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var qd={clone:Ss,merge:Jt},Xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends ai{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=Wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},da=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new I,vh=new xe,yh=new xe,jt=class extends da{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sl*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,vh,yh),t.subVectors(yh,vh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=-90,us=1,Rl=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(hs,us,e,t);s.layers=this.layers,this.add(s);let r=new jt(hs,us,e,t);r.layers=this.layers,this.add(r);let a=new jt(hs,us,e,t);a.layers=this.layers,this.add(a);let o=new jt(hs,us,e,t);o.layers=this.layers,this.add(o);let l=new jt(hs,us,e,t);l.layers=this.layers,this.add(l);let c=new jt(hs,us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fa=class extends Kt{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ys,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cl=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:xi});r.uniforms.tEquirect.value=t;let a=new je(s,r),o=t.minFilter;return t.minFilter===ki&&(t.minFilter=vn),new Rl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ro=new I,$d=new I,jd=new tt,ti=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ro.subVectors(n,t).cross($d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ro),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jd.getNormalMatrix(e),s=this.coplanarPoint(Ro).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pi=new bi,Vr=new I,ir=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],M=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,h-c,g-f,_-p).normalize(),n[1].setComponents(l+r,h+c,g+f,_+p).normalize(),n[2].setComponents(l+a,h+u,g+m,_+M).normalize(),n[3].setComponents(l-a,h-u,g-m,_-M).normalize(),n[4].setComponents(l-o,h-d,g-x,_-v).normalize(),t===ii)n[5].setComponents(l+o,h+d,g+x,_+v).normalize();else if(t===sa)n[5].setComponents(o,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vr.x=s.normal.x>0?e.max.x:e.min.x,Vr.y=s.normal.y>0?e.max.y:e.min.y,Vr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _u(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zd(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var In=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let M=p*h-a;for(let v=0;v<c;v++){let _=v*d-r;m.push(_,-M,0),x.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let v=M+c*p,_=M+c*(p+1),N=M+1+c*(p+1),T=M+1+c*p;f.push(v,_,T),f.push(_,N,T)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,Qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sf=`#ifdef USE_AOMAP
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
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uf=`#ifdef USE_IRIDESCENCE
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
#endif`,df=`#ifdef USE_BUMPMAP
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mf=`#define PI 3.141592653589793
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
} // validated`,bf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bf=`#ifdef USE_GRADIENTMAP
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
}`,zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gf=`uniform bool receiveShadow;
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
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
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
#endif`,Zf=`struct PhysicalMaterial {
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
}`,Jf=`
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yp=`#ifdef USE_NORMALMAP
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
#endif`,Mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fp=`float getShadowMask() {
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
}`,Op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kp=`uniform sampler2D t2D;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`#include <common>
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
}`,sm=`#if DEPTH_PACKING == 3200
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
}`,rm=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#define LAMBERT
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define MATCAP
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
}`,gm=`#define MATCAP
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
}`,xm=`#define NORMAL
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
}`,_m=`#define NORMAL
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
}`,vm=`#define PHONG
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
}`,ym=`#define PHONG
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
}`,Mm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,wm=`#define TOON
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
}`,Sm=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Jd,alphahash_pars_fragment:Kd,alphamap_fragment:Qd,alphamap_pars_fragment:ef,alphatest_fragment:tf,alphatest_pars_fragment:nf,aomap_fragment:sf,aomap_pars_fragment:rf,batching_pars_vertex:af,batching_vertex:of,begin_vertex:lf,beginnormal_vertex:cf,bsdfs:hf,iridescence_fragment:uf,bumpmap_pars_fragment:df,clipping_planes_fragment:ff,clipping_planes_pars_fragment:pf,clipping_planes_pars_vertex:mf,clipping_planes_vertex:gf,color_fragment:xf,color_pars_fragment:_f,color_pars_vertex:vf,color_vertex:yf,common:Mf,cube_uv_reflection_fragment:bf,defaultnormal_vertex:wf,displacementmap_pars_vertex:Sf,displacementmap_vertex:Ef,emissivemap_fragment:Tf,emissivemap_pars_fragment:Af,colorspace_fragment:Rf,colorspace_pars_fragment:Cf,envmap_fragment:Pf,envmap_common_pars_fragment:If,envmap_pars_fragment:Lf,envmap_pars_vertex:Df,envmap_physical_pars_fragment:Wf,envmap_vertex:Uf,fog_vertex:Nf,fog_pars_vertex:Ff,fog_fragment:Of,fog_pars_fragment:kf,gradientmap_pars_fragment:Bf,lightmap_pars_fragment:zf,lights_lambert_fragment:Hf,lights_lambert_pars_fragment:Vf,lights_pars_begin:Gf,lights_toon_fragment:qf,lights_toon_pars_fragment:Xf,lights_phong_fragment:Yf,lights_phong_pars_fragment:$f,lights_physical_fragment:jf,lights_physical_pars_fragment:Zf,lights_fragment_begin:Jf,lights_fragment_maps:Kf,lights_fragment_end:Qf,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:tp,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:ap,map_particle_pars_fragment:op,metalnessmap_fragment:lp,metalnessmap_pars_fragment:cp,morphinstance_vertex:hp,morphcolor_vertex:up,morphnormal_vertex:dp,morphtarget_pars_vertex:fp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:xp,normal_pars_vertex:_p,normal_vertex:vp,normalmap_pars_fragment:yp,clearcoat_normal_fragment_begin:Mp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:wp,iridescence_pars_fragment:Sp,opaque_fragment:Ep,packing:Tp,premultiplied_alpha_fragment:Ap,project_vertex:Rp,dithering_fragment:Cp,dithering_pars_fragment:Pp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Dp,shadowmap_pars_vertex:Up,shadowmap_vertex:Np,shadowmask_pars_fragment:Fp,skinbase_vertex:Op,skinning_pars_vertex:kp,skinning_vertex:Bp,skinnormal_vertex:zp,specularmap_fragment:Hp,specularmap_pars_fragment:Vp,tonemapping_fragment:Gp,tonemapping_pars_fragment:Wp,transmission_fragment:qp,transmission_pars_fragment:Xp,uv_pars_fragment:Yp,uv_pars_vertex:$p,uv_vertex:jp,worldpos_vertex:Zp,background_vert:Jp,background_frag:Kp,backgroundCube_vert:Qp,backgroundCube_frag:em,cube_vert:tm,cube_frag:nm,depth_vert:im,depth_frag:sm,distanceRGBA_vert:rm,distanceRGBA_frag:am,equirect_vert:om,equirect_frag:lm,linedashed_vert:cm,linedashed_frag:hm,meshbasic_vert:um,meshbasic_frag:dm,meshlambert_vert:fm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:xm,meshnormal_frag:_m,meshphong_vert:vm,meshphong_frag:ym,meshphysical_vert:Mm,meshphysical_frag:bm,meshtoon_vert:wm,meshtoon_frag:Sm,points_vert:Em,points_frag:Tm,shadow_vert:Am,shadow_frag:Rm,sprite_vert:Cm,sprite_frag:Pm},Te={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},kn={basic:{uniforms:Jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new qe(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Jt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Jt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new qe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Jt([Te.points,Te.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Jt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Jt([Te.common,Te.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Jt([Te.sprite,Te.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Jt([Te.common,Te.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Jt([Te.lights,Te.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};kn.physical={uniforms:Jt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Gr={r:0,b:0,g:0},Ii=new yn,Im=new bt;function Lm(i,e,t,n,s,r,a){let o=new qe(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,_=m(M);_===null?p(o,l):_&&_.isColor&&(p(_,1),v=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===Ua)?(u===void 0&&(u=new je(new Hn(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:Ss(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(N,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ii.copy(v.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(Ii)),u.material.toneMapped=ct.getTransfer(_.colorSpace)!==gt,(d!==_||h!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=_,h=_.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new je(new In(2,2),new kt({name:"BackgroundMaterial",uniforms:Ss(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ct.getTransfer(_.colorSpace)!==gt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,h=_.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Gr,xu(i)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:x,addToRenderList:g}}function Dm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(y,P,W,z,q){let ne=!1,j=d(z,W,P);r!==j&&(r=j,c(r.object)),ne=f(y,z,W,q),ne&&m(y,z,W,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,_(y,P,W,z),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function d(y,P,W){let z=W.wireframe===!0,q=n[y.id];q===void 0&&(q={},n[y.id]=q);let ne=q[P.id];ne===void 0&&(ne={},q[P.id]=ne);let j=ne[z];return j===void 0&&(j=h(l()),ne[z]=j),j}function h(y){let P=[],W=[],z=[];for(let q=0;q<t;q++)P[q]=0,W[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:W,attributeDivisors:z,object:y,attributes:{},index:null}}function f(y,P,W,z){let q=r.attributes,ne=P.attributes,j=0,oe=W.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let Ce=q[Z],De=ne[Z];if(De===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(De=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(De=y.instanceColor)),Ce===void 0||Ce.attribute!==De||De&&Ce.data!==De.data)return!0;j++}return r.attributesNum!==j||r.index!==z}function m(y,P,W,z){let q={},ne=P.attributes,j=0,oe=W.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let Ce=ne[Z];Ce===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(Ce=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(Ce=y.instanceColor));let De={};De.attribute=Ce,Ce&&Ce.data&&(De.data=Ce.data),q[Z]=De,j++}r.attributes=q,r.attributesNum=j,r.index=z}function x(){let y=r.newAttributes;for(let P=0,W=y.length;P<W;P++)y[P]=0}function g(y){p(y,0)}function p(y,P){let W=r.newAttributes,z=r.enabledAttributes,q=r.attributeDivisors;W[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),q[y]!==P&&(i.vertexAttribDivisor(y,P),q[y]=P)}function M(){let y=r.newAttributes,P=r.enabledAttributes;for(let W=0,z=P.length;W<z;W++)P[W]!==y[W]&&(i.disableVertexAttribArray(W),P[W]=0)}function v(y,P,W,z,q,ne,j){j===!0?i.vertexAttribIPointer(y,P,W,q,ne):i.vertexAttribPointer(y,P,W,z,q,ne)}function _(y,P,W,z){x();let q=z.attributes,ne=W.getAttributes(),j=P.defaultAttributeValues;for(let oe in ne){let Z=ne[oe];if(Z.location>=0){let ye=q[oe];if(ye===void 0&&(oe==="instanceMatrix"&&y.instanceMatrix&&(ye=y.instanceMatrix),oe==="instanceColor"&&y.instanceColor&&(ye=y.instanceColor)),ye!==void 0){let Ce=ye.normalized,De=ye.itemSize,$e=e.get(ye);if($e===void 0)continue;let lt=$e.buffer,te=$e.type,fe=$e.bytesPerElement,Ne=te===i.INT||te===i.UNSIGNED_INT||ye.gpuType===dc;if(ye.isInterleavedBufferAttribute){let me=ye.data,He=me.stride,Ye=ye.offset;if(me.isInstancedInterleavedBuffer){for(let Xe=0;Xe<Z.locationSize;Xe++)p(Z.location+Xe,me.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Xe=0;Xe<Z.locationSize;Xe++)g(Z.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Xe=0;Xe<Z.locationSize;Xe++)v(Z.location+Xe,De/Z.locationSize,te,Ce,He*fe,(Ye+De/Z.locationSize*Xe)*fe,Ne)}else{if(ye.isInstancedBufferAttribute){for(let me=0;me<Z.locationSize;me++)p(Z.location+me,ye.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let me=0;me<Z.locationSize;me++)g(Z.location+me);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let me=0;me<Z.locationSize;me++)v(Z.location+me,De/Z.locationSize,te,Ce,De*fe,De/Z.locationSize*me*fe,Ne)}}else if(j!==void 0){let Ce=j[oe];if(Ce!==void 0)switch(Ce.length){case 2:i.vertexAttrib2fv(Z.location,Ce);break;case 3:i.vertexAttrib3fv(Z.location,Ce);break;case 4:i.vertexAttrib4fv(Z.location,Ce);break;default:i.vertexAttrib1fv(Z.location,Ce)}}}}M()}function N(){D();for(let y in n){let P=n[y];for(let W in P){let z=P[W];for(let q in z)u(z[q].object),delete z[q];delete P[W]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let W in P){let z=P[W];for(let q in z)u(z[q].object),delete z[q];delete P[W]}delete n[y.id]}function C(y){for(let P in n){let W=n[P];if(W[y.id]===void 0)continue;let z=W[y.id];for(let q in z)u(z[q].object),delete z[q];delete W[y.id]}}function D(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:N,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Um(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];t.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],u[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x]*h[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Nm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let D=C===Xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ri&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ni&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:N,maxSamples:T}}function Fm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ti,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let M=r?0:n,v=M*4,_=p.clippingState||null;l.value=_,_=u(m,h,v,f);for(let N=0;N!==v;++N)_[N]=t[N];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)a.copy(d[v]).applyMatrix4(M,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Om(i){let e=new WeakMap;function t(a,o){return o===Yo?a.mapping=ys:o===$o&&(a.mapping=Ms),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Yo||o===$o)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Cl(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var pa=class extends da{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fs=4,Mh=[.125,.215,.35,.446,.526,.582],Fi=20,Co=new pa,bh=new qe,Po=null,Io=0,Lo=0,Do=!1,Di=(1+Math.sqrt(5))/2,ds=1/Di,wh=[new I(-Di,ds,0),new I(Di,ds,0),new I(-ds,0,Di),new I(ds,0,Di),new I(0,Di,-ds),new I(0,Di,ds),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ma=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Po=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Po,Io,Lo),this._renderer.xr.enabled=Do,e.scissorTest=!1,Wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Po=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Xi,format:Cn,colorSpace:Rs,depthBuffer:!1},s=Sh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=km(r)),this._blurMaterial=Bm(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Co)}_sceneToCubeUV(e,t,n,s){let o=new jt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(bh),u.toneMapping=_i,u.autoClear=!1;let f=new Gt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new je(new Hn,f),x=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy(bh),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;Wr(s,M*v,p>2?v:0,v,v),u.setRenderTarget(s),x&&u.render(m,o),u.render(e,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ys||e.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Wr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Co)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=wh[(s-r-1)%wh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new je(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Fi-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Fi;g>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fi}`);let p=[],M=0;for(let C=0;C<Fi;++C){let D=C/x,S=Math.exp(-D*D/2);p.push(S),C===0?M+=S:C<g&&(M+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=m,h.mipInt.value=v-n;let _=this._sizeLods[s],N=3*_*(s>v-fs?s-v+fs:0),T=4*(this._cubeSize-_);Wr(t,N,T,3*_,2*_),l.setRenderTarget(t),l.render(d,Co)}};function km(i){let e=[],t=[],n=[],s=i,r=i-fs+1+Mh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-fs?l=Mh[a-i+fs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*f),v=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let T=0;T<f;T++){let C=T%3*2/3-1,D=T>2?0:-1,S=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];M.set(S,x*m*T),v.set(h,g*m*T);let y=[T,T,T,T,T,T];_.set(y,p*m*T)}let N=new Tt;N.setAttribute("position",new Pt(M,x)),N.setAttribute("uv",new Pt(v,g)),N.setAttribute("faceIndex",new Pt(_,p)),e.push(N),s>fs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sh(i,e,t){let n=new Pn(i,e,t);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Bm(i,e,t){let n=new Float32Array(Fi),s=new I(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_c(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Eh(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Th(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function _c(){return`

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
	`}function zm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Yo||l===$o,u=l===ys||l===Ms;if(c||u){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new ma(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new ma(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Hm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vm(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);for(let m in h.morphAttributes){let x=h.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let m in h)e.update(h[m],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],i.ARRAY_BUFFER)}}function c(d){let h=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let v=0,_=M.length;v<_;v+=3){let N=M[v+0],T=M[v+1],C=M[v+2];h.push(N,T,T,C,C,N)}}else if(m!==void 0){let M=m.array;x=m.version;for(let v=0,_=M.length/3-1;v<_;v+=3){let N=v+0,T=v+1,C=v+2;h.push(N,T,T,C,C,N)}}else return;let g=new(mu(h)?ua:ha)(h,1);g.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,g)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Gm(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,h*a,m),t.update(f,n,m))}function u(h,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(h,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Wm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qm(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,N=1;_>e.maxTextureSize&&(N=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*N*4*d),C=new oa(T,_,N,d);C.type=ni,C.needsUpdate=!0;let D=v*4;for(let y=0;y<d;y++){let P=g[y],W=p[y],z=M[y],q=_*N*4*y;for(let ne=0;ne<P.count;ne++){let j=ne*D;f===!0&&(s.fromBufferAttribute(P,ne),T[q+j+0]=s.x,T[q+j+1]=s.y,T[q+j+2]=s.z,T[q+j+3]=0),m===!0&&(s.fromBufferAttribute(W,ne),T[q+j+4]=s.x,T[q+j+5]=s.y,T[q+j+6]=s.z,T[q+j+7]=0),x===!0&&(s.fromBufferAttribute(z,ne),T[q+j+8]=s.x,T[q+j+9]=s.y,T[q+j+10]=s.z,T[q+j+11]=z.itemSize===4?s.w:1)}}h={count:d,texture:C,size:new xe(_,N)},n.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Xm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ga=class extends Kt{constructor(e,t,n,s,r,a,o,l,c,u=gs){if(u!==gs&&u!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===gs&&(n=Bi),n===void 0&&u===ws&&(n=bs),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vu=new Kt,Ah=new ga(1,1),yu=new oa,Mu=new Al,bu=new fa,Rh=[],Ch=[],Ph=new Float32Array(16),Ih=new Float32Array(9),Lh=new Float32Array(4);function Ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fa(i,e){let t=Ch[e];t===void 0&&(t=new Int32Array(e),Ch[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ym(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),zt(t,n)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Ih.set(n),i.uniformMatrix3fv(this.addr,!1,Ih),zt(t,n)}}function Qm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),zt(t,n)}}function e0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function s0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function a0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ah.compareFunction=pu,r=Ah):r=vu,t.setTexture2D(e||r,s)}function c0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mu,s)}function h0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bu,s)}function u0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yu,s)}function d0(i){switch(i){case 5126:return Ym;case 35664:return $m;case 35665:return jm;case 35666:return Zm;case 35674:return Jm;case 35675:return Km;case 35676:return Qm;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}function f0(i,e){i.uniform1fv(this.addr,e)}function p0(i,e){let t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function m0(i,e){let t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function g0(i,e){let t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function x0(i,e){let t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _0(i,e){let t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function v0(i,e){let t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function y0(i,e){i.uniform1iv(this.addr,e)}function M0(i,e){i.uniform2iv(this.addr,e)}function b0(i,e){i.uniform3iv(this.addr,e)}function w0(i,e){i.uniform4iv(this.addr,e)}function S0(i,e){i.uniform1uiv(this.addr,e)}function E0(i,e){i.uniform2uiv(this.addr,e)}function T0(i,e){i.uniform3uiv(this.addr,e)}function A0(i,e){i.uniform4uiv(this.addr,e)}function R0(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||vu,r[a])}function C0(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mu,r[a])}function P0(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||bu,r[a])}function I0(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yu,r[a])}function L0(i){switch(i){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return x0;case 35675:return _0;case 35676:return v0;case 5124:case 35670:return y0;case 35667:case 35671:return M0;case 35668:case 35672:return b0;case 35669:case 35673:return w0;case 5125:return S0;case 36294:return E0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return I0}}var Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d0(t.type)}},Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L0(t.type)}},Ll=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Uo=/(\w+)(\])?(\[|\.)?/g;function Dh(i,e){i.seq.push(e),i.map[e.id]=e}function D0(i,e,t){let n=i.name,s=n.length;for(Uo.lastIndex=0;;){let r=Uo.exec(n),a=Uo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dh(t,c===void 0?new Pl(o,i,e):new Il(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Ll(o),Dh(t,d)),t=d}}}var _s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);D0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Uh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var U0=37297,N0=0;function F0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nh=new tt;function O0(i){ct._getMatrix(Nh,ct.workingColorSpace,i);let e=`mat3( ${Nh.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Na:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+F0(i.getShaderSource(e),a)}else return s}function k0(i,e){let t=O0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function B0(i,e){let t;switch(e){case hd:t="Linear";break;case ud:t="Reinhard";break;case dd:t="Cineon";break;case fd:t="ACESFilmic";break;case pd:t="AgX";break;case md:t="Neutral";break;case uc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qr=new I;function z0(){ct.getLuminanceCoefficients(qr);let i=qr.x.toFixed(4),e=qr.y.toFixed(4),t=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function V0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function js(i){return i!==""}function Oh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(W0,X0)}var q0=new Map;function X0(i,e){let t=Qe[e];if(t===void 0){let n=q0.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dl(t)}var Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(i){return i.replace(Y0,$0)}function $0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function j0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===eu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function Z0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case Ms:e="ENVMAP_TYPE_CUBE";break;case Ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ms&&(e="ENVMAP_MODE_REFRACTION"),e}function K0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tu:e="ENVMAP_BLENDING_MULTIPLY";break;case ld:e="ENVMAP_BLENDING_MIX";break;case cd:e="ENVMAP_BLENDING_ADD";break}return e}function Q0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function eg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=j0(t),c=Z0(t),u=J0(t),d=K0(t),h=Q0(t),f=H0(t),m=V0(r),x=s.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(js).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(js).join(`
`),p.length>0&&(p+=`
`)):(g=[zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?Qe.tonemapping_pars_fragment:"",t.toneMapping!==_i?B0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,k0("linearToOutputTexel",t.outputColorSpace),z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(js).join(`
`)),a=Dl(a),a=Oh(a,t),a=kh(a,t),o=Dl(o),o=Oh(o,t),o=kh(o,t),a=Bh(a),o=Bh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+g+a,_=M+p+o,N=Uh(s,s.VERTEX_SHADER,v),T=Uh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,N),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(P){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(N).trim(),q=s.getShaderInfoLog(T).trim(),ne=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,N,T);else{let oe=Fh(s,N,"vertex"),Z=Fh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+oe+`
`+Z)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||q==="")&&(j=!1);j&&(P.diagnostics={runnable:ne,programLog:W,vertexShader:{log:z,prefix:g},fragmentShader:{log:q,prefix:p}})}s.deleteShader(N),s.deleteShader(T),D=new _s(s,x),S=G0(s,x)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,U0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=T,this}var tg=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nl(e),t.set(e,n)),n}},Nl=class{constructor(e){this.id=tg++,this.code=e,this.usedTimes=0}};function ng(i,e,t,n,s,r,a){let o=new ca,l=new Ul,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,y,P,W,z){let q=W.fog,ne=z.geometry,j=S.isMeshStandardMaterial?W.environment:null,oe=(S.isMeshStandardMaterial?t:e).get(S.envMap||j),Z=oe&&oe.mapping===Ua?oe.image.height:null,ye=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let Ce=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,De=Ce!==void 0?Ce.length:0,$e=0;ne.morphAttributes.position!==void 0&&($e=1),ne.morphAttributes.normal!==void 0&&($e=2),ne.morphAttributes.color!==void 0&&($e=3);let lt,te,fe,Ne;if(ye){let it=kn[ye];lt=it.vertexShader,te=it.fragmentShader}else lt=S.vertexShader,te=S.fragmentShader,l.update(S),fe=l.getVertexShaderID(S),Ne=l.getFragmentShaderID(S);let me=i.getRenderTarget(),He=i.state.buffers.depth.getReversed(),Ye=z.isInstancedMesh===!0,Xe=z.isBatchedMesh===!0,st=!!S.map,re=!!S.matcap,ue=!!oe,R=!!S.aoMap,Fe=!!S.lightMap,le=!!S.bumpMap,Me=!!S.normalMap,_e=!!S.displacementMap,Ve=!!S.emissiveMap,Re=!!S.metalnessMap,E=!!S.roughnessMap,b=S.anisotropy>0,H=S.clearcoat>0,ee=S.dispersion>0,se=S.iridescence>0,Q=S.sheen>0,Ue=S.transmission>0,Ee=b&&!!S.anisotropyMap,Pe=H&&!!S.clearcoatMap,We=H&&!!S.clearcoatNormalMap,he=H&&!!S.clearcoatRoughnessMap,A=se&&!!S.iridescenceMap,O=se&&!!S.iridescenceThicknessMap,F=Q&&!!S.sheenColorMap,U=Q&&!!S.sheenRoughnessMap,$=!!S.specularMap,J=!!S.specularColorMap,Se=!!S.specularIntensityMap,L=Ue&&!!S.transmissionMap,ae=Ue&&!!S.thicknessMap,V=!!S.gradientMap,K=!!S.alphaMap,ge=S.alphaTest>0,de=!!S.alphaHash,Ge=!!S.extensions,nt=_i;S.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Rt={shaderID:ye,shaderType:S.type,shaderName:S.name,vertexShader:lt,fragmentShader:te,defines:S.defines,customVertexShaderID:fe,customFragmentShaderID:Ne,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Xe,batchingColor:Xe&&z._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&z.instanceColor!==null,instancingMorph:Ye&&z.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Rs,alphaToCoverage:!!S.alphaToCoverage,map:st,matcap:re,envMap:ue,envMapMode:ue&&oe.mapping,envMapCubeUVHeight:Z,aoMap:R,lightMap:Fe,bumpMap:le,normalMap:Me,displacementMap:h&&_e,emissiveMap:Ve,normalMapObjectSpace:Me&&S.normalMapType===vd,normalMapTangentSpace:Me&&S.normalMapType===fu,metalnessMap:Re,roughnessMap:E,anisotropy:b,anisotropyMap:Ee,clearcoat:H,clearcoatMap:Pe,clearcoatNormalMap:We,clearcoatRoughnessMap:he,dispersion:ee,iridescence:se,iridescenceMap:A,iridescenceThicknessMap:O,sheen:Q,sheenColorMap:F,sheenRoughnessMap:U,specularMap:$,specularColorMap:J,specularIntensityMap:Se,transmission:Ue,transmissionMap:L,thicknessMap:ae,gradientMap:V,opaque:S.transparent===!1&&S.blending===ms&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:ge,alphaHash:de,combine:S.combine,mapUv:st&&x(S.map.channel),aoMapUv:R&&x(S.aoMap.channel),lightMapUv:Fe&&x(S.lightMap.channel),bumpMapUv:le&&x(S.bumpMap.channel),normalMapUv:Me&&x(S.normalMap.channel),displacementMapUv:_e&&x(S.displacementMap.channel),emissiveMapUv:Ve&&x(S.emissiveMap.channel),metalnessMapUv:Re&&x(S.metalnessMap.channel),roughnessMapUv:E&&x(S.roughnessMap.channel),anisotropyMapUv:Ee&&x(S.anisotropyMap.channel),clearcoatMapUv:Pe&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:We&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:A&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:O&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:F&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:U&&x(S.sheenRoughnessMap.channel),specularMapUv:$&&x(S.specularMap.channel),specularColorMapUv:J&&x(S.specularColorMap.channel),specularIntensityMapUv:Se&&x(S.specularIntensityMap.channel),transmissionMapUv:L&&x(S.transmissionMap.channel),thicknessMapUv:ae&&x(S.thicknessMap.channel),alphaMapUv:K&&x(S.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Me||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!ne.attributes.uv&&(st||K),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:He,skinning:z.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:$e,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:st&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===gt,decodeVideoTextureEmissive:Ve&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===gt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Zt,flipSided:S.side===sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&S.extensions.multiDraw===!0||Xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(y,S),v(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let y=m[S.type],P;if(y){let W=kn[y];P=qd.clone(W.uniforms)}else P=S.uniforms;return P}function N(S,y){let P;for(let W=0,z=u.length;W<z;W++){let q=u[W];if(q.cacheKey===y){P=q,++P.usedTimes;break}}return P===void 0&&(P=new eg(i,y,S,r),u.push(P)),P}function T(S){if(--S.usedTimes===0){let y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function C(S){l.remove(S)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:N,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:D}}function ig(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,h,f,m,x,g){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},i[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function o(d,h,f,m,x,g){let p=a(d,h,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,h,f,m,x,g){let p=a(d,h,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||sg),n.length>1&&n.sort(h||Hh),s.length>1&&s.sort(h||Hh)}function u(){for(let d=e,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function rg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Vh,i.set(n,[a])):s>=r.length?(a=new Vh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new qe};break;case"SpotLight":t={position:new I,direction:new I,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lg=0;function cg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hg(i){let e=new ag,t=og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new bt,a=new bt;function o(c){let u=0,d=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,M=0,v=0,_=0,N=0,T=0,C=0;c.sort(cg);for(let S=0,y=c.length;S<y;S++){let P=c[S],W=P.color,z=P.intensity,q=P.distance,ne=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=W.r*z,d+=W.g*z,h+=W.b*z;else if(P.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(P.sh.coefficients[j],z);C++}else if(P.isDirectionalLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let oe=P.shadow,Z=t.get(P);Z.shadowIntensity=oe.intensity,Z.shadowBias=oe.bias,Z.shadowNormalBias=oe.normalBias,Z.shadowRadius=oe.radius,Z.shadowMapSize=oe.mapSize,n.directionalShadow[f]=Z,n.directionalShadowMap[f]=ne,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=j,f++}else if(P.isSpotLight){let j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(W).multiplyScalar(z),j.distance=q,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,n.spot[x]=j;let oe=P.shadow;if(P.map&&(n.spotLightMap[N]=P.map,N++,oe.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=oe.matrix,P.castShadow){let Z=t.get(P);Z.shadowIntensity=oe.intensity,Z.shadowBias=oe.bias,Z.shadowNormalBias=oe.normalBias,Z.shadowRadius=oe.radius,Z.shadowMapSize=oe.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=ne,_++}x++}else if(P.isRectAreaLight){let j=e.get(P);j.color.copy(W).multiplyScalar(z),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=j,g++}else if(P.isPointLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let oe=P.shadow,Z=t.get(P);Z.shadowIntensity=oe.intensity,Z.shadowBias=oe.bias,Z.shadowNormalBias=oe.normalBias,Z.shadowRadius=oe.radius,Z.shadowMapSize=oe.mapSize,Z.shadowCameraNear=oe.camera.near,Z.shadowCameraFar=oe.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=ne,n.pointShadowMatrix[m]=P.shadow.matrix,v++}n.point[m]=j,m++}else if(P.isHemisphereLight){let j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(z),j.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=j,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let D=n.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==v||D.numSpotShadows!==_||D.numSpotMaps!==N||D.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+N-T,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,D.directionalLength=f,D.pointLength=m,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=v,D.numSpotShadows=_,D.numSpotMaps=N,D.numLightProbes=C,n.version=lg++)}function l(c,u){let d=0,h=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Gh(i){let e=new hg(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ug(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Gh(i),e.set(s,[o])):r>=a.length?(o=new Gh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fl=class extends ai{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ol=class extends ai{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
}`;function pg(i,e,t){let n=new ir,s=new xe,r=new xe,a=new pt,o=new Fl({depthPacking:_d}),l=new Ol,c={},u=t.maxTextureSize,d={[vi]:sn,[sn]:vi,[Zt]:Zt},h=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:dg,fragmentShader:fg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Tt;m.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eu;let p=this.type;this.render=function(T,C,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),W=i.state;W.setBlending(xi),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let z=p!==ei&&this.type===ei,q=p===ei&&this.type!==ei;for(let ne=0,j=T.length;ne<j;ne++){let oe=T[ne],Z=oe.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ye=Z.getFrameExtents();if(s.multiply(ye),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ye.x),s.x=r.x*ye.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ye.y),s.y=r.y*ye.y,Z.mapSize.y=r.y)),Z.map===null||z===!0||q===!0){let De=this.type!==ei?{minFilter:fn,magFilter:fn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Pn(s.x,s.y,De),Z.map.texture.name=oe.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let Ce=Z.getViewportCount();for(let De=0;De<Ce;De++){let $e=Z.getViewport(De);a.set(r.x*$e.x,r.y*$e.y,r.x*$e.z,r.y*$e.w),W.viewport(a),Z.updateMatrices(oe,De),n=Z.getFrustum(),_(C,D,Z.camera,oe,this.type)}Z.isPointLightShadow!==!0&&this.type===ei&&M(Z,D),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,y,P)};function M(T,C){let D=e.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Pn(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,D,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,D,f,x,null)}function v(T,C,D,S){let y=null,P=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let W=y.uuid,z=C.uuid,q=c[W];q===void 0&&(q={},c[W]=q);let ne=q[z];ne===void 0&&(ne=y.clone(),q[z]=ne,C.addEventListener("dispose",N)),y=ne}if(y.visible=C.visible,y.wireframe=C.wireframe,S===ei?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let W=i.properties.get(y);W.light=D}return y}function _(T,C,D,S,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===ei)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let z=e.update(T),q=T.material;if(Array.isArray(q)){let ne=z.groups;for(let j=0,oe=ne.length;j<oe;j++){let Z=ne[j],ye=q[Z.materialIndex];if(ye&&ye.visible){let Ce=v(T,ye,S,y);T.onBeforeShadow(i,T,C,D,z,Ce,Z),i.renderBufferDirect(D,null,z,Ce,T,Z),T.onAfterShadow(i,T,C,D,z,Ce,Z)}}}else if(q.visible){let ne=v(T,q,S,y);T.onBeforeShadow(i,T,C,D,z,ne,null),i.renderBufferDirect(D,null,z,ne,T,null),T.onAfterShadow(i,T,C,D,z,ne,null)}}let W=T.children;for(let z=0,q=W.length;z<q;z++)_(W[z],C,D,S,y)}function N(T){T.target.removeEventListener("dispose",N);for(let D in c){let S=c[D],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var mg={[Ho]:tr,[Vo]:qo,[Go]:Xo,[vs]:Wo,[tr]:Ho,[qo]:Vo,[Xo]:Go,[Wo]:vs};function gg(i,e){function t(){let L=!1,ae=new pt,V=null,K=new pt(0,0,0,0);return{setMask:function(ge){V!==ge&&!L&&(i.colorMask(ge,ge,ge,ge),V=ge)},setLocked:function(ge){L=ge},setClear:function(ge,de,Ge,nt,Rt){Rt===!0&&(ge*=nt,de*=nt,Ge*=nt),ae.set(ge,de,Ge,nt),K.equals(ae)===!1&&(i.clearColor(ge,de,Ge,nt),K.copy(ae))},reset:function(){L=!1,V=null,K.set(-1,0,0,0)}}}function n(){let L=!1,ae=!1,V=null,K=null,ge=null;return{setReversed:function(de){if(ae!==de){let Ge=e.get("EXT_clip_control");ae?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let nt=ge;ge=null,this.setClear(nt)}ae=de},getReversed:function(){return ae},setTest:function(de){de?me(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(de){V!==de&&!L&&(i.depthMask(de),V=de)},setFunc:function(de){if(ae&&(de=mg[de]),K!==de){switch(de){case Ho:i.depthFunc(i.NEVER);break;case tr:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=de}},setLocked:function(de){L=de},setClear:function(de){ge!==de&&(ae&&(de=1-de),i.clearDepth(de),ge=de)},reset:function(){L=!1,V=null,K=null,ge=null,ae=!1}}}function s(){let L=!1,ae=null,V=null,K=null,ge=null,de=null,Ge=null,nt=null,Rt=null;return{setTest:function(it){L||(it?me(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(it){ae!==it&&!L&&(i.stencilMask(it),ae=it)},setFunc:function(it,Sn,Yn){(V!==it||K!==Sn||ge!==Yn)&&(i.stencilFunc(it,Sn,Yn),V=it,K=Sn,ge=Yn)},setOp:function(it,Sn,Yn){(de!==it||Ge!==Sn||nt!==Yn)&&(i.stencilOp(it,Sn,Yn),de=it,Ge=Sn,nt=Yn)},setLocked:function(it){L=it},setClear:function(it){Rt!==it&&(i.clearStencil(it),Rt=it)},reset:function(){L=!1,ae=null,V=null,K=null,ge=null,de=null,Ge=null,nt=null,Rt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,v=null,_=null,N=null,T=null,C=new qe(0,0,0),D=0,S=!1,y=null,P=null,W=null,z=null,q=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,oe=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Z)[1]),j=oe>=1):Z.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),j=oe>=2);let ye=null,Ce={},De=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),lt=new pt().fromArray(De),te=new pt().fromArray($e);function fe(L,ae,V,K){let ge=new Uint8Array(4),de=i.createTexture();i.bindTexture(L,de),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<V;Ge++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ae+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return de}let Ne={};Ne[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(vs),le(!1),Me(Xc),me(i.CULL_FACE),R(xi);function me(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function He(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Ye(L,ae){return d[L]!==ae?(i.bindFramebuffer(L,ae),d[L]=ae,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Xe(L,ae){let V=f,K=!1;if(L){V=h.get(ae),V===void 0&&(V=[],h.set(ae,V));let ge=L.textures;if(V.length!==ge.length||V[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Ge=ge.length;de<Ge;de++)V[de]=i.COLOR_ATTACHMENT0+de;V.length=ge.length,K=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,K=!0);K&&i.drawBuffers(V)}function st(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let re={[Ui]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};re[$u]=i.MIN,re[ju]=i.MAX;let ue={[Zu]:i.ZERO,[hc]:i.ONE,[Ju]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[td]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Ku]:i.ONE_MINUS_SRC_COLOR,[er]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[ed]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function R(L,ae,V,K,ge,de,Ge,nt,Rt,it){if(L===xi){x===!0&&(He(i.BLEND),x=!1);return}if(x===!1&&(me(i.BLEND),x=!0),L!==cc){if(L!==g||it!==S){if((p!==Ui||_!==Ui)&&(i.blendEquation(i.FUNC_ADD),p=Ui,_=Ui),it)switch(L){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,v=null,N=null,T=null,C.set(0,0,0),D=0,g=L,S=it}return}ge=ge||ae,de=de||V,Ge=Ge||K,(ae!==p||ge!==_)&&(i.blendEquationSeparate(re[ae],re[ge]),p=ae,_=ge),(V!==M||K!==v||de!==N||Ge!==T)&&(i.blendFuncSeparate(ue[V],ue[K],ue[de],ue[Ge]),M=V,v=K,N=de,T=Ge),(nt.equals(C)===!1||Rt!==D)&&(i.blendColor(nt.r,nt.g,nt.b,Rt),C.copy(nt),D=Rt),g=L,S=!1}function Fe(L,ae){L.side===Zt?He(i.CULL_FACE):me(i.CULL_FACE);let V=L.side===sn;ae&&(V=!V),le(V),L.blending===ms&&L.transparent===!1?R(xi):R(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let K=L.stencilWrite;o.setTest(K),K&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ve(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function Me(L){L!==Wu?(me(i.CULL_FACE),L!==P&&(L===Xc?i.cullFace(i.BACK):L===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),P=L}function _e(L){L!==W&&(j&&i.lineWidth(L),W=L)}function Ve(L,ae,V){L?(me(i.POLYGON_OFFSET_FILL),(z!==ae||q!==V)&&(i.polygonOffset(ae,V),z=ae,q=V)):He(i.POLYGON_OFFSET_FILL)}function Re(L){L?me(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function E(L){L===void 0&&(L=i.TEXTURE0+ne-1),ye!==L&&(i.activeTexture(L),ye=L)}function b(L,ae,V){V===void 0&&(ye===null?V=i.TEXTURE0+ne-1:V=ye);let K=Ce[V];K===void 0&&(K={type:void 0,texture:void 0},Ce[V]=K),(K.type!==L||K.texture!==ae)&&(ye!==V&&(i.activeTexture(V),ye=V),i.bindTexture(L,ae||Ne[L]),K.type=L,K.texture=ae)}function H(){let L=Ce[ye];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ue(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function We(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function A(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function F(L){lt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),lt.copy(L))}function U(L){te.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),te.copy(L))}function $(L,ae){let V=c.get(ae);V===void 0&&(V=new WeakMap,c.set(ae,V));let K=V.get(L);K===void 0&&(K=i.getUniformBlockIndex(ae,L.name),V.set(L,K))}function J(L,ae){let K=c.get(ae).get(L);l.get(ae)!==K&&(i.uniformBlockBinding(ae,K,L.__bindingPointIndex),l.set(ae,K))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ye=null,Ce={},d={},h=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,v=null,_=null,N=null,T=null,C=new qe(0,0,0),D=0,S=!1,y=null,P=null,W=null,z=null,q=null,lt.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:He,bindFramebuffer:Ye,drawBuffers:Xe,useProgram:st,setBlending:R,setMaterial:Fe,setFlipSided:le,setCullFace:Me,setLineWidth:_e,setPolygonOffset:Ve,setScissorTest:Re,activeTexture:E,bindTexture:b,unbindTexture:H,compressedTexImage2D:ee,compressedTexImage3D:se,texImage2D:A,texImage3D:O,updateUBOMapping:$,uniformBlockBinding:J,texStorage2D:We,texStorage3D:he,texSubImage2D:Q,texSubImage3D:Ue,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Pe,scissor:F,viewport:U,reset:Se}}function Wh(i,e,t,n){let s=xg(n);switch(t){case au:return i*e;case lu:return i*e;case cu:return i*e*2;case hu:return i*e/s.components*s.byteLength;case mc:return i*e/s.components*s.byteLength;case uu:return i*e*2/s.components*s.byteLength;case gc:return i*e*2/s.components*s.byteLength;case ou:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case xc:return i*e*4/s.components*s.byteLength;case Kr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:case el:return Math.max(i,16)*Math.max(e,8)/4;case Jo:case Qo:return Math.max(i,8)*Math.max(e,8)/2;case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case na:case _l:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case du:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ml:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xg(i){switch(i){case ri:case iu:return{byteLength:1,components:1};case nr:case su:case Xi:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case Bi:case dc:case ni:return{byteLength:4,components:1};case ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _g(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return f?new OffscreenCanvas(E,b):ra("canvas")}function x(E,b,H){let ee=1,se=Re(E);if((se.width>H||se.height>H)&&(ee=H/Math.max(se.width,se.height)),ee<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Q=Math.floor(ee*se.width),Ue=Math.floor(ee*se.height);d===void 0&&(d=m(Q,Ue));let Ee=b?m(Q,Ue):d;return Ee.width=Q,Ee.height=Ue,Ee.getContext("2d").drawImage(E,0,0,Q,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+Ue+")."),Ee}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,b,H,ee,se=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Q=b;if(b===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),b===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),b===i.RGBA){let Ue=se?Na:ct.getTransfer(ee);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=Ue===gt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(E,b){let H;return E?b===null||b===Bi||b===bs?H=i.DEPTH24_STENCIL8:b===ni?H=i.DEPTH32F_STENCIL8:b===nr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Bi||b===bs?H=i.DEPTH_COMPONENT24:b===ni?H=i.DEPTH_COMPONENT32F:b===nr&&(H=i.DEPTH_COMPONENT16),H}function N(E,b){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==fn&&E.minFilter!==vn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function T(E){let b=E.target;b.removeEventListener("dispose",T),D(b),b.isVideoTexture&&u.delete(b)}function C(E){let b=E.target;b.removeEventListener("dispose",C),y(b)}function D(E){let b=n.get(E);if(b.__webglInit===void 0)return;let H=E.source,ee=h.get(H);if(ee){let se=ee[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(E),Object.keys(ee).length===0&&h.delete(H)}n.remove(E)}function S(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let H=E.source,ee=h.get(H);delete ee[b.__cacheKey],a.memory.textures--}function y(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let se=0;se<b.__webglFramebuffer[ee].length;se++)i.deleteFramebuffer(b.__webglFramebuffer[ee][se]);else i.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[ee]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=E.textures;for(let ee=0,se=H.length;ee<se;ee++){let Q=n.get(H[ee]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(H[ee])}n.remove(E)}let P=0;function W(){P=0}function z(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function q(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function ne(E,b){let H=n.get(E);if(E.isVideoTexture&&_e(E),E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){let ee=E.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(H,E,b);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function j(E,b){let H=n.get(E);if(E.version>0&&H.__version!==E.version){te(H,E,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function oe(E,b){let H=n.get(E);if(E.version>0&&H.__version!==E.version){te(H,E,b);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function Z(E,b){let H=n.get(E);if(E.version>0&&H.__version!==E.version){fe(H,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let ye={[jo]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},Ce={[fn]:i.NEAREST,[gd]:i.NEAREST_MIPMAP_NEAREST,[Er]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},De={[yd]:i.NEVER,[Td]:i.ALWAYS,[Md]:i.LESS,[pu]:i.LEQUAL,[bd]:i.EQUAL,[Ed]:i.GEQUAL,[wd]:i.GREATER,[Sd]:i.NOTEQUAL};function $e(E,b){if(b.type===ni&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===vn||b.magFilter===so||b.magFilter===Er||b.magFilter===ki||b.minFilter===vn||b.minFilter===so||b.minFilter===Er||b.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ye[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ye[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ye[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ce[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ce[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,De[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===fn||b.minFilter!==Er&&b.minFilter!==ki||b.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function lt(E,b){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",T));let ee=b.source,se=h.get(ee);se===void 0&&(se={},h.set(ee,se));let Q=q(b);if(Q!==E.__cacheKey){se[Q]===void 0&&(se[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),se[Q].usedTimes++;let Ue=se[E.__cacheKey];Ue!==void 0&&(se[E.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(b)),E.__cacheKey=Q,E.__webglTexture=se[Q].texture}return H}function te(E,b,H){let ee=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ee=i.TEXTURE_3D);let se=lt(E,b),Q=b.source;t.bindTexture(ee,E.__webglTexture,i.TEXTURE0+H);let Ue=n.get(Q);if(Q.version!==Ue.__version||se===!0){t.activeTexture(i.TEXTURE0+H);let Ee=ct.getPrimaries(ct.workingColorSpace),Pe=b.colorSpace===Bn?null:ct.getPrimaries(b.colorSpace),We=b.colorSpace===Bn||Ee===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let he=x(b.image,!1,s.maxTextureSize);he=Ve(b,he);let A=r.convert(b.format,b.colorSpace),O=r.convert(b.type),F=v(b.internalFormat,A,O,b.colorSpace,b.isVideoTexture);$e(ee,b);let U,$=b.mipmaps,J=b.isVideoTexture!==!0,Se=Ue.__version===void 0||se===!0,L=Q.dataReady,ae=N(b,he);if(b.isDepthTexture)F=_(b.format===ws,b.type),Se&&(J?t.texStorage2D(i.TEXTURE_2D,1,F,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,F,he.width,he.height,0,A,O,null));else if(b.isDataTexture)if($.length>0){J&&Se&&t.texStorage2D(i.TEXTURE_2D,ae,F,$[0].width,$[0].height);for(let V=0,K=$.length;V<K;V++)U=$[V],J?L&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,U.width,U.height,A,O,U.data):t.texImage2D(i.TEXTURE_2D,V,F,U.width,U.height,0,A,O,U.data);b.generateMipmaps=!1}else J?(Se&&t.texStorage2D(i.TEXTURE_2D,ae,F,he.width,he.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,A,O,he.data)):t.texImage2D(i.TEXTURE_2D,0,F,he.width,he.height,0,A,O,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){J&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,F,$[0].width,$[0].height,he.depth);for(let V=0,K=$.length;V<K;V++)if(U=$[V],b.format!==Cn)if(A!==null)if(J){if(L)if(b.layerUpdates.size>0){let ge=Wh(U.width,U.height,b.format,b.type);for(let de of b.layerUpdates){let Ge=U.data.subarray(de*ge/U.data.BYTES_PER_ELEMENT,(de+1)*ge/U.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,de,U.width,U.height,1,A,Ge)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,U.width,U.height,he.depth,A,U.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,F,U.width,U.height,he.depth,0,U.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,U.width,U.height,he.depth,A,O,U.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,F,U.width,U.height,he.depth,0,A,O,U.data)}else{J&&Se&&t.texStorage2D(i.TEXTURE_2D,ae,F,$[0].width,$[0].height);for(let V=0,K=$.length;V<K;V++)U=$[V],b.format!==Cn?A!==null?J?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,U.width,U.height,A,U.data):t.compressedTexImage2D(i.TEXTURE_2D,V,F,U.width,U.height,0,U.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?L&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,U.width,U.height,A,O,U.data):t.texImage2D(i.TEXTURE_2D,V,F,U.width,U.height,0,A,O,U.data)}else if(b.isDataArrayTexture)if(J){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,F,he.width,he.height,he.depth),L)if(b.layerUpdates.size>0){let V=Wh(he.width,he.height,b.format,b.type);for(let K of b.layerUpdates){let ge=he.data.subarray(K*V/he.data.BYTES_PER_ELEMENT,(K+1)*V/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,he.width,he.height,1,A,O,ge)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,A,O,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,he.width,he.height,he.depth,0,A,O,he.data);else if(b.isData3DTexture)J?(Se&&t.texStorage3D(i.TEXTURE_3D,ae,F,he.width,he.height,he.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,A,O,he.data)):t.texImage3D(i.TEXTURE_3D,0,F,he.width,he.height,he.depth,0,A,O,he.data);else if(b.isFramebufferTexture){if(Se)if(J)t.texStorage2D(i.TEXTURE_2D,ae,F,he.width,he.height);else{let V=he.width,K=he.height;for(let ge=0;ge<ae;ge++)t.texImage2D(i.TEXTURE_2D,ge,F,V,K,0,A,O,null),V>>=1,K>>=1}}else if($.length>0){if(J&&Se){let V=Re($[0]);t.texStorage2D(i.TEXTURE_2D,ae,F,V.width,V.height)}for(let V=0,K=$.length;V<K;V++)U=$[V],J?L&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,A,O,U):t.texImage2D(i.TEXTURE_2D,V,F,A,O,U);b.generateMipmaps=!1}else if(J){if(Se){let V=Re(he);t.texStorage2D(i.TEXTURE_2D,ae,F,V.width,V.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,A,O,he)}else t.texImage2D(i.TEXTURE_2D,0,F,A,O,he);g(b)&&p(ee),Ue.__version=Q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function fe(E,b,H){if(b.image.length!==6)return;let ee=lt(E,b),se=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+H);let Q=n.get(se);if(se.version!==Q.__version||ee===!0){t.activeTexture(i.TEXTURE0+H);let Ue=ct.getPrimaries(ct.workingColorSpace),Ee=b.colorSpace===Bn?null:ct.getPrimaries(b.colorSpace),Pe=b.colorSpace===Bn||Ue===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let We=b.isCompressedTexture||b.image[0].isCompressedTexture,he=b.image[0]&&b.image[0].isDataTexture,A=[];for(let K=0;K<6;K++)!We&&!he?A[K]=x(b.image[K],!0,s.maxCubemapSize):A[K]=he?b.image[K].image:b.image[K],A[K]=Ve(b,A[K]);let O=A[0],F=r.convert(b.format,b.colorSpace),U=r.convert(b.type),$=v(b.internalFormat,F,U,b.colorSpace),J=b.isVideoTexture!==!0,Se=Q.__version===void 0||ee===!0,L=se.dataReady,ae=N(b,O);$e(i.TEXTURE_CUBE_MAP,b);let V;if(We){J&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,$,O.width,O.height);for(let K=0;K<6;K++){V=A[K].mipmaps;for(let ge=0;ge<V.length;ge++){let de=V[ge];b.format!==Cn?F!==null?J?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,de.width,de.height,F,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,$,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,de.width,de.height,F,U,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,$,de.width,de.height,0,F,U,de.data)}}}else{if(V=b.mipmaps,J&&Se){V.length>0&&ae++;let K=Re(A[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,$,K.width,K.height)}for(let K=0;K<6;K++)if(he){J?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,A[K].width,A[K].height,F,U,A[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$,A[K].width,A[K].height,0,F,U,A[K].data);for(let ge=0;ge<V.length;ge++){let Ge=V[ge].image[K].image;J?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,Ge.width,Ge.height,F,U,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,$,Ge.width,Ge.height,0,F,U,Ge.data)}}else{J?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,F,U,A[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$,F,U,A[K]);for(let ge=0;ge<V.length;ge++){let de=V[ge];J?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,F,U,de.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,$,F,U,de.image[K])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),Q.__version=se.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Ne(E,b,H,ee,se,Q){let Ue=r.convert(H.format,H.colorSpace),Ee=r.convert(H.type),Pe=v(H.internalFormat,Ue,Ee,H.colorSpace),We=n.get(b),he=n.get(H);if(he.__renderTarget=b,!We.__hasExternalTextures){let A=Math.max(1,b.width>>Q),O=Math.max(1,b.height>>Q);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Q,Pe,A,O,b.depth,0,Ue,Ee,null):t.texImage2D(se,Q,Pe,A,O,0,Ue,Ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,se,he.__webglTexture,0,le(b)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,se,he.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(E,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let ee=b.depthTexture,se=ee&&ee.isDepthTexture?ee.type:null,Q=_(b.stencilBuffer,se),Ue=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=le(b);Me(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,Q,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,E)}else{let ee=b.textures;for(let se=0;se<ee.length;se++){let Q=ee[se],Ue=r.convert(Q.format,Q.colorSpace),Ee=r.convert(Q.type),Pe=v(Q.internalFormat,Ue,Ee,Q.colorSpace),We=le(b);H&&Me(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Pe,b.width,b.height):Me(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,Pe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(b.depthTexture);ee.__renderTarget=b,(!ee.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ne(b.depthTexture,0);let se=ee.__webglTexture,Q=le(b);if(b.depthTexture.format===gs)Me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(b.depthTexture.format===ws)Me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ye(E){let b=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let ee=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ee){let se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ee.removeEventListener("dispose",se)};ee.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=ee}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");He(b.__webglFramebuffer,E)}else if(H){b.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ee]),b.__webglDepthbuffer[ee]===void 0)b.__webglDepthbuffer[ee]=i.createRenderbuffer(),me(b.__webglDepthbuffer[ee],E,!1);else{let se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),me(b.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(E,b,H){let ee=n.get(E);b!==void 0&&Ne(ee.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ye(E)}function st(E){let b=E.texture,H=n.get(E),ee=n.get(b);E.addEventListener("dispose",C);let se=E.textures,Q=E.isWebGLCubeRenderTarget===!0,Ue=se.length>1;if(Ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=b.version,a.memory.textures++),Q){H.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[Ee]=[];for(let Pe=0;Pe<b.mipmaps.length;Pe++)H.__webglFramebuffer[Ee][Pe]=i.createFramebuffer()}else H.__webglFramebuffer[Ee]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let Ee=0;Ee<b.mipmaps.length;Ee++)H.__webglFramebuffer[Ee]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let Ee=0,Pe=se.length;Ee<Pe;Ee++){let We=n.get(se[Ee]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Me(E)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Ee=0;Ee<se.length;Ee++){let Pe=se[Ee];H.__webglColorRenderbuffer[Ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Ee]);let We=r.convert(Pe.format,Pe.colorSpace),he=r.convert(Pe.type),A=v(Pe.internalFormat,We,he,Pe.colorSpace,E.isXRRenderTarget===!0),O=le(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,O,A,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,H.__webglColorRenderbuffer[Ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),me(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),$e(i.TEXTURE_CUBE_MAP,b);for(let Ee=0;Ee<6;Ee++)if(b.mipmaps&&b.mipmaps.length>0)for(let Pe=0;Pe<b.mipmaps.length;Pe++)Ne(H.__webglFramebuffer[Ee][Pe],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pe);else Ne(H.__webglFramebuffer[Ee],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);g(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Ee=0,Pe=se.length;Ee<Pe;Ee++){let We=se[Ee],he=n.get(We);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),$e(i.TEXTURE_2D,We),Ne(H.__webglFramebuffer,E,We,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,0),g(We)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Ee=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ee=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ee.__webglTexture),$e(Ee,b),b.mipmaps&&b.mipmaps.length>0)for(let Pe=0;Pe<b.mipmaps.length;Pe++)Ne(H.__webglFramebuffer[Pe],E,b,i.COLOR_ATTACHMENT0,Ee,Pe);else Ne(H.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,Ee,0);g(b)&&p(Ee),t.unbindTexture()}E.depthBuffer&&Ye(E)}function re(E){let b=E.textures;for(let H=0,ee=b.length;H<ee;H++){let se=b[H];if(g(se)){let Q=M(E),Ue=n.get(se).__webglTexture;t.bindTexture(Q,Ue),p(Q),t.unbindTexture()}}}let ue=[],R=[];function Fe(E){if(E.samples>0){if(Me(E)===!1){let b=E.textures,H=E.width,ee=E.height,se=i.COLOR_BUFFER_BIT,Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(E),Ee=b.length>1;if(Ee)for(let Pe=0;Pe<b.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Pe=0;Pe<b.length;Pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),Ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);let We=n.get(b[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,H,ee,0,0,H,ee,se,i.NEAREST),l===!0&&(ue.length=0,R.length=0,ue.push(i.COLOR_ATTACHMENT0+Pe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ue.push(Q),R.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ee)for(let Pe=0;Pe<b.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);let We=n.get(b[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function le(E){return Math.min(s.maxSamples,E.samples)}function Me(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _e(E){let b=a.render.frame;u.get(E)!==b&&(u.set(E,b),E.update())}function Ve(E,b){let H=E.colorSpace,ee=E.format,se=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==Rs&&H!==Bn&&(ct.getTransfer(H)===gt?(ee!==Cn||se!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Re(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.setTexture2D=ne,this.setTexture2DArray=j,this.setTexture3D=oe,this.setTextureCube=Z,this.rebindTextures=Xe,this.setupRenderTarget=st,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Me}function vg(i,e){function t(n,s=Bn){let r,a=ct.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return i.BYTE;if(n===su)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Xi)return i.HALF_FLOAT;if(n===au)return i.ALPHA;if(n===ou)return i.RGB;if(n===Cn)return i.RGBA;if(n===lu)return i.LUMINANCE;if(n===cu)return i.LUMINANCE_ALPHA;if(n===gs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===hu)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===uu)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===Kr||n===Qr||n===ea||n===ta)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Ko||n===Qo||n===el)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===nl)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===na||n===_l||n===vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===na)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===du||n===yl||n===Ml||n===bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var kl=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Dt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bg=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:Mg,fragmentShader:bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,x=new Bl,g=t.getContextAttributes(),p=null,M=null,v=[],_=[],N=new xe,T=null,C=new jt;C.viewport=new pt;let D=new jt;D.viewport=new pt;let S=[C,D],y=new kl,P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let fe=v[te];return fe===void 0&&(fe=new Zs,v[te]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(te){let fe=v[te];return fe===void 0&&(fe=new Zs,v[te]=fe),fe.getGripSpace()},this.getHand=function(te){let fe=v[te];return fe===void 0&&(fe=new Zs,v[te]=fe),fe.getHandSpace()};function z(te){let fe=_.indexOf(te.inputSource);if(fe===-1)return;let Ne=v[fe];Ne!==void 0&&(Ne.update(te.inputSource,te.frame,c||a),Ne.dispatchEvent({type:te.type,data:te.inputSource}))}function q(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ne);for(let te=0;te<v.length;te++){let fe=_[te];fe!==null&&(_[te]=null,v[te].disconnect(fe))}P=null,W=null,x.reset(),e.setRenderTarget(p),f=null,h=null,d=null,s=null,M=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ne),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){let fe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let fe=null,Ne=null,me=null;g.depth&&(me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=g.stencil?ws:gs,Ne=g.stencil?bs:Bi);let He={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer(He),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Pn(h.textureWidth,h.textureHeight,{format:Cn,type:ri,depthTexture:new ga(h.textureWidth,h.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ne(te){for(let fe=0;fe<te.removed.length;fe++){let Ne=te.removed[fe],me=_.indexOf(Ne);me>=0&&(_[me]=null,v[me].disconnect(Ne))}for(let fe=0;fe<te.added.length;fe++){let Ne=te.added[fe],me=_.indexOf(Ne);if(me===-1){for(let Ye=0;Ye<v.length;Ye++)if(Ye>=_.length){_.push(Ne),me=Ye;break}else if(_[Ye]===null){_[Ye]=Ne,me=Ye;break}if(me===-1)break}let He=v[me];He&&He.connect(Ne)}}let j=new I,oe=new I;function Z(te,fe,Ne){j.setFromMatrixPosition(fe.matrixWorld),oe.setFromMatrixPosition(Ne.matrixWorld);let me=j.distanceTo(oe),He=fe.projectionMatrix.elements,Ye=Ne.projectionMatrix.elements,Xe=He[14]/(He[10]-1),st=He[14]/(He[10]+1),re=(He[9]+1)/He[5],ue=(He[9]-1)/He[5],R=(He[8]-1)/He[0],Fe=(Ye[8]+1)/Ye[0],le=Xe*R,Me=Xe*Fe,_e=me/(-R+Fe),Ve=_e*-R;if(fe.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ve),te.translateZ(_e),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),He[10]===-1)te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let Re=Xe+_e,E=st+_e,b=le-Ve,H=Me+(me-Ve),ee=re*st/E*Re,se=ue*st/E*Re;te.projectionMatrix.makePerspective(b,H,ee,se,Re,E),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function ye(te,fe){fe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(fe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let fe=te.near,Ne=te.far;x.texture!==null&&(x.depthNear>0&&(fe=x.depthNear),x.depthFar>0&&(Ne=x.depthFar)),y.near=D.near=C.near=fe,y.far=D.far=C.far=Ne,(P!==y.near||W!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,W=y.far),C.layers.mask=te.layers.mask|2,D.layers.mask=te.layers.mask|4,y.layers.mask=C.layers.mask|D.layers.mask;let me=te.parent,He=y.cameras;ye(y,me);for(let Ye=0;Ye<He.length;Ye++)ye(He[Ye],me);He.length===2?Z(y,C,D):y.projectionMatrix.copy(C.projectionMatrix),Ce(te,y,me)};function Ce(te,fe,Ne){Ne===null?te.matrix.copy(fe.matrixWorld):(te.matrix.copy(Ne.matrixWorld),te.matrix.invert(),te.matrix.multiply(fe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Sl*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let De=null;function $e(te,fe){if(u=fe.getViewerPose(c||a),m=fe,u!==null){let Ne=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let me=!1;Ne.length!==y.cameras.length&&(y.cameras.length=0,me=!0);for(let Ye=0;Ye<Ne.length;Ye++){let Xe=Ne[Ye],st=null;if(f!==null)st=f.getViewport(Xe);else{let ue=d.getViewSubImage(h,Xe);st=ue.viewport,Ye===0&&(e.setRenderTargetTextures(M,ue.colorTexture,h.ignoreDepthValues?void 0:ue.depthStencilTexture),e.setRenderTarget(M))}let re=S[Ye];re===void 0&&(re=new jt,re.layers.enable(Ye),re.viewport=new pt,S[Ye]=re),re.matrix.fromArray(Xe.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Xe.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(st.x,st.y,st.width,st.height),Ye===0&&(y.matrix.copy(re.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),me===!0&&y.cameras.push(re)}let He=s.enabledFeatures;if(He&&He.includes("depth-sensing")){let Ye=d.getDepthInformation(Ne[0]);Ye&&Ye.isValid&&Ye.texture&&x.init(e,Ye,s.renderState)}}for(let Ne=0;Ne<v.length;Ne++){let me=_[Ne],He=v[Ne];me!==null&&He!==void 0&&He.update(me,fe,c||a)}De&&De(te,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),m=null}let lt=new _u;lt.setAnimationLoop($e),this.setAnimationLoop=function(te){De=te},this.dispose=function(){}}},Li=new yn,wg=new bt;function Sg(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,xu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===sn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===sn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),v=M.envMap,_=M.envMapRotation;v&&(g.envMap.value=v,Li.copy(_),Li.x*=-1,Li.y*=-1,Li.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),g.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(Li)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let _=v.program;n.uniformBlockBinding(M,_)}function c(M,v){let _=s[M.id];_===void 0&&(m(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",g));let N=v.program;n.updateUBOMapping(M,N);let T=e.render.frame;r[M.id]!==T&&(h(M),r[M.id]=T)}function u(M){let v=d();M.__bindingPointIndex=v;let _=i.createBuffer(),N=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,N,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let v=s[M.id],_=M.uniforms,N=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,C=_.length;T<C;T++){let D=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,y=D.length;S<y;S++){let P=D[S];if(f(P,T,S,N)===!0){let W=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],q=0;for(let ne=0;ne<z.length;ne++){let j=z[ne],oe=x(j);typeof j=="number"||typeof j=="boolean"?(P.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,W+q,P.__data)):j.isMatrix3?(P.__data[0]=j.elements[0],P.__data[1]=j.elements[1],P.__data[2]=j.elements[2],P.__data[3]=0,P.__data[4]=j.elements[3],P.__data[5]=j.elements[4],P.__data[6]=j.elements[5],P.__data[7]=0,P.__data[8]=j.elements[6],P.__data[9]=j.elements[7],P.__data[10]=j.elements[8],P.__data[11]=0):(j.toArray(P.__data,q),q+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,_,N){let T=M.value,C=v+"_"+_;if(N[C]===void 0)return typeof T=="number"||typeof T=="boolean"?N[C]=T:N[C]=T.clone(),!0;{let D=N[C];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return N[C]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function m(M){let v=M.uniforms,_=0,N=16;for(let C=0,D=v.length;C<D;C++){let S=Array.isArray(v[C])?v[C]:[v[C]];for(let y=0,P=S.length;y<P;y++){let W=S[y],z=Array.isArray(W.value)?W.value:[W.value];for(let q=0,ne=z.length;q<ne;q++){let j=z[q],oe=x(j),Z=_%N,ye=Z%oe.boundary,Ce=Z+ye;_+=ye,Ce!==0&&N-Ce<oe.storage&&(_+=N-Ce),W.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=_,_+=oe.storage}}}let T=_%N;return T>0&&(_+=N-T),M.__size=_,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){let v=M.target;v.removeEventListener("dispose",g);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var xa=class{constructor(e={}){let{canvas:t=Rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=_i,this.toneMappingExposure=1;let _=this,N=!1,T=0,C=0,D=null,S=-1,y=null,P=new pt,W=new pt,z=null,q=new qe(0),ne=0,j=t.width,oe=t.height,Z=1,ye=null,Ce=null,De=new pt(0,0,j,oe),$e=new pt(0,0,j,oe),lt=!1,te=new ir,fe=!1,Ne=!1,me=new bt,He=new bt,Ye=new I,Xe=new pt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function ue(){return D===null?Z:1}let R=n;function Fe(w,k){return t.getContext(w,k)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",de,!1),R===null){let k="webgl2";if(R=Fe(k,w),R===null)throw Fe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let le,Me,_e,Ve,Re,E,b,H,ee,se,Q,Ue,Ee,Pe,We,he,A,O,F,U,$,J,Se,L;function ae(){le=new Hm(R),le.init(),J=new vg(R,le),Me=new Nm(R,le,e,J),_e=new gg(R,le),Me.reverseDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),Ve=new Wm(R),Re=new ig,E=new _g(R,le,_e,Re,Me,J,Ve),b=new Om(_),H=new zm(_),ee=new Zd(R),Se=new Dm(R,ee),se=new Vm(R,ee,Ve,Se),Q=new Xm(R,se,ee,Ve),F=new qm(R,Me,E),he=new Fm(Re),Ue=new ng(_,b,H,le,Me,Se,he),Ee=new Sg(_,Re),Pe=new rg,We=new ug(le),O=new Lm(_,b,H,_e,Q,f,l),A=new pg(_,Q,Me),L=new Eg(R,Ve,Me,_e),U=new Um(R,le,Ve),$=new Gm(R,le,Ve),Ve.programs=Ue.programs,_.capabilities=Me,_.extensions=le,_.properties=Re,_.renderLists=Pe,_.shadowMap=A,_.state=_e,_.info=Ve}ae();let V=new zl(_,R);this.xr=V,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(j,oe,!1))},this.getSize=function(w){return w.set(j,oe)},this.setSize=function(w,k,X=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=w,oe=k,t.width=Math.floor(w*Z),t.height=Math.floor(k*Z),X===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(j*Z,oe*Z).floor()},this.setDrawingBufferSize=function(w,k,X){j=w,oe=k,Z=X,t.width=Math.floor(w*X),t.height=Math.floor(k*X),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(De)},this.setViewport=function(w,k,X,Y){w.isVector4?De.set(w.x,w.y,w.z,w.w):De.set(w,k,X,Y),_e.viewport(P.copy(De).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy($e)},this.setScissor=function(w,k,X,Y){w.isVector4?$e.set(w.x,w.y,w.z,w.w):$e.set(w,k,X,Y),_e.scissor(W.copy($e).multiplyScalar(Z).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(w){_e.setScissorTest(lt=w)},this.setOpaqueSort=function(w){ye=w},this.setTransparentSort=function(w){Ce=w},this.getClearColor=function(w){return w.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor.apply(O,arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha.apply(O,arguments)},this.clear=function(w=!0,k=!0,X=!0){let Y=0;if(w){let B=!1;if(D!==null){let pe=D.texture.format;B=pe===xc||pe===gc||pe===mc}if(B){let pe=D.texture.type,Ie=pe===ri||pe===Bi||pe===nr||pe===bs||pe===fc||pe===pc,Oe=O.getClearColor(),ke=O.getClearAlpha(),Ke=Oe.r,et=Oe.g,Be=Oe.b;Ie?(m[0]=Ke,m[1]=et,m[2]=Be,m[3]=ke,R.clearBufferuiv(R.COLOR,0,m)):(x[0]=Ke,x[1]=et,x[2]=Be,x[3]=ke,R.clearBufferiv(R.COLOR,0,x))}else Y|=R.COLOR_BUFFER_BIT}k&&(Y|=R.DEPTH_BUFFER_BIT),X&&(Y|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Pe.dispose(),We.dispose(),Re.dispose(),b.dispose(),H.dispose(),Q.dispose(),Se.dispose(),L.dispose(),Ue.dispose(),V.dispose(),V.removeEventListener("sessionstart",kc),V.removeEventListener("sessionend",Bc),Ti.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let w=Ve.autoReset,k=A.enabled,X=A.autoUpdate,Y=A.needsUpdate,B=A.type;ae(),Ve.autoReset=w,A.enabled=k,A.autoUpdate=X,A.needsUpdate=Y,A.type=B}function de(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ge(w){let k=w.target;k.removeEventListener("dispose",Ge),nt(k)}function nt(w){Rt(w),Re.remove(w)}function Rt(w){let k=Re.get(w).programs;k!==void 0&&(k.forEach(function(X){Ue.releaseProgram(X)}),w.isShaderMaterial&&Ue.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,X,Y,B,pe){k===null&&(k=st);let Ie=B.isMesh&&B.matrixWorld.determinant()<0,Oe=Bu(w,k,X,Y,B);_e.setMaterial(Y,Ie);let ke=X.index,Ke=1;if(Y.wireframe===!0){if(ke=se.getWireframeAttribute(X),ke===void 0)return;Ke=2}let et=X.drawRange,Be=X.attributes.position,ht=et.start*Ke,Mt=(et.start+et.count)*Ke;pe!==null&&(ht=Math.max(ht,pe.start*Ke),Mt=Math.min(Mt,(pe.start+pe.count)*Ke)),ke!==null?(ht=Math.max(ht,0),Mt=Math.min(Mt,ke.count)):Be!=null&&(ht=Math.max(ht,0),Mt=Math.min(Mt,Be.count));let wt=Mt-ht;if(wt<0||wt===1/0)return;Se.setup(B,Y,Oe,X,ke);let en,dt=U;if(ke!==null&&(en=ee.get(ke),dt=$,dt.setIndex(en)),B.isMesh)Y.wireframe===!0?(_e.setLineWidth(Y.wireframeLinewidth*ue()),dt.setMode(R.LINES)):dt.setMode(R.TRIANGLES);else if(B.isLine){let ze=Y.linewidth;ze===void 0&&(ze=1),_e.setLineWidth(ze*ue()),B.isLineSegments?dt.setMode(R.LINES):B.isLineLoop?dt.setMode(R.LINE_LOOP):dt.setMode(R.LINE_STRIP)}else B.isPoints?dt.setMode(R.POINTS):B.isSprite&&dt.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)dt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))dt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ze=B._multiDrawStarts,$n=B._multiDrawCounts,ft=B._multiDrawCount,En=ke?ee.get(ke).bytesPerElement:1,Ki=Re.get(Y).currentProgram.getUniforms();for(let hn=0;hn<ft;hn++)Ki.setValue(R,"_gl_DrawID",hn),dt.render(ze[hn]/En,$n[hn])}else if(B.isInstancedMesh)dt.renderInstances(ht,wt,B.count);else if(X.isInstancedBufferGeometry){let ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,$n=Math.min(X.instanceCount,ze);dt.renderInstances(ht,wt,$n)}else dt.render(ht,wt)};function it(w,k,X){w.transparent===!0&&w.side===Zt&&w.forceSinglePass===!1?(w.side=sn,w.needsUpdate=!0,Sr(w,k,X),w.side=vi,w.needsUpdate=!0,Sr(w,k,X),w.side=Zt):Sr(w,k,X)}this.compile=function(w,k,X=null){X===null&&(X=w),p=We.get(X),p.init(k),v.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==X&&w.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let Y=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let pe=B.material;if(pe)if(Array.isArray(pe))for(let Ie=0;Ie<pe.length;Ie++){let Oe=pe[Ie];it(Oe,X,B),Y.add(Oe)}else it(pe,X,B),Y.add(pe)}),v.pop(),p=null,Y},this.compileAsync=function(w,k,X=null){let Y=this.compile(w,k,X);return new Promise(B=>{function pe(){if(Y.forEach(function(Ie){Re.get(Ie).currentProgram.isReady()&&Y.delete(Ie)}),Y.size===0){B(w);return}setTimeout(pe,10)}le.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Sn=null;function Yn(w){Sn&&Sn(w)}function kc(){Ti.stop()}function Bc(){Ti.start()}let Ti=new _u;Ti.setAnimationLoop(Yn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(w){Sn=w,V.setAnimationLoop(w),w===null?Ti.stop():Ti.start()},V.addEventListener("sessionstart",kc),V.addEventListener("sessionend",Bc),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(k),k=V.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,k,D),p=We.get(w,v.length),p.init(k),v.push(p),He.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),te.setFromProjectionMatrix(He),Ne=this.localClippingEnabled,fe=he.init(this.clippingPlanes,Ne),g=Pe.get(w,M.length),g.init(),M.push(g),V.enabled===!0&&V.isPresenting===!0){let pe=_.xr.getDepthSensingMesh();pe!==null&&io(pe,k,-1/0,_.sortObjects)}io(w,k,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ye,Ce),re=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,re&&O.addToRenderList(g,w),this.info.render.frame++,fe===!0&&he.beginShadows();let X=p.state.shadowsArray;A.render(X,w,k),fe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,B=g.transmissive;if(p.setupLights(),k.isArrayCamera){let pe=k.cameras;if(B.length>0)for(let Ie=0,Oe=pe.length;Ie<Oe;Ie++){let ke=pe[Ie];Hc(Y,B,w,ke)}re&&O.render(w);for(let Ie=0,Oe=pe.length;Ie<Oe;Ie++){let ke=pe[Ie];zc(g,w,ke,ke.viewport)}}else B.length>0&&Hc(Y,B,w,k),re&&O.render(w),zc(g,w,k);D!==null&&(E.updateMultisampleRenderTarget(D),E.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(_,w,k),Se.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],fe===!0&&he.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function io(w,k,X,Y){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||te.intersectsSprite(w)){Y&&Xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(He);let Ie=Q.update(w),Oe=w.material;Oe.visible&&g.push(w,Ie,Oe,X,Xe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||te.intersectsObject(w))){let Ie=Q.update(w),Oe=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Xe.copy(w.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Xe.copy(Ie.boundingSphere.center)),Xe.applyMatrix4(w.matrixWorld).applyMatrix4(He)),Array.isArray(Oe)){let ke=Ie.groups;for(let Ke=0,et=ke.length;Ke<et;Ke++){let Be=ke[Ke],ht=Oe[Be.materialIndex];ht&&ht.visible&&g.push(w,Ie,ht,X,Xe.z,Be)}}else Oe.visible&&g.push(w,Ie,Oe,X,Xe.z,null)}}let pe=w.children;for(let Ie=0,Oe=pe.length;Ie<Oe;Ie++)io(pe[Ie],k,X,Y)}function zc(w,k,X,Y){let B=w.opaque,pe=w.transmissive,Ie=w.transparent;p.setupLightsView(X),fe===!0&&he.setGlobalState(_.clippingPlanes,X),Y&&_e.viewport(P.copy(Y)),B.length>0&&wr(B,k,X),pe.length>0&&wr(pe,k,X),Ie.length>0&&wr(Ie,k,X),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Hc(w,k,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Pn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Xi:ri,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let pe=p.state.transmissionRenderTarget[Y.id],Ie=Y.viewport||P;pe.setSize(Ie.z,Ie.w);let Oe=_.getRenderTarget();_.setRenderTarget(pe),_.getClearColor(q),ne=_.getClearAlpha(),ne<1&&_.setClearColor(16777215,.5),_.clear(),re&&O.render(X);let ke=_.toneMapping;_.toneMapping=_i;let Ke=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),fe===!0&&he.setGlobalState(_.clippingPlanes,Y),wr(w,X,Y),E.updateMultisampleRenderTarget(pe),E.updateRenderTargetMipmap(pe),le.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Be=0,ht=k.length;Be<ht;Be++){let Mt=k[Be],wt=Mt.object,en=Mt.geometry,dt=Mt.material,ze=Mt.group;if(dt.side===Zt&&wt.layers.test(Y.layers)){let $n=dt.side;dt.side=sn,dt.needsUpdate=!0,Vc(wt,X,Y,en,dt,ze),dt.side=$n,dt.needsUpdate=!0,et=!0}}et===!0&&(E.updateMultisampleRenderTarget(pe),E.updateRenderTargetMipmap(pe))}_.setRenderTarget(Oe),_.setClearColor(q,ne),Ke!==void 0&&(Y.viewport=Ke),_.toneMapping=ke}function wr(w,k,X){let Y=k.isScene===!0?k.overrideMaterial:null;for(let B=0,pe=w.length;B<pe;B++){let Ie=w[B],Oe=Ie.object,ke=Ie.geometry,Ke=Y===null?Ie.material:Y,et=Ie.group;Oe.layers.test(X.layers)&&Vc(Oe,k,X,ke,Ke,et)}}function Vc(w,k,X,Y,B,pe){w.onBeforeRender(_,k,X,Y,B,pe),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(_,k,X,Y,w,pe),B.transparent===!0&&B.side===Zt&&B.forceSinglePass===!1?(B.side=sn,B.needsUpdate=!0,_.renderBufferDirect(X,k,Y,B,w,pe),B.side=vi,B.needsUpdate=!0,_.renderBufferDirect(X,k,Y,B,w,pe),B.side=Zt):_.renderBufferDirect(X,k,Y,B,w,pe),w.onAfterRender(_,k,X,Y,B,pe)}function Sr(w,k,X){k.isScene!==!0&&(k=st);let Y=Re.get(w),B=p.state.lights,pe=p.state.shadowsArray,Ie=B.state.version,Oe=Ue.getParameters(w,B.state,pe,k,X),ke=Ue.getProgramCacheKey(Oe),Ke=Y.programs;Y.environment=w.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(w.isMeshStandardMaterial?H:b).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ke===void 0&&(w.addEventListener("dispose",Ge),Ke=new Map,Y.programs=Ke);let et=Ke.get(ke);if(et!==void 0){if(Y.currentProgram===et&&Y.lightsStateVersion===Ie)return Wc(w,Oe),et}else Oe.uniforms=Ue.getUniforms(w),w.onBeforeCompile(Oe,_),et=Ue.acquireProgram(Oe,ke),Ke.set(ke,et),Y.uniforms=Oe.uniforms;let Be=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Be.clippingPlanes=he.uniform),Wc(w,Oe),Y.needsLights=Hu(w),Y.lightsStateVersion=Ie,Y.needsLights&&(Be.ambientLightColor.value=B.state.ambient,Be.lightProbe.value=B.state.probe,Be.directionalLights.value=B.state.directional,Be.directionalLightShadows.value=B.state.directionalShadow,Be.spotLights.value=B.state.spot,Be.spotLightShadows.value=B.state.spotShadow,Be.rectAreaLights.value=B.state.rectArea,Be.ltc_1.value=B.state.rectAreaLTC1,Be.ltc_2.value=B.state.rectAreaLTC2,Be.pointLights.value=B.state.point,Be.pointLightShadows.value=B.state.pointShadow,Be.hemisphereLights.value=B.state.hemi,Be.directionalShadowMap.value=B.state.directionalShadowMap,Be.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Be.spotShadowMap.value=B.state.spotShadowMap,Be.spotLightMatrix.value=B.state.spotLightMatrix,Be.spotLightMap.value=B.state.spotLightMap,Be.pointShadowMap.value=B.state.pointShadowMap,Be.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=et,Y.uniformsList=null,et}function Gc(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=_s.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Wc(w,k){let X=Re.get(w);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Bu(w,k,X,Y,B){k.isScene!==!0&&(k=st),E.resetTextureUnits();let pe=k.fog,Ie=Y.isMeshStandardMaterial?k.environment:null,Oe=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Rs,ke=(Y.isMeshStandardMaterial?H:b).get(Y.envMap||Ie),Ke=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,et=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Be=!!X.morphAttributes.position,ht=!!X.morphAttributes.normal,Mt=!!X.morphAttributes.color,wt=_i;Y.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(wt=_.toneMapping);let en=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dt=en!==void 0?en.length:0,ze=Re.get(Y),$n=p.state.lights;if(fe===!0&&(Ne===!0||w!==y)){let xn=w===y&&Y.id===S;he.setState(Y,w,xn)}let ft=!1;Y.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==$n.state.version||ze.outputColorSpace!==Oe||B.isBatchedMesh&&ze.batching===!1||!B.isBatchedMesh&&ze.batching===!0||B.isBatchedMesh&&ze.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ze.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ze.instancing===!1||!B.isInstancedMesh&&ze.instancing===!0||B.isSkinnedMesh&&ze.skinning===!1||!B.isSkinnedMesh&&ze.skinning===!0||B.isInstancedMesh&&ze.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ze.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ze.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ze.instancingMorph===!1&&B.morphTexture!==null||ze.envMap!==ke||Y.fog===!0&&ze.fog!==pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==he.numPlanes||ze.numIntersection!==he.numIntersection)||ze.vertexAlphas!==Ke||ze.vertexTangents!==et||ze.morphTargets!==Be||ze.morphNormals!==ht||ze.morphColors!==Mt||ze.toneMapping!==wt||ze.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,ze.__version=Y.version);let En=ze.currentProgram;ft===!0&&(En=Sr(Y,k,B));let Ki=!1,hn=!1,zs=!1,St=En.getUniforms(),On=ze.uniforms;if(_e.useProgram(En.program)&&(Ki=!0,hn=!0,zs=!0),Y.id!==S&&(S=Y.id,hn=!0),Ki||y!==w){_e.buffers.depth.getReversed()?(me.copy(w.projectionMatrix),Pd(me),Id(me),St.setValue(R,"projectionMatrix",me)):St.setValue(R,"projectionMatrix",w.projectionMatrix),St.setValue(R,"viewMatrix",w.matrixWorldInverse);let ci=St.map.cameraPosition;ci!==void 0&&ci.setValue(R,Ye.setFromMatrixPosition(w.matrixWorld)),Me.logarithmicDepthBuffer&&St.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&St.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,hn=!0,zs=!0)}if(B.isSkinnedMesh){St.setOptional(R,B,"bindMatrix"),St.setOptional(R,B,"bindMatrixInverse");let xn=B.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),St.setValue(R,"boneTexture",xn.boneTexture,E))}B.isBatchedMesh&&(St.setOptional(R,B,"batchingTexture"),St.setValue(R,"batchingTexture",B._matricesTexture,E),St.setOptional(R,B,"batchingIdTexture"),St.setValue(R,"batchingIdTexture",B._indirectTexture,E),St.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&St.setValue(R,"batchingColorTexture",B._colorsTexture,E));let Hs=X.morphAttributes;if((Hs.position!==void 0||Hs.normal!==void 0||Hs.color!==void 0)&&F.update(B,X,En),(hn||ze.receiveShadow!==B.receiveShadow)&&(ze.receiveShadow=B.receiveShadow,St.setValue(R,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(On.envMap.value=ke,On.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(On.envMapIntensity.value=k.environmentIntensity),hn&&(St.setValue(R,"toneMappingExposure",_.toneMappingExposure),ze.needsLights&&zu(On,zs),pe&&Y.fog===!0&&Ee.refreshFogUniforms(On,pe),Ee.refreshMaterialUniforms(On,Y,Z,oe,p.state.transmissionRenderTarget[w.id]),_s.upload(R,Gc(ze),On,E)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(_s.upload(R,Gc(ze),On,E),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&St.setValue(R,"center",B.center),St.setValue(R,"modelViewMatrix",B.modelViewMatrix),St.setValue(R,"normalMatrix",B.normalMatrix),St.setValue(R,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let xn=Y.uniformsGroups;for(let ci=0,hi=xn.length;ci<hi;ci++){let qc=xn[ci];L.update(qc,En),L.bind(qc,En)}}return En}function zu(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Hu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,k,X){Re.get(w.texture).__webglTexture=k,Re.get(w.depthTexture).__webglTexture=X;let Y=Re.get(w);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){let X=Re.get(w);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,X=0){D=w,T=k,C=X;let Y=!0,B=null,pe=!1,Ie=!1;if(w){let ke=Re.get(w);if(ke.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(R.FRAMEBUFFER,null),Y=!1;else if(ke.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(ke.__hasExternalTextures)E.rebindTextures(w,Re.get(w.texture).__webglTexture,Re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Be=w.depthTexture;if(ke.__boundDepthTexture!==Be){if(Be!==null&&Re.has(Be)&&(w.width!==Be.image.width||w.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Ke=w.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ie=!0);let et=Re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(et[k])?B=et[k][X]:B=et[k],pe=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?B=Re.get(w).__webglMultisampledFramebuffer:Array.isArray(et)?B=et[X]:B=et,P.copy(w.viewport),W.copy(w.scissor),z=w.scissorTest}else P.copy(De).multiplyScalar(Z).floor(),W.copy($e).multiplyScalar(Z).floor(),z=lt;if(_e.bindFramebuffer(R.FRAMEBUFFER,B)&&Y&&_e.drawBuffers(w,B),_e.viewport(P),_e.scissor(W),_e.setScissorTest(z),pe){let ke=Re.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+k,ke.__webglTexture,X)}else if(Ie){let ke=Re.get(w.texture),Ke=k||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,ke.__webglTexture,X||0,Ke)}S=-1},this.readRenderTargetPixels=function(w,k,X,Y,B,pe,Ie){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){_e.bindFramebuffer(R.FRAMEBUFFER,Oe);try{let ke=w.texture,Ke=ke.format,et=ke.type;if(!Me.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-Y&&X>=0&&X<=w.height-B&&R.readPixels(k,X,Y,B,J.convert(Ke),J.convert(et),pe)}finally{let ke=D!==null?Re.get(D).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,k,X,Y,B,pe,Ie){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){let ke=w.texture,Ke=ke.format,et=ke.type;if(!Me.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-Y&&X>=0&&X<=w.height-B){_e.bindFramebuffer(R.FRAMEBUFFER,Oe);let Be=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Be),R.bufferData(R.PIXEL_PACK_BUFFER,pe.byteLength,R.STREAM_READ),R.readPixels(k,X,Y,B,J.convert(Ke),J.convert(et),0);let ht=D!==null?Re.get(D).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,ht);let Mt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Cd(R,Mt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Be),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,pe),R.deleteBuffer(Be),R.deleteSync(Mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,X=0){w.isTexture!==!0&&($s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);let Y=Math.pow(2,-X),B=Math.floor(w.image.width*Y),pe=Math.floor(w.image.height*Y),Ie=k!==null?k.x:0,Oe=k!==null?k.y:0;E.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,Ie,Oe,B,pe),_e.unbindTexture()},this.copyTextureToTexture=function(w,k,X=null,Y=null,B=0){w.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,w=arguments[1],k=arguments[2],B=arguments[3]||0,X=null);let pe,Ie,Oe,ke,Ke,et,Be,ht,Mt,wt=w.isCompressedTexture?w.mipmaps[B]:w.image;X!==null?(pe=X.max.x-X.min.x,Ie=X.max.y-X.min.y,Oe=X.isBox3?X.max.z-X.min.z:1,ke=X.min.x,Ke=X.min.y,et=X.isBox3?X.min.z:0):(pe=wt.width,Ie=wt.height,Oe=wt.depth||1,ke=0,Ke=0,et=0),Y!==null?(Be=Y.x,ht=Y.y,Mt=Y.z):(Be=0,ht=0,Mt=0);let en=J.convert(k.format),dt=J.convert(k.type),ze;k.isData3DTexture?(E.setTexture3D(k,0),ze=R.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(E.setTexture2DArray(k,0),ze=R.TEXTURE_2D_ARRAY):(E.setTexture2D(k,0),ze=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);let $n=R.getParameter(R.UNPACK_ROW_LENGTH),ft=R.getParameter(R.UNPACK_IMAGE_HEIGHT),En=R.getParameter(R.UNPACK_SKIP_PIXELS),Ki=R.getParameter(R.UNPACK_SKIP_ROWS),hn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,wt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,wt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ke),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ke),R.pixelStorei(R.UNPACK_SKIP_IMAGES,et);let zs=w.isDataArrayTexture||w.isData3DTexture,St=k.isDataArrayTexture||k.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let On=Re.get(w),Hs=Re.get(k),xn=Re.get(On.__renderTarget),ci=Re.get(Hs.__renderTarget);_e.bindFramebuffer(R.READ_FRAMEBUFFER,xn.__webglFramebuffer),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let hi=0;hi<Oe;hi++)zs&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Re.get(w).__webglTexture,B,et+hi),w.isDepthTexture?(St&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Re.get(k).__webglTexture,B,Mt+hi),R.blitFramebuffer(ke,Ke,pe,Ie,Be,ht,pe,Ie,R.DEPTH_BUFFER_BIT,R.NEAREST)):St?R.copyTexSubImage3D(ze,B,Be,ht,Mt+hi,ke,Ke,pe,Ie):R.copyTexSubImage2D(ze,B,Be,ht,Mt+hi,ke,Ke,pe,Ie);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else St?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(ze,B,Be,ht,Mt,pe,Ie,Oe,en,dt,wt.data):k.isCompressedArrayTexture?R.compressedTexSubImage3D(ze,B,Be,ht,Mt,pe,Ie,Oe,en,wt.data):R.texSubImage3D(ze,B,Be,ht,Mt,pe,Ie,Oe,en,dt,wt):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,B,Be,ht,pe,Ie,en,dt,wt.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,B,Be,ht,wt.width,wt.height,en,wt.data):R.texSubImage2D(R.TEXTURE_2D,B,Be,ht,pe,Ie,en,dt,wt);R.pixelStorei(R.UNPACK_ROW_LENGTH,$n),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ft),R.pixelStorei(R.UNPACK_SKIP_PIXELS,En),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ki),R.pixelStorei(R.UNPACK_SKIP_IMAGES,hn),B===0&&k.generateMipmaps&&R.generateMipmap(ze),_e.unbindTexture()},this.copyTextureToTexture3D=function(w,k,X=null,Y=null,B=0){return w.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,w=arguments[2],k=arguments[3],B=arguments[4]||0),$s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,X,Y,B)},this.initRenderTarget=function(w){Re.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),_e.unbindTexture()},this.resetState=function(){T=0,C=0,D=null,_e.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var sr=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Hl=class extends ai{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qh=new bt,Vl=new la,Xr=new bi,Yr=new I,_a=class extends Et{constructor(e=new Tt,t=new Hl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,e.ray.intersectsSphere(Xr)===!1)return;qh.copy(s).invert(),Vl.copy(e.ray).applyMatrix4(qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,x=f;m<x;m++){let g=c.getX(m);Yr.fromBufferAttribute(d,g),Xh(Yr,g,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,x=f;m<x;m++)Yr.fromBufferAttribute(d,m),Xh(Yr,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xh(i,e,t,n,s,r,a){let o=Vl.distanceSqToPoint(i);if(o<t){let l=new I;Vl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Es=class extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new xe:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,s=[],r=[],a=[],o=new I,l=new bt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos($t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos($t(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rr=class extends Mn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gl=class extends rr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var $r=new I,No=new vc,Fo=new vc,Oo=new vc,Hi=class extends Mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),c=$r);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$r),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),No.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,x,g),Fo.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,x,g),Oo.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(No.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Fo.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Oo.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(No.calc(l),Fo.calc(l),Oo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Tg(i,e){let t=1-i;return t*t*e}function Ag(i,e){return 2*(1-i)*i*e}function Rg(i,e){return i*i*e}function Js(i,e,t,n){return Tg(i,e)+Ag(i,t)+Rg(i,n)}function Cg(i,e){let t=1-i;return t*t*t*e}function Pg(i,e){let t=1-i;return 3*t*t*i*e}function Ig(i,e){return 3*(1-i)*i*i*e}function Lg(i,e){return i*i*i*e}function Ks(i,e,t,n,s){return Cg(i,e)+Pg(i,t)+Ig(i,n)+Lg(i,s)}var va=class extends Mn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,s.x,r.x,a.x,o.x),Ks(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wl=class extends Mn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,s.x,r.x,a.x,o.x),Ks(e,s.y,r.y,a.y,o.y),Ks(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Mn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends Mn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Mn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(e,s.x,r.x,a.x),Js(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Mn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(e,s.x,r.x,a.x),Js(e,s.y,r.y,a.y),Js(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Yh(o,l.x,c.x,u.x,d.x),Yh(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Sa=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:Hi,CubicBezierCurve:va,CubicBezierCurve3:Wl,EllipseCurve:rr,LineCurve:ya,LineCurve3:ql,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:ba,SplineCurve:wa}),Xl=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Sa[s.type]().fromJSON(s))}return this}},Ea=class extends Xl{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ma(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new va(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new rr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ar=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],m=0,x=[],g=n/2,p=0;M(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function M(){let _=new I,N=new I,T=0,C=(t-e)/n;for(let D=0;D<=r;D++){let S=[],y=D/r,P=y*(t-e)+e;for(let W=0;W<=s;W++){let z=W/s,q=z*l+o,ne=Math.sin(q),j=Math.cos(q);N.x=P*ne,N.y=-y*n+g,N.z=P*j,d.push(N.x,N.y,N.z),_.set(ne,C,j).normalize(),h.push(_.x,_.y,_.z),f.push(z,1-y),S.push(m++)}x.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){let y=x[S][D],P=x[S+1][D],W=x[S+1][D+1],z=x[S][D+1];(e>0||S!==0)&&(u.push(y,P,z),T+=3),(t>0||S!==r-1)&&(u.push(P,W,z),T+=3)}c.addGroup(p,T,0),p+=T}function v(_){let N=m,T=new xe,C=new I,D=0,S=_===!0?e:t,y=_===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,g*y,0),h.push(0,y,0),f.push(.5,.5),m++;let P=m;for(let W=0;W<=s;W++){let q=W/s*l+o,ne=Math.cos(q),j=Math.sin(q);C.x=S*j,C.y=g*y,C.z=S*ne,d.push(C.x,C.y,C.z),h.push(0,y,0),T.x=ne*.5+.5,T.y=j*.5*y+.5,f.push(T.x,T.y),m++}for(let W=0;W<s;W++){let z=N+W,q=P+W;_===!0?u.push(q,q+1,z):u.push(q+1,q,z),D+=3}c.addGroup(p,D,_===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Yl=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let v=new I,_=new I,N=new I;for(let T=0;T<t.length;T+=3)f(t[T+0],v),f(t[T+1],_),f(t[T+2],N),l(v,_,N,M)}function l(M,v,_,N){let T=N+1,C=[];for(let D=0;D<=T;D++){C[D]=[];let S=M.clone().lerp(_,D/T),y=v.clone().lerp(_,D/T),P=T-D;for(let W=0;W<=P;W++)W===0&&D===T?C[D][W]=S:C[D][W]=S.clone().lerp(y,W/P)}for(let D=0;D<T;D++)for(let S=0;S<2*(T-D)-1;S++){let y=Math.floor(S/2);S%2===0?(h(C[D][y+1]),h(C[D+1][y]),h(C[D][y])):(h(C[D][y+1]),h(C[D+1][y+1]),h(C[D+1][y]))}}function c(M){let v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let M=new I;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let _=g(M)/2/Math.PI+.5,N=p(M)/Math.PI+.5;a.push(_,1-N)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){let v=a[M+0],_=a[M+2],N=a[M+4],T=Math.max(v,_,N),C=Math.min(v,_,N);T>.9&&C<.1&&(v<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),N<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function f(M,v){let _=M*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function m(){let M=new I,v=new I,_=new I,N=new I,T=new xe,C=new xe,D=new xe;for(let S=0,y=0;S<r.length;S+=9,y+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),D.set(a[y+4],a[y+5]),N.copy(M).add(v).add(_).divideScalar(3);let P=g(N);x(T,y+0,M,P),x(C,y+2,v,P),x(D,y+4,_,P)}}function x(M,v,_,N){N<0&&M.x===1&&(a[v]=M.x-1),_.x===0&&_.z===0&&(a[v]=N/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},or=class i extends Yl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var lr=class extends Ea{constructor(e){super(e),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ea().fromJSON(s))}return this}},Dg={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,d,h,f;if(n&&(r=kg(i,e,r,t)),i.length>80*t){o=c=i[0],l=u=i[1];for(let m=t;m<s;m+=t)d=i[m],h=i[m+1],d<o&&(o=d),h<l&&(l=h),d>c&&(c=d),h>u&&(u=h);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return cr(r,a,t,o,l,f,0),a}};function wu(i,e,t,n,s){let r,a;if(s===jg(i,e,t,n)>0)for(r=e;r<t;r+=n)a=$h(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=$h(r,i[r],i[r+1],a);return a&&Oa(a,a.next)&&(ur(a),a=a.next),a}function Vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Oa(t,t.next)||It(t.prev,t,t.next)===0)){if(ur(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function cr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Gg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Ng(i,n,s,r):Ug(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),ur(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Fg(Vi(i),e,t),cr(i,e,t,n,s,r,2)):a===2&&Og(i,e,t,n,s,r):cr(Vi(i),e,t,n,s,r,1);break}}}function Ug(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,h=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&ps(s,o,r,l,a,c,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ng(i,e,t,n){let s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=o<l?o<c?o:c:l<c?l:c,m=u<d?u<h?u:h:d<h?d:h,x=o>l?o>c?o:c:l>c?l:c,g=u>d?u>h?u:h:d>h?d:h,p=$l(f,m,e,t,n),M=$l(x,g,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&ps(o,u,l,d,c,h,v.x,v.y)&&It(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&ps(o,u,l,d,c,h,_.x,_.y)&&It(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&ps(o,u,l,d,c,h,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&ps(o,u,l,d,c,h,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fg(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Oa(s,r)&&Su(s,n,n.next,r)&&hr(s,r)&&hr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ur(n),ur(n.next),n=i=r),n=n.next}while(n!==i);return Vi(n)}function Og(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xg(a,o)){let l=Eu(a,o);a=Vi(a,a.next),l=Vi(l,l.next),cr(a,e,t,n,s,r,0),cr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function kg(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=wu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(qg(c));for(s.sort(Bg),r=0;r<s.length;r++)t=zg(s[r],t);return t}function Bg(i,e){return i.x-e.x}function zg(i,e){let t=Hg(i,e);if(!t)return e;let n=Eu(t,i);return Vi(n,n.next),Vi(t,t.next)}function Hg(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,s=t.x<t.next.x?t:t.next,h===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ps(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),hr(t,i)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&Vg(s,t)))&&(s=t,u=d)),t=t.next;while(t!==o);return s}function Vg(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function Gg(i,e,t,n){let s=i;do s.z===0&&(s.z=$l(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wg(s)}function Wg(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function $l(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function qg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ps(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Xg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Yg(i,e)&&(hr(i,e)&&hr(e,i)&&$g(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Oa(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Oa(i,e){return i.x===e.x&&i.y===e.y}function Su(i,e,t,n){let s=Zr(It(i,e,t)),r=Zr(It(i,e,n)),a=Zr(It(t,n,i)),o=Zr(It(t,n,e));return!!(s!==r&&a!==o||s===0&&jr(i,t,e)||r===0&&jr(i,n,e)||a===0&&jr(t,i,n)||o===0&&jr(t,e,n))}function jr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Zr(i){return i>0?1:i<0?-1:0}function Yg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Su(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function hr(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function $g(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Eu(i,e){let t=new jl(i.i,i.x,i.y),n=new jl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $h(i,e,t,n){let s=new jl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Qs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];jh(e),Zh(n,e);let a=e.length;t.forEach(jh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Zh(n,t[l]);let o=Dg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function jh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ta=class i extends Tt{constructor(e=new lr([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Zg,v,_=!1,N,T,C,D;p&&(v=p.getSpacedPoints(u),_=!0,h=!1,N=p.computeFrenetFrames(u,!1),T=new I,C=new I,D=new I),h||(g=0,f=0,m=0,x=0);let S=o.extractPoints(c),y=S.shape,P=S.holes;if(!Qs.isClockWise(y)){y=y.reverse();for(let re=0,ue=P.length;re<ue;re++){let R=P[re];Qs.isClockWise(R)&&(P[re]=R.reverse())}}let z=Qs.triangulateShape(y,P),q=y;for(let re=0,ue=P.length;re<ue;re++){let R=P[re];y=y.concat(R)}function ne(re,ue,R){return ue||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ue,R)}let j=y.length,oe=z.length;function Z(re,ue,R){let Fe,le,Me,_e=re.x-ue.x,Ve=re.y-ue.y,Re=R.x-re.x,E=R.y-re.y,b=_e*_e+Ve*Ve,H=_e*E-Ve*Re;if(Math.abs(H)>Number.EPSILON){let ee=Math.sqrt(b),se=Math.sqrt(Re*Re+E*E),Q=ue.x-Ve/ee,Ue=ue.y+_e/ee,Ee=R.x-E/se,Pe=R.y+Re/se,We=((Ee-Q)*E-(Pe-Ue)*Re)/(_e*E-Ve*Re);Fe=Q+_e*We-re.x,le=Ue+Ve*We-re.y;let he=Fe*Fe+le*le;if(he<=2)return new xe(Fe,le);Me=Math.sqrt(he/2)}else{let ee=!1;_e>Number.EPSILON?Re>Number.EPSILON&&(ee=!0):_e<-Number.EPSILON?Re<-Number.EPSILON&&(ee=!0):Math.sign(Ve)===Math.sign(E)&&(ee=!0),ee?(Fe=-Ve,le=_e,Me=Math.sqrt(b)):(Fe=_e,le=Ve,Me=Math.sqrt(b/2))}return new xe(Fe/Me,le/Me)}let ye=[];for(let re=0,ue=q.length,R=ue-1,Fe=re+1;re<ue;re++,R++,Fe++)R===ue&&(R=0),Fe===ue&&(Fe=0),ye[re]=Z(q[re],q[R],q[Fe]);let Ce=[],De,$e=ye.concat();for(let re=0,ue=P.length;re<ue;re++){let R=P[re];De=[];for(let Fe=0,le=R.length,Me=le-1,_e=Fe+1;Fe<le;Fe++,Me++,_e++)Me===le&&(Me=0),_e===le&&(_e=0),De[Fe]=Z(R[Fe],R[Me],R[_e]);Ce.push(De),$e=$e.concat(De)}for(let re=0;re<g;re++){let ue=re/g,R=f*Math.cos(ue*Math.PI/2),Fe=m*Math.sin(ue*Math.PI/2)+x;for(let le=0,Me=q.length;le<Me;le++){let _e=ne(q[le],ye[le],Fe);me(_e.x,_e.y,-R)}for(let le=0,Me=P.length;le<Me;le++){let _e=P[le];De=Ce[le];for(let Ve=0,Re=_e.length;Ve<Re;Ve++){let E=ne(_e[Ve],De[Ve],Fe);me(E.x,E.y,-R)}}}let lt=m+x;for(let re=0;re<j;re++){let ue=h?ne(y[re],$e[re],lt):y[re];_?(C.copy(N.normals[0]).multiplyScalar(ue.x),T.copy(N.binormals[0]).multiplyScalar(ue.y),D.copy(v[0]).add(C).add(T),me(D.x,D.y,D.z)):me(ue.x,ue.y,0)}for(let re=1;re<=u;re++)for(let ue=0;ue<j;ue++){let R=h?ne(y[ue],$e[ue],lt):y[ue];_?(C.copy(N.normals[re]).multiplyScalar(R.x),T.copy(N.binormals[re]).multiplyScalar(R.y),D.copy(v[re]).add(C).add(T),me(D.x,D.y,D.z)):me(R.x,R.y,d/u*re)}for(let re=g-1;re>=0;re--){let ue=re/g,R=f*Math.cos(ue*Math.PI/2),Fe=m*Math.sin(ue*Math.PI/2)+x;for(let le=0,Me=q.length;le<Me;le++){let _e=ne(q[le],ye[le],Fe);me(_e.x,_e.y,d+R)}for(let le=0,Me=P.length;le<Me;le++){let _e=P[le];De=Ce[le];for(let Ve=0,Re=_e.length;Ve<Re;Ve++){let E=ne(_e[Ve],De[Ve],Fe);_?me(E.x,E.y+v[u-1].y,v[u-1].x+R):me(E.x,E.y,d+R)}}}te(),fe();function te(){let re=s.length/3;if(h){let ue=0,R=j*ue;for(let Fe=0;Fe<oe;Fe++){let le=z[Fe];He(le[2]+R,le[1]+R,le[0]+R)}ue=u+g*2,R=j*ue;for(let Fe=0;Fe<oe;Fe++){let le=z[Fe];He(le[0]+R,le[1]+R,le[2]+R)}}else{for(let ue=0;ue<oe;ue++){let R=z[ue];He(R[2],R[1],R[0])}for(let ue=0;ue<oe;ue++){let R=z[ue];He(R[0]+j*u,R[1]+j*u,R[2]+j*u)}}n.addGroup(re,s.length/3-re,0)}function fe(){let re=s.length/3,ue=0;Ne(q,ue),ue+=q.length;for(let R=0,Fe=P.length;R<Fe;R++){let le=P[R];Ne(le,ue),ue+=le.length}n.addGroup(re,s.length/3-re,1)}function Ne(re,ue){let R=re.length;for(;--R>=0;){let Fe=R,le=R-1;le<0&&(le=re.length-1);for(let Me=0,_e=u+g*2;Me<_e;Me++){let Ve=j*Me,Re=j*(Me+1),E=ue+Fe+Ve,b=ue+le+Ve,H=ue+le+Re,ee=ue+Fe+Re;Ye(E,b,H,ee)}}}function me(re,ue,R){l.push(re),l.push(ue),l.push(R)}function He(re,ue,R){Xe(re),Xe(ue),Xe(R);let Fe=s.length/3,le=M.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);st(le[0]),st(le[1]),st(le[2])}function Ye(re,ue,R,Fe){Xe(re),Xe(ue),Xe(Fe),Xe(ue),Xe(R),Xe(Fe);let le=s.length/3,Me=M.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);st(Me[0]),st(Me[1]),st(Me[3]),st(Me[1]),st(Me[2]),st(Me[3])}function Xe(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function st(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sa[s.type]().fromJSON(s)),new i(n,e.options)}},Zg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new xe(r,a),new xe(o,l),new xe(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new xe(a,1-l),new xe(c,1-d),new xe(h,1-m),new xe(x,1-p)]:[new xe(o,1-l),new xe(u,1-d),new xe(f,1-m),new xe(g,1-p)]}};function Jg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var dr=class i extends Tt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new I,m=new xe;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let M=p+g,v=M,_=M+n+1,N=M+n+2,T=M+1;o.push(v,_,T),o.push(_,N,T)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gi=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new I,h=new I,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let M=[],v=p/n,_=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let N=0;N<=t;N++){let T=N/t;d.x=-e*Math.cos(s+T*r)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(s+T*r)*Math.sin(a+v*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),g.push(T+_,1-v),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let v=u[p][M+1],_=u[p][M],N=u[p+1][M],T=u[p+1][M+1];(p!==0||a>0)&&f.push(v,_,T),(p!==n-1||l<Math.PI)&&f.push(_,N,T)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ts=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new I,d=new I,h=new I;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,M=(s+1)*f+m;a.push(x,g,M),a.push(g,p,M)}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Aa=class i extends Tt{constructor(e=new ba(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new xe,u=new I,d=[],h=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),M(),p()}function g(v){u=e.getPointAt(v/t,u);let _=a.normals[v],N=a.binormals[v];for(let T=0;T<=s;T++){let C=T/s*Math.PI*2,D=Math.sin(C),S=-Math.cos(C);l.x=S*_.x+D*N.x,l.y=S*_.y+D*N.y,l.z=S*_.z+D*N.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){let N=(s+1)*(v-1)+(_-1),T=(s+1)*v+(_-1),C=(s+1)*v+_,D=(s+1)*(v-1)+_;m.push(N,T,D),m.push(T,C,D)}}function M(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)c.x=v/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Sa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ra=class extends ai{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var bn=class extends ai{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Jr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zl=class extends As{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zc:r=e,o=2*t-n;break;case Jc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:a=e,l=2*n-t;break;case Jc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-h*g+2*h*x-h*m,M=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let N=0;N!==o;++N)r[N]=p*a[u+N]+M*a[c+N]+v*a[l+N]+_*a[d+N];return r}},Jl=class extends As{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Kl=class extends As{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case wl:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Kg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ro,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[h+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=wl;var Wi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=ia;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends Ln{};Ql.prototype.ValueTypeName="color";var ec=class extends Ln{};ec.prototype.ValueTypeName="number";var tc=class extends As{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ca=class extends Ln{InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Ln{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=ia;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Ln{};nc.prototype.ValueTypeName="vector";var ic=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}},Qg=new ic,sc=class{constructor(e){this.manager=e!==void 0?e:Qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Pa=class extends fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ko=new bt,Jh=new I,Kh=new I,Ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jh),Kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kh),t.updateMatrixWorld(),ko.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ko),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Qh=new bt,Ys=new I,Bo=new I,rc=class extends Ia{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ys.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ys),Bo.copy(n.position),Bo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bo),n.updateMatrixWorld(),s.makeTranslation(-Ys.x,-Ys.y,-Ys.z),Qh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh)}},La=class extends fr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ac=class extends Ia{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new ac}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var yc="\\[\\]\\.:\\/",e1=new RegExp("["+yc+"]","g"),Mc="[^"+yc+"]",t1="[^"+yc.replace("\\.","")+"]",n1=/((?:WC+[\/:])*)/.source.replace("WC",Mc),i1=/(WCOD+)?/.source.replace("WCOD",t1),s1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),r1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),a1=new RegExp("^"+n1+i1+s1+r1+"$"),o1=["material","materials","bones","map"],oc=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e1,"")}static parseTrackName(e){let t=a1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);o1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=oc;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var bc={butte:{cam:{pos:[0,-21.5,10.6],look:[0,3.2,3.6],fov:36},lamps:[{g:"L0",p:[-2.9,5.2,3.3]},{g:"L1",p:[3,-2.6,3.3]},{g:"L2",p:[-1.9,15.2,6.7]}],groups:["L0","L1","L2"],fog:["#d88f8c",30,120,.7,0],walk:[[[-5.6,-8,0],[5.6,-8,0],[6.4,0,0],[-6.2,0,0]],[[-6.2,0,0],[6.4,0,0],[7.6,6,0],[-7.4,6,0]],[[-1.9,6,0],[1.9,6,0],[1.9,13.2,3.6],[-1.9,13.2,3.6]],[[-7,13.2,3.6],[7,13.2,3.6],[7,17.3,3.6],[-7,17.3,3.6]],[[-7.4,6,0],[-2.8,6,0],[-2.8,7.8,0],[-7.4,7.8,0]],[[2.8,6,0],[7.6,6,0],[7.6,7.8,0],[2.8,7.8,0]],[[-2.4,-9.6,0],[3,-9.6,0],[3,-8,0],[-2.4,-8,0]]],block:[[-7.241,-1.381,.75],[-5.892,-.01,.75],[-4.998,-1.51,.75],[9.038,-1.155,.6],[-3.6,2.9,1.15],[4.1,3.1,1.25],[-6.2,4.8,.5],[-5.5,5.1,.5],[6.6,5.6,.85],[5.6,6.6,.5],[4.5,7.2,.6],[-3.5,7.2,.45],[-4.5,7.2,.55],[-2.9,5.2,.32],[3,-2.6,.32],[-1.9,15.2,.32]],pts:{porte:[6.615,2.028,0],moulin:[4.6,18.95,9.6],fontaine:[4.1,3.1,1.6],start:[0,0,0],coffre:[5.6,16.4,3.6],mere:[4.9,-.4,0],pnj1:[-4.2,-1.6,0],pnj2:[.9,4,0],pnj3:[-5,15.6,3.6]},exits:{quais:[.3,-9.2,1.6]},sun:[-.75,.35,.42]},quais:{cam:{pos:[0,-21,10.4],look:[0,3.6,3.1],fov:37},lamps:[{g:"L0",p:[-3.6,4.7,3.4]},{g:"L1",p:[5.9,4.6,3.4]},{g:"L2",p:[1.9,-4.8,3.4]}],groups:["L0","L1","L2"],fog:["#75669c",32,95,.6],walk:[[[-5.2,-8.4,0],[6.2,-8.4,0],[7.6,-2,0],[-7.6,-2,0]],[[-7.6,-2,0],[7.6,-2,0],[8.6,5.2,0],[-10.2,5.2,0]]],block:[[-11.402,-4.021,.75],[-11.847,-4.686,.75],[-10.956,-3.357,.75],[-10.009,-1.945,.75],[-10.455,-2.609,.75],[-9.564,-1.281,.75],[-8.617,.131,.75],[-9.062,-.533,.75],[-8.171,.796,.75],[-7.224,2.207,.75],[-7.67,1.543,.75],[-6.778,2.872,.75],[-4.751,3.92,1.1],[-6.84,.625,.35],[7.027,3.181,.9],[-3.6,4.7,.32],[5.9,4.6,.32],[1.9,-4.8,.32],[2.6,4.5,.8],[-5.7,4.5,.7],[3.6,4.2,.4]],pts:{libraire:[-7.537,-.593,0],start:[0,-6.4,0],seraphine:[-1.4,4.4,0],pecheur:[4.6,5.1,0],bateau:[-2.2,5,0],coffre:[-8.6,4.4,0],enfant:[-4.6,-4.2,0],passage:[8,4.7,0]},exits:{cata:[8.671,.317,1],butte:[-.5,-8.6,1.5]},sun:[.55,.5,.5]},atelier:{cam:{pos:[0,-14.6,7.6],look:[0,1,1.55],fov:31},lamps:[{g:"L0",p:[-3.2,3.9,.75]}],groups:["L0"],fog:null,walk:[[[-4.2,-5.6,0],[4.2,-5.6,0],[5.6,0,0],[-5.6,0,0]],[[-5.6,0,0],[5.6,0,0],[5.9,3.6,0],[-5.9,3.6,0]]],block:[[-3.2,4.2,1.4],[1,4.3,.9],[2,4.3,.9],[3,4.3,.9],[4,4.3,.9],[4.8,4.3,.9],[-5.662,1.589,.85],[5.93,1.043,.7],[6.886,-1.802,.7],[5.586,2.193,.7],[6.303,-.202,.7],[2.9,-1.4,1],[3.9,-1.3,.4],[-4.9,1.9,.85],[5.3,2.6,.6]],pts:{start:[-3.9,-.9,0],mere:[1.6,1.9,0],coffre:[-4.6,3.6,0]},exits:{butte:[-6.388,-1.534,1]},sun:null},galerie:{cam:{pos:[0,-20,9.6],look:[0,3.6,2.6],fov:37},lamps:[{g:"L0",p:[-5.6,1.8,1.85]},{g:"L1",p:[0,3.9,1.85]},{g:"L2",p:[5.6,1.8,1.85]}],groups:["L0","L1","L2"],fog:["#a0689a",34,170,.85,0],walk:[[[-5.8,-8.2,0],[5.8,-8.2,0],[7,-2,0],[-7,-2,0]],[[-7,-2,0],[7,-2,0],[8,4.4,0],[-8,4.4,0]]],block:[[-5.6,1.8,.62],[0,3.9,.62],[5.6,1.8,.62],[0,.6,1.3],[8.2,3,1.2],[-8.2,3.6,1.5]],pts:{socle:[0,.6,.72],start:[-5.6,-2.6,0],coffre:[6.8,3.6,0],plaque:[0,-1.2,0]},exits:{quais:[-6.9,-2.4,1.3]},sun:[-.5,-.35,.75]},cata:{cam:{pos:[0,-18.6,10.2],look:[0,1.6,1.4],fov:36},lamps:[{g:"L0",p:[-3.6,2.6,2.9]},{g:"L1",p:[3.6,2.6,2.9]},{g:"L2",p:[-3.4,-4.6,2.9]}],groups:["L0","L1","L2"],fog:["#0f3a40",20,45,.5],walk:[[[-5.6,-8.4,0],[5.6,-8.4,0],[6.9,-2,0],[-6.9,-2,0]],[[-6.9,-2,0],[6.9,-2,0],[7.7,5.1,0],[-7.7,5.1,0]]],block:[[3.4,-3.4,1.55],[4.6,-3.4,1.7],[5.8,-3.4,1.55],[-7.6,-6.6,1],[7.6,-6.6,1],[-8.2,3.9,.66],[7.6,-1.3,.55],[8.2,4.4,.715],[-7.2,-5.2,.44],[2.6,-5.2,.275],[0,7.1,.9],[-3.6,2.6,.32],[3.6,2.6,.32],[-3.4,-4.6,.32]],pts:{autel:[0,7.1,1.15],start:[-6.2,.6,0],coffre:[5.6,4.3,0],grille:[0,5.8,0],coffre2:[-6.4,4.2,0]},exits:{quais:[-8.425,.372,1.2]},sun:null},tour:{cam:{pos:[0,-20.5,9.4],look:[0,3.4,2.9],fov:37},lamps:[{g:"L0",p:[-6,-.4,1.6]},{g:"L1",p:[6,-.4,1.6]},{g:"L2",p:[0,-6.4,1.6]}],groups:["L0","L1","L2"],fog:["#5a3478",36,190,.8,0],walk:[[[-7.6,-7.6,0],[7.6,-7.6,0],[8.6,-1,0],[-8.6,-1,0]],[[-8.6,-1,0],[8.6,-1,0],[7.4,4.2,0],[-7.4,4.2,0]]],block:[[-8.8,4.6,1.9],[8.8,4.6,1.9],[0,5,2.4],[-3.6,5.6,1.1],[3.8,5.6,1.1],[-4.9,5.7,.7],[4.9,5.7,.7],[-6,-.4,.62],[6,-.4,.62],[0,-6.4,.62]],pts:{start:[0,-4.6,0],baron:[0,1.6,0],phare:[0,5,3.6]},exits:{descendre:[0,-8.2,1.2]},sun:[.4,-.5,.7]},b_butte:{cam:{pos:[7.2,-9.5,3.3],look:[-1.2,1.9,1.9],fov:40},lamps:[{g:"L0",p:[-2.9,5.2,3.3]},{g:"L1",p:[6.9,3.6,3.3]},{g:"L2",p:[-1.9,15.2,6.7]}],groups:["L0","L1","L2"],fog:["#d88f8c",22,110,.6,0],walk:[[[-5.6,-8,0],[5.6,-8,0],[6.4,0,0],[-6.2,0,0]],[[-6.2,0,0],[6.4,0,0],[7.6,6,0],[-7.4,6,0]],[[-1.9,6,0],[1.9,6,0],[1.9,13.2,3.6],[-1.9,13.2,3.6]],[[-7,13.2,3.6],[7,13.2,3.6],[7,17.3,3.6],[-7,17.3,3.6]],[[-7.4,6,0],[-2.8,6,0],[-2.8,7.8,0],[-7.4,7.8,0]],[[2.8,6,0],[7.6,6,0],[7.6,7.8,0],[2.8,7.8,0]],[[-2.4,-9.6,0],[3,-9.6,0],[3,-8,0],[-2.4,-8,0]]],block:[[-7.241,-1.381,.75],[-5.892,-.01,.75],[-4.998,-1.51,.75],[9.038,-1.155,.6],[-3.6,2.9,1.15],[4.1,3.1,1.25],[-6.2,4.8,.5],[-5.5,5.1,.5],[6.6,5.6,.85],[5.6,6.6,.5],[4.5,7.2,.6],[-3.5,7.2,.45],[-4.5,7.2,.55],[-2.9,5.2,.32],[6.9,3.6,.32],[-1.9,15.2,.32]],pts:{porte:[6.615,2.028,0],moulin:[4.6,18.95,9.6],fontaine:[4.1,3.1,1.6],start:[0,0,0],coffre:[5.6,16.4,3.6],mere:[4.9,-.4,0],pnj1:[-4.2,-1.6,0],pnj2:[.9,4,0],pnj3:[-5,15.6,3.6]},exits:{quais:[.3,-9.2,1.6]},sun:[-.75,.35,.42]},b_quais:{cam:{pos:[6.6,-10.2,3.2],look:[-1.6,3.2,2.5],fov:42},lamps:[{g:"L0",p:[-3.6,4.7,3.4]},{g:"L1",p:[5.9,4.6,3.4]},{g:"L2",p:[-6.3,-2.6,3.4]}],groups:["L0","L1","L2"],fog:["#75669c",25,90,.55],walk:[[[-5.2,-8.4,0],[6.2,-8.4,0],[7.6,-2,0],[-7.6,-2,0]],[[-7.6,-2,0],[7.6,-2,0],[8.6,5.2,0],[-10.2,5.2,0]]],block:[[-11.402,-4.021,.75],[-11.847,-4.686,.75],[-10.956,-3.357,.75],[-10.009,-1.945,.75],[-10.455,-2.609,.75],[-9.564,-1.281,.75],[-8.617,.131,.75],[-9.062,-.533,.75],[-8.171,.796,.75],[-7.224,2.207,.75],[-7.67,1.543,.75],[-6.778,2.872,.75],[-4.751,3.92,1.1],[-6.84,.625,.35],[7.027,3.181,.9],[-3.6,4.7,.32],[5.9,4.6,.32],[-6.3,-2.6,.32],[2.6,4.5,.8],[-5.7,4.5,.7],[3.6,4.2,.4]],pts:{libraire:[-7.537,-.593,0],start:[0,-6.4,0],seraphine:[-1.4,4.4,0],pecheur:[4.6,5.1,0],bateau:[-2.2,5,0],coffre:[-8.6,4.4,0],enfant:[-4.6,-4.2,0],passage:[8,4.7,0]},exits:{cata:[8.671,.317,1],butte:[-.5,-8.6,1.5]},sun:[.55,.5,.5]},b_galerie:{cam:{pos:[-5.8,-9.4,3.1],look:[1.4,3.4,2.4],fov:42},lamps:[{g:"L0",p:[-5.6,1.8,1.85]},{g:"L1",p:[0,3.9,1.85]},{g:"L2",p:[5.6,1.8,1.85]}],groups:["L0","L1","L2"],fog:["#a0689a",26,150,.85,0],walk:[[[-5.8,-8.2,0],[5.8,-8.2,0],[7,-2,0],[-7,-2,0]],[[-7,-2,0],[7,-2,0],[8,4.4,0],[-8,4.4,0]]],block:[[-5.6,1.8,.62],[0,3.9,.62],[5.6,1.8,.62],[0,.6,1.3],[8.2,3,1.2],[-8.2,3.6,1.5]],pts:{socle:[0,.6,.72],start:[-5.6,-2.6,0],coffre:[6.8,3.6,0],plaque:[0,-1.2,0]},exits:{quais:[-6.9,-2.4,1.3]},sun:[-.5,-.35,.75]},b_cata:{cam:{pos:[6.2,-8.6,2.9],look:[-1.6,3.4,2],fov:42},lamps:[{g:"L0",p:[-3.6,2.6,2.9]},{g:"L1",p:[3.6,2.6,2.9]},{g:"L2",p:[-6.6,-.8,2.9]}],groups:["L0","L1","L2"],fog:["#0f3a40",10,40,.5],walk:[[[-5.6,-8.4,0],[5.6,-8.4,0],[6.9,-2,0],[-6.9,-2,0]],[[-6.9,-2,0],[6.9,-2,0],[7.7,5.1,0],[-7.7,5.1,0]]],block:[[3.4,-3.4,1.55],[4.6,-3.4,1.7],[5.8,-3.4,1.55],[-7.6,-6.6,1],[7.6,-6.6,1],[-8.2,3.9,.66],[7.6,-1.3,.55],[8.2,4.4,.715],[-7.2,-5.2,.44],[2.6,-5.2,.275],[0,7.1,.9],[-3.6,2.6,.32],[3.6,2.6,.32],[-6.6,-.8,.32]],pts:{autel:[0,7.1,1.15],start:[-6.2,.6,0],coffre:[5.6,4.3,0],grille:[0,5.8,0],coffre2:[-6.4,4.2,0]},exits:{quais:[-8.425,.372,1.2]},sun:null},b_tour:{cam:{pos:[5.8,-10.4,2.9],look:[-1,3.6,2.9],fov:44},lamps:[{g:"L0",p:[-6,-.4,1.6]},{g:"L1",p:[6,-.4,1.6]},{g:"L2",p:[0,-6.4,1.6]}],groups:["L0","L1","L2"],fog:["#5a3478",30,170,.8,0],walk:[[[-7.6,-7.6,0],[7.6,-7.6,0],[8.6,-1,0],[-8.6,-1,0]],[[-8.6,-1,0],[8.6,-1,0],[7.4,4.2,0],[-7.4,4.2,0]]],block:[[-8.8,4.6,1.9],[8.8,4.6,1.9],[0,5,2.4],[-3.6,5.6,1.1],[3.8,5.6,1.1],[-4.9,5.7,.7],[4.9,5.7,.7],[-6,-.4,.62],[6,-.4,.62],[0,-6.4,.62]],pts:{start:[0,-4.6,0],baron:[0,1.6,0],phare:[0,5,3.6]},exits:{descendre:[0,-8.2,1.2]},sun:[.4,-.5,.7]},pano:{cam:{pos:[0,-24,22],look:[3,44,9.5],fov:36},lamps:[{g:"L0",p:[-16,42,3.2]},{g:"L0",p:[0,12,3.2]},{g:"L0",p:[-12,16,3.2]},{g:"L0",p:[12,12,3.2]},{g:"L0",p:[30,20,3.2]},{g:"L0",p:[-30,32,3.2]},{g:"L0",p:[-24,22,3.2]},{g:"L0",p:[40,38,3.2]},{g:"L0",p:[-6,32,3.2]},{g:"L0",p:[8,34,3.2]},{g:"L0",p:[20,8,3.2]},{g:"L0",p:[-20,6,3.2]},{g:"L0",p:[-38,18,3.2]},{g:"L0",p:[36,10,3.2]},{g:"L0",p:[0,48,3.2]},{g:"L0",p:[-30,58,3.2]},{g:"L0",p:[10,68,3.2]},{g:"L0",p:[22,70,13]}],groups:["L0"],fog:["#9a6a9c",60,230,.85,0],walk:[],block:[],pts:{},exits:{}}};var wi=(i,e,t)=>new I(i,e,t),ka=new qe;function wc(i,e){let t=new Tt;return t.setAttribute("position",new at(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function ve(i,e={}){let t=e.seg||20,n=e.a0??0,s=e.a1??Math.PI*2,r=Math.abs(s-n-Math.PI*2)<1e-6,a=r?t:t+1,o=[],l=[];for(let[u,d,h=d,f=0,m=0,x=1]of i)for(let g=0;g<a;g++){let p=n+(s-n)*g/t,M=Math.cos(p),v=Math.sin(p),_=e.waveC?1+e.waveC[0]*Math.sin(p*e.waveC[1]):e.wave?1+e.wave[0]*Math.sin(p*e.wave[1])*Math.max(0,Math.min(1,(i[0][0]>u?i[0][0]-u:u-i[0][0])/Math.abs(i[i.length-1][0]-i[0][0]))):1;o.push(f+d*_*Math.sign(v)*Math.abs(v)**x,u,m+h*_*Math.sign(M)*Math.abs(M)**x)}let c=i[i.length-1][0]>i[0][0];for(let u=0;u<i.length-1;u++)for(let d=0;d<t;d++){let h=u*a+d,f=u*a+(d+1)%a,m=h+a,x=f+a;c?l.push(h,f,x,h,x,m):l.push(h,x,f,h,m,x)}if(r&&e.cap!==!1)for(let[u,d]of[[0,c],[i.length-1,!c]]){let h=i[u],f=o.length/3;o.push(h[3]||0,h[0],h[4]||0);let m=o.length/3;for(let x=0;x<t;x++)o.push(o[(u*a+x)*3],o[(u*a+x)*3+1],o[(u*a+x)*3+2]);for(let x=0;x<t;x++){let g=m+x,p=m+(x+1)%t;d?l.push(f,p,g):l.push(f,g,p)}}return wc(o,l)}function ce(i=1,e=1,t=1,n=1,s=null,r=24,a=18){let o=[],l=[];for(let c=0;c<=a;c++)for(let u=0;u<r;u++){let d=Math.PI*c/a,h=2*Math.PI*u/r,f=wi(Math.sin(d)*Math.sin(h),Math.cos(d),Math.sin(d)*Math.cos(h));s&&(f=s(f)||f),o.push(f.x*i*e,f.y*i*t,f.z*i*n)}for(let c=0;c<a;c++)for(let u=0;u<r;u++){let d=c*r+u,h=c*r+(u+1)%r,f=d+r,m=h+r;c&&l.push(d,m,h),c<a&&l.push(d,f,m)}return wc(o,l)}function be(i,e,t={}){let n=t.seg||10,s=t.n||i.length*4,r=new Hi(i.map(h=>h.isVector3?h:wi(...h))),a=[],o=[],l=t.flat||1,c=h=>{if(typeof e=="number")return e;let f=h*(e.length-1),m=Math.min(e.length-2,Math.floor(f));return e[m]+(e[m+1]-e[m])*(f-m)},u=r.getTangent(0),d=wi(...t.up||(Math.abs(u.y)<.9?[0,1,0]:[0,0,1]));for(let h=0;h<=s;h++){let f=h/s,m=r.getPoint(f);u=r.getTangent(f),d.addScaledVector(u,-d.dot(u)).normalize();let x=wi().crossVectors(u,d),g=c(f);for(let p=0;p<n;p++){let M=p/n*Math.PI*2,v=Math.cos(M)*g*l,_=Math.sin(M)*g;a.push(m.x+d.x*v+x.x*_,m.y+d.y*v+x.y*_,m.z+d.z*v+x.z*_)}}for(let h=0;h<s;h++)for(let f=0;f<n;f++){let m=h*n+f,x=h*n+(f+1)%n;o.push(m,x,x+n,m,x+n,m+n)}for(let[h,f]of[[0,1],[s,0]]){let m=a.length/3,x=r.getPoint(h/s);a.push(x.x,x.y,x.z);for(let g=0;g<n;g++){let p=h*n+g,M=h*n+(g+1)%n;f?o.push(m,M,p):o.push(m,p,M)}}return wc(a,o)}function Qt(i,e,t,n=.15){let s=ce(1,1,1,1,r=>{let a=n<.3?.28:.5,o=c=>Math.sign(c)*Math.abs(c)**a;return wi(o(r.x),o(r.y),o(r.z))},20,12);return s.scale(i/2,e/2,t/2),s.computeVertexNormals(),s}var mt=(i,e,t=24,n=1)=>{let s=new Ts(i,e,8,t);return s.rotateX(Math.PI/2),s.scale(1,n,1),s.deleteAttribute("uv"),s};function Wt(i,e){let t=new lr(i.map(s=>new xe(s[0],s[1]))),n=new Ta(t,{depth:e,bevelEnabled:!0,bevelSize:e*.35,bevelThickness:e*.35,bevelSegments:2,steps:1,curveSegments:6});return n.translate(0,0,-e/2),n.deleteAttribute("uv"),n}function G(i,e=0,t=0,n=0,s=0,r=0,a=0,o=1){let l=new bt().compose(wi(e,t,n),new zn().setFromEuler(new yn(s,r,a)),typeof o=="number"?wi(o,o,o):wi(...o));return i.applyMatrix4(l),i}function Tu(i){let e=i.clone();if(e.scale(-1,1,1),e.index){let t=e.index.array;for(let n=0;n<t.length;n+=3){let s=t[n];t[n]=t[n+1],t[n+1]=s}}else{let t=e.attributes.position.array;for(let n=0;n<t.length;n+=9)for(let s=0;s<3;s++){let r=t[n+s];t[n+s]=t[n+3+s],t[n+3+s]=r}}return e.computeVertexNormals(),e}var c1=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`,Sc={value:new qe(.5,.6,1)};function h1(i="cloth",e={}){let t={cloth:[.85,0,24,.22,.5],skin:[.6,0,8,.05,.25],metal:[.3,.85,12,.18,.1],stone:[.9,0,9,.5,1.1],gloss:[.28,.05,10,.12,.15],hair:[.5,0,14,.2,.3],soot:[1,0,10,.6,1.2]}[i],n=new bn({vertexColors:!0,roughness:t[0],metalness:t[1],side:Zt});return n.userData.u={uRim:Sc,uFlash:{value:new qe(0,0,0)},uStone:{value:0},uDis:{value:0}},n.onBeforeCompile=s=>{Object.assign(s.uniforms,n.userData.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform vec3 uRim;uniform vec3 uFlash;uniform float uStone;uniform float uDis;${c1}`).replace("#include <color_fragment>",`#include <color_fragment>
        float nz=n3(vO*${t[2].toFixed(1)})*.6+n3(vO*${(t[2]*3.1).toFixed(1)})*.4; diffuseColor.rgb*=1.+${t[3].toFixed(2)}*(nz-.5)*2.;
        if(uStone>0.){float l=dot(diffuseColor.rgb,vec3(.3,.6,.1));float q=n3(vO*13.)*.6+n3(vO*41.)*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.36,.37)*(.45+l*.9)*(.55+q*.9),uStone);}
        if(uDis>0.&&n3(vO*16.)<uDis)discard;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {float e=.012;vec3 q=vO*${(t[2]*1.7).toFixed(1)};float b=n3(q),bx=n3(q+vec3(.35,0,0)),by=n3(q+vec3(0,.35,0)),bz=n3(q+vec3(0,0,.35));normal=normalize(normal-${t[4].toFixed(2)}*.28*(vec3(bx,by,bz)-b));}`).replace("#include <opaque_fragment>",`{float f=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=uRim*f*(.25+.75*clamp(normal.y*.6+.5,0.,1.))*(.25+diffuseColor.rgb);outgoingLight+=uFlash;}
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>i,n}var rn=class{constructor(){this.g=new Dt,this.j={},this.parts=new Map,this.mats={},this.rest={}}joint(e,t,n=0,s=0,r=0){let a=new Dt;return a.position.set(n,s,r),(t?this.j[t]:this.g).add(a),this.j[e]=a,this.rest[e]=a.position.clone(),a}add(e,t,n,s="cloth",r=null){if(Array.isArray(t))return t.forEach(m=>this.add(e,m,n,s,r)),this;t=t.index?t:(()=>{let m=t.attributes.position.count;return t.setIndex([...Array(m).keys()]),t})(),t.computeBoundingBox();let a=t.attributes.position,o=a.count,l=new Float32Array(o*3),c=new qe(n),u=new qe(r||n),d=t.boundingBox.min.y,h=t.boundingBox.max.y-d||1;for(let m=0;m<o;m++){let x=(a.getY(m)-d)/h;ka.copy(c).lerp(u,1-x),l[m*3]=ka.r,l[m*3+1]=ka.g,l[m*3+2]=ka.b}t.setAttribute("color",new Pt(l,3));let f=e+"|"+s;return this.parts.has(f)||this.parts.set(f,[]),this.parts.get(f).push(t),this}both(e,t,n,s,r){return this.add(e+"R",Tu(t),n,s,r),this.add(e+"L",t,n,s,r),this}sym(e,t,n,s,r){return this.add(e,Tu(t),n,s,r),this.add(e,t,n,s,r),this}build(e=!0){for(let[t,n]of this.parts){let[s,r]=t.split("|"),a=0,o=0;n.forEach(g=>{a+=g.attributes.position.count,o+=g.index.count});let l=new Float32Array(a*3),c=new Float32Array(a*3),u=new Float32Array(a*3),d=new Uint32Array(o),h=0,f=0;for(let g of n){l.set(g.attributes.position.array,h*3),c.set(g.attributes.normal.array,h*3),u.set(g.attributes.color.array,h*3);let p=g.index.array;for(let M=0;M<p.length;M++)d[f++]=p[M]+h;h+=g.attributes.position.count}let m=new Tt;m.setAttribute("position",new Pt(l,3)),m.setAttribute("normal",new Pt(c,3)),m.setAttribute("color",new Pt(u,3)),m.setIndex(new Pt(d,1));let x=new je(m,this.mats[r]||=h1(r));x.castShadow=e,x.frustumCulled=!1,this.j[s].add(x)}return this.parts.clear(),this}each(e){Object.values(this.mats).forEach(e),this.faceMat&&e(this.faceMat,!0)}flash(e,t,n){this.each(s=>s.userData.u?.uFlash.value.setRGB(e,t,n))}set stone(e){this.each(t=>{t.userData.u&&(t.userData.u.uStone.value=e)}),this.face&&(this.face.visible=e<.5)}set dissolve(e){this.each(t=>{t.userData.u&&(t.userData.u.uDis.value=e)}),this.face&&(this.face.visible=e<.1)}};var Ba=1400,za=class{constructor(e){this.n=0,this.P=[];let t=this.geo=new Tt;this.pos=new Float32Array(Ba*3),this.col=new Float32Array(Ba*4),this.sz=new Float32Array(Ba*2),t.setAttribute("position",new Pt(this.pos,3)),t.setAttribute("col",new Pt(this.col,4)),t.setAttribute("sz",new Pt(this.sz,2)),t.boundingSphere=new bi(new I,1e4),this.mat=new kt({transparent:!0,depthWrite:!1,blending:cc,blendSrc:hc,blendDst:er,uniforms:{H:{value:800}},vertexShader:"attribute vec4 col;attribute vec2 sz;varying vec4 c;varying float k;uniform float H;void main(){c=col;k=sz.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(512.,sz.x*H/-p.z);}",fragmentShader:`varying vec4 c;varying float k;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q),a;int s=int(k+.5);
        if(s==0)a=pow(max(0.,1.-r),2.2)*1.3+pow(max(0.,1.-r*2.6),2.)*1.2; else if(s==1)a=smoothstep(1.,.2,r)*.55; else if(s==2){float x=abs(q.x*q.y);a=max(0.,1.-r)*(smoothstep(.05,.0,x)+.35*pow(max(0.,1.-r),3.));} else if(s==3){a=smoothstep(1.,.75,r)*smoothstep(.45,.75,r);} else {vec2 l=vec2(q.x*.9+q.y*.5,q.y*.9-q.x*.5);a=step(abs(l.x)*1.7+l.y*l.y,.7);}
        if(a<.004)discard;float ad=(s==1||s==4)?1.:0.;vec3 o=c.rgb*a*c.a;gl_FragColor=vec4(o,a*c.a*ad);
        #include <colorspace_fragment>
        }`});let n=new _a(t,this.mat);n.frustumCulled=!1,n.renderOrder=20,e.add(n),this.mesh=n,this.meshes=[],this.scene=e,this.bolts=[]}emit(e){this.P.length>=Ba&&this.P.shift(),this.P.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,d:0,l:1,t:0,s:.2,s1:null,k:0,c:[1,1,1],a:1,w:0,...e})}burst(e,t){for(let n=0;n<e;n++)this.emit(t(n,n/e))}clear(){this.P.length=0;for(let e of this.meshes)this.scene.remove(e.o);this.meshes.length=0}mesh3(e,t,n){this.scene.add(e),this.meshes.push({o:e,t:0,dur:t,f:n})}update(e,t){this.mat.uniforms.H.value=t;let n=0,s=this.P;for(let a=0;a<s.length;a++){let o=s[a];if(o.t+=e,o.t>=o.l)continue;if(o.t<0){s[n++]=o;continue}o.vy+=o.g*e;let l=1-o.d*e;o.vx*=l,o.vy*=l,o.vz*=l;let c=o.w?Math.sin(o.t*3+o.x*9)*o.w*e:0;o.x+=o.vx*e+c,o.y+=o.vy*e,o.z+=o.vz*e,s[n++]=o}s.length=n;let r=0;for(let a of s){if(a.t<0)continue;let o=a.t/a.l,l=a.a*Math.min(1,o*8)*(1-o)**.8,c=r++;this.pos[c*3]=a.x,this.pos[c*3+1]=a.y,this.pos[c*3+2]=a.z,this.col[c*4]=a.c[0],this.col[c*4+1]=a.c[1],this.col[c*4+2]=a.c[2],this.col[c*4+3]=l,this.sz[c*2]=a.s1==null?a.s:a.s+(a.s1-a.s)*o,this.sz[c*2+1]=a.k}this.geo.setDrawRange(0,r);for(let a of["position","col","sz"])this.geo.attributes[a].needsUpdate=!0;this.meshes=this.meshes.filter(a=>{a.t+=e;let o=Math.min(1,a.t/a.dur);return a.f(a.o,o,a.t),o>=1?(this.scene.remove(a.o),a.o.geometry?.dispose(),!1):!0})}flame(e,t,n,s=1,r=null){let a=Math.random;this.emit({x:e+(a()-.5)*.16*s,y:t,z:n+(a()-.5)*.16*s,vx:(a()-.5)*.2*s,vy:(.7+a()*.9)*s,l:.35+a()*.35,s:(.34+a()*.2)*s,s1:.04*s,c:r||(a()<.4?[1,.72,.25]:[1,.36,.07]),a:.55})}smoke(e,t,n,s=1,r=[.05,.04,.06],a=.5){let o=Math.random;this.emit({x:e+(o()-.5)*.3*s,y:t,z:n+(o()-.5)*.3*s,vy:.4+o()*.5,vx:(o()-.5)*.3,l:.8+o(),s:.3*s,s1:1*s,c:r,a,k:1})}spark(e,t,n,s=[1,.75,.35],r=12,a=3){this.burst(r,()=>{let o=Math.random()*6.28,l=Math.random()*2-.6,c=a*(.4+Math.random()*.6);return{x:e,y:t,z:n,vx:Math.cos(o)*c,vy:l*c*.8+1,vz:Math.sin(o)*c*.7,g:-6,d:1.5,l:.35+Math.random()*.4,s:.16,s1:.03,c:s}})}impact(e,t,n,s){this.emit({x:e,y:t,z:n,s:s?2.6:1.5,s1:.3,l:.16,c:[1,.95,.8],k:2,a:1.2}),this.emit({x:e,y:t,z:n,s:.3,s1:s?2.6:1.5,l:.28,c:[1,.85,.6],k:3,a:.7}),this.spark(e,t,n,[1,.85,.5],s?26:14,s?5:3.4)}slash(e,t,n,s,r=[1,.9,.7],a){let o=new dr(.62,.95,30,1,-.5,2.3),l=new je(o,new kt({transparent:!0,depthWrite:!1,depthTest:!1,side:Zt,blending:yi,uniforms:{u:{value:0},c:{value:new qe(...r)}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float u;uniform vec3 c;void main(){float a=(atan(p.y,p.x)+.5)/2.3,r=length(p);float h=1.-u*1.6;float k=smoothstep(h-.5,h,a)*smoothstep(h+.45,h,a);k*=smoothstep(.62,.9,r)*smoothstep(.96,.93,r)*(1.-u);gl_FragColor=vec4(c*k*2.6,k);}"}));l.position.set(e,t,n),l.quaternion.copy(a.quaternion),l.rotateZ(s),l.scale.setScalar(1.25),l.renderOrder=22,this.mesh3(l,.26,(c,u)=>{c.material.uniforms.u.value=u})}bolt(e,t,n,s=[.7,.85,1]){for(let r=0;r<4;r++){let a=[],o=e+(Math.random()-.5)*.8,l=n;for(let d=0;d<=14;d++){let h=d/14;a.push(new I(o*(1-h)+e*h+(d&&d<14?(Math.random()-.5)*.5:0),t+6.5*(1-h),l))}let c=new Hi(a,!1,"catmullrom",0),u=new je(new Aa(c,28,r?.018:.045,5),new Gt({color:new qe(...s).multiplyScalar(r?2:5),transparent:!0,blending:yi,depthWrite:!1}));u.renderOrder=21,this.mesh3(u,.12+r*.09,(d,h)=>{d.material.opacity=(1-h)*(Math.random()>.25?1:.3)})}this.emit({x:e,y:t+.2,z:n,s:4.5,s1:1,l:.3,c:s,a:1}),this.spark(e,t+.1,n,[.6,.8,1],24,4.5)}circle(e,t,n,s,r=1,a=.9){let o=new je(new dr(0,1,48),new kt({transparent:!0,depthWrite:!1,side:Zt,blending:yi,uniforms:{u:{value:0},c:{value:new qe(...s)}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float u;uniform vec3 c;void main(){float r=length(p),a=atan(p.y,p.x)+u*2.;float k=smoothstep(.03,.0,abs(r-.95))+smoothstep(.02,.0,abs(r-.78))+smoothstep(.02,.0,abs(r-.4));float n=abs(fract(a*12./6.2832)-.5);k+=step(.8,r)*step(r,.93)*smoothstep(.42,.3,n)*.6;float s=cos(a*3.)*.5+.5;k+=smoothstep(.03,.0,abs(r-.4-.36*s))*.8;k+=.15*(1.-r);float e=smoothstep(0.,.2,u)*smoothstep(1.,.65,u);gl_FragColor=vec4(c*k*e*1.6,1.);}"}));o.rotation.x=-Math.PI/2,o.position.set(e,t+.04,n),o.renderOrder=4,o.scale.setScalar(r),o.material.depthTest=!1,this.mesh3(o,a,(l,c)=>{l.material.uniforms.u.value=c,l.scale.setScalar(r*(.6+.4*Math.min(1,c*4)))})}};var Vn=2048,Dn=1152,ut=(i,e,t=0)=>new I(i,t,-e),u1="vec3 CustomToneMapping(vec3 x){x*=toneMappingExposure;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}";Qe.tonemapping_pars_fragment=Qe.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\(\s*vec3 color\s*\)\s*\{\s*return color;\s*\}/,u1);var Ec={butte:["#d8b4d8","#8a5c48",1.5,"#ffbe88",2.3,[-.75,-.5,.8],"#ff9c70"],quais:["#9fb0f0","#4c4660",1.35,"#b9c6ff",1.7,[.5,-.6,.8],"#7d9cff"],atelier:["#ffcf9c","#6b3a24",1.5,"#ffd6a0",1.9,[-.3,-.8,.7],"#ffa560"],galerie:["#a9b4f4","#6a6274",1.4,"#c4d2ff",2.1,[-.45,-.5,.8],"#b48cff"],cata:["#7fd0cc","#2e4a44",1,"#a8eadc",1.3,[.2,-.7,.8],"#48ffd8"],tour:["#a890e8","#5b3a5a",1.35,"#cfc6ff",2,[.4,-.6,.75],"#d070ff"],pano:["#c0a8e8","#8a5a70",1.5,"#ffc0a0",2.2,[-.6,-.5,.5],"#ff90a0"]},Ha=class{constructor(e){let t=this.R=new xa({canvas:e,antialias:!0,powerPreference:"high-performance"});t.toneMapping=uc,t.shadowMap.enabled=!0,t.shadowMap.type=lc,t.autoClear=!0,t.setClearColor(0);let n=this.S=new sr;this.cam=new jt(36,Vn/Dn,.5,400),this.view={x:Vn/2,y:Dn/2,z:1.2},this.want={x:Vn/2,y:Dn/2,z:1.2},this.ease=4,this.lampW=[0,0,0],this.lampT=[0,0,0],this.dark=1,this.darkT=1,this.shake=0,this.t=0,this.cache=new Map,this.u={tB:{value:null},tL0:{value:null},tL1:{value:null},tL2:{value:null},tD:{value:null},w:{value:new I},rect:{value:new pt(0,0,1,1)},pz:{value:new xe},time:{value:0},dark:{value:1},tint:{value:new I(1,1,1)}},this.bg=new je(new In(2,2),new kt({uniforms:this.u,depthFunc:tr,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D tB,tL0,tL1,tL2,tD;uniform vec3 w,tint;uniform vec4 rect;uniform vec2 pz;uniform float time,dark;
      vec3 dec(vec4 c){return pow(c.rgb,vec3(2.2))*4.;}
      float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 p=rect.xy+q*rect.zw;vec4 D=texture2D(tD,p);float iz=(D.r*255.*256.+D.g*255.)/65535.;float d=1./(iz*(.5-.0025)+.0025);vec2 r=p;
        if(D.b>.5){vec2 o=vec2(sin(p.y*150.+time*1.5)*.0011+sin(p.y*310.-time*2.1+p.x*22.)*.0006,sin(p.x*70.+time*1.1+p.y*90.)*.0006);r=p+o;if(texture2D(tD,r).b<.5)r=p;}
        vec3 c=dec(texture2D(tB,r));vec3 l=vec3(0.);if(w.x>.002)l+=dec(texture2D(tL0,r))*w.x;if(w.y>.002)l+=dec(texture2D(tL1,r))*w.y;if(w.z>.002)l+=dec(texture2D(tL2,r))*w.z;
        c=(c+l)*dark*tint;
        gl_FragColor=vec4(c,1.);gl_FragDepth=clamp(((pz.x*-d+pz.y)/d)*.5+.5,0.,.999999);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(hs(gl_FragCoord.xy+fract(time))-.5)/190.;}`})),this.bg.frustumCulled=!1,this.bg.renderOrder=-100,n.add(this.bg),this.hemi=new Pa,n.add(this.hemi);let s=this.key=new Da;s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.radius=5,s.shadow.bias=-.002,s.shadow.normalBias=.03;let r=s.shadow.camera;r.left=r.bottom=-7,r.right=r.top=7,r.near=1,r.far=40,n.add(s,s.target),this.pl=[0,1,2].map(()=>{let c=new La("#ff9a48",0,12,1.7);return n.add(c),c}),this.ground=new Dt,n.add(this.ground),this.actors=new Dt,n.add(this.actors),this.props=new Dt,n.add(this.props),this.fx=new za(n),this.focus=ut(0,0),this.sh=new Ra({opacity:.42,color:"#0a0618",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-60,depthWrite:!1});let a=document.createElement("canvas");a.width=a.height=64;let o=a.getContext("2d"),l=o.createRadialGradient(32,32,2,32,32,31);l.addColorStop(0,"rgba(6,3,14,.85)"),l.addColorStop(.5,"rgba(6,3,14,.42)"),l.addColorStop(1,"rgba(6,3,14,0)"),o.fillStyle=l,o.fillRect(0,0,64,64),this.blobT=new Es(a),this.resize()}blob(e,t=.42){let n=new je(new In(t*2,t*2),new Gt({map:this.blobT,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-90,toneMapped:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.02,n.renderOrder=-5,e.add(n),n}resize(){let e=this.w=innerWidth,t=this.h=innerHeight-(this.inset||0);this.R.domElement.style.height=t+"px",this.R.setPixelRatio(Math.min(devicePixelRatio||1,this.dpr||2)),this.R.setSize(e,t,!1)}async tex(e,t=!0,n=!1){let s=await fetch(e);if(!s.ok)throw new Error(e+" "+s.status);let r=await createImageBitmap(await s.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"flipY"}),a=new Kt(r);return a.flipY=!1,a.colorSpace=Bn,a.generateMipmaps=!1,a.minFilter=a.magFilter=n?fn:vn,a.needsUpdate=!0,a}load(e){if(!this.cache.has(e)){let t=bc[e],n=Promise.all([this.tex(`a/${e}_b.webp`),this.tex(`a/${e}_d.webp`,!0,!0),...t.groups.map((s,r)=>this.tex(`a/${e}_${r}.webp`))]);for(n.catch(()=>this.cache.delete(e)),this.cache.set(e,n);this.cache.size>4;){let s=[...this.cache.keys()].find(r=>r!==e&&r!==this.name);this.cache.get(s).then(r=>r.forEach(a=>a.dispose()),()=>0),this.cache.delete(s)}}return this.cache.get(e)}async plate(e){let t=await this.load(e),n=this.m=bc[e];this.name=e,this.u.tB.value=t[0],this.u.tD.value=t[1];for(let l=0;l<3;l++)this.u["tL"+l].value=t[2+l]||t[0],this.lampW[l]=this.lampT[l]=0;this.hasL=n.groups.length;let s=n.cam;this.cam.fov=s.fov,this.cam.aspect=Vn/Dn,this.cam.position.copy(ut(...s.pos)),this.cam.up.set(0,1,0),this.cam.lookAt(ut(...s.look)),this.cam.clearViewOffset(),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.full=this.cam.clone(),this.full.updateMatrixWorld();let r=this.cam.projectionMatrix.elements;this.u.pz.value.set(r[10],r[14]);let a=Ec[e.replace("b_","")];this.hemi.color.set(a[0]),this.hemi.groundColor.set(a[1]),this.hemi.intensity=a[2],this.key.color.set(a[3]),this.key.intensity=a[4],this.kd=ut(...a[5]).normalize().multiplyScalar(16),Sc.value.set(a[6]).multiplyScalar(.55),this.pl.forEach((l,c)=>{let u=n.lamps.filter(d=>d.g==="L"+c)[0];u&&e!=="pano"&&l.position.copy(ut(...u.p)),l.userData.on=u&&e!=="pano"?1:0,l.intensity=0}),this.ground.clear();let o=l=>{let c=new Tt().setFromPoints([0,1,2,0,2,3].map(d=>ut(l[d][0],l[d][1],l[d][2]+.015)));c.computeVertexNormals();let u=new je(c,this.sh);u.receiveShadow=!0,u.renderOrder=-4,this.ground.add(u)};o([[-14,-12,0],[14,-12,0],[14,7.9,0],[-14,7.9,0]]),(n.walk||[]).filter(l=>l.some(c=>c[2]>.1)).forEach(o),this.tint(1,1,1),this.dark=this.darkT=1,this.fx.clear()}tint(e,t,n){this.u.tint.value.set(e,t,n)}lamps(e,t){for(let n=0;n<3;n++)this.lampT[n]=e[n]||0,t&&(this.lampW[n]=this.lampT[n])}px(e){let t=e.clone().project(this.full);return{x:(t.x*.5+.5)*Vn,y:(.5-t.y*.5)*Dn}}screen(e){let t=this.px(e),n=this.r;return{x:(t.x-n.x)*n.s,y:(t.y-n.y)*n.s}}look(e,t,n){let s=this.px(e);this.want={x:s.x,y:s.y,z:t},n&&(this.view={...this.want})}frame(e){this.t+=e;let t=1-Math.exp(-e*this.ease),n=this.view,s=this.want;for(let h of"xyz")n[h]+=(s[h]-n[h])*t;let r=Math.max(this.w/Vn,this.h/Dn)*Math.max(1,n.z),a=this.w/r,o=this.h/r;this.shake*=Math.exp(-e*7);let l=this.shake,c=n.x-a/2+Math.sin(this.t*71)*l,u=n.y-o/2+Math.sin(this.t*93)*l;if(c=Math.max(0,Math.min(Vn-a,c)),u=Math.max(0,Math.min(Dn-o,u)),this.r={x:c,y:u,s:r,vw:a,vh:o},!this.m)return;this.cam.setViewOffset(Vn,Dn,c,u,a,o),this.u.rect.value.set(c/Vn,1-(u+o)/Dn,a/Vn,o/Dn),this.u.time.value=this.t%1e3,this.dark+=(this.darkT-this.dark)*(1-Math.exp(-e*3)),this.u.dark.value=this.dark;let d=1-Math.exp(-e*5);for(let h=0;h<3;h++){this.lampW[h]+=(this.lampT[h]-this.lampW[h])*d;let f=1+.05*Math.sin(this.t*9+h*2)+.04*Math.sin(this.t*23+h*5);this.u.w.value.setComponent(h,h<this.hasL?this.lampW[h]*f:0),this.pl[h].intensity=this.pl[h].userData.on?this.lampW[h]*26*f*this.dark:0}this.hemi.intensity=Ec[this.name.replace("b_","")][2]*(.35+.65*this.dark),this.key.intensity=Ec[this.name.replace("b_","")][4]*this.dark,this.key.target.position.copy(this.focus),this.key.position.copy(this.focus).add(this.kd),this.fx.update(e,this.R.domElement.height/(2*Math.tan(this.cam.fov*Math.PI/360))*(Dn/o)),this.noRender||this.R.render(this.S,this.cam)}async swirl(e){let t=this.R,n=t.getDrawingBufferSize(new xe),s=new Pn(n.x,n.y,{type:Xi});t.setRenderTarget(s),t.render(this.S,this.cam),t.setRenderTarget(null),this.noRender=!0;let r=new je(new In(2,2),new kt({depthTest:!1,uniforms:{t:{value:s.texture},u:{value:0},a:{value:n.x/n.y}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D t;uniform float u,a;void main(){vec3 c=vec3(0.);for(int i=0;i<9;i++){float k=u+float(i)*.012*u;vec2 p=(q-.5)*vec2(a,1.);float r=length(p);float g=k*k*9.*exp(-r*2.2);float z=1.-k*.72;p=mat2(cos(g),-sin(g),sin(g),cos(g))*p*z;c+=texture2D(t,clamp(p/vec2(a,1.)+.5,0.,1.)).rgb;}c/=9.;c=mix(c,vec3(2.4,2.2,1.8),smoothstep(.1,.0,abs(u-.1))*.6);c*=1.-smoothstep(.72,1.,u);gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),a=new sr;r.frustumCulled=!1,a.add(r);let o=performance.now(),l=950;await new Promise(c=>{let u=()=>{let d=Math.min(1,(performance.now()-o)/l);r.material.uniforms.u.value=d,t.render(a,this.cam),d<1?requestAnimationFrame(u):c()};u()}),await e,this.noRender=!1,s.dispose(),r.geometry.dispose(),r.material.dispose()}};var ji={};Gu(ji,{augustin:()=>C1,aurele:()=>Tc,balloonModel:()=>Ac,baron:()=>R1,barque:()=>m1,cadence:()=>x1,chat:()=>b1,enfant:()=>M1,libraire:()=>_1,mouchette:()=>w1,moufle:()=>g1,ossifer:()=>E1,pecheur:()=>v1,rat:()=>S1,seraphine:()=>f1,serveur:()=>y1,stryge:()=>T1,tison:()=>p1,veilleur:()=>A1});var Ut=Math.PI;function d1(i,e){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=l=>{let c=256+l*(i.gap||88),u=i.ey||268,d=i.ew||46,h=i.eh||62;if(s.save(),s.translate(c,u),s.scale(l,1),i.tilt&&s.rotate(i.tilt),e==="blink"||e==="smile")s.strokeStyle=i.lash||"#2a1712",s.lineWidth=11,s.lineCap="round",s.beginPath(),e==="smile"?(s.moveTo(-d*.9,14),s.quadraticCurveTo(0,-34,d*.95,12)):(s.moveTo(-d*.9,4),s.quadraticCurveTo(0,30,d*.95,2)),s.stroke();else{s.beginPath(),s.moveTo(-d,4),s.bezierCurveTo(-d*.8,-h*.95,d*.7,-h*1.05,d*1.05,-h*.1),s.bezierCurveTo(d*.9,h*.75,-d*.6,h*.85,-d,4),s.closePath(),s.fillStyle="#fffaf2",s.fill(),s.save(),s.clip();let x=s.createLinearGradient(0,-h,0,h*.8);x.addColorStop(0,i.iris1),x.addColorStop(1,i.iris2),s.fillStyle=x,s.beginPath(),s.ellipse(-2,-4,d*.68,h*.72,0,0,7),s.fill(),s.strokeStyle="rgba(20,10,20,.7)",s.lineWidth=5,s.stroke(),s.fillStyle="#120b12",s.beginPath(),s.ellipse(-2,-6,d*.32,h*.38,0,0,7),s.fill(),s.fillStyle="rgba(255,255,255,.95)",s.beginPath(),s.ellipse(-d*.28,-h*.36,d*.22,h*.18,-.4,0,7),s.fill(),s.fillStyle="rgba(255,255,255,.5)",s.beginPath(),s.ellipse(d*.22,h*.26,d*.16,h*.1,0,0,7),s.fill(),s.fillStyle="rgba(40,10,30,.35)",s.fillRect(-d*1.2,-h*1.2,d*2.6,h*.62),s.restore(),s.strokeStyle=i.lash||"#2a1712",s.lineWidth=12,s.lineCap="round",s.beginPath(),s.moveTo(-d,6),s.bezierCurveTo(-d*.8,-h*.95,d*.7,-h*1.05,d*1.1,-h*.08),s.stroke(),i.lashes&&(s.lineWidth=7,s.beginPath(),s.moveTo(d*.95,-h*.25),s.lineTo(d*1.4,-h*.5),s.moveTo(d*.7,-h*.58),s.lineTo(d*1.1,-h*.92),s.stroke()),s.lineWidth=4,s.globalAlpha=.55,s.beginPath(),s.moveTo(d*.9,h*.25),s.quadraticCurveTo(d*.2,h*.78,-d*.5,h*.5),s.stroke(),s.globalAlpha=1}s.restore(),s.strokeStyle=i.brow,s.lineWidth=i.bw||15,s.lineCap="round",s.beginPath();let f=u-h-24,m=e==="angry"?24:e==="sad"?-20:i.bt||4;s.moveTo(c-l*d*.9,f+m*.9),s.quadraticCurveTo(c,f-16,c+l*d*1.1,f-m*.3+4),s.stroke()};for(let l of[-1,1]){let c=s.createRadialGradient(256+l*128,352,4,256+l*128,352,52);if(c.addColorStop(0,i.blush||"rgba(235,90,70,.42)"),c.addColorStop(1,"rgba(235,90,70,0)"),s.fillStyle=c,s.fillRect(0,280,512,140),r(l),i.freckles){s.fillStyle="rgba(160,80,40,.6)";for(let[u,d]of[[96,334],[116,346],[136,332],[78,350],[108,364]])s.beginPath(),s.arc(256+l*u,d,4.2,0,7),s.fill()}if(i.wrinkles){s.strokeStyle="rgba(120,60,40,.4)",s.lineWidth=4;for(let u=0;u<2;u++)s.beginPath(),s.moveTo(256+l*(52+u*6),318+u*14),s.quadraticCurveTo(256+l*90,336+u*14,256+l*128,322+u*14),s.stroke()}}s.strokeStyle="rgba(110,40,30,.95)",s.fillStyle="#8a2f2c",s.lineWidth=8,s.lineCap="round";let a=i.my||408;i.nomouth||(s.beginPath(),e==="talk"?(s.ellipse(256,a,24,20,0,0,7),s.fill(),s.fillStyle="#e58a80",s.beginPath(),s.ellipse(256,a+10,15,8,0,0,7),s.fill()):e==="smile"?(s.moveTo(212,a-10),s.quadraticCurveTo(256,a+42,300,a-10),s.closePath(),s.fill()):e==="sad"||e==="angry"?(s.moveTo(228,a+8),s.quadraticCurveTo(256,a-10,284,a+8),s.stroke()):(s.moveTo(226,a-2),s.quadraticCurveTo(256,a+14,286,a-2),s.stroke()),i.lips&&(s.strokeStyle="rgba(200,70,70,.6)",s.lineWidth=6,s.beginPath(),s.moveTo(236,a+16),s.quadraticCurveTo(256,a+24,276,a+16),s.stroke())),s.strokeStyle="rgba(150,70,50,.55)",s.lineWidth=6,s.beginPath(),s.moveTo(246,350),s.quadraticCurveTo(256,358,266,350),s.stroke();let o=new Es(n);return o.colorSpace=nn,o.anisotropy=4,o.generateMipmaps=!0,o}var Va=(i=.3)=>e=>{let t=Math.max(0,-e.y);e.x*=1-i*t**1.5,e.z>0?(e.z*=.92,e.z+=.1*t*t):e.z*=1.04;let n=Math.exp(-((Math.abs(e.x)-.55)**2+(e.y+.38)**2+(e.z-.55)**2)*9)*.06;return e.x+=Math.sign(e.x)*n,e.z+=n,e};function Is(i,e){let t=e.r||.25,n=Va(e.jaw),s=ce(t,.96,1.04,.98,n,36,28);i.add("head",s,e.skin,"skin",e.skin2||e.skin),i.add("head",ce(t*.085,1,.9,1.1),e.nose||e.skin2||e.skin,"skin");let r=i.parts.get("head|skin");G(r[r.length-1],0,-t*.3,t*.97),i.sym("head",G(ce(t*.17,.5,1,.8),t*.93,-t*.12,-t*.02,0,.3,0),e.skin,"skin"),i.add("head",G(ve([[-.12,.075],[.02,.065]]),0,-t*.9,-.02),e.skin2||e.skin,"skin");let a=ce(t,.96,1.04,.98,Va(e.jaw),72,56),o=a.attributes.position,l=a.attributes.normal,c=a.index.array,u=[],d=new Float32Array(o.count*2);for(let h=0;h<o.count;h++)d[h*2]=.5+o.getX(h)/(2*t),d[h*2+1]=.5+o.getY(h)/(2.08*t),o.setXYZ(h,o.getX(h)+l.getX(h)*.0022,o.getY(h)+l.getY(h)*.0022,o.getZ(h)+l.getZ(h)*.0022);for(let h=0;h<c.length;h+=3)o.getZ(c[h])>t*.12&&o.getZ(c[h+1])>t*.12&&o.getZ(c[h+2])>t*.12&&u.push(c[h],c[h+1],c[h+2]);a.setAttribute("uv",new Pt(d,2)),a.setIndex(u),i.tex={};for(let h of["open","blink","talk","smile","angry","sad"])i.tex[h]=d1(e.face,h);i.faceMat=new bn({map:i.tex.open,transparent:!0,roughness:.45,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}),i.face=new je(a,i.faceMat),i.face.renderOrder=2,i.j.head.add(i.face)}function Ls(i={}){let e=new rn,t=i.leg||.27,n=t*2+.08,s=i.tor||.4,r=i.sh||.165;e.hipY=n,e.kind="human",e.h=n+s+.55,e.joint("hips",null,0,n,0),e.joint("coat","hips",0,0,0),e.joint("chest","hips",0,.1,0),e.joint("neck","chest",0,s-.08,0),e.joint("head","neck",0,(i.r||.25)*.92+.03,.015),e.joint("hairB","head",0,0,0),e.joint("scarf","chest",0,s-.1,-.08);for(let[a,o]of[["L",1],["R",-1]])e.joint("arm"+a,"chest",o*r,s-.14,0),e.joint("fore"+a,"arm"+a,0,-.19,0),e.joint("hand"+a,"fore"+a,0,-.17,0),e.joint("leg"+a,"hips",o*.085,-.02,0),e.joint("shin"+a,"leg"+a,0,-t,0),e.joint("foot"+a,"shin"+a,0,-t+.02,0);return e.joint("weapon","handR",0,-.05,.02),e}var pr=(i,e,t,n,s=1,r="cloth")=>{i.both("arm",ve([[.045,.02],[.03,.062*s],[-.06,.062*s],[-.2,.05*s]]),e,"cloth",t),i.both("fore",ve([[.02,.05*s],[-.06,.055*s],[-.15,.066*s],[-.165,.05*s]]),e,"cloth",t),Au(i,n,r)},Au=(i,e,t="cloth",n=1)=>{i.both("hand",G(ce(.058*n,.8,1.05,1),0,-.045,0),e,t),i.both("hand",be([[0,-.02,.03*n],[-.01,-.05,.065*n],[-.015,-.085,.062*n]],[.024*n,.022*n,.014*n],{seg:8}),e,t);for(let s=0;s<4;s++)i.both("hand",be([[0,-.07,-.034+s*.021],[-.006,-.105,-.036+s*.022],[-.022,-.128,-.034+s*.02]],[.02*n,.018*n,.012*n],{seg:7}),e,t)},Ds=(i,e,t,n,s=.27,r=1,a=.16)=>{i.both("leg",ve([[.04,.09*r],[-.1,.085*r],[-s,.062*r]]),e,"cloth"),i.both("shin",ve([[.02,.06*r],[-.06,.06*r],[-s+.06,.05*r]]),e,"cloth"),i.both("shin",ve([[-s+a,.078*r],[-s+a-.03,.074*r],[-s+.03,.058*r]],{cap:!1}),t,"cloth",n),i.both("shin",G(mt(.078*r,.013),0,-s+a,0),n,"cloth"),i.both("foot",G(ce(.1,.72,.62,1.35,o=>(o.y<-.55&&(o.y=-.55),o)),0,-.02,.035),t,"cloth",n),i.both("foot",G(Qt(.135,.03,.255),0,-.068,.035),"#1d1411","cloth")},Ru=(i,e,t,n="#e8b04a",s=.013)=>t.forEach(r=>i.add(e,G(ce(s,1,1,.6,null,10,8),...r),n,"metal")),Us=(i,e,t,n,s)=>t.forEach(([r,a,o,l,c=.5])=>i.add(e,be([r,a,o],[l,l*.85,.002],{flat:c,seg:8,n:9}),n,"hair",s));function Tc(){let i=Ls(),e="#b5482a",t="#6e2418",n="#2c4470",s="#172544";Ds(i,"#57483f","#7a4526","#432414",.27,1,.19),i.add("hips",ve([[-.06,.12,.1],[.02,.135,.105],[.12,.125,.1]]),"#57483f"),i.add("chest",ve([[-.02,.125,.1],[.08,.135,.108],[.2,.15,.112],[.29,.13,.1],[.335,.07,.07]]),n,"cloth",s),i.add("chest",ve([[-.01,.1285,.108],[.1,.139,.117],[.22,.14,.118],[.3,.1,.1]],{a0:-.5,a1:.5,seg:8}),"#e9dcc0","cloth","#c9b48c"),i.add("coat",ve([[.1,.134,.112],[0,.165,.15],[-.16,.205,.2],[-.33,.25,.245]],{a0:.42,a1:2*Ut-.42,seg:30,wave:[.05,7]}),n,"cloth",s),i.add("coat",ve([[-.3,.247,.242],[-.338,.258,.253]],{a0:.42,a1:2*Ut-.42,seg:30,waveC:[.05,7]}),"#d89a3c","metal"),i.sym("chest",Wt([[0,0],[.07,.03],[.085,.14],[.02,.16]],.014),s,"cloth");{let a=i.parts.get("chest|cloth");G(a[a.length-1],.06,.13,.112,0,.35,0),G(a[a.length-2],-.06,.13,.112,0,-.35,0)}i.add("hips",G(mt(.142,.02,24,1.2),0,.075,0,0,0,0,[1,1,.82]),"#5b3018"),i.add("hips",G(Qt(.06,.05,.02),0,.075,.12),"#e8b04a","metal"),i.add("hips",G(Qt(.08,.09,.05),.13,.02,.06,0,.9,0),"#6b3a1d"),Ru(i,"chest",[[.095,.05,.098],[.1,.12,.1],[-.095,.05,.098],[-.1,.12,.1]]),pr(i,n,s,"#8a5a30"),i.both("fore",G(mt(.066,.013,18,1.4),0,-.14,0),"#d89a3c","metal"),i.both("arm",G(ce(.075,1.05,.6,1.05),0,.03,0),s);for(let[a,o,l]of[[.3,.098,.04],[.335,.09,.036]])i.add("chest",G(mt(o,l,22,1),0,a,0,.12,0,0),"#e2a52c","cloth","#b86f1c");i.add("scarf",be([[0,.02,0],[.03,-.06,-.07],[0,-.2,-.12],[.05,-.36,-.13]],[.035,.05,.06,.065],{flat:.22,seg:10,up:[0,0,1]}),"#e2a52c","cloth","#b86f1c");for(let a=0;a<4;a++)i.add("scarf",be([[.005+a*.03,-.35,-.13],[0+a*.034,-.41,-.135]],.008,{seg:5}),"#b86f1c");Is(i,{skin:"#f3c49c",skin2:"#dd9c74",nose:"#e8a37e",face:{iris1:"#1f6b4a",iris2:"#7fd08a",brow:t,freckles:!0}}),i.add("head",ce(.262,.98,1,1.02,a=>(a.z>.25&&a.y<.42&&(a.z*=.6,a.y=Math.max(a.y,.25),a.x*=.9),a.y<-.35&&(a.y=-.35+(a.y+.35)*.25),a)),e,"hair",t);{let a=i.parts.get("head|hair");G(a[a.length-1],0,.02,-.02)}Us(i,"head",[[[.03,.2,.2],[.1,.13,.28],[.13,.04,.265],.055],[[-.06,.2,.19],[-.02,.14,.285],[.04,.075,.275],.055],[[-.1,.19,.17],[-.15,.1,.25],[-.175,0,.215],.055],[[.15,.15,.13],[.23,.08,.14],[.245,-.03,.12],.05],[[-.18,.12,.1],[-.245,.05,.1],[-.25,-.06,.09],.05],[[.2,.08,0],[.27,0,0],[.285,-.1,.01],.06],[[-.2,.08,-.02],[-.27,0,-.02],[-.29,-.1,-.03],.06],[[.12,-.02,-.2],[.17,-.1,-.24],[.19,-.18,-.22],.07],[[-.12,-.02,-.2],[-.17,-.1,-.24],[-.2,-.19,-.22],.07],[[0,0,-.24],[.02,-.1,-.28],[.03,-.2,-.25],.075],[[.07,-.04,-.22],[.09,-.14,-.25],[.08,-.22,-.21],.06],[[-.06,-.04,-.22],[-.09,-.14,-.25],[-.1,-.23,-.2],.06]],e,t),i.add("head",G(ve([[0,.262,.27],[.05,.315,.325],[.1,.325,.34],[.155,.26,.28],[.185,.12,.13],[.19,.02]],{seg:32,wave:[.018,8]}),-.015,.115,-.02,-.16,0,.1),"#7d4a35","cloth","#4a2820"),i.add("head",G(mt(.262,.022,30),-.01,.125,-.015,-.16,0,.1),"#4a2820"),i.add("head",G(ce(.2,1.02,.1,.75,a=>(a.z<0&&(a.z*=.1),a.y-=.55*a.z*a.z,a)),0,.15,.2,.18,0,.05),"#5d3426"),i.add("head",G(ce(.026),-.02,.315,-.045),"#e8b04a","metal");let r="weapon";i.add(r,be([[0,-.55,0],[0,1.05,0]],.017,{seg:8}),"#8a5a30");for(let a of[-.5,.12,.55,.98])i.add(r,G(mt(.02,.009,12,2),0,a,0),"#e8b04a","metal");return i.add(r,be([[0,1.02,0],[0,1.2,0],[0,1.28,.07],[0,1.22,.16],[0,1.13,.15]],[.02,.018,.016,.014,.006],{seg:7}),"#e8b04a","metal"),i.add(r,ve([[1.03,.03],[1.1,.045],[1.12,.012],[1.36,.004]],{seg:10}),"#c9d2da","metal"),i.add(r,G(ve([[0,.012],[.01,.05],[.03,.05]],{seg:6}),0,.95,.15),"#e8b04a","metal"),i.add(r,G(ve([[.12,.06],[.15,.03],[.18,.008]],{seg:6}),0,.95,.15),"#e8b04a","metal"),i.flame=new Et,i.flame.position.set(0,1.03,.15),i.j.weapon.add(i.flame),i.build()}function f1(){let i=Ls({tor:.39,sh:.15}),e="#37264f",t="#1c1230",n="#a8694a",s="#874a34";Ds(i,"#d9c39a","#6b3524","#3c1c16",.27,1,.22),i.both("leg",G(ce(.11,.95,1.1,1),.005,-.12,0),"#d9c39a","cloth","#b1935f"),i.add("hips",ve([[-.07,.125,.11],[.02,.14,.115],[.1,.105,.088]]),"#d9c39a","cloth","#b1935f"),i.add("chest",ve([[-.02,.1,.085],[.08,.105,.09],[.18,.128,.112],[.27,.118,.095],[.32,.06,.06]]),"#f3e6cd","cloth","#d8bf95"),i.add("chest",ve([[-.06,.115,.098],[.06,.109,.096],[.17,.131,.12],[.2,.125,.112]],{seg:24,cap:!1}),"#b3312f","cloth","#6e1a22");for(let a=0;a<4;a++)i.add("chest",be([[-.03,-.02+a*.05,.1+a*.006],[.03,0+a*.05,.1+a*.006]],.005,{seg:5}),"#e8b04a","metal");i.sym("chest",be([[.07,.18,.105],[.085,.29,.075],[.07,.31,-.04],[.06,.15,-.1]],.014,{seg:7,flat:.6}),"#6b3524"),i.add("hips",G(mt(.135,.02,24,1.3),0,.07,0,0,0,.12,[1,1,.85]),"#6b3524"),i.add("hips",G(Qt(.055,.05,.02),.03,.075,.12),"#e8b04a","metal"),i.add("hips",G(Qt(.09,.1,.06),-.15,.02,.02,0,0,.1),"#8a4a2a"),i.add("hips",G(Qt(.07,.08,.05),.15,.03,-.02),"#8a4a2a"),pr(i,"#f3e6cd","#d8bf95","#5d2f20"),i.both("arm",G(ce(.085,1,.95,1),.005,-.03,0),"#f3e6cd","cloth","#d8bf95"),i.both("fore",ve([[-.04,.068],[-.06,.07],[-.16,.056]],{cap:!1}),"#5d2f20"),i.add("chest",G(mt(.075,.028,20),0,.315,.005,.1,0,0),"#2f6fa0","cloth","#1c4368"),i.add("chest",be([[.03,.31,.07],[.06,.24,.13],[.05,.17,.145]],[.02,.03,.03],{flat:.3}),"#2f6fa0"),i.add("chest",G(Qt(.2,.22,.12),0,.15,-.16),"#8a4a2a","cloth","#57291a"),i.sym("chest",G(ve([[-.1,.03],[-.09,.038],[.09,.038],[.1,.03]]),.115,.15,-.17),"#e8b04a","metal"),i.add("chest",be([[0,.26,-.16],[0,.42,-.2]],.012,{seg:6}),"#e8b04a","metal"),i.joint("prop","chest",0,.42,-.2);for(let a=0;a<3;a++)i.add("prop",G(ce(.13,1,.07,.3),Math.cos(a*2.094)*.13,0,Math.sin(a*2.094)*.13,.25,-a*2.094,0),"#b8c4cc","metal");i.add("prop",ce(.025),"#e8b04a","metal"),Is(i,{skin:n,skin2:s,jaw:.34,face:{iris1:"#6a3410",iris2:"#f0a83c",brow:t,lash:"#150b12",lashes:!0,lips:!0,bw:12,blush:"rgba(225,80,60,.4)"}}),i.add("head",ce(.268,1,1,1.04,a=>(a.z>.22&&a.y<.5&&(a.z*=.55,a.y=Math.max(a.y,.3),a.x*=.9),a.y<-.5&&(a.y=-.5+(a.y+.5)*.2),a)),e,"hair",t);{let a=i.parts.get("head|hair");G(a[a.length-1],0,.025,-.025)}Us(i,"head",[[[-.02,.23,.18],[.1,.17,.27],[.19,.05,.22],.07],[[-.04,.23,.18],[-.12,.16,.26],[-.2,.06,.2],.065],[[.17,.12,.1],[.265,-.02,.12],[.2,-.2,.16],.075],[[-.17,.12,.1],[-.265,-.02,.12],[-.2,-.2,.16],.075],[[.2,.05,-.04],[.28,-.1,-.02],[.21,-.25,.05],.08],[[-.2,.05,-.04],[-.28,-.1,-.02],[-.21,-.25,.05],.08],[[.12,0,-.2],[.18,-.15,-.2],[.13,-.27,-.12],.09],[[-.12,0,-.2],[-.18,-.15,-.2],[-.13,-.27,-.12],.09],[[0,0,-.24],[0,-.17,-.24],[0,-.28,-.15],.09]],e,t),i.add("head",G(mt(.27,.018,32,1.5),0,.13,-.02,-.12,0,0),"#6b3524"),i.sym("head",G(ve([[0,.075],[.035,.07],[.045,.058]],{seg:20}),.083,.165,.215,Ut/2-.45,0,-.25),"#e8b04a","metal"),i.sym("head",G(ce(.06,1,1,.4),.088,.185,.252,-.45,.25,0),"#58c4d8","gloss"),i.add("head",be([[-.03,.18,.245],[.03,.18,.245]],.012),"#e8b04a","metal"),i.sym("head",G(ce(.024),.245,-.1,.02),"#e8b04a","metal");let r="weapon";return i.add(r,be([[0,-.2,0],[0,.62,0]],.022,{flat:.6}),"#8d9aa5","metal"),i.add(r,be([[0,-.14,0],[0,.1,0]],.03),"#b3312f"),i.add(r,G(Wt([[-.05,-.06],[.05,-.06],[.12,.03],[.12,.16],[.055,.2],[.045,.08],[-.045,.08],[-.055,.2],[-.12,.16],[-.12,.03]],.05),0,.66,0,0,Ut/2,0),"#aeb9c2","metal"),i.add(r,G(ce(.035,1,1,1),0,.64,0),"#e8b04a","metal"),i.build()}function p1(){let i=Ls({leg:.15,tor:.27,sh:.125,r:.235}),e="#33254a",t="#150f22",n="#8b8fc4",s="#5f5f99",r="#e0632c";i.h=1.42,Ds(i,"#241b2c","#7a3524","#3f1a14",.15,.95,.08),i.add("coat",ve([[.1,.13,.12],[0,.18,.17],[-.13,.235,.22],[-.22,.26,.245]],{seg:36,wave:[.05,8]}),e,"cloth",t),i.add("coat",ve([[-.19,.259,.244],[-.228,.27,.255]],{seg:36,waveC:[.05,8],cap:!1}),r,"cloth"),i.add("chest",ve([[-.04,.14,.125],[.08,.15,.13],[.16,.125,.1],[.2,.06,.06]]),e,"cloth",t);for(let l=0;l<3;l++)i.add("chest",G(ce(.021,1,1,.6,null,10,8),0,-.02+l*.065,.13),"#f0c060","metal");for(let l=0;l<11;l++){let c=l*2.4;i.add("coat",G(Wt([[0,.02],[.006,.006],[.02,0],[.006,-.006],[0,-.02],[-.006,-.006],[-.02,0],[-.006,.006]],.004),Math.sin(c)*(.205+l%3*.022),-.05-l%3*.05,Math.cos(c)*(.195+l%3*.022),-.4,c,0),"#f3d795","metal")}i.both("arm",ve([[.04,.02],[.02,.06],[-.1,.065],[-.2,.07]]),e,"cloth",t),i.both("fore",ve([[.02,.06],[-.08,.085],[-.19,.115],[-.195,.09]]),e,"cloth",t),i.both("fore",G(mt(.113,.014,22),0,-.185,0),r,"cloth"),Au(i,"#efe2c8","cloth",.8),i.add("chest",ve([[.12,.15,.14],[.2,.2,.185],[.27,.225,.2],[.3,.215,.19]],{seg:30,a0:.5,a1:2*Ut-.5,wave:[.03,9]}),"#a8322c","cloth","#5c1720"),i.add("scarf",be([[0,-.03,-.06],[-.05,-.14,-.12],[-.02,-.28,-.15]],[.05,.06,.05],{flat:.25,up:[0,0,1]}),"#a8322c","cloth","#5c1720"),Is(i,{r:.235,skin:n,skin2:s,jaw:.16,nose:"#a3a5d6",face:{iris1:"#a8431a",iris2:"#ffcf6a",brow:"#4a4470",lash:"#241d3c",eh:70,ew:50,gap:86,ey:276,blush:"rgba(255,120,80,.45)"}}),i.add("head",ce(.246,1,.98,1.02,l=>(l.z>.2&&l.y<.45&&(l.z*=.55,l.y=Math.max(l.y,.28),l.x*=.9),l.y<-.3&&(l.y=-.3+(l.y+.3)*.2),l)),"#e9e6f2","hair","#b3add0"),Us(i,"head",[[[.02,.19,.17],[.1,.13,.26],[.19,.05,.2],.055],[[-.02,.19,.17],[-.09,.14,.26],[-.15,.07,.23],.05],[[.16,.1,.08],[.26,.04,.08],[.35,.08,.04],.06],[[-.16,.1,.08],[-.26,.04,.08],[-.35,.08,.04],.06],[[.17,0,-.02],[.27,-.07,-.02],[.36,-.05,-.06],.065],[[-.17,0,-.02],[-.27,-.07,-.02],[-.36,-.05,-.06],.065],[[.1,0,-.18],[.16,-.1,-.27],[.22,-.1,-.36],.07],[[-.1,0,-.18],[-.16,-.1,-.27],[-.22,-.1,-.36],.07],[[0,-.02,-.2],[0,-.13,-.29],[.02,-.14,-.39],.07]],"#f1eef8","#a9a3cc");let a=[ve([[0,.24],[.03,.262],[.06,.255],[.075,.2],[.17,.176],[.25,.162],[.262,.195],[.3,.2],[.312,.175]],{seg:26,wave:[.01,5]})];for(let l of a)i.add("head",G(l,.015,.135,-.03,-.14,0,-.13),"#c8683c","stone","#8a3e28");i.add("head",G(mt(.2,.018,26),.035,.24,-.045,-.14,0,-.13),"#a8322c","cloth"),i.add("head",G(Wt([[0,.05],[.013,.015],[.05,0],[.013,-.015],[0,-.05],[-.013,-.015],[-.05,0],[-.013,.015]],.012),.045,.285,.142,-.2,.1,-.13),"#f0c060","metal"),i.smoke=new Et,i.smoke.position.set(.06,.46,-.08),i.j.head.add(i.smoke);let o="weapon";return i.add(o,be([[0,-.3,0],[.008,.3,0],[0,.78,0]],.022,{seg:7,flat:.9}),"#d8b27a","cloth","#9a6a3a"),i.add(o,G(ce(.055,.9,1.45,.9),0,.82,0),"#b3261f","cloth","#4a1014"),i.flame=new Et,i.flame.position.set(0,.9,0),i.j.weapon.add(i.flame),i.build()}function m1(){let i=new rn;i.kind="bateau",i.joint("hips",null,0,0,0);let e=18,t=7,n=[],s=(c,u,d)=>{let h=-1+2*c/e,f=(.62-d)*(1-Math.abs(h)**2.6)+.03,m=.62+.38*Math.abs(h)**3*(h>0?1.4:1),x=u/(t-1)*Ut;return[h*1.75,m-Math.sin(x)**.6*(m+.25-d),-Math.cos(x)*f]};for(let c of[0,.06]){let u=new Tt,d=[],h=[];for(let f=0;f<=e;f++)for(let m=0;m<t;m++)d.push(...s(f,m,c));for(let f=0;f<e;f++)for(let m=0;m<t-1;m++){let x=f*t+m;h.push(x,x+t,x+t+1,x,x+t+1,x+1)}u.setAttribute("position",new at(d,3)),u.setIndex(h),u.computeVertexNormals(),i.add("hips",u,c?"#9a6a3e":"#2f5f7c","cloth",c?"#5b3a20":"#1a3346")}for(let c of[0,t-1])i.add("hips",be([...Array(10)].map((u,d)=>s(d*2,c,0)),.035,{seg:6,n:30}),"#d89a3c","cloth");i.add("hips",G(Qt(2.5,.05,.95),0,.12,0),"#7a4f2c"),i.add("hips",G(Qt(.22,.06,1),-.9,.42,0),"#8a5a30"),i.add("hips",be([[.35,.1,0],[.35,2.9,0]],.045),"#6b4328"),i.add("hips",be([[.42,.78,.02],[-1.25,.86,.02]],.032),"#6b4328");let r=new Tt,a=[],o=[],l=10;for(let c=0;c<=l;c++)for(let u=0;u<=l;u++){let d=c/l,h=u/l,f=.88+h*1.9,m=.32-d*(1-h)*1.5;a.push(m,f-d*(1-h)*0,Math.sin(d*Ut*.9)*(1-h)*.3+.03)}for(let c=0;c<l;c++)for(let u=0;u<l;u++){let d=c*(l+1)+u;o.push(d,d+1,d+l+2,d,d+l+2,d+l+1)}return r.setAttribute("position",new at(a,3)),r.setIndex(o),r.computeVertexNormals(),i.add("hips",r,"#f0dfb8","cloth","#d9a35c"),i.add("hips",G(ve([[0,.07],[.18,.11]],{seg:6}),1.55,1.2,0),"#ffd890","gloss"),i.add("hips",G(ve([[.18,.14],[.28,.02]],{seg:6}),1.55,1.2,0),"#2a3236","metal"),i.add("hips",be([[1.6,.9,0],[1.72,1.35,0],[1.55,1.52,0]],.018),"#2a3236","metal"),i.add("hips",G(Qt(.4,.3,.4),-.35,.3,.1),"#8a4a2a"),i.add("hips",G(ce(.17,1,1.1,1),-.45,.3,-.25),"#cdb88e"),i.build()}function g1(){let i=new rn,e="#8d97a6",t="#596274",n="stone";i.kind="beast",i.h=1.12,i.hipY=.34,i.joint("hips",null,0,.34,0),i.joint("chest","hips",0,.08,0),i.joint("neck","chest",0,.26,.04),i.joint("head","neck",0,.17,.05);for(let[r,a]of[["L",1],["R",-1]])i.joint("arm"+r,"chest",a*.2,.2,.02),i.joint("fore"+r,"arm"+r,0,-.15,0),i.joint("hand"+r,"fore"+r,0,-.13,0),i.joint("leg"+r,"hips",a*.13,-.05,0),i.joint("shin"+r,"leg"+r,0,-.13,.03),i.joint("foot"+r,"shin"+r,0,-.12,0),i.joint("wing"+r,"chest",a*.1,.2,-.14);i.joint("tail","hips",0,0,-.17),i.joint("weapon","handR",0,0,0),i.joint("coat","hips"),i.joint("scarf","chest"),i.add("hips",G(ce(.23,1,.9,.95),0,.02,0),e,n,t),i.add("chest",G(ce(.22,1.02,1.02,.9),0,.1,0),e,n,t),i.add("hips",G(ce(.2,.88,1.05,.6),0,.05,.115),"#b3b7b4",n,e);for(let r=0;r<4;r++)i.add("hips",be([[-.13,-.06+r*.06,.195-Math.abs(r-1.6)*.012],[0,-.075+r*.06,.24-Math.abs(r-1.5)*.014],[.13,-.06+r*.06,.195-Math.abs(r-1.6)*.012]],.007,{seg:5}),t,n);i.both("arm",ve([[.05,.04],[.02,.085],[-.08,.07],[-.16,.055]]),e,n,t),i.both("fore",ve([[.03,.056],[-.06,.07],[-.13,.062]]),e,n,t),i.both("hand",G(ce(.075,.95,.9,1.05),0,-.04,.01),e,n);for(let r=0;r<3;r++)i.both("hand",be([[-.035+r*.035,-.08,.04],[-.04+r*.04,-.12,.07],[-.04+r*.04,-.155,.065]],[.028,.02,.003],{seg:7}),"#d8d0b8",n);i.both("leg",G(ce(.12,.95,1.1,1.1),0,-.04,.02),e,n,t),i.both("shin",ve([[.03,.07],[-.1,.055]]),e,n,t),i.both("foot",G(ce(.095,1,.55,1.35),0,0,.04),e,n,t);for(let r=0;r<3;r++)i.both("foot",be([[-.05+r*.05,.01,.13],[-.055+r*.055,0,.18],[-.055+r*.055,-.03,.205]],[.028,.022,.003],{seg:7}),"#d8d0b8",n);i.add("head",ce(.26,1.12,.92,.95,r=>(r.z>.2&&r.y<.05&&(r.z+=.18*(1-Math.abs(r.x))*Math.min(1,-r.y+.25)),r)),e,n,t),i.add("head",G(ce(.15,1.35,.62,.8),0,-.1,.18),"#9ea6b0",n,t),i.sym("head",G(ce(.045,1,.8,1),.05,-.045,.3),t,n),i.add("head",be([[-.17,-.1,.22],[-.08,-.135,.305],[0,-.125,.32],[.08,-.135,.305],[.17,-.1,.22]],.01,{seg:6}),"#2b303c",n),i.sym("head",G(ve([[-.07,.0015],[0,.022]],{seg:8}),.105,-.1,.285,2.9,0,0),"#efe6cf",n),i.sym("head",be([[.13,.16,0],[.24,.29,0],[.25,.42,.05],[.2,.5,.1]],[.065,.055,.038,.003],{seg:10}),"#6b5f58",n,"#3f3a3c");for(let r=0;r<4;r++)i.sym("head",G(mt(.056-r*.008,.008,14),.165+r*.028,.2+r*.055,.002+r*.006,.1,0,-.75+r*.13),"#3f3a3c",n);i.sym("head",be([[.22,.04,-.02],[.4,.1,-.05],[.5,.02,-.08]],[.07,.06,.003],{flat:.3,up:[0,0,1]}),e,n,t),i.sym("head",G(ce(.09,1.1,.38,.8),.105,.105,.19,0,0,.28),t,n),i.eyeM=new Gt({color:new qe(1.6,.85,.16)}),i.pupM=new Gt({color:"#1a0d06"});for(let r of[-1,1]){let a=new je(ce(.058,1,1,.6),i.eyeM),o=new je(ce(.022,.7,1.5,.5),i.pupM);a.position.set(r*.105,.035,.218),a.rotation.y=r*.3,o.position.set(0,0,.03),a.add(o),i.j.head.add(a),(i.eyes||=[]).push(a)}for(let r=0;r<26;r++){let a=r*2.4,o=Math.sqrt(r/26);i.add("head",G(ce(.03+r%3*.012,1,.5,1,null,8,6),Math.cos(a)*o*.16,.225-o*o*.05,Math.sin(a)*o*.13-.02),r%4?"#6d8f3c":"#93b04a","cloth")}for(let r=0;r<12;r++)i.sym("chest",G(ce(.026+r%3*.01,1,.5,1,null,8,6),.13+r%4*.025,.255-r%4*.02,-.06+(r/4|0)*.045),r%3?"#6d8f3c":"#93b04a","cloth");i.add("head",be([[.03,.23,0],[.05,.3,0],[.07,.33,.01]],.006,{seg:5}),"#6d8f3c"),i.add("head",G(ce(.03,1,.5,1),.07,.335,.01),"#f2e7d0");let s=[[0,0],[.1,.2],[.3,.28],[.42,.16],[.33,.1],[.3,-.02],[.2,0],[.14,-.1],[.06,-.05]];i.add("wingL",Wt(s,.02),t,n,"#454d5e");{let r=Wt(s.map(([a,o])=>[-a,o]).reverse(),.02);i.add("wingR",r,t,n,"#454d5e")}for(let r of[[.42,.16],[.3,-.02],[.14,-.1]])i.add("wingL",be([[0,0,.01],[.11,.21,.015],[r[0],r[1],.015]],[.02,.018,.006],{seg:6}),e,n),i.add("wingR",be([[0,0,.01],[-.11,.21,.015],[-r[0],r[1],.015]],[.02,.018,.006],{seg:6}),e,n);return i.add("tail",be([[0,0,0],[.04,-.12,-.14],[.02,-.14,-.32],[-.06,-.02,-.4],[-.05,.1,-.38]],[.07,.055,.04,.026,.015]),e,n,t),i.add("tail",G(Wt([[0,-.05],[.07,.02],[0,.13],[-.07,.02]],.025),-.05,.12,-.38),t,n),i.build()}function x1(){let i=Ls({leg:.2,tor:.38,sh:.16}),e="#6b4a7d",t="#3c2650";Ds(i,"#4a3a3a","#3c2620","#241510",.2,1,.1),i.add("coat",ve([[.12,.15,.13],[0,.19,.175],[-.18,.25,.235],[-.38,.3,.285]],{seg:36,wave:[.035,11]}),"#34566b","cloth","#1d3345"),i.add("coat",G(ve([[.1,.16,.145],[-.05,.215,.205],[-.3,.28,.28]],{a0:-.6,a1:.6,seg:10}),0,0,.022),"#efe2c6","cloth","#cdb88e"),i.add("chest",ve([[-.02,.155,.135],[.1,.165,.145],[.2,.155,.13],[.29,.12,.1],[.32,.06,.06]]),"#34566b"),i.add("chest",ve([[.34,.08,.08],[.27,.17,.15],[.14,.215,.19],[0,.235,.2]],{seg:34,wave:[.05,9],cap:!1}),e,"cloth",t);for(let n=0;n<20;n++){let s=n/20*2*Ut;i.add("chest",be([[Math.sin(s)*.232,0,Math.cos(s)*.2],[Math.sin(s)*.245,-.05,Math.cos(s)*.212]],.007,{seg:5}),"#d8a24a")}pr(i,"#34566b","#1d3345","#edc3a0",1,"skin"),i.add("chest",G(ce(.034,1,1,.5),0,.24,.165),"#e8b04a","metal"),i.add("chest",G(ce(.02,1,1,.5),0,.24,.18),"#d8443c","gloss"),Is(i,{r:.245,skin:"#f0c6a4",skin2:"#d59a7a",jaw:.2,face:{iris1:"#274b66",iris2:"#7fb4d0",brow:"#d9d6d2",wrinkles:!0,eh:46,ew:40,lash:"#5a4038"}}),i.add("head",ce(.262,1.02,1,1.03,n=>(n.z>.25&&n.y<.5&&(n.z*=.55,n.y=Math.max(n.y,.3),n.x*=.92),n.y<-.4&&(n.y=-.4+(n.y+.4)*.2),n)),"#ece8e2","hair","#b9b3b2");{let n=i.parts.get("head|hair");G(n[n.length-1],0,.02,-.02)}return i.add("head",G(ce(.14,1.1,.95,1.05),0,.28,-.08),"#f4f1ec","hair","#c6c0be"),i.add("head",G(mt(.1,.022,20),0,.2,-.06,-.2,0,0),"#8b5a94"),Us(i,"head",[[[0,.23,.18],[.12,.18,.25],[.22,.02,.16],.06],[[0,.23,.18],[-.12,.18,.25],[-.22,.02,.16],.06]],"#f4f1ec","#c6c0be"),i.add("head",be([[-.2,.34,-.06],[.2,.24,-.1]],.009,{seg:6}),"#e8b04a","metal"),i.add("head",G(Wt([[0,-.03],[.02,0],[0,.06],[-.02,0]],.008),-.22,.35,-.06,0,0,1.3),"#e8b04a","metal"),i.add("head",be([[.14,.4,-.05],[-.1,.18,-.12]],.009,{seg:6}),"#e8b04a","metal"),i.sym("head",G(new Ts(.056,.007,8,24).deleteAttribute("uv"),.085,-.025,.243,0,.28,0),"#e8b04a","metal"),i.add("head",be([[-.032,-.02,.257],[0,-.012,.264],[.032,-.02,.257]],.006,{seg:5}),"#e8b04a","metal"),i.add("weapon",be([[0,-.5,0],[0,.06,0],[0,.14,.05],[0,.1,.12]],.017),"#5b3018"),i.add("weapon",G(ce(.028),0,.1,.12),"#e8b04a","metal"),i.old=!0,i.build()}function Ga(i){let e=Ls({leg:i.leg||.27,tor:i.tor||.4,sh:i.sh||.165,r:i.r||.24}),t=i.fat||1;if(Ds(e,i.pants,i.boots||"#3c2620","#1f1310",i.leg||.27,i.lw||1,i.hi||.1),e.add("hips",ve([[-.06,.12*t,.1*t],[.02,.135*t,.11*t],[.12,.13*t,.105*t]]),i.pants),e.add("chest",ve([[-.02,.13*t,.11*t],[.1,.14*t,.125*t],[.22,.145,.112*Math.sqrt(t)],[.3,.12,.09],[.34,.06,.06]]),i.top,"cloth",i.top2),i.coat&&(e.add("coat",ve([[.12,.14*t,.12*t],[0,.17*t,.155*t],[-.2,.205*t,.2*t],[-.38,.23*t,.235*t]],{a0:.35,a1:2*Ut-.35,seg:28,wave:[.04,7]}),i.coat,"cloth",i.coat2),e.add("chest",ve([[0,.145*t,.13*t],[.12,.155*t,.135*t],[.24,.16,.122],[.31,.13,.1],[.335,.09,.08]],{a0:.45,a1:2*Ut-.45,seg:26}),i.coat,"cloth",i.coat2)),i.apron&&e.add("coat",G(ve([[.2,.13*t,.13*t],[.05,.15*t,.145*t],[-.3,.18*t,.19*t]],{a0:-.9,a1:.9,seg:12}),0,0,.006),i.apron,"cloth"),pr(e,i.coat||i.sleeve||i.top,i.coat2||i.top2,i.glove||i.skin,i.aw||1,i.glove?"cloth":"skin"),Is(e,{r:i.r||.24,skin:i.skin,skin2:i.skin2,jaw:i.jaw,nose:i.nose,face:{iris1:"#3a2a20",iris2:"#9a7650",brow:i.hair,eh:48,ew:38,...i.face}}),!i.bald){e.add("head",ce(.252,1.02,1,1.04,s=>(s.z>.2&&s.y<.5&&(s.z*=.5,s.y=Math.max(s.y,.32),s.x*=.92),s.y<-.4&&(s.y=-.4+(s.y+.4)*.2),s)),i.hair,"hair",i.hair2);let n=e.parts.get("head|hair");G(n[n.length-1],0,.02,-.02)}return i.mous&&e.sym("head",be([[0,-.095,.25],[.06,-.1,.25],[.12,-.085,.22],[.16,-.04,.19]],[.022,.024,.014,.003],{flat:.7}),i.mous,"hair"),i.extra?.(e),e.build()}var _1=()=>Ga({leg:.31,tor:.44,pants:"#4a4038",top:"#e6d9bd",top2:"#bba77c",coat:"#3c6b52",coat2:"#1c3b30",skin:"#efc3a0",skin2:"#d19474",hair:"#5a4638",hair2:"#33261f",mous:"#4a382c",jaw:.36,extra:i=>{i.add("head",G(ce(.27,1.1,.34,1.05,e=>(e.x+=e.y*.3,e)),.03,.17,-.02,-.15,0,-.15),"#8c2f38","cloth","#561a24"),i.add("head",G(be([[0,0,0],[.01,.05,0]],.01),.05,.255,-.04),"#561a24"),i.add("chest",G(mt(.075,.026),0,.32,0),"#c98f2c"),i.add("foreL",G(Qt(.15,.2,.05),.02,-.13,.07),"#7a3026"),i.add("foreL",G(Qt(.135,.185,.04),.02,-.13,.078),"#eadcb8")}}),v1=()=>Ga({leg:.22,fat:1.35,lw:1.15,aw:1.2,r:.25,pants:"#3a4a5c",boots:"#6a7a3c",hi:.17,top:"#f0ead8",top2:"#cfc6ac",coat:"#e0a92e",coat2:"#a86c18",skin:"#e0a47e",skin2:"#c07a58",nose:"#d8705a",hair:"#c9c4bc",hair2:"#8d8780",jaw:.12,extra:i=>{for(let e=0;e<5;e++)i.add("chest",ve([[0+e*.05,.176+e*.003,.152+e*.003],[.022+e*.05,.177+e*.003,.153+e*.003]],{a0:-.5,a1:.5,seg:8}),"#31507a");i.add("head",G(ve([[0,.4,.42],[.02,.3,.31],[.05,.26,.27],[.15,.24,.25],[.21,.15,.16],[.23,.02]],{seg:28}),0,.1,-.02,-.1,0,0),"#e0a92e","cloth","#a86c18");for(let e=0;e<30;e++){let t=-1.5+e*.1034;i.add("head",be([[Math.sin(t)*.2,-.13,Math.cos(t)*.2],[Math.sin(t)*.25,-.22,Math.cos(t)*.25-.01],[Math.sin(t)*.2,-.33-Math.cos(t)*.07,Math.cos(t)*.22]],[.04,.045,.004],{seg:6,n:6}),e%3?"#d6d1c9":"#b7b1a8","hair")}i.add("head",be([[.05,-.12,.24],[.1,-.15,.33],[.11,-.13,.35]],.012),"#5b3018"),i.add("head",G(ve([[0,.022],[.05,.028]]),.112,-.135,.355),"#5b3018")}}),y1=()=>Ga({leg:.29,pants:"#25222a",top:"#f4efe4",top2:"#d6ccb8",sleeve:"#f4efe4",skin:"#c98e66",skin2:"#a56a48",hair:"#1f1a1e",hair2:"#0f0c10",mous:"#1f1a1e",apron:"#f0e8d6",jaw:.34,extra:i=>{i.add("chest",ve([[-.02,.136,.118],[.1,.146,.131],[.22,.15,.118],[.28,.132,.1]],{a0:.25,a1:2*Ut-.25,seg:24}),"#2b2a36"),i.sym("chest",G(Wt([[0,0],[.05,.025],[.05,-.025]],.015),0,.31,.075),"#b3312f"),i.add("handL",G(ve([[0,.16],[.012,.17],[.02,.165]],{seg:24}),0,-.13,.06,0,0,0),"#c9d2da","metal")}}),M1=()=>{let i=Ls({leg:.17,tor:.3,sh:.12,r:.235});Ds(i,"#e9d9c0","#8c2f38","#561a24",.17,.85,.08),i.add("coat",ve([[.1,.1,.09],[0,.15,.14],[-.17,.22,.21]],{seg:30,wave:[.05,9]}),"#e8806a","cloth","#c14e4a"),i.add("chest",ve([[0,.1,.09],[.12,.11,.095],[.2,.09,.075],[.24,.05,.05]]),"#e8806a"),i.add("chest",G(mt(.085,.03),0,.215,0),"#fff3dc"),pr(i,"#fff3dc","#e2cfa8","#f3c9a8",.85,"skin"),Is(i,{r:.235,skin:"#f6cfae",skin2:"#e3a27e",jaw:.2,face:{iris1:"#2c4f8a",iris2:"#8cc0f0",brow:"#8a5a24",lashes:!0,eh:66,ew:48}}),i.add("head",ce(.25,1.02,1,1.04,e=>(e.z>.25&&e.y<.42&&(e.z*=.6,e.y=Math.max(e.y,.25),e.x*=.9),e.y<-.4&&(e.y=-.4+(e.y+.4)*.2),e)),"#e0a63c","hair","#a8681e");{let e=i.parts.get("head|hair");G(e[e.length-1],0,.02,-.02)}for(let e of[-1,1]){for(let t=0;t<4;t++)i.add("head",G(ce(.05-t*.004),e*(.25+t*.02),-.02-t*.075,-.04),"#e0a63c","hair","#a8681e");i.add("head",G(ce(.04,1.6,.7,.7),e*.25,.04,-.04),"#b3312f")}return Us(i,"head",[[[0,.22,.17],[.09,.15,.25],[.17,.06,.2],.06],[[0,.22,.17],[-.09,.15,.25],[-.17,.06,.2],.06],[[0,.22,.18],[0,.15,.27],[.02,.08,.25],.05]],"#e0a63c","#a8681e"),i.build()};function b1(){let i=new rn,e="#2b2733",t="#151219",n="cloth";i.kind="cat",i.h=.62,i.hipY=.16,i.joint("hips",null,0,.16,0),i.joint("chest","hips",0,.06,.04),i.joint("neck","chest",0,.13,.04),i.joint("head","neck",0,.08,.03),i.joint("tail","hips",0,-.05,-.13),i.add("hips",G(ce(.14,1,.95,1),0,0,-.03),e,n,t),i.add("chest",G(ce(.11,.95,1.3,.9),0,.02,0),e,n,t),i.add("chest",G(ce(.07,.9,1.1,.6),0,.03,.065),"#efe6da"),i.sym("chest",be([[.05,0,.06],[.055,-.12,.09],[.05,-.2,.1]],[.04,.032,.035]),e,n,t),i.sym("chest",G(ce(.04,1,.6,1.3),.05,-.205,.115),"#efe6da"),i.sym("hips",G(ce(.08,.7,1,1.1),.1,-.06,0),e,n),i.add("head",ce(.13,1.12,.92,.95),e,n,t),i.sym("head",G(ve([[0,.052,.025],[.1,.004]],{seg:10}),.085,.085,0,0,0,-.25),e,n),i.sym("head",G(ce(.035,1,.75,.8),.025,-.04,.115),"#efe6da"),i.add("head",G(ce(.014),0,-.018,.142),"#d87a74"),i.add("neck",G(mt(.085,.014),0,0,.01,.2,0,0),"#b3312f"),i.add("neck",G(ce(.025),0,-.02,.1),"#e8b04a","metal");for(let s of[-1,1]){let r=new je(ce(.032,1,1.15,.6),new Gt({color:new qe(1.3,1.1,.25)})),a=new je(ce(.016,.55,1.5,.5),new Gt({color:"#0c0808"}));r.position.set(s*.055,.015,.105),r.rotation.y=s*.4,a.position.z=.014,r.add(a),i.j.head.add(r),(i.eyes||=[]).push(r)}return i.add("tail",be([[0,0,0],[0,-.04,-.13],[0,.06,-.22],[0,.25,-.2],[0,.36,-.14]],[.035,.034,.03,.026,.018]),e,n),i.flame=new Et,i.flame.position.set(0,.42,-.12),i.j.tail.add(i.flame),i.build()}var $i=(i,e,t)=>new Gt({color:new qe(i,e,t)}),mr=(i,e,t,n,s,r,a,o=1)=>{let l=new je(ce(t,1,o,.7),a);return l.position.set(n,s,r),i.j[e].add(l),(i.eyes||=[]).push(l),l};function w1(){let i=new rn;i.kind="fly",i.h=1.1,i.hipY=.75,i.joint("hips",null,0,.75,0),i.joint("chest","hips"),i.joint("head","chest",0,.12,0),i.joint("wingL","chest",.16,.08,-.08),i.joint("wingR","chest",-.16,.08,-.08),i.joint("tail","hips",0,-.12,-.02),i.add("chest",ce(.23,1,.95,1),"#3b3346","soot","#17131f");for(let s=0;s<40;s++){let r=Math.acos(1-2*(s+.5)/40),a=s*2.4,o=[Math.sin(r)*Math.cos(a),Math.cos(r),Math.sin(r)*Math.sin(a)];o[2]>.65||i.add("chest",be([[o[0]*.2,o[1]*.19,o[2]*.2],[o[0]*.29,o[1]*.27-.02,o[2]*.29],[o[0]*.33,o[1]*.3-.06,o[2]*.33]],[.035,.025,.002],{seg:6,n:5}),"#2a2433","soot")}i.add("head",ve([[0,.25],[.02,.255],[.08,.2],[.2,.13],[.33,.075],[.36,.03]],{seg:26}),"#e0a03a","metal","#7d4a18"),i.add("head",mt(.252,.02,28),"#f2c56a","metal"),i.add("head",G(mt(.13,.012,20),0,.2,0),"#8a3c2c","metal"),i.add("head",be([[0,.35,0],[.02,.48,-.06],[0,.55,-.2],[-.04,.5,-.32]],[.018,.016,.014,.02]),"#e0a03a","metal"),i.add("head",G(mt(.05,.012,16),-.05,.47,-.37,Ut/2,0,0),"#e0a03a","metal");let e=[[0,0],[.14,.17],[.36,.2],[.3,.08],[.33,-.06],[.2,-.05],[.1,-.12]];i.add("wingL",Wt(e,.012),"#4a3f5c","soot"),i.add("wingR",Wt(e.map(([s,r])=>[-s,r]).reverse(),.012),"#4a3f5c","soot");let t=$i(2.2,.45,.25);mr(i,"chest",.075,0,.035,.19,t,1.15),i.add("chest",G(ce(.1,1,1.1,.5),0,.035,.17),"#0d0a10","gloss");let n=new je(ce(.026,.5,1.6,.5),$i(.05,0,0));return n.position.set(0,0,.042),i.eyes[0].add(n),i.add("tail",be([[0,0,0],[.03,-.14,-.05],[-.02,-.26,-.02],[.03,-.38,.02]],[.09,.06,.035,.003]),"#2a2433","soot"),i.build()}function S1(){let i=new rn;i.kind="quad",i.h=1.1,i.hipY=.36;let e="#ead9b4",t="#b79a66",n="gloss";i.joint("hips",null,0,.36,0),i.joint("chest","hips",0,.02,.2),i.joint("neck","chest",0,.08,.16),i.joint("head","neck",0,.04,.1),i.joint("tail","hips",0,.04,-.24);for(let[r,a]of[["L",1],["R",-1]])i.joint("arm"+r,"chest",a*.14,-.06,.02),i.joint("leg"+r,"hips",a*.16,-.06,-.1);i.add("hips",G(ce(.26,.95,.88,1.2),0,.02,0),e,n,t),i.add("chest",ce(.2,1,.95,1.1),e,n,t),i.add("head",G(ce(.16,.95,.88,1.4,r=>(r.z>0&&(r.x*=1-.6*r.z,r.y*=1-.5*r.z),r)),0,0,.05),e,n,t),i.add("head",G(ce(.035),0,-.01,.275),"#b3473e",n),i.sym("head",G(ce(.1,1,1,.25),.12,.13,-.03,.1,.4,0),e,n,t),i.sym("head",G(ce(.07,1,1,.2),.125,.13,-.005,.1,.4,0),"#d08a78",n);for(let r of[-1,1])for(let a=0;a<3;a++)i.add("head",be([[r*.04,-.02,.22],[r*.16,-.04+a*.03,.25],[r*.24,-.07+a*.06,.22]],.004,{seg:4}),"#4a3a2a");i.sym("head",G(ve([[-.07,.004],[0,.016]],{seg:6}),.016,-.07,.22),"#fff6dc",n);for(let r of["armL","armR","legL","legR"]){let a=r[0]==="l";i.add(r,ve([[.05,.07],[-.08,a?.085:.055],[-.22,.04],[-.25,.05]]),e,n,t),i.add(r,G(ce(.06,.9,.5,1.4),0,-.265,.04),"#d08a78",n)}i.add("tail",be([[0,0,0],[.05,-.05,-.2],[-.04,0,-.4],[.04,.12,-.55]],[.05,.035,.025,.006]),"#d08a78",n);for(let[r,a,o,l]of[[0,-.02,.38,.085],[.13,-.12,.24,.06],[-.13,.04,.28,.06]]){i.add("hips",G(ve([[0,l*1.5],[.03,l*1.05],[o,l],[o+.02,l*.8],[o+.01,l*.4]],{seg:14,wave:[.06,5]}),r,.2,a),"#f6ead0",n,"#d8bd88"),i.add("hips",be([[r,.2+o,a],[r+.005,.25+o,a]],.008,{seg:5}),"#1a1210");for(let c=0;c<4;c++)i.add("hips",be([[r+Math.cos(c*1.7)*l,.19+o,a+Math.sin(c*1.7)*l],[r+Math.cos(c*1.7)*l*1.15,.12+o-c*.03,a+Math.sin(c*1.7)*l*1.15]],[.014,.02],{seg:6}),"#fff4dc",n)}let s=$i(1.8,.3,.2);for(let r of[-1,1])mr(i,"head",.026,r*.075,.045,.15,s);return i.wick=new Et,i.wick.position.set(0,.66,-.02),i.j.hips.add(i.wick),i.build()}var Un=(i,e,t)=>[be([i,e],[t,t*.75,t*.75,t],{seg:8,n:8}),G(ce(t*1.5,1,1,1,null,10,8),...i),G(ce(t*1.5,1,1,1,null,10,8),...e)],Lt="#e6d8b0",an="#a38c5c",Cu=(i,e,t,n)=>{i.add(e,ce(.2*t,.95,1,1.08,s=>(s.y<-.4&&(s.y=-.4+(s.y+.4)*.4,s.x*=.8),s)),Lt,"gloss",an),i.add(e,G(Qt(.21*t,.12*t,.16*t),0,-.15*t,.08*t),Lt,"gloss",an);for(let s=0;s<5;s++)i.add(e,G(Qt(.034*t,.06*t,.03*t),(-.07+s*.035)*t,-.17*t,.16*t),"#f6ecd0","gloss");i.sym(e,G(ce(.062*t,1,1.1,.6),.078*t,-.015*t,.165*t),"#120c0c","soot"),i.add(e,G(Wt([[0,.04],[.022,-.02],[-.022,-.02]],.02),0,-.08*t,.195*t,0,0,0,t),"#120c0c","soot");for(let s of[-1,1])mr(i,e,.026*t,s*.078*t,-.015*t,.2*t,n)};function E1(){let i=new rn;i.kind="human",i.h=1.35,i.hipY=.52,i.joint("hips",null,0,.52,0),i.joint("coat","hips"),i.joint("chest","hips",0,.08,0),i.joint("scarf","chest"),i.joint("neck","chest",0,.36,0),i.joint("head","neck",0,.2,.02);for(let[t,n]of[["L",1],["R",-1]])i.joint("arm"+t,"chest",n*.17,.27,0),i.joint("fore"+t,"arm"+t,0,-.2,0),i.joint("hand"+t,"fore"+t,0,-.19,0),i.joint("leg"+t,"hips",n*.08,0,0),i.joint("shin"+t,"leg"+t,0,-.25,0),i.joint("foot"+t,"shin"+t,0,-.24,0);i.joint("weapon","handR",0,-.03,.02),i.add("hips",G(ce(.1,1.2,.5,.8),0,0,0),Lt,"gloss",an),i.add("chest",Un([0,-.05,-.03],[0,.36,-.02],.03),Lt,"gloss");for(let t=0;t<4;t++)i.sym("chest",be([[0,.08+t*.065,-.04],[.12+t*.008,.09+t*.065,0],[.06,.06+t*.065,.115],[.005,.07+t*.065,.12]],.013,{seg:6}),Lt,"gloss");for(let t of"LR"){i.add("arm"+t,Un([0,0,0],[0,-.19,0],.022),Lt,"gloss"),i.add("fore"+t,Un([0,0,0],[0,-.17,0],.019),Lt,"gloss");for(let n=0;n<3;n++)i.add("hand"+t,be([[0,0,-.02+n*.02],[0,-.06,-.03+n*.03],[.01,-.11,-.02+n*.03]],[.014,.012,.005],{seg:5}),Lt,"gloss");i.add("leg"+t,Un([0,0,0],[0,-.24,0],.026),Lt,"gloss"),i.add("shin"+t,Un([0,0,0],[0,-.22,0],.022),Lt,"gloss"),i.add("foot"+t,G(ce(.065,.75,.45,1.5),0,-.01,.03),Lt,"gloss")}return Cu(i,"head",1,$i(.35,2,1.7)),i.add("chest",ve([[.36,.06,.06],[.31,.2,.17],[.16,.23,.2],[-.04,.26,.21]],{seg:30,a0:.6,a1:2*Ut-.6,wave:[.08,8]}),"#2d5a5c","cloth","#132e33"),i.add("weapon",be([[0,-.15,0],[0,.3,0],[0,.42,.1],[0,.36,.2]],.014),"#39424a","metal"),i.add("weapon",G(ve([[0,.05],[.16,.08]],{seg:6}),0,.15,.2),"#9af0dc","gloss"),i.add("weapon",G(ve([[.16,.1],[.24,.02]],{seg:6}),0,.15,.2),"#39424a","metal"),i.flameC=new Et,i.flameC.position.set(0,.22,.2),i.j.weapon.add(i.flameC),i.build()}function T1(){let i=new rn;i.kind="bird",i.h=2.6,i.hipY=1;let e="#3a3350",t="#120f1c";i.joint("hips",null,0,1,0),i.joint("chest","hips",0,.3,.05),i.joint("neck","chest",0,.55,.12),i.joint("head","neck",0,.28,.12),i.joint("tail","hips",0,-.1,-.4);for(let[o,l]of[["L",1],["R",-1]])i.joint("wing"+o,"chest",l*.38,.4,-.1),i.joint("tip"+o,"wing"+o,l*.85,.45,0),i.joint("leg"+o,"hips",l*.24,-.3,0);i.add("hips",ce(.48,1,1.05,1),e,"soot",t),i.add("chest",G(ce(.5,1,1.15,.9),0,.1,0),e,"soot",t),i.add("neck",ve([[-.2,.34],[0,.28],[.25,.22]]),e,"soot");for(let o=0;o<90;o++){let l=o*2.4,c=-.35+o/90*1.15,u=.5-Math.abs(c-.1)*.22;Math.cos(l)>.97||i.add(c>.35?"chest":"hips",G(be([[0,0,0],[0,-.1,.06],[0,-.24,.06]],[.06,.06,.003],{flat:.35,seg:6,n:5}),Math.sin(l)*u,c>.35?c-.3:c,Math.cos(l)*u*.92,0,l,0),o%3?"#2d2740":"#554a72","soot")}i.add("head",ce(.32,1.1,.95,1.05),e,"soot",t),i.add("head",be([[0,.02,.26],[0,0,.5],[0,-.14,.62],[0,-.24,.58]],[.13,.1,.05,.003],{seg:12}),"#e0a03a","metal","#7d4a18"),i.add("head",be([[0,-.12,.26],[0,-.16,.42],[0,-.2,.48]],[.08,.05,.003]),"#a86c24","metal"),i.sym("head",be([[.17,.2,.05],[.32,.42,-.02],[.38,.68,-.18]],[.09,.06,.003]),"#c98f35","metal","#5d3414");for(let o=0;o<9;o++)i.add("head",be([[(o-4)*.05,.22,-.05],[(o-4)*.07,.36,-.2],[(o-4)*.09,.38,-.42]],[.05,.04,.003],{flat:.4}),"#554a72","soot");i.sym("head",G(ce(.13,1,1,.5),.16,.07,.23,0,.45,0),"#0a080f","gloss");let n=$i(2.6,.7,.15);for(let o of[-1,1])mr(i,"head",.085,o*.17,.07,.26,n);let s=[[0,0],[.4,.42],[.9,.5],[.98,.3],[.9,-.1],[.74,.05],[.66,-.34],[.46,-.12],[.34,-.5],[.16,-.2],[.02,-.42]],r=[[0,.05],[.35,.18],[.95,.1],[.78,-.02],[.9,-.3],[.55,-.14],[.5,-.52],[.26,-.24],[.1,-.62],[-.06,-.35]],a=o=>o.map(([l,c])=>[-l,c]).reverse();i.add("wingL",Wt(s,.04),e,"soot",t),i.add("wingR",Wt(a(s),.04),e,"soot",t),i.add("tipL",Wt(r,.035),e,"soot",t),i.add("tipR",Wt(a(r),.035),e,"soot",t);for(let o of[1,-1]){let l=o>0?"L":"R";i.add("wing"+l,be([[0,0,.02],[o*.42,.4,.04],[o*.9,.48,.03]],[.09,.07,.05]),"#554a72","soot"),i.add("tip"+l,be([[0,.05,.02],[o*.4,.18,.03],[o*.95,.1,.02]],[.05,.04,.004]),"#554a72","soot"),i.add("leg"+l,ve([[.1,.16],[-.15,.12],[-.35,.06],[-.6,.045]]),t,"soot");for(let c=0;c<3;c++)i.add("leg"+l,be([[0,-.6,0],[(c-1)*.1,-.62,.16],[(c-1)*.13,-.69,.25]],[.045,.04,.004]),"#e0a03a","metal")}for(let o=0;o<7;o++)i.add("tail",be([[0,0,.1],[(o-3)*.1,-.2,-.35],[(o-3)*.18,-.35,-.8]],[.09,.1,.004],{flat:.25,up:[0,1,0]}),o%2?e:"#554a72","soot");return i.build()}function A1(){let i=new rn;i.kind="human",i.big=!0,i.h=3.1,i.hipY=1.1,i.joint("hips",null,0,1.1,0),i.joint("coat","hips"),i.joint("chest","hips",0,.2,0),i.joint("scarf","chest"),i.joint("neck","chest",0,.85,.15),i.joint("head","neck",0,.3,.12);for(let[t,n]of[["L",1],["R",-1]])i.joint("arm"+t,"chest",n*.62,.72,0),i.joint("fore"+t,"arm"+t,0,-.6,0),i.joint("hand"+t,"fore"+t,0,-.58,0),i.joint("leg"+t,"hips",n*.28,0,0),i.joint("shin"+t,"leg"+t,0,-.52,0),i.joint("foot"+t,"shin"+t,0,-.5,0);i.joint("weapon","handR",0,-.08,.05),i.add("hips",G(ce(.28,1.3,.6,.9),0,0,0),Lt,"gloss",an),i.add("chest",Un([0,-.15,-.1],[0,.85,-.05],.1),Lt,"gloss");for(let t=0;t<5;t++)i.sym("chest",be([[0,.14+t*.155,-.14],[.36+t*.035,.17+t*.155,0],[.2,.08+t*.155,.36],[.02,.1+t*.155,.38]],[.05,.05,.045,.04],{seg:8}),Lt,"gloss",an);i.sym("chest",G(ce(.2,1.1,.8,1),.6,.76,0),Lt,"gloss",an),i.sym("chest",G(ce(.12,.95,1,1.08),.62,.95,.05),Lt,"gloss",an),i.sym("chest",G(ce(.04),.58,.94,.16),"#120c0c","soot"),i.sym("chest",G(ce(.04),.67,.94,.155),"#120c0c","soot");for(let t of"LR"){i.add("arm"+t,Un([0,0,0],[0,-.56,0],.085),Lt,"gloss",an),i.add("fore"+t,Un([.04,0,0],[.03,-.52,0],.06),Lt,"gloss",an),i.add("fore"+t,Un([-.05,0,0],[-.04,-.52,0],.05),Lt,"gloss",an);for(let n=0;n<4;n++)i.add("hand"+t,be([[0,0,-.09+n*.06],[0,-.16,-.12+n*.08],[.03,-.3,-.09+n*.07]],[.045,.04,.012],{seg:6}),Lt,"gloss");i.add("leg"+t,Un([0,0,0],[0,-.5,0],.1),Lt,"gloss",an),i.add("shin"+t,Un([0,0,0],[0,-.46,0],.08),Lt,"gloss",an),i.add("foot"+t,G(ce(.2,.8,.42,1.5),0,-.02,.1),Lt,"gloss",an)}Cu(i,"head",1.75,$i(.4,2.4,2)),i.sym("head",be([[.2,.22,-.05],[.46,.4,-.05],[.5,.74,.05]],[.085,.06,.004]),an,"gloss","#54452c");for(let t=0;t<7;t++)i.add("head",G(ve([[0,.035],[.12+t%3*.05,.03],[.13+t%3*.05,.01]],{seg:8}),Math.sin(t*.9)*.16,.3,Math.cos(t*.9)*.16-.04),"#f0e6cc","gloss");i.add("chest",ve([[.95,.3,.3],[.84,.66,.42],[.5,.78,.5],[.1,.8,.56],[-.5,.85,.6]],{seg:40,a0:.95,a1:2*Ut-.95,wave:[.08,11]}),"#27484c","cloth","#0c2126"),i.add("hips",ve([[.08,.4,.3],[-.2,.43,.34],[-.5,.42,.36]],{seg:30,wave:[.12,9],cap:!1}),"#27484c","cloth","#0c2126");let e="weapon";i.add(e,be([[0,-.6,0],[0,1.7,0]],.05),"#2a3236","metal"),i.add(e,G(ve([[0,.09],[.4,.16]],{seg:6}),0,1.75,0),"#9af0dc","gloss"),i.add(e,G(ve([[.4,.22],[.5,.12],[.62,.03],[.72,.05],[.82,.003]],{seg:8}),0,1.75,0),"#2a3236","metal");for(let t of[-.55,.4,1,1.7])i.add(e,G(mt(.06,.025,14,1.5),0,t,0),"#4d5a60","metal");return i.flameC=new Et,i.flameC.position.set(0,1.95,0),i.j.weapon.add(i.flameC),i.build()}function R1(){let i=new rn,e="#2b2238",t="#0c0913";i.kind="human",i.h=2.75,i.hipY=1.15,i.float=!0,i.joint("hips",null,0,1.15,0),i.joint("coat","hips"),i.joint("chest","hips",0,.14,0),i.joint("scarf","chest",0,.7,-.1),i.joint("neck","chest",0,.72,.04),i.joint("head","neck",0,.25,.03);for(let[r,a]of[["L",1],["R",-1]])i.joint("arm"+r,"chest",a*.27,.6,0),i.joint("fore"+r,"arm"+r,0,-.48,0),i.joint("hand"+r,"fore"+r,0,-.46,0),i.joint("leg"+r,"hips",a*.1,0,0),i.joint("shin"+r,"leg"+r,0,-.5,0),i.joint("foot"+r,"shin"+r,0,-.5,0);i.joint("weapon","handR",0,-.06,.03),i.add("chest",ve([[-.05,.15,.12],[.2,.17,.14],[.5,.25,.17],[.66,.2,.14],[.74,.09,.08]]),"#4a1f3a","cloth",t),Ru(i,"chest",[0,1,2,3,4,5].flatMap(r=>[[.05,.05+r*.1,.145+r*.006],[-.05,.05+r*.1,.145+r*.006]]),"#e8c06a",.018);for(let r=0;r<5;r++)i.add("chest",be([[-.05,.05+r*.1,.15+r*.006],[.05,.05+r*.1,.15+r*.006]],.006,{seg:5}),"#e8c06a","metal");i.add("coat",ve([[.14,.17,.14],[-.1,.22,.2],[-.5,.34,.32],[-.85,.46,.44],[-1.1,.54,.5]],{seg:44,wave:[.09,9],cap:!1}),e,"cloth",t),i.add("coat",ve([[.1,.178,.15],[-.1,.23,.208],[-.5,.35,.33],[-.95,.5,.47]],{seg:10,a0:-.28,a1:.28}),"#6d2848","cloth","#260d20"),i.add("scarf",ve([[.1,.2,.16],[-.02,.42,.28],[-.3,.5,.36],[-.8,.62,.5],[-1.5,.8,.68]],{seg:46,a0:1,a1:2*Ut-1,wave:[.08,13]}),e,"cloth",t),i.add("scarf",ve([[.09,.19,.15],[-.02,.41,.27],[-.3,.49,.35],[-.8,.6,.48],[-1.45,.78,.66]],{seg:46,a0:1.02,a1:2*Ut-1.02,wave:[.08,13]}),"#7d2a4c","cloth","#2b0d22");for(let r=0;r<26;r++){let a=.8+r/25*(2*Ut-1.6);i.add("scarf",be([[Math.sin(a)*.22,.04,Math.cos(a)*.18],[Math.sin(a)*.34,.14,Math.cos(a)*.28],[Math.sin(a)*.42,.3,Math.cos(a)*.36]],[.07,.06,.004],{flat:.5,n:6,seg:7}),r%2?"#1a1524":"#3a3048","soot")}i.both("arm",ve([[.08,.04],[.04,.12],[-.1,.1],[-.5,.06]]),e,"cloth",t),i.both("fore",ve([[.02,.06],[-.3,.075],[-.44,.12],[-.46,.1]]),e,"cloth",t),i.both("fore",G(mt(.115,.015,20),0,-.44,0),"#e8c06a","metal"),i.both("hand",G(ce(.065,.8,1.1,1),0,-.04,0),"#efe9e2","cloth");for(let r=0;r<4;r++)i.both("hand",be([[0,-.06,-.045+r*.03],[-.005,-.17,-.06+r*.04],[-.05,-.29,-.05+r*.034]],[.022,.017,.003],{seg:7}),"#efe9e2");i.both("hand",be([[0,-.02,.05],[-.01,-.09,.1],[-.04,-.16,.1]],[.02,.016,.003]),"#efe9e2"),i.both("leg",ve([[0,.08],[-.5,.05]]),t),i.both("shin",ve([[0,.05],[-.46,.04]]),t),i.both("foot",G(ce(.1,.6,.5,1.7),0,0,.07),t,"gloss"),i.add("head",ce(.23,.92,1.12,.95,Va(.3)),"#15111c","cloth"),i.add("head",G(ce(.225,.9,1.16,.9,r=>(Va(.36)(r),r.z<.05&&(r.z=.05),r),36,28),0,-.01,.03),"#f7f2ec","gloss","#cfc6d0"),i.sym("head",G(ce(.058,1.15,.62,.5),.085,.02,.2,0,.3,.22),"#0b0810","soot"),i.add("head",be([[-.07,-.14,.2],[-.03,-.155,.225],[0,-.15,.23],[.03,-.155,.225],[.07,-.14,.2]],.008),"#5d1a2c"),i.sym("head",be([[.09,-.02,.222],[.1,-.08,.212],[.095,-.15,.18]],[.014,.01,.002]),"#1c1424","gloss"),i.add("head",be([[0,.03,.228],[0,-.07,.255],[0,-.09,.238]],[.014,.02,.012]),"#f7f2ec","gloss"),i.add("head",G(Wt([[0,-.035],[.022,0],[0,.05],[-.022,0]],.01),0,.115,.205,-.3,0,0),"#e8c06a","metal");let n=$i(2.3,.5,1.6);for(let r of[-1,1])mr(i,"head",.022,r*.085,.015,.225,n);i.add("head",G(ve([[0,.36],[.025,.37],[.07,.28],[.2,.21],[.45,.15],[.62,.12],[.66,.05]],{seg:34}),0,.13,-.02,-.12,0,.06),"#c79a4a","metal","#5a3a1c"),i.add("head",G(mt(.365,.024,36),0,.14,-.02,-.12,0,.06),"#f0cd80","metal"),i.add("head",G(mt(.205,.016,30),-.01,.34,-.045,-.12,0,.06),"#7d2a4c","metal"),i.add("head",be([[-.035,.78,-.1],[.02,.92,-.14],[0,1.02,-.28],[-.05,.95,-.42]],[.024,.022,.02,.028]),"#c79a4a","metal"),i.add("head",G(mt(.065,.016,18),-.06,.9,-.47,Ut/2,0,0),"#c79a4a","metal");let s="weapon";i.add(s,be([[0,-1,0],[0,1.15,0],[0,1.4,.08],[0,1.45,.3]],.024),"#3a2f48","metal"),i.add(s,G(ve([[-.3,.2],[-.28,.205],[-.15,.12],[0,.03]],{seg:24}),0,1.43,.3),"#c79a4a","metal","#5a3a1c");for(let r of[-.9,0,.6,1.1])i.add(s,G(mt(.03,.014,12,1.6),0,r,0),"#e8c06a","metal");return i.old=!0,i.build()}var Ac=()=>{let i=new rn;i.joint("hips",null,0,0,0),i.kind="balloon";let e=[[-1.52,.42],[-1.3,.62],[-.95,.86],[-.45,1],[0,1.04],[.42,.98],[.78,.8],[1.03,.5],[1.13,.2],[1.15,.02]];for(let t=0;t<16;t++){let n=t/16*2*Ut,s=(t+1)/16*2*Ut;i.add("hips",ve(e.map(([r,a])=>[r,a]),{seg:4,a0:n,a1:s}),t%2?"#b8342c":"#f2e4c6","cloth")}i.add("hips",ve([[-.36,1.02],[0,1.055],[.33,1.015]],{seg:40,cap:!1}),"#2c4c94","gloss");for(let t of[-.37,.34])i.add("hips",G(mt(1.02,.03,40),0,t,0),"#e8b04a","metal");for(let t=0;t<8;t++){let n=t*Ut/4;i.add("hips",be([[Math.cos(n)*.42,-1.5,Math.sin(n)*.42],[Math.cos(n)*.27,-2.2,Math.sin(n)*.27]],.008,{seg:4}),"#d8c8a4")}return i.add("hips",G(ve([[0,.25],[.2,.31],[.42,.34],[.44,.3]],{seg:20}),0,-2.6,0),"#8a5a30","cloth","#57351c"),i.add("hips",G(mt(.34,.03,24),0,-2.18,0),"#6b3a1d"),i.flame=new Et,i.flame.position.set(0,-1.75,0),i.j.hips.add(i.flame),i.build()},C1=()=>Ga({leg:.27,tor:.42,pants:"#3a3340",top:"#6d2848",top2:"#3a1428",coat:"#2b2238",coat2:"#120d1a",skin:"#eebf9c",skin2:"#cf9070",hair:"#e9e5df",hair2:"#b5afab",mous:"#f1eee9",jaw:.28,face:{wrinkles:!0,iris1:"#1f6b4a",iris2:"#7fd08a",eh:44,ew:38},extra:i=>{i.old=!0,i.add("chest",G(mt(.088,.034),0,.33,0),"#e2a52c","cloth","#b86f1c"),i.add("scarf",be([[0,0,0],[.03,-.08,-.07],[0,-.24,-.1]],[.035,.05,.05],{flat:.25,up:[0,0,1]}),"#e2a52c","cloth","#b86f1c"),Us(i,"head",[[[.05,.2,.18],[.12,.17,.24],[.2,.08,.2],.05],[[-.02,.22,.18],[-.1,.18,.24],[-.18,.1,.21],.05]],"#f1eee9","#b5afab")}});var Ae=Math.sin,gr=Math.cos,xr=Math.PI,Gn=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Wa=i=>i*i*(3-2*i),on=(i,e)=>{let t=0;for(;t<e.length-2&&i>e[t+1][0];)t++;let[n,s]=e[t],[r,a]=e[t+1];return s+(a-s)*Wa(Gn((i-n)/(r-n)))},Wn=class{constructor(e,t={}){this.rig=e,this.g=e.g,this.st="idle",this.t=Math.random()*9,this.p=0,this.dur=1,this.cur={},this.off=[0,0,0],this.lean=[0,0,0],this.seed=Math.random()*9,this.blink=2,this.talk=0,this.mood=null,this.speed=1,this.dir=0,this.base={y:0},this.armed=t.armed??!1,e.j.weapon&&(e.j.weapon.visible=this.armed),this.baseScale=e.g.scale.x}set arm(e){this.armed=e,this.rig.j.weapon&&(this.rig.j.weapon.visible=e)}play(e,t=1){return this.st=e,this.p=0,this.dur=t,new Promise(n=>{this.done?.(),this.done=n})}set(e){this.st!==e&&(this.st=e,this.p=0,this.dur=0)}update(e){if(this.t+=e,this.dur&&(this.p+=e/this.dur,this.p>=1&&this.done)){let x=this.done;this.done=null,x()}let t=this.rig,n={},s=[0,0,0],r=[0,0,0],a=Gn(this.p),o=this.st,l=this.t,c=t.kind,u=1+.012*Ae(l*2.1+this.seed),d=14,h=(x,g=0,p=0,M=0)=>{let v=n[x]||=[0,0,0];v[0]+=g,v[1]+=p,v[2]+=M},f=o==="ko";if(c==="human"){let x=o==="walk"||o==="run",g=o==="run"?10.5:7.2,p=o==="run"?.85:.5,M=l*g*this.speed;h("armL",0,0,.16),h("armR",0,0,-.16),h("foreL",-.15),h("foreR",-.15),h("head",.02*Ae(l*1.3+this.seed),.12*Ae(l*.6+this.seed)),h("scarf",.12+.1*Ae(l*2.2)),t.old&&!x&&(h("chest",.12),h("head",-.08)),x&&(h("legL",-p*Ae(M)),h("legR",p*Ae(M)),h("shinL",p*1.15*Gn(gr(M)+.25,0,1.3)),h("shinR",p*1.15*Gn(-gr(M)+.25,0,1.3)),h("armL",p*1*Ae(M)),h("armR",-p*1*Ae(M)*(this.armed?.4:1)),h("foreL",-.35*p*2),h("foreR",-.35*p*2),s[1]=Math.abs(gr(M))*.045*(p+.3)-.02,h("chest",o==="run"?.2:.05,.12*Ae(M)),h("hips",0,-.1*Ae(M)),h("coat",.12*p+.1*Ae(M*2),0,.08*Ae(M)),h("scarf",-.75*p-.15*Ae(M*2)),h("head",o==="run"?-.15:0,-.12*Ae(M))),this.talk>0&&!x&&(h("armR",-.5-.25*Ae(l*5),0,-.15),h("foreR",-.9-.3*Ae(l*6.3)),h("head",.08*Ae(l*7),.1*Ae(l*3.1)));let v=()=>{let _=Ae(l*2.6+this.seed);h("legL",-.42,.2,.06),h("shinL",.5),h("legR",.28,-.2,-.06),h("shinR",.35),s[1]=-.05+.012*_,h("chest",.16,.42),h("head",-.06,-.34),h("armR",-.75+.05*_,0,-.28),h("foreR",-.85),h("armL",-.5,0,.3),h("foreL",-.75),h("weapon",.65,0,.2),h("coat",.05*_)};if(o==="ready")v();else if(o==="weak")h("legL",-1.2),h("shinL",1.5),h("legR",.15),h("shinR",1.45),s[1]=-(t.hipY*.42),h("chest",.5+.05*Ae(l*3)),h("head",.25),h("armL",-.3,0,.1),h("armR",-.7),h("weapon",.7);else if(o==="attack"){d=26;let _=on(a,[[0,0],[.3,1],[.48,-1],[.7,-1],[1,0]]),N=Math.max(0,_),T=Math.max(0,-_);h("legL",-.3-.5*T),h("shinL",.3+.3*T),h("legR",.3+.35*T),h("shinR",.3),s[1]=-.04-.1*T,h("chest",-.25*N+.55*T,-.7*N+.8*T),h("head",0,.5*N-.5*T),h("armR",-2.6*N-1*T-.4,0,-.5*N+.25*T),h("foreR",-.9*N-.1*T),h("armL",-1.2*N+.6*T,0,.5),h("weapon",.5+.6*N+1.1*T),h("coat",-.3*T,.3*N),h("scarf",-.8*T)}else if(o==="cast"){let _=on(a,[[0,0],[.3,1],[.75,1],[1,0]]);s[1]=.02*_,h("chest",-.18*_),h("head",-.25*_),h("armR",-2.5*_,0,-.25),h("armL",-2.1*_,0,.35),h("foreR",-.2),h("foreL",-.3),h("weapon",-.9*_),h("coat",.2*_+.08*Ae(l*14)*_),h("scarf",-1.2*_),h("legL",-.15),h("legR",.15)}else if(o==="lamp"){let _=on(a,[[0,0],[.3,1],[.8,1],[1,0]]);h("armR",-2.35*_,0,-.1),h("foreR",-.25*_),h("weapon",2.1*_-.2),h("chest",-.15*_),h("head",-.4*_),s[1]=.015*_}else if(o==="hit"){d=26;let _=on(a,[[0,0],[.2,1],[1,0]]);h("chest",-.55*_),h("head",.5*_),h("armL",-.9*_,0,.5*_),h("armR",-.9*_,0,-.5*_),h("legL",-.4*_),h("shinL",.4*_),s[2]=-.12*_}else if(o==="guard")h("armL",-1.5,0,-.5),h("armR",-1.5,0,.5),h("foreL",-1.4),h("foreR",-1.4),h("legL",-.6),h("shinL",.9),h("legR",.1),h("shinR",.8),s[1]=-.12,h("chest",.3),h("weapon",1.2);else if(o==="win"){let _=Math.abs(Ae(l*5));s[1]=.09*_,h("armR",-2.7,0,-.25),h("foreR",-.3*_),h("weapon",-.2),h("armL",-.3,0,.6),h("foreL",-1.8),h("head",-.15),h("legL",-.1),h("legR",.1),h("scarf",-.5*_)}else if(o==="bow"){let _=on(a,[[0,0],[.35,1],[.65,1],[1,0]]);h("chest",.9*_),h("head",.3*_),h("armR",-.6*_,0,.8*_)}else o==="sad"?(h("chest",.3),h("head",.45),h("armL",0,0,-.08),h("armR",0,0,.08)):o==="sit"?(h("legL",-1.5),h("legR",-1.5),h("shinL",1.4),h("shinR",1.4),s[1]=-t.hipY+.5,h("armL",-.7),h("armR",-.7),h("foreL",-.8),h("foreR",-.8)):o==="stand"&&(h("weapon",.12,0,.05),h("armR",-.35,0,-.2),h("foreR",-.35));if(f){let _=Wa(Gn(a*1.3));r[0]=-xr/2*_,s[1]=-t.hipY*.9*_*(t.big?.9:1),h("armL",0,0,1*_),h("armR",0,0,-.8*_),h("legL",.15,0,.15),h("head",-.1,.5)}t.float&&(s[1]+=.14+.07*Ae(l*1.6),h("coat",.06*Ae(l*1.4),0,.05*Ae(l*1.1)),h("scarf",.12+.07*Ae(l*1.7)),!x&&o!=="attack"&&o!=="cast"&&(h("armR",-.35,0,-.62),h("foreR",-.55),h("weapon",.75,0,-.35),h("head",-.3))),t.big&&h("chest",.18),!this.armed&&n.weapon&&(n.weapon=[0,0,0])}else if(c==="beast"){let x=o==="walk"||o==="run",g=l*9*this.speed;h("armL",-.2,0,.3),h("armR",-.2,0,-.3),h("foreL",-.5),h("foreR",-.5),h("tail",.1*Ae(l*2),.5*Ae(l*1.8));let p=o==="cast"?.7*Ae(l*22):o==="win"?.6*Ae(l*18):x?.4*Ae(l*14):.08*Ae(l*2);if(h("wingL",0,-.2+p),h("wingR",0,.2-p),h("head",.03*Ae(l*1.7),.15*Ae(l*.7)),x&&(h("legL",-.7*Ae(g)),h("legR",.7*Ae(g)),h("shinL",.5*Gn(gr(g))),h("shinR",.5*Gn(-gr(g))),h("armL",.6*Ae(g)),h("armR",-.6*Ae(g)),s[1]=Math.abs(Ae(g))*.04,h("hips",0,0,.1*Ae(g))),this.talk>0&&(h("head",.12*Ae(l*8)),h("armR",-1-.2*Ae(l*5))),o==="ready"&&(h("chest",.25),h("head",-.2),h("armL",-.6,0,.35),h("armR",-.6,0,-.35),h("foreL",-.5),h("foreR",-.5),s[1]=-.03+.015*Ae(l*3),h("legL",-.2,0,.15),h("legR",.1,0,-.15)),o==="weak"&&(h("chest",.5),h("head",.3),s[1]=-.1,h("legL",-1),h("legR",-1),h("shinL",1),h("shinR",1)),o==="attack"){d=26;let M=on(a,[[0,0],[.3,1],[.48,-1],[.7,-1],[1,0]]),v=Math.max(0,M),_=Math.max(0,-M);h("chest",-.3*v+.6*_,.6*v-.6*_),h("armR",-2.4*v-.8*_,0,-.5),h("armL",-.5*v-1*_),h("head",.2*_),s[1]=.12*v,h("wingL",0,-.8*v),h("wingR",0,.8*v)}if(o==="cast"){let M=on(a,[[0,0],[.3,1],[.75,1],[1,0]]);h("armL",-2.3*M,0,.3),h("armR",-2.3*M,0,-.3),h("head",-.35*M),s[1]=.12*M}if(o==="hit"){d=26;let M=on(a,[[0,0],[.2,1],[1,0]]);h("chest",-.5*M),h("head",.4*M),s[2]=-.1*M}if(o==="guard"&&(h("armL",-1.5,0,-.4),h("armR",-1.5,0,.4),h("wingL",0,-1),h("wingR",0,1),h("head",.3),s[1]=-.05),o==="win"&&(s[1]=.12*Math.abs(Ae(l*6)),h("armL",-2.6,0,.4),h("armR",-2.6,0,-.4)),f){let M=Wa(Gn(a*1.3));r[0]=-xr/2*M,s[1]=-.12*M}if(o==="statue"){for(let M in n)n[M]=[0,0,0];h("chest",.35),h("head",.15),h("armL",-.5,0,.1),h("armR",-.5,0,-.1),h("foreL",-.4),h("foreR",-.4),h("wingL",0,-.5),h("wingR",0,.5),u=1}}else if(c==="fly"||c==="bird"){let x=c==="bird",g=x?4.2:17,p=Ae(l*g),M=o==="attack"?on(a,[[0,0],[.35,1],[.5,-1],[.7,-1],[1,0]]):0;if(s[1]=x?.35+.16*Ae(l*g-1):.1*Ae(l*2.6+this.seed),h("wingL",0,x?.12:0,(x?.42:.55)*p+.15+.6*Math.max(0,M)),h("wingR",0,0,-(x?.42:.55)*p-.15-.6*Math.max(0,M)),h("tipL",0,0,.4*Ae(l*g-.9)),h("tipR",0,0,-.4*Ae(l*g-.9)),h("tail",.25*Ae(l*3),0,.2*Ae(l*2.2)),h("head",.06*Ae(l*2),.14*Ae(l*1.1)),h("legL",.3+.1*Ae(l*3)),h("legR",.35+.1*Ae(l*2.7)),h("hips",x?.12:0,0,.06*Ae(l*1.7)),M&&(d=24,h("hips",-.5*Math.max(0,M)+.7*Math.max(0,-M)),s[1]+=.35*Math.max(0,M)-.25*Math.max(0,-M),x&&(h("legL",-.9*Math.max(0,-M)),h("legR",-.9*Math.max(0,-M)))),o==="cast"){let v=on(a,[[0,0],[.3,1],[.8,1],[1,0]]);h("head",-.5*v),h("hips",-.3*v),s[1]+=.2*v}if(o==="hit"){d=26;let v=on(a,[[0,0],[.2,1],[1,0]]);h("hips",-.6*v,.5*v),s[2]=-.2*v}if(f){let v=Gn(a);s[1]=-t.hipY*.75*v,h("hips",0,0,1.2*v)}}else if(c==="quad"){let x=o==="walk"||o==="run",g=l*12;if(h("tail",.1*Ae(l*3),.5*Ae(l*2.3)),h("head",.06*Ae(l*5),.18*Ae(l*1.3)),s[1]=.01*Ae(l*4),x){for(let[p,M]of[["armL",0],["legR",.4],["armR",xr],["legL",xr+.4]])h(p,.6*Ae(g+M));s[1]=.03*Math.abs(Ae(g))}if(o==="attack"){d=26;let p=on(a,[[0,0],[.3,1],[.48,-1],[.7,-.6],[1,0]]),M=Math.max(0,p),v=Math.max(0,-p);h("hips",-.55*M+.2*v),h("head",-.4*M+.4*v),h("armL",-.8*M),h("armR",-.8*M),s[1]+=.2*M}if(o==="cast"){let p=on(a,[[0,0],[.3,1],[.8,1],[1,0]]);h("hips",-.3*p),h("head",-.5*p)}if(o==="hit"){d=26;let p=on(a,[[0,0],[.2,1],[1,0]]);h("hips",-.3*p,0,.3*p),s[2]=-.15*p}if(f){let p=Wa(Gn(a*1.4));r[2]=xr/2*p,s[1]=-.1*p}}else c==="bateau"?(s[1]=.05*Ae(l*1.3),h("hips",.03*Ae(l*1.1),0,.035*Ae(l*.9))):c==="cat"&&(h("tail",.12*Ae(l*1.7),0,.28*Ae(l*1.3)),h("head",.05*Ae(l*1.1),.3*Ae(l*.5),.05*Ae(l*.8)),this.talk>0&&h("head",.12*Ae(l*9)),o==="win"&&(s[1]=.1*Math.abs(Ae(l*6))));let m=1-Math.exp(-e*d);for(let x in t.j){if(x==="prop"){t.j.prop.rotation.y+=e*(o==="run"||o==="cast"?30:3);continue}let g=n[x]||[0,0,0],p=this.cur[x]||=[0,0,0],M=t.j[x].rotation;for(let v=0;v<3;v++)p[v]+=(g[v]-p[v])*m;M.set(p[0],p[1],p[2])}for(let x=0;x<3;x++)this.off[x]+=(s[x]-this.off[x])*m,this.lean[x]+=(r[x]-this.lean[x])*m;if(t.j.hips){let x=t.rest.hips;t.j.hips.position.set(x.x+this.off[0],x.y+this.off[1],x.z+this.off[2]),t.j.hips.rotation.x+=this.lean[0],t.j.hips.rotation.z+=this.lean[2],t.j.chest&&(t.j.chest.scale.y=u)}if(this.talk>0&&(this.talk-=e),this.blink-=e,this.blink<-.12&&(this.blink=1.5+Math.random()*3.5),t.tex){let x=f?"blink":this.talk>0&&Ae(l*22)>0?"talk":this.mood&&!(this.mood!=="smile"&&this.blink<0)?this.mood:this.blink<0?"blink":o==="win"?"smile":o==="attack"||o==="ready"?"angry":"open",g=t.tex[o==="hit"?"sad":x];t.faceMat.map!==g&&(t.faceMat.map=g)}else if(t.eyes)for(let x of t.eyes)x.scale.y=f?.08:this.blink<0?.12:1}};var xt,Zi,qa,Ns,Rc=!0;function Si(){if(xt){xt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;xt=new i,Zi=xt.createGain(),Zi.gain.value=Rc?.8:0;let e=xt.createDynamicsCompressor();e.threshold.value=-16,Zi.connect(e).connect(xt.destination),qa=xt.createConvolver();let t=xt.sampleRate*2.4,n=xt.createBuffer(2,t,xt.sampleRate);for(let a=0;a<2;a++){let o=n.getChannelData(a),l=0;for(let c=0;c<t;c++)l+=(Math.random()*2-1-l)*.45,o[c]=l*(1-c/t)**2.6}qa.buffer=n;let s=xt.createGain();s.gain.value=.5,qa.connect(s).connect(Zi),Ns=xt.createGain(),Ns.gain.value=.55,Ns.connect(Zi);let r=xt.createGain();r.gain.value=.3,Ns.connect(r).connect(qa),xt.resume()}var Pu=i=>{Rc=i,Zi&&Zi.gain.setTargetAtTime(i?.8:0,xt.currentTime,.05)},Cc=()=>Rc,Iu=i=>{xt&&(i?xt.suspend():xt.resume())},Xa,P1=()=>{if(!Xa){Xa=xt.createBuffer(1,xt.sampleRate,xt.sampleRate);let e=Xa.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=xt.createBufferSource();return i.buffer=Xa,i.loop=!0,i};var I1={win:"elan",flamme:"fire",objet:"chest",lampe:"tinte",repos:"heal",perdu:"dark"},Nn=i=>we(I1[i]);function we(i){if(!xt)return;let e=xt.currentTime,t=(r,a,o=.002)=>{let l=xt.createGain();return l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(r,e+o),l.gain.exponentialRampToValueAtTime(5e-4,e+a),l.connect(Ns),l},n=(r,a,o,l,c,u=1,d)=>{let h=P1(),f=xt.createBiquadFilter();f.type=r,f.Q.value=u,f.frequency.setValueAtTime(a,e),f.frequency.exponentialRampToValueAtTime(o,e+c),h.connect(f).connect(t(l,c,d)),h.start(e),h.stop(e+c)},s=(r,a,o,l,c,u=0)=>{let d=xt.createOscillator();d.type=r,d.frequency.setValueAtTime(a,e+u),d.frequency.exponentialRampToValueAtTime(o,e+u+c);let h=xt.createGain();h.gain.setValueAtTime(0,e),h.gain.setValueAtTime(l,e+u+.001),h.gain.exponentialRampToValueAtTime(5e-4,e+u+c),h.connect(Ns),d.connect(h),d.start(e+u),d.stop(e+u+c)};({ok:()=>s("sine",880,1180,.18,.09),move:()=>s("sine",620,640,.1,.05),no:()=>s("square",190,130,.1,.16),blip:()=>s("triangle",420+Math.random()*90,400,.05,.04),pas:()=>n("lowpass",900,240,.09,.07),swing:()=>n("bandpass",500,2600,.5,.18,1.4,.05),hit:()=>{n("lowpass",2600,200,.9,.16),s("square",180,50,.35,.13)},crit:()=>{n("lowpass",4200,150,1.1,.3),s("square",240,38,.5,.26),s("sine",1400,600,.2,.2)},fire:()=>{n("lowpass",300,2600,.9,.7,1,.2),s("sawtooth",90,50,.2,.6)},wind:()=>n("bandpass",400,1900,1,.9,3,.3),bolt:()=>{n("highpass",900,5e3,.9,.12),n("lowpass",3e3,90,1.2,.8)},rock:()=>{n("lowpass",500,60,1.6,.9),s("sine",70,34,.7,.7)},heal:()=>{s("sine",620,1240,.16,.7),n("highpass",5200,8200,.12,.7,1,.2)},buff:()=>{s("triangle",260,780,.14,.5),n("bandpass",900,3600,.2,.5,2,.15)},dark:()=>{s("sawtooth",220,40,.35,1),n("lowpass",1200,80,.7,1)},die:()=>{n("bandpass",1800,200,.6,.6,1),s("triangle",500,70,.25,.6)},swirl:()=>{n("bandpass",300,4200,.9,.9,2,.1),s("sawtooth",110,880,.2,.8)},door:()=>{n("lowpass",500,120,.6,.25),s("square",90,60,.15,.2)},chest:()=>{n("bandpass",700,1500,.4,.25,4)},off:()=>{n("highpass",3500,900,.35,.5)},trans:()=>{n("lowpass",400,5200,.8,.9,1,.3),s("sawtooth",80,320,.16,.8)},elan:()=>n("bandpass",700,3e3,.5,.6,1.5,.2),tinte:()=>{s("sine",2300,2280,.1,.5),n("lowpass",500,2200,.5,.4,1,.1)}}[i]||(()=>0))()}var Ze=i=>document.querySelector(i),rt=(i,e)=>{let t=document.createElement("template");t.innerHTML=i.trim();let n=t.content.firstChild;return e?.append(n),n},Je=i=>new Promise(e=>setTimeout(e,window.__fast?i/8:i)),_t={stage:null,waiting:null,root:null},Pc=()=>Ze("#ui"),_r=null,Fs=()=>_r?(_r(),!0):!1;async function At(i,e,t={}){let n=rt(`<div class="win bulle ${t.narr?"narr":""}"><div class="nom"></div><p></p><i class="queue"></i><b class="suite"></b></div>`,Pc()),s=n.querySelector("p"),r=n.querySelector(".nom");i?r.textContent=i:r.remove();let a=document.createElement("span");a.textContent=e,a.className="fant";let o=document.createElement("span");o.className="txt",s.append(a,o);let l=t.actor;l&&(l.talk=9,l.mood=t.mood||null);let c=()=>{if(!n.isConnected)return;let h=_t.stage;if(l&&h.r&&!t.narr){let f=l.g.position.clone();f.y+=l.rig.h*l.g.scale.y+(l.rig.float?.2:.06);let m=h.screen(f),x=n.offsetWidth,g=n.offsetHeight,p=m.y-g-26<8,M=Math.max(8,Math.min(innerWidth-x-8,m.x-x/2)),v=Math.max(8,Math.min(innerHeight-g-12,p?m.y+l.rig.h*l.g.scale.y*80*h.r.s+30:m.y-g-18));n.style.transform=`translate(${M}px,${v}px)`,n.style.setProperty("--q",Math.max(24,Math.min(x-24,m.x-M))+"px"),n.classList.toggle("sous",p)}requestAnimationFrame(c)};c();let u=0,d=!1;await new Promise(h=>{_r=()=>{if(!d){d=!0;return}_r=null,we("ok"),h()},window.__auto&&setTimeout(()=>{d=!0,setTimeout(()=>_r?.(),30)},20);let f=performance.now(),m=()=>{if(n.isConnected){if(u=d?e.length:Math.min(e.length,(performance.now()-f)/24|0),o.textContent=e.slice(0,u),!d&&u%3===0&&l&&we("blip"),u>=e.length){d=!0,l&&(l.talk=0),n.classList.add("fini");return}setTimeout(m,24)}};m()}),l&&(l.talk=0,l.mood=null),n.remove()}function vr(i,e,t={}){return new Promise(n=>{let s=rt('<div class="win choix"><h3></h3><div></div></div>',Pc());s.querySelector("h3").textContent=i;let r=s.querySelector("div");e.forEach((a,o)=>{let l=rt('<button class="li"></button>',r);l.textContent=a,l.onclick=c=>{c.stopPropagation(),we("ok"),s.remove(),_t.list=null,n(o)}}),ln(r),window.__auto&&setTimeout(()=>r.children[t.auto||0]?.click(),30)})}function ln(i,e="button"){let t=0,n=()=>[...i.querySelectorAll(e)].filter(r=>!r.disabled),s=()=>n().forEach((r,a)=>r.classList.toggle("cur",a===t));s(),_t.list={d:i,mv(r){let a=n().length;a&&(t=(t+r+a)%a,s(),n()[t].scrollIntoView({block:"nearest"}),we("move"))},ok(){n()[t]?.click()}},i.addEventListener("pointerover",r=>{let a=r.target.closest(e),o=n().indexOf(a);o>=0&&r.pointerType==="mouse"&&(t=o,s())})}var Ft=(i,e=2300)=>{let t=rt(`<div class="win toast">${i}</div>`,Ze("#toasts"));setTimeout(()=>t.classList.add("out"),e),setTimeout(()=>t.remove(),e+450)},Lu=(i,e)=>{Ze(".lieu")?.remove();let t=rt(`<div class="lieu"><h2>${i}</h2><p>${e}</p></div>`,Pc());setTimeout(()=>t.remove(),4200)};async function Ht(i,e=450,t="#05030a"){let n=Ze("#fade");n.style.background=t,n.style.transition=`opacity ${window.__fast?20:e}ms`,n.style.opacity=i?1:0,await Je(e+30)}var Du=i=>{let e=Ze("#but");e.dataset.t!==i&&(e.dataset.t=i,e.textContent=i,e.classList.remove("neuf"),e.offsetWidth,e.classList.add("neuf"))},Ya=(i,e,t)=>`<i class="bar ${t}"><i style="width:${Math.max(0,Math.min(100,i/e*100))}%"></i></i>`;var pn={croissant:{n:"Croissant dor\xE9",d:"Rend 90 PV \xE0 un alli\xE9.",hp:90,px:40},cafe:{n:"Grand caf\xE9 cr\xE8me",d:"Rend 260 PV \xE0 un alli\xE9.",hp:260,px:120},macaron:{n:"Macaron \xE0 la violette",d:"Rend 35 PM \xE0 un alli\xE9.",pm:35,px:110},sels:{n:"Sels de r\xE9veil",d:"Rel\xE8ve un alli\xE9 \xE0 terre avec la moiti\xE9 de ses PV.",rev:.5,px:150},festin:{n:"Panier de M\xE8re Cadence",d:"Rend 220 PV \xE0 toute l\u2019\xE9quipe.",hp:220,all:1,px:400}},qn={perche2:{n:"Perche en fer puddl\xE9",w:"aurele",atk:9,px:420,d:"Forg\xE9e avec une poutrelle de la tour. Attaque +9."},cle2:{n:"Cl\xE9 de Montgolfier",w:"seraphine",atk:8,mag:4,px:420,d:"Attaque +8, magie +4."},allu2:{n:"Allumette des f\xE9es",w:"tison",mag:8,px:420,d:"Elle ne s\u2019\xE9teint jamais. Magie +8."},griffe2:{n:"Griffes de granit noir",w:"moufle",atk:9,mag:3,d:"Attaque +9, magie +3."},ruban:{n:"Ruban de l\u2019Aube",w:"aurele",spd:5,mag:5,d:"Vitesse +5, magie +5."}},mn={etincelle:{n:"\xC9tincelle",pm:4,el:"feu",p:1.5,mag:1,t:"one",d:"Une lueur ardente frappe un ennemi."},tourbillon:{n:"Coup de perche",pm:6,p:1.75,t:"one",d:"Attaque puissante, remplit l\u2019Embrasement.",emb:14},brasier:{n:"Grand brasier",pm:14,el:"feu",p:1.45,mag:1,t:"all",d:"Le feu de tous les r\xE9verb\xE8res de Paris.",lv:4},souffle:{n:"Souffle chaud",pm:6,heal:2.6,t:"ally",d:"L\u2019air du br\xFBleur soigne un alli\xE9."},bourrasque:{n:"Bourrasque",pm:9,el:"vent",p:1.15,mag:1,t:"all",d:"Une rafale balaie tous les ennemis."},pression:{n:"Sous pression",pm:10,buff:"hate",t:"team",d:"Toute l\u2019\xE9quipe agit plus vite.",lv:4},ascension:{n:"Grande ascension",pm:16,heal:1.9,t:"team",d:"Soigne toute l\u2019\xE9quipe.",lv:5},braise:{n:"Braise",pm:5,el:"feu",p:1.65,mag:1,t:"one",d:"La premi\xE8re le\xE7on de tout mage noir."},givre:{n:"Givre",pm:6,el:"froid",p:1.75,mag:1,t:"one",d:"Le froid des toits en janvier."},cendres:{n:"Pluie de cendres",pm:12,el:"feu",p:1.2,mag:1,t:"all",d:"Des cendres br\xFBlantes tombent sur tous les ennemis.",lv:3},etoile:{n:"\xC9toile noire",pm:20,el:"ombre",p:2.7,mag:1,t:"one",d:"Un sort interdit. Tison ferme les yeux quand il le lance.",lv:6},foudre:{n:"Foudre de goutti\xE8re",pm:7,el:"foudre",p:1.85,mag:1,t:"one",d:"L\u2019orage des toits s\u2019abat sur un ennemi."},granit:{n:"Peau de granit",pm:8,buff:"mur",t:"team",d:"R\xE9duit les d\xE9g\xE2ts subis par l\u2019\xE9quipe."},eboulis:{n:"Grand \xE9boulis",pm:15,el:"pierre",p:1.5,mag:1,t:"all",d:"Sept si\xE8cles de ma\xE7onnerie d\u2019un coup.",lv:5}},wn={aurele:{n:"Aur\xE8le",r:"Jeune marinier",b:{hp:150,pm:28,atk:15,mag:11,def:8,spd:14},g:{hp:26,pm:5,atk:2.6,mag:1.9,def:1.6,spd:.6},sk:["etincelle","tourbillon","brasier"],w:"Perche de grand-p\xE8re"},tison:{n:"Tison",r:"Petit mage noir",b:{hp:105,pm:46,atk:8,mag:17,def:5,spd:12},g:{hp:18,pm:8,atk:1.3,mag:3,def:1.2,spd:.5},sk:["braise","givre","cendres","etoile"],w:"Allumette g\xE9ante"},seraphine:{n:"S\xE9raphine",r:"A\xE9ronaute",b:{hp:130,pm:40,atk:13,mag:14,def:7,spd:16},g:{hp:22,pm:7,atk:2.2,mag:2.6,def:1.4,spd:.7},sk:["souffle","bourrasque","pression","ascension"],w:"Cl\xE9 de treize"},moufle:{n:"Moufle",r:"Gargouille de Notre-Dame",b:{hp:185,pm:34,atk:16,mag:13,def:12,spd:10},g:{hp:33,pm:5,atk:2.7,mag:2.3,def:2.1,spd:.4},sk:["foudre","granit","eboulis"],w:"Griffes de calcaire"}},Os={mouchette:{n:"Mouchette",hp:58,atk:13,mag:9,def:4,spd:13,weak:"feu",xp:16,so:14,dr:["croissant",.3],ai:[["att",4],["souffle",1]]},rat:{n:"Rat de cire",hp:84,atk:16,mag:8,def:6,spd:11,weak:"feu",xp:24,so:20,dr:["croissant",.35],ai:[["att",4],["cire",1]]},ossifer:{n:"Ossifer",hp:150,atk:22,mag:18,def:9,spd:11,weak:"pierre",xp:48,so:34,dr:["macaron",.25],ai:[["att",3],["froide",2]]},stryge:{n:"Stryge de suie",hp:950,atk:23,mag:17,def:9,spd:13,weak:"foudre",xp:320,so:260,boss:1,ai:[["att",3],["nuee",2],["serres",2]]},veilleur:{n:"Veilleur d\u2019Os",hp:1750,atk:31,mag:24,def:13,spd:11,weak:"feu",xp:640,so:400,boss:1,ai:[["att",3],["macabre",2],["massue",2]]},baron:{n:"Baron \xC9teignoir",hp:1800,atk:33,mag:30,def:14,spd:14,weak:"vent",xp:0,so:0,boss:1,ai:[["att",3],["eteindre",2],["nuit",2]]},baron2:{n:"Baron du Soleil noir",hp:2500,atk:36,mag:34,def:15,spd:15,weak:"feu",xp:0,so:0,boss:1,ai:[["att",3],["eteindre",2],["nuit",2],["eclipse",2]]}},$a={att:{n:null,p:1,t:1},souffle:{n:"Souffle \xE9teint",p:.8,mag:1,t:1,fx:"dark",pm:6},cire:{n:"Cire br\xFBlante",p:1.2,mag:1,t:1,fx:"feu"},froide:{n:"Lueur froide",p:1.25,mag:1,t:1,fx:"froid"},nuee:{n:"Nu\xE9e de suie",p:.85,mag:1,t:"all",fx:"dark"},serres:{n:"Serres du clocher",p:1.5,t:1},macabre:{n:"Danse macabre",p:.9,mag:1,t:"all",fx:"froid"},massue:{n:"Coup de r\xE9verb\xE8re",p:1.6,t:1},eteindre:{n:"\xC9touffoir",p:1.35,mag:1,t:1,fx:"dark",pm:10},nuit:{n:"Nuit blanche",p:.88,mag:1,t:"all",fx:"dark"},eclipse:{n:"Extinction totale",p:2.1,mag:1,t:"all",fx:"eclipse",charge:1}},ie={v:1,scene:"quais",f:{},lamps:{},party:{},team:[],items:{},gear:[],so:0,time:0,chests:{}},ks=i=>Math.round(45*i**1.75);function Bs(i,e=1){let t=wn[i];ie.party[i]={id:i,lv:e,xp:0,hp:0,pm:0,emb:0};let n=Fn(i);ie.party[i].hp=n.hp,ie.party[i].pm=n.pm,ie.team.includes(i)||ie.team.push(i)}function Fn(i){let e=wn[i],t=ie.party[i].lv-1,n={};for(let s in e.b)n[s]=Math.round(e.b[s]+e.g[s]*t);for(let s of ie.gear)if(qn[s].w===i)for(let r of["atk","mag","spd","def"])n[r]+=qn[s][r]||0;return n}var Ji=i=>wn[i].sk.filter(e=>(mn[e].lv||1)<=ie.party[i].lv),oi=(i,e=1)=>{ie.items[i]=(ie.items[i]||0)+e,ie.items[i]<=0&&delete ie.items[i]},cn=()=>{try{return localStorage.setItem("lueurs1",JSON.stringify(ie)),!0}catch{return!1}},ja=()=>{try{return JSON.parse(localStorage.getItem("lueurs1"))}catch{return null}},yr=i=>{for(let e in ie)delete ie[e];Object.assign(ie,structuredClone(i))},Xn=()=>ie.team.forEach(i=>{let e=Fn(i),t=ie.party[i];t.hp=e.hp,t.pm=e.pm});var Za=class{constructor(e){this.S=e,this.pos=[0,0],this.h=0,this.npcs={},this.things=[],this.exits=[],this.input={x:0,y:0},this.lock=1,this.steps=0,this.next=16,this.hero=new Wn(Tc(),{armed:!0}),this.hero.arm=!0,e.actors.add(this.hero.g),e.blob(this.hero.g),this.tag=rt('<div class="bulleA"></div>',Ze("#ui")),this.tag.hidden=!0,this.amb=null,this.z=1.3}clear(){for(let e in this.npcs)this.S.actors.remove(this.npcs[e].g);this.npcs={},this.things=[],this.exits=[],this.S.props.clear(),this.near=null,this.upd=[],this.amb=null}npc(e,t,n,s,r={}){let a=new Wn(ji[t](),{armed:r.armed});return a.x=n,a.y=s,a.zz=this.height(n,s,r.z??0),a.g.position.copy(ut(n,s,r.z??a.zz)),a.g.rotation.y=r.ry??0,a.ry0=r.ry??0,a.solid=r.solid??.38,a.st=r.st||"idle",r.scale&&a.g.scale.setScalar(r.scale),this.S.actors.add(a.g),r.noblob||this.S.blob(a.g,t==="chat"?.28:.42),this.npcs[e]=a,r.talk&&this.things.push({a,r:1.5,label:r.label||"Parler",fn:r.talk}),a}del(e){let t=this.npcs[e];t&&(this.S.actors.remove(t.g),this.things=this.things.filter(n=>n.a!==t),delete this.npcs[e])}thing(e,t,n,s,r,a){let o={x:e,y:t,r:n*1.15,label:s,fn:r,when:a};return this.things.push(o),o}polys(e,t){return this.S.m.walk.filter(n=>{let s=0;for(let r=0;r<n.length;r++){let a=n[r],o=n[(r+1)%n.length],l=(o[0]-a[0])*(t-a[1])-(o[1]-a[1])*(e-a[0]);if(!(Math.abs(l)<1e-6)){if(s&&Math.sign(l)!==s)return!1;s=Math.sign(l)}}return!0})}height(e,t,n=this.h){let s=null;for(let r of this.polys(e,t)){let[a,o,l]=r,c=[o[0]-a[0],o[1]-a[1],o[2]-a[2]],u=[l[0]-a[0],l[1]-a[1],l[2]-a[2]],d=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],h=a[2]-(d[0]*(e-a[0])+d[1]*(t-a[1]))/d[2];(s===null||Math.abs(h-n)<Math.abs(s-n))&&(s=h)}return s??0}place(e,t,n,s){this.pos=[e,t],this.h=n??this.height(e,t,0),this.hero.g.position.copy(ut(e,t,this.h)),s!=null&&(this.hero.g.rotation.y=s),this.follow(!0)}follow(e){let t=this.hero.g.position.clone();t.y+=1,this.S.focus.copy(this.hero.g.position),this.S.look(t,innerWidth/innerHeight<.8?1.04:this.z,e)}can(e,t){if(!this.polys(e,t).length)return!1;let s=this.height(e,t);return Math.abs(s-this.h)<.5}blocks(){let e=this.S.m.block.map(t=>[t[0],t[1],t[2]+.16]);for(let t in this.npcs){let n=this.npcs[t];n.solid&&Math.abs(n.zz-this.h)<1&&e.push([n.x,n.y,n.solid+.18])}return e}step(e){let t=this.input,n=Math.min(1,Math.hypot(t.x,t.y)),s=this.hero;if(this.lock||n<.15){(!this.lock||s.st==="run")&&(s.st==="walk"||s.st==="run")&&s.set("idle"),this.mv=!1;return}let r=n>.6?3.9:1.9,a=Math.atan2(t.x,-t.y),o=this.pos[0]+t.x/n*r*e,l=this.pos[1]+t.y/n*r*e,c=(m,x)=>this.can(m,x);for(let[m,x,g]of this.blocks()){let p=o-m,M=l-x,v=Math.hypot(p,M);v<g&&v>1e-4&&(o=m+p/v*g,l=x+M/v*g)}c(o,l)||(c(o,this.pos[1])?l=this.pos[1]:c(this.pos[0],l)?o=this.pos[0]:(o=this.pos[0],l=this.pos[1]));let u=Math.hypot(o-this.pos[0],l-this.pos[1]);this.pos=[o,l],this.h=this.height(o,l),s.g.position.copy(ut(o,l,this.h));let d=Math.atan2(t.x,-t.y),h=s.g.rotation,f=d-h.y;f=Math.atan2(Math.sin(f),Math.cos(f)),h.y+=f*(1-Math.exp(-e*14)),s.set(n>.6?"run":"walk"),this.mv=u>.001,this.steps+=u,this.foot=(this.foot||0)+u,this.foot>(n>.6?1.15:.7)&&(this.foot=0,we("pas"));for(let m of this.exits)Math.hypot(o-m.x,l-m.y)<m.r?m.in||(m.in=!0,this.trigger(m.fn)):m.in=!1;if(this.enc&&this.steps>this.next){this.steps=0,this.next=17+Math.random()*16;let m=this.enc();m&&this.trigger(m)}}trigger(e){if(!this.lock)return this.lock++,this.hero.set("idle"),this.input.x=this.input.y=0,this.tag.hidden=!0,Promise.resolve(e()).catch(t=>console.error("ERR scene",t)).finally(()=>{this.lock--})}act(){if(!this.lock&&this.near){let e=this.near;return we("ok"),this.trigger(async()=>{if(e.a){this.face(this.hero,e.a);let t=e.a.g.rotation.y;e.a.rig.kind!=="cat"&&this.face(e.a,this.hero),await e.fn(e.a),e.a.g.rotation.y=e.a.ry0??t}else{let t=e.x-this.pos[0],n=e.y-this.pos[1];Math.hypot(t,n)>.1&&(this.hero.g.rotation.y=Math.atan2(t,-n)),await e.fn()}}),!0}return!1}face(e,t){let n=e.g.position,s=t.g?t.g.position:t;e.g.rotation.y=Math.atan2(s.x-n.x,s.z-n.z)}async walk(e,t,n,s="walk",r=2.1){let a=e===this.hero,o=e.g.position,l=o.clone(),c=this.height(t,n,o.y),u=ut(t,n,c),d=l.distanceTo(u)/(s==="run"?3.8:r)*(window.__fast?100:1e3),h=performance.now();this.face(e,u),e.set(s),await new Promise(f=>{let m=()=>{let x=Math.min(1,(performance.now()-h)/d);o.lerpVectors(l,u,x),a&&(this.pos=[o.x,-o.z],this.h=o.y,this.follow()),x<1?requestAnimationFrame(m):f()};m()}),e.set("idle"),a?(this.pos=[t,n],this.h=c):(e.x=t,e.y=n,e.zz=c)}update(e){this.step(e),(!this.lock||this.camF)&&this.follow(),this.hero.update(e);let t=this.S.fx,n=this.v||=new I;this.hero.armed&&Math.random()<e*30&&(this.hero.rig.flame.getWorldPosition(n),t.flame(n.x,n.y,n.z,.3));for(let a in this.npcs){let o=this.npcs[a];o.update(e),o.rig.smoke&&Math.random()<e*7&&(o.rig.smoke.getWorldPosition(n),t.smoke(n.x,n.y,n.z,.32,[.2,.17,.24],.4)),o.rig.kind==="cat"&&Math.random()<e*34&&(o.rig.flame.getWorldPosition(n),t.flame(n.x,n.y,n.z,.42,[.45,.75,1]))}this.upd?.forEach(a=>a(e)),this.amb?.(e);let s=null,r=9;if(!this.lock)for(let a of this.things){if(a.when&&!a.when())continue;let o=a.a?a.a.x:a.x,l=a.a?a.a.y:a.y,c=Math.hypot(o-this.pos[0],l-this.pos[1]);c<a.r&&c<r&&(!a.a||Math.abs(a.a.zz-this.h)<1)&&(r=c,s=a)}if(this.near=s,this.tag.hidden=!s,s){let a=this.hero.g.position.clone();a.y+=2.02;let o=this.S.screen(a);this.tag.style.transform=`translate(${o.x}px,${o.y}px)`,this.tag.textContent!==s.label&&(this.tag.textContent=s.label),Ze("#bA").textContent=s.label.length<11?s.label:"Agir"}Ze("#bA").classList.toggle("actif",!!s)}};var yt=Math.random,vt=(i,e)=>i+yt()*(e-i),Ic=i=>i[yt()*i.length|0],Ja=class{constructor(e){this.S=e}async run({foes:e,plate:t,boss:n=!1,flee:s=!0,onBaron:r=null}){if(window.__nofight)return"win";let a=this.S,o={name:a.name,lamps:[...a.lampT],view:{...a.want},ease:a.ease};this.boss=n,this.flee=s&&!n,this.over=null,this.q=[],this.sel=null,this.busy=!1,this.t=0,this.units=[],this.root=null,this.onBaron=r,Ze("#hud").hidden=!0,we("swirl");let l=a.load(t);window.__fast?await l:await a.swirl(l),await Ht(!0,1);let c=[a.actors.visible,a.props.visible];a.actors.visible=a.props.visible=!1;let u=innerWidth/innerHeight<.8;a.inset=u?Math.min(310,innerHeight*.36):0,a.resize(),await a.plate(t),a.lamps(o.lamps,!0),this.G3=new Dt,a.S.add(this.G3);let d=a.m.cam,h=d.look[0]-d.pos[0],f=d.look[1]-d.pos[1],m=Math.hypot(h,f),x=[h/m,f/m],g=[x[1],-x[0]],p=innerWidth/(innerHeight-a.inset),M=Math.min(1.15,Math.max(.46,p*.68));u&&(M=.56);let v=u?.5:Math.max(0,Math.min(1.9,(1e3-innerHeight)/130));this.gp=(y,P)=>(y+=v,ut(d.pos[0]+x[0]*y+g[0]*P*M,d.pos[1]+x[1]*y+g[1]*P*M,0));let _=ie.team,N=_.length;_.forEach((y,P)=>{let W=ie.party[y],z=new Wn(ji[y](),{armed:!0}),q=this.gp(10.7+[0,1.2,.1,1.35][P],N===1?2.2:[.55,1.75,2.85,3.95][P]+(N===2?.8:N===3?.4:0)+(t==="b_galerie"?.75:0));this.add(z,q,{side:0,id:y,n:wn[y].n,p:W,s:Fn(y),lv:W.lv,atb:vt(25,60)})});let T=e.length;e.forEach((y,P)=>{let W=Os[y],z=new Wn(ji[y==="baron2"?"baron":y](),{armed:!0}),q=n?this.gp(t==="b_galerie"?11.7:13.6,-1.75/Math.max(.7,M)*.9):this.gp(12.8+P%2*1.5,-1.75-(T>1?(P-(T-1)/2)*1.75:0));this.add(z,q,{side:1,id:y,n:W.n+(e.filter(ne=>ne===y).length>1?" "+"ABC"[e.slice(0,P).filter(ne=>ne===y).length]:""),s:{...W},f:W,hp:W.hp,lv:1,atb:vt(0,30)})});let C=t==="b_tour"&&this.game?.soleil,D=C&&[C.position.clone(),C.parent,C.s];C&&(this.G3.add(C),C.position.copy(ut(d.pos[0]+x[0]*30-g[0]*3.2,d.pos[1]+x[1]*30-g[1]*3.2,10.2)),C.s=1.9),this.sun=C,this.units.forEach(y=>this.face(y)),a.focus=this.gp(11.6,0),this.home(!0),a.view.z=1.7,a.view.x+=180,a.ease=1.8,this.ui(),this.tick=y=>this.update(y),await Ht(!1,350),await Je(650),a.ease=4,this.units.filter(y=>!y.side).forEach(y=>y.a.set("ready")),this.live=!0;let S=await new Promise(y=>{this.end=y});this.live=!1,this.closeMenu(),S==="win"?await this.victory():S==="flee"?(Ft("Vous prenez la fuite !"),await Je(500)):S==="lose"&&await Je(1200),await Ht(!0,400),this.root.remove(),this.tick=null,C&&(D[1]?.add(C),C.position.copy(D[0]),C.s=D[2],this.sun=null),a.S.remove(this.G3),a.fx.clear(),this.units=[];for(let y of _){let P=ie.party[y];S!=="lose"&&P.hp<=0&&(P.hp=1)}return a.inset=0,a.resize(),S!=="lose"&&(await a.plate(o.name),a.lamps(o.lamps,!0),a.want=o.view,a.view={...o.view},a.ease=o.ease),[a.actors.visible,a.props.visible]=c,Ze("#hud").hidden=!1,S!=="lose"&&await Ht(!1,350),S}add(e,t,n){let s={a:e,home:t.clone(),st:{},...n};return e.g.position.copy(t),(s.id==="mouchette"||s.id==="rat")&&e.g.scale.setScalar(1.12),this.G3.add(e.g),this.S.blob(e.g,s.f?.boss?1.1:s.side?.5:.42),this.units.push(s),s}get heroes(){return this.units.filter(e=>!e.side)}get foes(){return this.units.filter(e=>e.side)}hp(e){return e.side?e.hp:e.p.hp}alive(e){return this.units.filter(t=>t.side===e&&this.hp(t)>0)}face(e,t){let n=t||this.gp(e.side?10.4:13,e.side?1.4:-1.2);e.a.g.rotation.y=Math.atan2(n.x-e.a.g.position.x,n.z-e.a.g.position.z),e.side&&!t&&(e.a.g.rotation.y+=.12)}home(e){let t=this.gp(12,.35);t.y=1.15,this.S.look(t,innerWidth/innerHeight<.8?1.16:1.06,e)}cam(e,t=1.35){let n=(e.a||e).position?e.position.clone():e.a.g.position.clone();n.lerp(this.gp(12,.2),.35),n.y=1.1,this.S.look(n,t)}ui(){this.root=rt('<div id="combat"><div class="win act"></div><div class="win eq"></div><div class="annonce"></div></div>',Ze("#ui")),this.act=this.root.querySelector(".act"),this.act.hidden=!0,this.eq=this.root.querySelector(".eq"),this.heroes.forEach(e=>{e.el=rt(`<div class="h"><b>${e.n}</b><span class="pv"></span><span class="pm"></span><i class="bar atb"><i></i></i><i class="bar emb"><i></i></i></div>`,this.eq)}),this.cur=rt('<div class="viseur"></div>',this.root),this.cur.hidden=!0,this.root.style.setProperty("--eqh",this.eq.offsetHeight+"px")}draw(){for(let t of this.heroes){let n=t.el,s=`${t.p.hp}/${t.p.pm}`;t.k!==s&&(t.k=s,n.children[1].innerHTML=`${t.p.hp}<small>/${t.s.hp}</small>`,n.children[2].innerHTML=`${t.p.pm}<small> PM</small>`,n.classList.toggle("mal",t.p.hp<t.s.hp*.28),n.classList.toggle("ko",t.p.hp<=0)),n.children[3].firstChild.style.transform=`scaleX(${t.atb/100})`,n.children[3].classList.toggle("plein",t.atb>=100),n.children[4].firstChild.style.transform=`scaleX(${t.st.emb?t.st.emb/4:t.p.emb/100})`,n.children[4].classList.toggle("feu",!!t.st.emb),n.classList.toggle("tour",this.sel===t)}let e=this.point||(this.sel&&!this.point?this.sel:null);if(this.cur.hidden=!e,e){let t=e.a.g.position.clone();t.y+=e.a.rig.h*e.a.g.scale.y+(e.a.rig.kind==="bird"?.9:.28);let n=this.S.screen(t);this.cur.style.transform=`translate(${n.x}px,${Math.max(40,n.y)}px)`}}update(e){this.t+=e,this.sun&&this.game.sunUp(e);let t=this.S.fx;for(let r of this.units){r.a.update(e);let a=r.a.g.position,o=r.a.rig.flame;o&&r.a.armed&&yt()<e*40&&!r.gone&&(o.getWorldPosition(this.v||=new I),t.flame(this.v.x,this.v.y,this.v.z,.34)),r.a.rig.smoke&&!r.gone&&yt()<e*8&&(r.a.rig.smoke.getWorldPosition(this.v||=new I),t.smoke(this.v.x,this.v.y,this.v.z,.34,[.2,.17,.24],.4));let l=r.a.rig.flameC;if(l&&!r.gone&&yt()<e*26&&(l.getWorldPosition(this.v||=new I),t.flame(this.v.x,this.v.y,this.v.z,r.f?.boss?1.1:.5,[.2,1,.8])),r.st.emb&&this.hp(r)>0){for(let u=0;u<2;u++)if(yt()<e*45){let d=yt()*6.28;t.emit({x:a.x+Math.cos(d)*.42,y:a.y+yt()*.4,z:a.z+Math.sin(d)*.42,vy:1.6+yt(),l:.6,s:.22,s1:.02,c:yt()<.5?[1,.55,.12]:[1,.85,.4],a:.8})}let c=.07+.05*Math.sin(this.t*8);r.a.rig.flash(c,c*.55,c*.1)}if(r.side&&r.f.boss&&r.id!=="veilleur"&&yt()<e*18&&this.hp(r)>0&&t.smoke(a.x+vt(-.7,.7),a.y+vt(.1,1.2),a.z+vt(-.4,.2),1.1,r.id==="baron2"?[.22,.02,.13]:[.05,.03,.08],.45),r.st.charge&&yt()<e*60){let c=yt()*6.28,u=yt()*3;t.emit({x:a.x+Math.cos(c)*2.6,y:a.y+u,z:a.z+Math.sin(c)*1.6,vx:-Math.cos(c)*3.2,vy:(1.7-u)*1.2,vz:-Math.sin(c)*2,l:.75,s:.3,s1:.05,c:[1,.5,.9]})}}if(!this.live){this.draw();return}let n=!!this.sel,s=this.busy||this.sub?0:n?.3:1;if(s)for(let r of this.units){if(this.hp(r)<=0){r.atb=0;continue}r.atb<100&&!r.cmd&&(r.atb=Math.min(100,r.atb+e*s*(15+r.s.spd*1.55)*(r.st.hate?1.55:1)*(r.f?.boss?.92:1)*(window.__fast?6:1)),r.atb>=100&&r.side&&this.think(r))}if(!this.sel&&!this.busy){let r=this.heroes.find(a=>a.atb>=100&&!a.cmd&&a.p.hp>0);r&&this.command(r)}if(!this.busy&&this.q.length){let r=this.q.shift();this.hp(r.u)>0?(this.busy=!0,this.exec(r).catch(a=>console.error("ERR combat",a)).then(()=>{this.busy=!1,r.u.atb=0,r.u.cmd=null,this.tickSt(r.u),this.check()})):r.u.cmd=null}this.draw()}check(){if(!this.over){if(this.alive(1).length)this.alive(0).length||(this.over="lose");else{let e=this.foes[0];if(e.id==="baron"&&!e.went){e.went=1,this.phase2(e);return}this.over="win"}if(this.over){this.closeMenu(),this.live=!1;let e=this.over;setTimeout(()=>this.end(e),500)}}}tickSt(e){for(let t of["hate","mur","emb"])e.st[t]&&--e.st[t]<=0&&(delete e.st[t],t==="emb"&&e.a.rig.flash(0,0,0));!e.side&&this.hp(e)>0&&e.a.st!=="guard"&&e.a.set(e.p.hp<e.s.hp*.28?"weak":"ready")}async phase2(e){this.busy=!0,this.live=!1,this.closeMenu(),await Je(500),await this.onBaron?.(e.a),Object.assign(e,{id:"baron2",n:Os.baron2.n,f:Os.baron2,s:{...Os.baron2},hp:Os.baron2.hp,atb:20,gone:!1}),e.a.set("idle"),this.S.shake=14,we("dark"),this.S.fx.burst(60,()=>({x:e.a.g.position.x,y:1.5,z:e.a.g.position.z,vx:vt(-5,5),vy:vt(-2,5),vz:vt(-3,3),d:1,l:1,s:.8,s1:.1,c:[1,.2,.7]})),e.a.g.scale.setScalar(1.16),this.S.tint(1.12,.82,.98);for(let t of this.heroes)t.p.hp=Math.min(t.s.hp,Math.max(t.p.hp,0)+Math.round(t.s.hp*.45)),t.p.pm=Math.min(t.s.pm,t.p.pm+30),t.atb=40,t.cmd=null,t.a.set("ready");this.say("Les trois Flammes veillent sur l\u2019\xE9quipe"),we("heal"),await Je(1300),this.say("Baron du Soleil noir"),await Je(700),this.busy=!1,this.live=!0}say(e){let t=this.root.querySelector(".annonce");t.innerHTML=`<span class="win">${e}</span>`,clearTimeout(this.sT),this.sT=setTimeout(()=>{t.innerHTML=""},1700)}command(e){if(this.sel=e,this.sub=!1,this.point=null,we("move"),window.__auto){this.bot(e);return}let t=this.act;t.hidden=!1,t.innerHTML=`<h3>${e.n}</h3>`;let n=(r,a,o="")=>{let l=rt(`<button class="li">${r}</button>`,t);l.onclick=c=>{c.stopPropagation(),we("ok"),a()},o&&(l.disabled=!0)};n("Attaquer",()=>this.target(e,1,r=>this.go(e,{k:"att",t:r}))),n("Pouvoirs",()=>this.list(e,Ji(e.id).map(r=>({t:mn[r].n,r:mn[r].pm+" PM",d:mn[r].d,off:mn[r].pm>e.p.pm,f:()=>{let a=mn[r];a.t==="one"?this.target(e,1,o=>this.go(e,{k:"sk",s:r,t:o})):a.t==="ally"?this.target(e,0,o=>this.go(e,{k:"sk",s:r,t:o})):this.go(e,{k:"sk",s:r})}}))));let s=Object.keys(ie.items);n("Objets",()=>this.list(e,s.map(r=>({t:pn[r].n,r:"\xD7"+ie.items[r],d:pn[r].d,f:()=>pn[r].all?this.go(e,{k:"it",i:r}):this.target(e,0,a=>this.go(e,{k:"it",i:r,t:a}),!!pn[r].rev)}))),s.length?"":1),n("Se d\xE9fendre",()=>this.go(e,{k:"def"})),this.flee&&n("Fuir",()=>this.go(e,{k:"fuir"})),ln(t)}list(e,t){this.sub=!0;let n=this.act;n.innerHTML='<div class="desc"></div>';let s=n.querySelector(".desc");t.forEach(r=>{let a=rt(`<button class="li"><span>${r.t}</span><em>${r.r}</em></button>`,n);a.disabled=r.off,a.onpointerenter=()=>{s.textContent=r.d},a.onclick=o=>{o.stopPropagation(),we("ok"),r.f()}}),s.textContent=t[0]?.d||"",this.back(e),ln(n)}back(e){let t=rt('<button class="li ret">Retour</button>',this.act);t.onclick=n=>{n.stopPropagation(),we("no"),this.command(e)}}target(e,t,n,s){this.sub=!0;let r=this.act,a=t?this.alive(1):this.heroes.filter(c=>s?c.p.hp<=0:c.p.hp>0);r.innerHTML=`<h3>${t?"Quelle cible ?":"Pour qui ?"}</h3>`;let o=c=>{this.pickT=null,this.point=null,n(c)};a.forEach(c=>{let u=rt(`<button class="li"><span>${c.n}</span>${t?"":`<em>${c.p.hp}/${c.s.hp}</em>`}</button>`,r);u.onpointerenter=()=>{this.point=c},u.onclick=d=>{d.stopPropagation(),o(c)}}),a.length||rt('<p class="desc">Personne n\u2019en a besoin.</p>',r),this.point=a[0],this.pickT={L:a,ok:o},this.back(e),ln(r);let l=_t.list.mv;_t.list.mv=c=>{l(c);let u=[...r.querySelectorAll("button")].findIndex(d=>d.classList.contains("cur"));a[u]&&(this.point=a[u])}}tap(e,t){if(!this.pickT)return;let n=null,s=90;for(let r of this.pickT.L){let a=r.a.g.position.clone();a.y+=r.a.rig.h*.5;let o=this.S.screen(a),l=Math.hypot(o.x-e,o.y-t)/(r.f?.boss?2:1);l<s&&(s=l,n=r)}n&&(we("ok"),this.pickT.ok(n))}closeMenu(){this.sel=null,this.sub=!1,this.point=null,this.pickT=null,this.act&&(this.act.hidden=!0),_t.list=null}go(e,t){if(e.cmd=t,this.closeMenu(),t.k==="def"){e.st.def=1,e.a.set("guard"),e.atb=0,e.cmd=null,e.p.pm=Math.min(e.s.pm,e.p.pm+3);return}this.q.push({u:e,...t})}bot(e){let t=this.alive(0),n=this.alive(1),s=t.find(l=>l.p.hp<l.s.hp*.45),r=this.heroes.find(l=>l.p.hp<=0),a=l=>Ji(e.id).includes(l)&&e.p.pm>=mn[l].pm,o;n.some(l=>l.st.charge)?o={k:"def"}:r&&ie.items.sels?o={k:"it",i:"sels",t:r}:s&&a("souffle")?o={k:"sk",s:"souffle",t:s}:s&&ie.items.cafe?o={k:"it",i:"cafe",t:s}:s&&ie.items.croissant?o={k:"it",i:"croissant",t:s}:e.id==="moufle"&&a("foudre")&&this.boss?o={k:"sk",s:"foudre",t:n[0]}:e.id==="tison"&&n.length>1&&a("cendres")?o={k:"sk",s:"cendres"}:e.id==="tison"&&a("braise")&&n[0].s.weak==="feu"?o={k:"sk",s:"braise",t:n[0]}:e.id==="tison"&&a("givre")?o={k:"sk",s:"givre",t:n[0]}:s&&ie.items.festin?o={k:"it",i:"festin"}:e.id==="aurele"&&a("etincelle")&&n[0].s.weak==="feu"?o={k:"sk",s:"etincelle",t:n[0]}:o={k:"att",t:n[0]},window.__log?.(`${e.n} ${o.s||o.i||o.k}`),this.sel=e,setTimeout(()=>this.live&&this.go(e,o),10)}think(e){let t=this.alive(0);if(!t.length)return;if(e.st.charge){e.cmd={k:"e",e:"eclipse"},delete e.st.charge,this.q.push({u:e,...e.cmd});return}let n=e.f.ai,s=n.reduce((o,l)=>o+l[1],0),r=yt()*s,a="att";for(let[o,l]of n)if(r-=l,r<0){a=o;break}a==="eclipse"&&e.lastE==="eclipse"&&(a="att"),e.lastE=a,e.cmd={k:"e",e:a==="eclipse"?"charge":a,t:Ic(t)},this.q.push({u:e,...e.cmd})}async move(e,t,n,s="run"){let r=e.a.g.position,a=r.clone(),o=performance.now(),l=window.__fast?40:n;s&&e.a.set(s),this.face(e,t),await new Promise(c=>{let u=()=>{let d=Math.min(1,(performance.now()-o)/l);r.lerpVectors(a,t,d*d*(3-2*d)),d<1?requestAnimationFrame(u):c()};u()})}play(e,t,n){return e.a.play(t,window.__fast?n/8:n)}hurt(e,t,n={}){t=Math.max(1,Math.round(t)),e.side?e.hp=Math.max(0,e.hp-t):(e.p.hp=Math.max(0,e.p.hp-t),e.st.emb||(e.p.emb=Math.min(100,e.p.emb+t/e.s.hp*105))),this.num(e,t,n.crit?"crit":n.weak?"fort":""),e.a.rig.flash(.22,.1,.07),setTimeout(()=>e.a.rig.flash(0,0,0),110);let s=e.a.g.position;if(this.hp(e)<=0)if(e.side)if(e.id==="baron"||e.id==="baron2")e.gone=!0,e.a.set("weak");else{we("die"),e.gone=!0,e.a.play("ko",.8);let r=performance.now(),a=e.f.boss?2200:800,o=()=>{let l=(performance.now()-r)/a;e.a.rig.dissolve=Math.min(1,l),yt()<.7&&this.S.fx.smoke(s.x+vt(-.4,.4),s.y+vt(.1,e.a.rig.h*.7),s.z,e.f.boss?1.6:.9),yt()<.6&&this.S.fx.emit({x:s.x+vt(-.4,.4),y:s.y+vt(.1,e.a.rig.h*.7),z:s.z,vy:1.4,l:1,s:.2,s1:.05,c:[1,.75,.3]}),l<1?requestAnimationFrame(o):e.a.g.visible=!1};o()}else e.a.play("ko",.8),we("die"),delete e.st.emb,e.a.rig.flash(0,0,0),e.atb=0;else e.a.st==="guard"||this.play(e,"hit",.42).then(()=>{this.hp(e)>0&&e.a.st==="hit"&&e.a.set(e.side?"idle":e.p.hp<e.s.hp*.28?"weak":"ready")});!e.side&&e.p.emb>=100&&!e.st.emb&&e.p.hp>0&&(e.p.emb=0,e.st.emb=4,we("trans"),this.say(`${e.n} s\u2019embrase !`),this.S.fx.circle(s.x,s.y,s.z,[1,.6,.15],1.3,1.2),this.S.fx.burst(40,()=>({x:s.x,y:s.y+.8,z:s.z,vx:vt(-3,3),vy:vt(0,5),vz:vt(-3,3),d:2,l:.9,s:.35,s1:.03,c:[1,.6,.15]})))}num(e,t,n=""){let s=e.a.g.position.clone();s.y+=e.a.rig.h*e.a.g.scale.y*.62;let r=this.S.screen(s),a=rt(`<div class="num ${n}" style="left:${r.x+vt(-14,14)}px;top:${r.y}px">${String(t).split("").map((o,l)=>`<i style="animation-delay:${l*35}ms">${o}</i>`).join("")}</div>`,this.root);n==="fort"&&rt("<small>Faiblesse</small>",a),setTimeout(()=>a.remove(),1100)}dmg(e,t,n,s,r){let a=s?e.s.mag*1.12:e.s.atk,o=!s&&yt()<.09,l=(a*2.35+(e.side?0:e.lv*1.6))*n*vt(.92,1.08)-t.s.def*(s?.8:1.35),c=r&&t.s.weak===r;return c&&(l*=1.6),o&&(l*=1.7),e.st.emb&&(l*=1.5),t.st.mur&&(l*=.62),t.a.st==="guard"&&(l*=.42),[Math.max(2,l),{crit:o,weak:c}]}async exec(e){let{u:t}=e,n=this.S,s=n.fx,r=f=>f.a.g.position;t.st.def=0,t.side||t.a.set("ready");let a=f=>f&&this.hp(f)>0?f:Ic(this.alive(t.side?0:1));if(e.k==="fuir"){if(this.say("Tentative de fuite\u2026"),this.heroes.forEach(f=>{f.p.hp>0&&(f.a.g.rotation.y+=Math.PI,f.a.set("run"))}),await Je(900),yt()<.75){this.over="flee",this.live=!1,setTimeout(()=>this.end("flee"),50);return}this.heroes.forEach(f=>{f.p.hp>0&&(this.face(f),f.a.set("ready"))}),this.say("Impossible de fuir !");return}if(e.k==="e"&&e.e==="charge"){this.say("Le Baron aspire toute la lumi\xE8re\u2026"),t.st.charge=1,n.darkT=.42,we("dark"),await this.play(t,"cast",1.5),t.a.set("idle");return}if(e.k==="att"||e.k==="e"&&!$a[e.e].fx||e.k==="sk"&&e.s==="tourbillon"){let f=a(e.t);if(!f)return;let m=e.k==="e"?$a[e.e]:e.s?mn[e.s]:{p:1};e.s&&(t.p.pm-=m.pm),m.n&&this.say(m.n),this.cam(f,1.28);let x=r(f).clone().sub(t.home).normalize(),g=.75+(f.f?.boss?.65:.15)+(t.f?.boss?.75:.1),p=r(f).clone().addScaledVector(x,-g);await this.move(t,p,t.f?.boss?560:380),this.face(t,r(f));let M=e.s==="tourbillon"||t.st.emb&&!t.side?2:1;for(let v=0;v<M&&!(this.hp(f)<=0);v++){let _=this.play(t,"attack",t.f?.boss?.85:.58);we("swing"),await Je(t.f?.boss?380:250);let[N,T]=this.dmg(t,f,m.p*(e.s?.62:1),0,null),C=r(f),D=C.y+f.a.rig.h*.5;s.slash(C.x,D,C.z,v?2.4:.4,t.side?[1,.4,.5]:t.id==="moufle"?[.6,.85,1]:[1,.85,.5],n.cam),s.impact(C.x,D,C.z,T.crit||m.p>1.4),we(T.crit?"crit":"hit"),n.shake=T.crit||m.p>1.4?16:7,this.hurt(f,N,T),await _}e.s==="tourbillon"&&(t.p.emb=Math.min(100,t.p.emb+14)),await this.move(t,t.home,360),this.face(t),t.a.set(t.side?"idle":"ready"),this.home();return}if(e.k==="it"){let f=pn[e.i];oi(e.i,-1),this.say(f.n),this.play(t,"cast",.9).then(()=>this.hp(t)>0&&t.a.set("ready")),await Je(420);for(let m of f.all?this.alive(0):[e.t])this.cure(m,f);we("heal"),await Je(750);return}let o=e.k==="e"?$a[e.e]:mn[e.s],l={feu:[1,.45,.1],vent:[.5,1,.75],foudre:[.6,.8,1],pierre:[.9,.7,.45],dark:[.75,.2,.7],froid:[.25,1,.85],ombre:[.6,.25,1],eclipse:[1,.3,.75]}[o.el||o.fx]||[.6,1,.6];t.side||(t.p.pm-=o.pm),this.say(o.n),this.cam(t,1.3);let c=r(t);if(s.circle(c.x,c.y,c.z,l,t.f?.boss?2:1.15,1.2),this.play(t,"cast",1.15).then(()=>this.hp(t)>0&&t.a.set(t.side?"idle":"ready")),s.burst(22,f=>{let m=f*.6;return{t:-f*.018,x:c.x+Math.cos(m)*.7,y:c.y+.1,z:c.z+Math.sin(m)*.7,vy:2.2,l:.7,s:.2,s1:.02,c:l}}),we("buff"),await Je(620),o.heal||o.buff){this.home();let f=o.t==="ally"?[e.t]:this.alive(0);for(let m of f)if(o.heal)this.cure(m,{hp:t.s.mag*o.heal*(t.st.emb?1.4:1)*vt(.95,1.05)+18});else{m.st[o.buff]=4;let x=r(m);if(s.circle(x.x,x.y,x.z,o.buff==="mur"?[.8,.7,.5]:[.5,.8,1],1,1),o.buff==="mur")for(let g=0;g<6;g++){let p=g*1.047,M=new je(new or(.14),new bn({color:"#8d97a6",roughness:.9}));s.mesh3(M,1,(v,_)=>{v.position.set(x.x+Math.cos(p+_*4)*.75,x.y+.3+_*1.1,x.z+Math.sin(p+_*4)*.75),v.rotation.set(_*5,_*4,0),v.scale.setScalar(Math.sin(_*3.14))})}}we(o.heal?"heal":"buff"),await Je(800);return}let d=o.t==="all"?this.alive(t.side?0:1):[a(e.t)].filter(Boolean);if(!d.length)return;o.t==="all"?this.home():this.cam(d[0],1.32),await Je(140);let h=o.el||o.fx;h==="eclipse"&&(n.darkT=.12,we("dark"),await Je(700),n.darkT=1,n.shake=34,we("crit"),await this.flashScreen("#ffd9f2"));for(let f of d){let m=r(f),x=f.a.rig.h*f.a.g.scale.y;this.spell(h,m,x)}await Je(h==="foudre"?120:h==="eclipse"?60:480),n.shake=o.t==="all"?16:10;for(let f of d){let[m,x]=this.dmg(t,f,o.p,o.mag,o.el);this.hurt(f,m,x),o.pm&&t.side&&!f.side&&(f.p.pm=Math.max(0,f.p.pm-o.pm))}we("hit"),await Je(650),this.home(),await Je(150)}async flashScreen(e){let t=rt(`<div style="position:fixed;inset:0;background:${e};z-index:30;pointer-events:none;transition:opacity .6s"></div>`,document.body);await Je(60),t.style.opacity=0,setTimeout(()=>t.remove(),700)}cure(e,t){let n=e.a.g.position,s=this.S.fx;if(t.rev){if(e.p.hp>0)return;e.p.hp=Math.round(e.s.hp*t.rev),e.a.set("ready"),e.atb=0,this.num(e,e.p.hp,"soin")}if(!(e.p.hp<=0)){if(t.hp){let r=Math.round(Math.min(t.hp,e.s.hp-e.p.hp));e.p.hp+=r,this.num(e,r,"soin")}if(t.pm){let r=Math.min(t.pm,e.s.pm-e.p.pm);e.p.pm+=r,this.num(e,r,"pmn")}e.a.st==="weak"&&e.p.hp>e.s.hp*.28&&e.a.set("ready"),s.burst(30,r=>{let a=r*.9;return{t:-r*.02,x:n.x+Math.cos(a)*.5,y:n.y+.05,z:n.z+Math.sin(a)*.5,vy:1.7,l:.9,s:.24,s1:.04,k:r%3?0:2,c:t.pm?[.4,.6,1]:[.45,1,.55]}})}}spell(e,t,n){let s=this.S.fx,r=t.x,a=t.y,o=t.z;if(e==="feu")we("fire"),s.burst(110,l=>{let c=l*.35,u=.75*(1-l/150);return{t:-l*.006,x:r+Math.cos(c)*u,y:a+l%20*.015,z:o+Math.sin(c)*u,vx:-Math.cos(c)*.5,vy:2+yt()*2.6,vz:-Math.sin(c)*.5,l:.5+yt()*.35,s:.62,s1:.06,c:yt()<.3?[1,.8,.3]:[1,.34,.05],a:.6}}),s.emit({x:r,y:a+n*.5,z:o,t:-.3,s:4,s1:1.5,l:.5,c:[1,.4,.1],a:.7});else if(e==="foudre")we("bolt"),s.bolt(r,a,o),setTimeout(()=>s.bolt(r+.2,a,o),160),this.flashScreen("rgba(190,215,255,.55)");else if(e==="vent")we("wind"),s.burst(120,l=>{let c=l*.42,u=.25+l%40/40*.95;return{t:-l*.006,x:r+Math.cos(c)*u,y:a+l%40/40*2,z:o+Math.sin(c)*u,vx:-Math.sin(c)*4.5,vz:Math.cos(c)*4.5,vy:1.2,d:1,l:.45,s:.3,s1:.05,c:l%4?[.5,1,.8]:[1,1,1],a:.7}}),s.burst(14,l=>({t:-l*.04,x:r+vt(-1,1),y:a+vt(.2,1.6),z:o,vx:3,vy:1,w:3,l:.8,s:.28,k:4,c:[.85,.4,.12]}));else if(e==="pierre"){we("rock");for(let l=0;l<12;l++){let c=new je(new or(vt(.14,.36)),new bn({color:Ic(["#b9ab92","#8d8375","#a2978a"]),roughness:1})),u=vt(-.8,.8),d=vt(-.5,.5),h=yt()*.35;s.mesh3(c,.95,(f,m)=>{let x=Math.max(0,(m-h)/(1-h));f.visible=m>h,f.position.set(r+u,a+5*(1-Math.min(1,x*1.7))**1.5+.1,o+d),f.rotation.set(m*6,m*5,0),f.scale.setScalar(x>.8?(1-x)*5:1)})}setTimeout(()=>s.burst(26,()=>({x:r+vt(-.8,.8),y:a+.1,z:o+vt(-.5,.5),vx:vt(-1.5,1.5),vy:vt(.5,2),l:.9,s:.5,s1:1.2,k:1,c:[.45,.38,.3],a:.45})),420)}else if(e==="froid")we("wind"),s.burst(70,l=>{let c=l*.7;return{t:-l*.006,x:r+Math.cos(c)*.6,y:a+yt()*n,z:o+Math.sin(c)*.6,vy:.6,l:.8,s:.32,s1:.05,k:l%3?0:2,c:[.2,1,.85]}}),s.circle(r,a,o,[.2,1,.85],1.2,.8);else if(e==="ombre"){we("dark");let l=new je(new Gi(.7,24,18),new Gt({color:"#05020a"}));l.position.set(r,a+n*.55,o),s.mesh3(l,1,(c,u)=>c.scale.setScalar(u<.7?u*1.7:Math.max(.01,(1-u)*4))),s.burst(140,c=>{let u=c*.37,d=1.9-c%30*.02;return{t:-c*.004,x:r+Math.cos(u)*d,y:a+n*.55+Math.sin(u*1.7)*1.2,z:o+Math.sin(u)*d*.6,vx:-Math.cos(u)*3.4,vy:-Math.sin(u*1.7)*2.2,vz:-Math.sin(u)*2,l:.55,s:.4,s1:.05,k:c%5?0:2,c:c%3?[.5,.15,1]:[1,.6,.95]}}),setTimeout(()=>this.S.fx.impact(r,a+n*.55,o,1),520)}else we("dark"),s.burst(60,l=>{let c=l*.5;return{t:-l*.006,x:r+Math.cos(c)*1.3,y:a+yt()*n*1.1,z:o+Math.sin(c)*1.3,vx:-Math.cos(c)*2.4,vz:-Math.sin(c)*2.4,l:.6,s:.5,s1:.1,c:[.65,.12,.6]}}),s.burst(18,()=>({x:r+vt(-.4,.4),y:a+yt()*n,z:o,vy:.6,l:1,s:.5,s1:1.3,k:1,c:[.05,.02,.07],a:.6}))}async victory(){let e=this.foes,t=e.reduce((l,c)=>l+c.f.xp,0),n=e.reduce((l,c)=>l+c.f.so,0),s=e.filter(l=>l.f.dr&&yt()<l.f.dr[1]).map(l=>l.f.dr[0]);if(!t)return;Nn("win"),this.heroes.forEach(l=>{l.p.hp>0&&(l.a.set("win"),l.a.g.rotation.y=.25)});let r=this.gp(10.6,1.9);r.y=1,this.S.ease=2,this.S.look(r,1.7),await Je(1300),ie.so+=n,s.forEach(l=>oi(l));let a=[];for(let l of this.heroes){let c=l.p;if(!(c.hp<=0))for(c.xp+=t;c.xp>=ks(c.lv);){c.xp-=ks(c.lv);let u=Ji(l.id).length;c.lv++;let d=Fn(l.id);c.hp=Math.min(d.hp,c.hp+40),c.pm=Math.min(d.pm,c.pm+10);let h=Ji(l.id);a.push(`<b>${l.n}</b> passe au niveau ${c.lv}${h.length>u?` et apprend <b>${mn[h[h.length-1]].n}</b>`:""}`)}}let o=rt(`<div class="win bilan"><h3>Victoire</h3><p>${t} points d\u2019exp\xE9rience<br>${n} sous${s.map(l=>`<br>${pn[l].n}`).join("")}</p>${a.map(l=>`<p class="up">${l}</p>`).join("")}<button class="li cur">Continuer</button></div>`,Ze("#ui"));a.length&&we("trans"),await new Promise(l=>{let c=()=>{o.remove(),_t.list=null,we("ok"),l()};o.querySelector("button").onclick=u=>{u.stopPropagation(),c()},_t.list={mv(){},ok:c},window.__auto&&setTimeout(c,40)})}};var qt=Math.PI,Le=Math.random;function Uu(i){let{S:e,F:t,battle:n}=i,s=()=>ie.f,r=t.hero,a={aurele:"Aur\xE8le",tison:"Tison",seraphine:"S\xE9raphine",moufle:"Moufle"},o=(A,O)=>At("Aur\xE8le",A,{actor:r,mood:O}),l=A=>At("",A,{narr:!0}),c=(A=ie.scene)=>(ie.lamps[A]||[]).filter(Boolean).length,u=A=>c(A)>=3,d=A=>e.m.pts[A],h=async A=>{let O=[],[F,U]=t.pos,$=[[-1,-.35],[1,-.35],[-.2,-1.1],[1.2,.5],[-1.2,.6]];for(let J of ie.team)if(J!=="aurele"&&J!==A&&!f(J)){let Se=null;for(;$.length;){let[ae,V]=$.shift();if(t.can(F+ae,U+V)){Se=[F+ae,U+V];break}}Se||=[F+.6,U];let L=t.npc("_"+J,J,Se[0],Se[1],{solid:0});L.g.position.copy(r.g.position),L.g.rotation.y=r.g.rotation.y,O.push(t.walk(L,Se[0],Se[1],"walk"))}await Promise.all(O)},f=A=>t.npcs["_"+A],m=async()=>{await Promise.all(ie.team.filter(A=>A!=="aurele"&&f(A)).map(async A=>{await t.walk(f(A),t.pos[0],t.pos[1],"walk",3),t.del("_"+A)}))},x=(A,O,F)=>A==="aurele"?o(O,F):At(a[A],O,{actor:f(A),mood:F}),g=A=>[r,...ie.team.map(f)].filter(Boolean).forEach(O=>t.face(O,A)),p=(A,O=.8,F=0)=>new bn({color:A,roughness:O,metalness:F}),M=(A,O,F,U,$)=>{let J=new Dt,Se=p("#8a4f28",.6),L=p("#e0a43c",.3,.8),ae=new je(new Hn(.72,.36,.46),Se);ae.position.y=.18;let V=new Dt;V.position.set(0,.36,-.23);let K=new je(new ar(.23,.23,.72,16,1,!1,0,qt),Se);K.rotation.z=qt/2,K.position.z=.23,K.rotation.y=0,V.add(K);for(let nt of[-.28,0,.28]){let Rt=new je(new Hn(.06,.38,.48),L);Rt.position.set(nt,.18,0),J.add(Rt);let it=new je(new ar(.238,.238,.06,16,1,!1,0,qt),L);it.rotation.z=qt/2,it.position.set(nt,0,.23),V.add(it)}let ge=new je(new Hn(.12,.14,.04),L);ge.position.set(0,.3,.245),J.add(ae,V,ge),J.traverse(nt=>{nt.castShadow=!0});let de=$??t.height(O,F,$||0);J.position.copy(ut(O,F,de)),e.blob(J,.55),e.props.add(J),ie.chests[A]&&(V.rotation.x=-1.9),e.m.block=e.m.block.filter(nt=>!nt.c),e.m.block.push(Object.assign([O,F,.42],{c:0,id:A})),t.thing(O,F,1.2,"Ouvrir",async()=>{ie.chests[A]=1,we("chest");for(let nt=0;nt<=20;nt++)V.rotation.x=-1.9*nt/20,await Je(16);e.fx.spark(J.position.x,J.position.y+.5,J.position.z,[1,.8,.4],20,2.4),await v(U)},()=>!ie.chests[A])},v=async A=>{Nn("objet");for(let[O,F]of Object.entries(A))O==="so"?(ie.so+=F,Ft(`<b>${F} sous</b>`)):qn[O]?(ie.gear.push(O),Ft(`<b>${qn[O].n}</b><br>${qn[O].d}`,3600)):(oi(O,F),Ft(`<b>${pn[O].n}</b>${F>1?" \xD7"+F:""}`));await Je(250)},_=(A,O,F=1)=>{let U={p:A.clone(),c:O,s:F,on:!0};return t.upd.push($=>{if(U.on&&(Le()<$*55&&e.fx.flame(U.p.x,U.p.y,U.p.z,.55*U.s,O),Le()<$*9&&e.fx.emit({x:U.p.x,y:U.p.y+.12,z:U.p.z,s:1.5*U.s,s1:1.2*U.s,l:.5,c:O,a:.3}),Le()<$*12)){let J=Le()*6.3;e.fx.emit({x:U.p.x+Math.cos(J)*.5*U.s,y:U.p.y+(Le()-.3)*.6,z:U.p.z+Math.sin(J)*.4*U.s,vy:.5,l:1,s:.13,s1:.02,k:2,c:O})}}),U},N=async(A,O,F)=>{let U=A.p.clone(),$=performance.now(),J=window.__fast?60:F;await new Promise(Se=>{let L=()=>{let ae=Math.min(1,(performance.now()-$)/J),V=ae*ae*(3-2*ae);A.p.lerpVectors(U,O,V),A.p.y+=Math.sin(ae*qt)*.8,ae<1?requestAnimationFrame(L):Se()};L()})},T={b:{n:"la Flamme de la Butte",c:[1,.62,.16]},c:{n:"la Flamme de la Cit\xE9",c:[.5,.42,1]},o:{n:"la Flamme des Ombres",c:[.15,1,.78]}},C=async(A,O)=>{let F=_(O,T[A].c,1.3),U=r.g.position.clone();U.y+=2.25,await N(F,U,1800),r.arm=!1,Nn("flamme"),e.fx.burst(60,$=>{let J=$*.6;return{x:F.p.x,y:F.p.y,z:F.p.z,vx:Math.cos(J)*3,vy:Math.sin(J*1.7)*3,vz:Math.sin(J)*2,d:1.6,l:1.2,s:.4,s1:.03,c:T[A].c}}),r.play("win",2),await l(`Vous recevez ${T[A].n} !`),F.on=!1,r.arm=!0,r.set("idle"),ie.f["fl"+A]=1,Xn(),cn()},D=async(A,O)=>{let F=e.m.lamps.find(Se=>Se.g==="L"+A),U=ie.lamps[ie.scene]||=[0,0,0],$=ut(...F.p);t.face(r,$);let J=r.play("lamp",1.3);await Je(480),e.fx.spark($.x,$.y,$.z,[1,.75,.35],26,2.2),e.fx.emit({x:$.x,y:$.y,z:$.z,s:.5,s1:4.5,l:.7,c:[1,.6,.2],a:.8}),Nn("lampe"),we("fire"),O||(U[A]=1,e.lamps(U)),await J,r.set("idle")},S=(A="Allumer")=>e.m.lamps.forEach(O=>{let F=+O.g[1];t.thing(O.p[0],O.p[1],1.35,A,async()=>{await D(F),await P(F)},()=>!(ie.lamps[ie.scene]||[])[F])}),y=()=>t.upd.push(A=>{let O=ie.lamps[ie.scene]||[],F=ie.scene==="galerie";e.m.lamps.forEach(U=>{let $=+U.g[1];if(!U.g||!e.hasL||e.lampW[$]<.2)return;let J=ut(...U.p);if(F)for(let Se=0;Se<2;Se++)Le()<A*60&&e.fx.flame(J.x+(Le()-.5)*.4,J.y-.45,J.z+(Le()-.5)*.4,1.15);else Le()<A*3&&e.fx.emit({x:J.x+(Le()-.5)*.9,y:J.y-Le()*.3,z:J.z+.2,vy:.25,vx:(Le()-.5)*.3,w:.5,l:2,s:.09,s1:.02,c:[1,.8,.4]})})});async function P(A){let O=ie.scene,F=c();if(O==="butte"){if(!s().cad)return $e();if(F===2&&!s().emb)return De();if(F<3)await o(F===1?"Allez, les petites lueurs. On se r\xE9veille.":"Plus qu\u2019un, et la Butte respire.");else if(!s().flb)return lt()}else{if(O==="quais"&&!s().tis)return Ce();if(O==="quais"&&F===3)Ft("Les quais sont \xE9clair\xE9s : les cr\xE9atures de suie ont fui."),await v({so:120,cafe:1});else{if(O==="galerie")return Xe(A);if(O==="cata")return}}oe()}let W=(A,O)=>()=>u(ie.scene)||Le()<.25?null:async()=>{t.camF=!1;let F=A[Le()*A.length|0],U=await n.run({foes:F,plate:O});if(Pe[ie.scene].mus,U==="lose")return q()},z=async A=>await n.run(A)==="lose"?(await q(),!1):!0;async function q(){Nn("perdu"),await Ht(!0,800);let A=rt('<div class="perdu"><h2>Les lueurs s\u2019\xE9teignent\u2026</h2><button class="li win cur">Reprendre \xE0 la derni\xE8re sauvegarde</button></div>',Ze("#ui"));await new Promise(F=>{let U=()=>{A.remove(),_t.list=null,F()};A.querySelector("button").onclick=U,_t.list={mv(){},ok:U},window.__auto&&(window.__lost=(window.__lost||0)+1,setTimeout(U,50))});let O=ja();throw yr(O),Xn(),await We(ie.scene,ie.at),new Error("reprise")}let ne=(A,O,F=.3)=>t.npc("chat","chat",A,O,{ry:F,solid:.25,label:"Caresser",talk:async U=>{U.set("win"),await At("R\xE9glisse",ie.f.chat?"Mrrraou.":"Mrrraou. (Ce chat porte une lueur au bout de la queue. Elle r\xE9chauffe le c\u0153ur et garde les souvenirs.)",{actor:U}),ie.f.chat=1,Xn(),Nn("repos"),e.fx.burst(40,$=>({t:-$*.02,x:r.g.position.x+(Le()-.5),y:r.g.position.y+.1,z:r.g.position.z+(Le()-.5),vy:1.5,l:1.1,s:.22,s1:.03,k:2,c:[.5,.8,1]})),ie.at=[...t.pos],Ft(cn()?"\xC9quipe repos\xE9e, partie sauvegard\xE9e.":"\xC9quipe repos\xE9e. Sauvegarde impossible sur cet appareil."),U.set("idle"),await Je(300)}}),j=(A,O,F)=>{let U="lu_"+ie.scene;if(s()[U])return;let $=_(ut(A,O,F),[.75,1,.35],.45),J=$.p.clone(),Se=0;t.upd.push(L=>{Se+=L,$.p.set(J.x+Math.sin(Se*.9)*.5,J.y+Math.sin(Se*1.7)*.18,J.z+Math.cos(Se*.7)*.35)}),t.thing(A,O,1.4,"Attraper",async()=>{$.on=!1,s()[U]=1,we("heal");let L=["lu_butte","lu_galerie","lu_cata"].filter(ae=>s()[ae]).length;Ft(`<b>Luciole attrap\xE9e</b><br>${L} sur 3`),s().enf||await o("Une luciole, en d\xE9cembre ? Quelqu\u2019un doit la chercher.")},()=>!s()[U])};function oe(){let A=s();Du(A.fin?"Paris est de nouveau la Ville Lumi\xE8re.":A.tis?A.cad?A.flb?A.sera?A.mou?A.flo?A.vol?"Affronter le Baron au sommet de la tour":"Embarquer dans la montgolfi\xE8re de S\xE9raphine":"Explorer les catacombes, sous les quais":"Prendre la barque vers Notre-Dame":"Redescendre vers les quais de Seine":`Rallumer les r\xE9verb\xE8res de la Butte (${c("butte")}/3)`:"Monter \xE0 Montmartre, \xE0 l\u2019Horlogerie Cadence":"Allumer un r\xE9verb\xE8re du quai")}let Z=(A,O=1)=>A.map(([F,U],$)=>{let J=t.npc("m"+$,"mouchette",t.pos[0]+F,t.pos[1]+U,{solid:0});return t.face(J,r),e.fx.burst(20,()=>({x:J.g.position.x,y:J.g.position.y+.7,z:J.g.position.z,vx:(Le()-.5)*2,vy:Le()*2,l:.9,s:.4,s1:1.2,k:1,c:[.05,.02,.07]})),J});async function ye(){let A=t.npcs.barque,[O,F,U]=Q;r.g.visible=!0,r.set("stand");let $=0,J=!0;t.upd.push(ge=>{if(!J)return;$=Math.min(1,$+ge/(window.__fast?.4:7));let de=1-(1-$)**2,Ge=7.4+(O-7.4)*de,nt=21+(F-21)*de,Rt=-2.1+(U+2.1)*Math.max(0,($-.45)/.55)**1.5;A.g.position.copy(ut(Ge,nt,Rt)),r.g.position.copy(ut(Ge+.05,nt-.05,Rt+.17+A.off[1])),r.g.rotation.y=-.25,A.g.rotation.y=-2.2+2.32*de*de,e.focus.copy(r.g.position);let it=r.g.position.clone();it.y+=1,e.look(it,innerWidth>innerHeight*.8?1.45:1.1),$<.95&&Le()<ge*20&&e.fx.emit({x:Ge+(Le()-.5),y:-2,z:-nt-1.2,vz:-.6,vx:(Le()-.5)*.4,vy:.15,l:1.2,s:.2,s1:.5,k:1,c:[.6,.7,.9],a:.25})});let Se=(ge,de)=>At("P\xE8re Goujon",ge,{actor:t.npcs.pech,mood:de});for(await Je(2600),await o("Voil\xE0 Paris\u2026 Grand-p\xE8re disait qu\u2019on la voyait briller depuis Rouen."),await o("Et ce soir, il y fait noir comme dans un four.","sad");$<1;)await Je(60);J=!1,e.ease=3;let L=r.g.position.clone(),ae=ut(4.3,4.5,0),V=performance.now(),K=window.__fast?60:750;r.set("run"),t.face(r,ae),we("swing"),await new Promise(ge=>{let de=()=>{let Ge=Math.min(1,(performance.now()-V)/K);r.g.position.lerpVectors(L,ae,Ge),r.g.position.y+=Math.sin(Ge*qt)*1.1,Ge<1?requestAnimationFrame(de):ge()};de()}),we("pas"),r.set("idle"),t.place(4.3,4.5,0),e.ease=4,t.face(t.npcs.pech,r),t.face(r,t.npcs.pech),await Se("Oh\xE9, petit ! Beau coup de barre. Mais ne tra\xEEne pas dehors, pas cette nuit."),await o("Qu\u2019est-ce qui est arriv\xE9 aux lumi\xE8res ?"),await Se("Les r\xE9verb\xE8res. Tous d\u2019un coup, il y a cinq minutes. Comme si on avait souffl\xE9 dessus."),await o("Je cherche mon grand-p\xE8re, Augustin. Il est allumeur de r\xE9verb\xE8res. Il m\u2019\xE9crivait toutes les semaines\u2026 et depuis l\u2019\xE9t\xE9, plus rien.","sad"),await Se("Augustin\u2026 \xC7a ne me dit rien. Mais c\u2019est une perche d\u2019allumeur que tu as l\xE0 ?"),await o("La sienne. Il me l\u2019a laiss\xE9e, avec une adresse : Horlogerie Cadence, \xE0 Montmartre."),await Se("Alors commence par nous faire un peu de lumi\xE8re, mon gar\xE7on. Il y a un r\xE9verb\xE8re juste l\xE0.","smile"),t.npcs.pech.g.rotation.y=t.npcs.pech.ry0,s().arr=1,ie.at=[...t.pos],cn(),oe(),Ft("Glissez le doigt n\u2019importe o\xF9 pour marcher. Pr\xE8s d\u2019un r\xE9verb\xE8re, touchez le bouton de droite.",5600)}async function Ce(){await Je(250),we("dark");let A=Z([[-1.7,.9],[1.5,1]]);t.face(r,A[0]),await At("Mouchette","Skrii ! \xC9teindre ! Tout \xE9teindre !",{actor:A[0]}),await o("Qu\u2019est-ce que c\u2019est que ces b\xEAtes ?!","angry");let O=t.can(t.pos[0]-3,t.pos[1]-1.6)?-1:1,F=t.npc("tis","tison",t.pos[0]+3*O,t.pos[1]-1.6,{solid:0});e.fx.burst(24,()=>({x:F.g.position.x,y:.5,z:F.g.position.z,vx:(Le()-.5)*2,vy:Le()*2,l:.9,s:.4,s1:1.1,k:1,c:[.3,.27,.35]}));let U=($,J)=>At(s().tis?"Tison":"Petite voix",$,{actor:F,mood:J});await U("L-laissez-le tranquille !","angry"),await t.walk(F,t.pos[0]+1.1*O,t.pos[1]-.5,"run"),t.face(F,A[0]),await U("Je vous pr\xE9viens, je suis un mage noir ! Enfin\u2026 un petit."),t.del("m0"),t.del("m1"),Bs("tison",1),await z({foes:["mouchette","mouchette"],plate:"b_quais",flee:!1})&&(t.face(F,r),t.face(r,F),await U("Tu les as eues ! Enfin\u2026 on les a eues.","smile"),await o("Sans toi, j\u2019\xE9tais cuit. Comment tu t\u2019appelles ?","smile"),s().tis=1,await U("Tison. Je suis n\xE9 dans une chemin\xE9e, rue de la Huchette. Un matin, j\u2019\xE9tais l\xE0, dans les cendres, avec un chapeau."),await U("Les mages noirs, c\u2019est fait pour br\xFBler des choses. Moi, j\u2019aimerais mieux m\u2019en servir pour \xE9clairer.","sad"),await o("\xC7a tombe bien. J\u2019ai un grand-p\xE8re \xE0 retrouver et toute une ville \xE0 rallumer. Tu viens ?"),await U("C\u2019est vrai ? Je\u2026 je ne prends pas beaucoup de place, tu verras.","smile"),t.del("tis"),Ft("<b>Tison</b> rejoint l\u2019\xE9quipe",3200),we("trans"),await v({croissant:2}),Xn(),ie.at=[...t.pos],cn(),oe(),Ft("Un lieu enti\xE8rement \xE9clair\xE9 n\u2019est plus attaqu\xE9.",3600),t.enc=Ee())}async function De(){s().emb=1,await Je(200),we("dark");let A=Z([[-1.7,.6],[1.6,.7],[0,1.6]]);await h(),await x("tison","A-Aur\xE8le ? Elles sont revenues. Avec une copine."),t.face(r,A[2]),await x("aurele","Parfait, il me restait de l\u2019huile de coude.","smile"),await m(),[0,1,2].forEach(O=>t.del("m"+O)),await z({foes:["mouchette","mouchette","mouchette"],plate:"b_butte",flee:!1})&&(await o("Plus qu\u2019un r\xE9verb\xE8re, et la Butte respire."),oe())}async function $e(){let[A,O]=e.m.pts.porte,F=t.npc("cad","cadence",A,O,{armed:!0});we("door");let U=Math.min(t.pos[0]+1.3,5.2),$=Math.min(t.pos[1]+.5,4);await t.walk(F,t.can(U,$)?U:4.4,t.can(U,$)?$:-1,"walk",2.4),t.face(F,r),t.face(r,F);let J=(Se,L)=>At("M\xE8re Cadence",Se,{actor:F,mood:L});await h(),await J("Qui fait ce raffut ? Mes quarante-deux pendules viennent de s\u2019arr\xEAter d\u2019un coup, alors si c\u2019est pour avoir l\u2019heure\u2026","angry"),await o("Bonsoir, madame. Je m\u2019appelle Aur\xE8le. Je suis le petit-fils d\u2019Augustin."),await J("\u2026Augustin. Oui. Tu as son \xE9charpe. Et tu tiens sa perche comme lui, de travers.","sad"),await o("Vous savez o\xF9 il est ?"),await J("Il est mont\xE9 au sommet de la tour de fer, \xE0 la fin de l\u2019\xE9t\xE9. Il disait qu\u2019on ne le voyait plus. On ne l\u2019a jamais revu redescendre.","sad"),await J("Depuis, quelqu\u2019un d\u2019autre habite l\xE0-haut : le Baron \xC9teignoir. C\u2019est lui qui a aval\xE9 toutes les lueurs, pour nourrir un soleil noir."),await o("Alors c\u2019est l\xE0-haut que je vais.","angry"),await x("tison","L\xE0-haut\u2026 l\xE0-haut ?"),await J("Avec une perche et un mage de poche ? \xC9coute-moi d\u2019abord. Trois Flammes m\xE8res veillent sur Paris : celle de la Butte, celle de la Cit\xE9, celle des Ombres. R\xE9unies, elles peuvent rallumer le Grand Phare de la tour."),await J("Commence par ici. Rallume les trois r\xE9verb\xE8res de la place, et la Flamme de la Butte se montrera."),await v({croissant:3}),await J("Et mangez quelque chose, tous les deux. Ma porte vous reste ouverte.","smile"),s().cad=1,await m(),await t.walk(F,A,O,"walk",2.6),we("door"),t.del("cad"),ie.at=[...t.pos],cn(),oe(),c("butte")===3&&!s().flb&&await lt()}async function lt(){await o("Trois sur trois ! Grand-p\xE8re, si tu voyais cette place.","smile");let A=ut(...e.m.pts.moulin);t.camF=!1,e.ease=1.6,e.look(A,1.9),await Je(900),s().moul=1,we("wind"),await l("L\xE0-haut, les ailes du vieux moulin fr\xE9missent, puis se mettent \xE0 tourner.");let O=A.clone();await te("b",O),await o("Elle est toute chaude\u2026 On dirait qu\u2019elle ronronne.","smile"),oe(),await h(),await x("tison","J-je peux la toucher ? Elle ne br\xFBle pas. Elle chante.","smile"),await x("aurele","Plus que deux. Redescendons aux quais, il nous faut un moyen d\u2019aller \xE0 la Cit\xE9."),await m(),ie.at=[...t.pos],cn()}async function te(A,O){e.ease=2.2,t.follow();let F=C(A,O);t.camF=!0,await F,t.camF=!1,e.ease=4}function fe(){let A=new Dt,O=p("#7a4d2c",.7),F=new bn({color:"#e9dcc0",roughness:.9,side:Zt}),U=(V,K,ge,de,Ge,nt,Rt)=>{let it=new je(new Hn(V,K,ge),Rt);return it.position.set(de,Ge,nt),it};for(let V=0;V<4;V++){let K=new Dt;K.rotation.z=V*qt/2+.5,K.add(U(.12,3.5,.1,0,1.75,0,O),U(.05,2.7,.05,.62,2,0,O));for(let de=0;de<9;de++)K.add(U(.64,.05,.05,.31,.7+de*.33,0,O));let ge=new je(new In(.56,2.62),F);ge.position.set(.33,2.02,-.035),K.add(ge),A.add(K)}let $=new je(new Gi(.2,16,12),O);A.add($);let[J,Se,L]=e.m.pts.moulin;A.position.copy(ut(J,Se-.1,L)),e.props.add(A);let ae=s().moul?.6:0;t.upd.push(V=>{ae+=((s().moul?.6:0)-ae)*V*.5,A.rotation.z-=ae*V})}async function Ne(){let A=t.npcs.sera,O=t.npcs.r1,F=t.npcs.r2,U=($,J)=>At("S\xE9raphine",$,{actor:A,mood:J});t.camF=!1,await U("Descendez de l\xE0, sales bougies \xE0 pattes ! C\u2019est de la soie de Lyon !","angry"),await t.walk(r,-1,2.2,"run"),t.face(r,O),await o("Besoin d\u2019un coup de main ?"),t.face(A,r),await U("J\u2019ai surtout besoin d\u2019un coup de pied. Le leur. Vous prenez celui de gauche ?","smile"),Bs("seraphine",Math.max(2,ie.party.aurele.lv)),A.arm=!0,await h("seraphine"),await x("tison","Des rats en cire ? Oh. Oh, \xE7a, je sais faire.","smile"),await m(),t.del("r1"),t.del("r2"),await z({foes:["rat","rat"],plate:"b_quais",flee:!1})&&(A.arm=!1,t.face(A,r),t.face(r,A),await h("seraphine"),await U("Joli moulinet. S\xE9raphine Vasseur, a\xE9ronaute. Enfin, quand j\u2019ai du feu dans le br\xFBleur.","smile"),await o("Aur\xE8le. Je suis arriv\xE9 ce soir en bateau. Et voici Tison."),await x("tison","B-bonsoir, madame l\u2019a\xE9ronaute."),await U("Mon br\xFBleur s\u2019est \xE9teint \xE0 deux cents m\xE8tres au-dessus de la Seine, avec tout le reste. Je ne vous raconte pas l\u2019atterrissage.","sad"),await o("On cherche trois Flammes m\xE8res pour monter au sommet de la tour. Mon grand-p\xE8re est l\xE0-haut. On en a d\xE9j\xE0 une."),await U("Trois flammes de cette taille, \xE7a soul\xE8verait mon ballon comme une plume. Voil\xE0 le march\xE9 : je vous aide \xE0 les trouver, et je vous d\xE9pose l\xE0-haut."),await o("March\xE9 conclu !","smile"),await m(),await U("La deuxi\xE8me doit dormir \xE0 Notre-Dame. On y va par l\u2019eau, je rame mieux que je n\u2019atterris."),s().sera=1,t.del("sera"),Ft("<b>S\xE9raphine</b> rejoint l\u2019\xE9quipe",3200),we("trans"),ie.at=[...t.pos],cn(),oe(),me())}function me(){let[A,O]=d("bateau");t.thing(A+1.4,O-.1,1.5,"Embarquer",async()=>{let F=["Notre-Dame, en barque"],U=["galerie"];s().flo&&(F.push("La tour de fer, en ballon"),U.push("tour")),F.push("Rester \xE0 quai");let $=await vr("O\xF9 allez-vous ?",F,{auto:s().flo?1:0});U[$]&&(U[$]==="galerie"?(await Ht(!0),await l("La barque glisse sous les arches. Puis viennent trois cent quatre-vingt-sept marches."),await We("galerie")):await le())},()=>s().sera)}let He=async A=>{await At("Anatole",s().shop?"Alors, on feuillette ou on ach\xE8te ?":"Bienvenue chez Anatole, bouquiniste ! Sous les livres, j\u2019ai aussi des croissants et deux ou trois articles moins litt\xE9raires.",{actor:A,mood:"smile"}),s().shop=1,!window.__auto&&await new Promise(O=>{let F=rt('<div class="win boutique"><h3>Chez Anatole <span></span></h3><p class="desc"></p><div class="l"></div><button class="li ret">Au revoir</button></div>',Ze("#ui")),U=F.querySelector(".desc"),$=F.querySelector(".l"),J=()=>{F.querySelector("h3 span").textContent=ie.so+" sous",$.innerHTML="";for(let[Se,L]of[...Object.entries(pn),...Object.entries(qn).filter(([ae,V])=>V.px&&!ie.gear.includes(ae))]){let ae=rt(`<button class="li"><span>${L.n}${L.w?` <small>${wn[L.w].n}</small>`:ie.items[Se]?` <small>\xD7${ie.items[Se]}</small>`:""}</span><em>${L.px} sous</em></button>`,$);ae.disabled=L.px>ie.so,ae.onpointerenter=()=>{U.textContent=L.d},ae.onclick=()=>{ie.so-=L.px,L.w?ie.gear.push(Se):oi(Se),we("heal"),U.textContent=`${L.n} : achet\xE9. ${L.d}`,J()}}ln(F)};U.textContent=pn.croissant.d,J(),F.querySelector(".ret").onclick=()=>{we("no"),F.remove(),_t.list=null,O()}})},Ye=[0,2,1];async function Xe(A){if(s().mou)return;let O=ie.lamps.galerie,F=O.filter(Boolean).length;if(Ye[F-1]!==A||O[Ye[0]]===0){if(await Je(300),we("off"),ie.lamps.galerie=[0,0,0],e.lamps([0,0,0]),await o("Un courant d\u2019air glac\xE9 a tout souffl\xE9. Ce n\u2019\xE9tait pas le bon ordre. Que dit la plaque, d\xE9j\xE0 ?","sad"),Le()<.5){if(!await z({foes:["mouchette","mouchette","mouchette"],plate:"b_galerie",flee:!1}))return;}return}if(F<3){Ft(`${F} brasero${F>1?"s":""} sur 3`);return}await st()}async function st(){let A=t.npcs.mou;t.camF=!1,await t.walk(r,-.2,-1.7,"walk"),t.face(r,A),e.look(A.g.position.clone().add(new I(0,.6,0)),2),await Je(700),e.shake=8,we("rock");for(let F=0;F<=24;F++)A.rig.stone=1-F/24,F%2&&e.fx.burst(3,()=>({x:A.g.position.x+(Le()-.5)*.8,y:A.g.position.y+Le(),z:A.g.position.z+.3,vy:.5,vx:(Le()-.5)*2,g:-4,l:.8,s:.16,s1:.1,k:1,c:[.4,.4,.42],a:.9})),await Je(50);A.set("idle");let O=(F,U)=>At("Moufle",F,{actor:A,mood:U});await O("AAAH ! Mon dos ! Cent soixante-dix ans que je tiens cette pose !"),await h(),await x("tison","Elle\u2026 elle parle !"),await x("seraphine","C\u2019est le gar\xE7on n\xE9 dans une chemin\xE9e qui s\u2019\xE9tonne ?","smile"),await O("Chim\xE8re, mademoiselle. Les gargouilles crachent l\u2019eau. Moi, je suis d\xE9coratif. Je m\u2019appelle Moufle, et j\u2019ai faim."),await x("aurele","Nous cherchons la Flamme de la Cit\xE9."),await O("Elle est dans la vieille cloche, l\xE0. Seulement, il y a un l\xE9ger d\xE9tail. Baissez-vous."),we("wind"),e.shake=12,await O("La Stryge l\u2019a trouv\xE9e avant vous !"),await m(),Bs("moufle",Math.max(3,ie.party.aurele.lv)),t.del("mou"),Xn(),await z({foes:["stryge"],plate:"b_galerie",boss:!0})&&(s().mou=1,Ft("<b>Moufle</b> rejoint l\u2019\xE9quipe",3200),await h(),await x("moufle","Bon d\xE9barras. Ce volatile perdait ses plumes dans ma soupe de pluie."),await m(),await te("c",ut(8.2,3,1.6)),await h(),await x("seraphine","Deux sur trois ! Et la derni\xE8re ?"),await x("moufle","La Flamme des Ombres ? Elle est sous vos pieds. Tr\xE8s en dessous. Dans les catacombes."),await x("moufle","J\u2019ai la cl\xE9 de la grille des quais. Un pigeon me l\u2019a vendue en 1889. Je viens avec vous : ici, on ne me nourrit pas."),await x("tison","Tiens, j\u2019ai gard\xE9 un bout de croissant.","smile"),await x("moufle","\u2026Je crois que je vais pleurer des cailloux."),await m(),ie.at=[...t.pos],cn(),oe())}let re=[[0,1],[1],[2,0]];async function ue(A){let O=ie.lamps.cata||=[0,0,0];await D(A,!0);for(let F of re[A])O[F]=O[F]?0:1;if(e.lamps(O),!O.every(Boolean)){we("off"),s().c1||(s().c1=1,await o("Tiens ? En touchant celle-ci, j\u2019en ai chang\xE9 une autre. Elles sont li\xE9es entre elles."));return}Nn("objet"),s().porte=1,R.on=!1,await Je(300),await o("Les trois br\xFBlent ensemble ! L\u2019ombre de l\u2019arche se retire.","smile"),Ft("Le passage vers l\u2019autel est ouvert."),ie.at=[...t.pos],cn()}let R={on:!1};async function Fe(){if(s().flo){await o("L\u2019autel est vide, maintenant. Reposez en paix, vous autres.");return}t.camF=!1,await h(),await x("moufle","Elle est l\xE0. Ne touchez \xE0 rien. Surtout pas aux\u2026"),we("rock"),e.shake=16,await At("Voix caverneuse","QUI TROUBLE SIX MILLIONS DE DORMEURS ?",{narr:!0}),await x("seraphine","\u2026aux os. Il allait dire aux os.","sad"),await m(),Xn(),await z({foes:["veilleur"],plate:"b_cata",boss:!0})&&(await l("Le g\xE9ant s\u2019agenouille. \xAB Vous portez la lumi\xE8re sans la voler\u2026 Alors passez, allumeurs. \xBB"),s().flo=1,await te("o",ut(0,7.1,1.6)),await h(),await x("tison","Ils sont des millions, et quelqu\u2019un les veille encore. C\u2019est triste. Mais c\u2019est bien, aussi.","sad"),await x("seraphine","Trois Flammes ! Direction mon ballon. Essuyez vos pieds avant de monter.","smile"),await x("moufle","Je pr\xE9cise que je p\xE8se trois cents kilos."),await x("seraphine","\u2026On jettera du lest."),await m(),ie.at=[...t.pos],cn(),oe())}async function le(){await Ht(!0),Ze("#hud").hidden=!0,r.g.visible=!1,await e.plate("pano"),e.lamps([0],!0),e.ease=.55;let A=new Wn(Ac());A.g.scale.setScalar(1.25),e.S.add(A.g);let O=0;t.clear(),t.upd=[F=>{O+=F,A.update(F);let U=Math.min(1,O/17);A.g.position.copy(ut(-9+U*13.5,4+U*13,14.5+U*8.5+Math.sin(O*.8)*.25)),A.g.rotation.y=O*.12;let $=A.rig.flame.getWorldPosition(new I);Le()<F*50&&e.fx.flame($.x,$.y,$.z,1.1),e.look(A.g.position.clone(),innerWidth>innerHeight?1.25:1),Le()<F*1.5&&e.fx.emit({x:A.g.position.x+9,y:A.g.position.y+(Le()-.5)*8,z:A.g.position.z+2,vx:-2.4,l:6,s:2,s1:4,k:1,c:[.5,.4,.55],a:.07})}],e.view={x:400,y:500,z:1.2},await Ht(!1,900),await Je(1500),await l("Le ballon s\u2019\xE9l\xE8ve au-dessus des toits. En bas, quelques fen\xEAtres. Mais pas un r\xE9verb\xE8re, pas un reflet sur la Seine."),await At("S\xE9raphine","D\u2019habitude, d\u2019ici, on dirait que le ciel est tomb\xE9 par terre.",{narr:!0}),await At("Moufle","Je n\u2019avais jamais vu ma maison de ce c\xF4t\xE9-l\xE0. Elle est jolie.",{narr:!0}),await At("Tison","Vu d\u2019ici, tout le monde est petit. \xC7a me rassure un peu.",{narr:!0}),await At("Aur\xE8le","Le soleil noir, l\xE0, au sommet. Tiens bon, grand-p\xE8re. J\u2019arrive.",{narr:!0}),await Je(600),await Ht(!0,900),e.S.remove(A.g),r.g.visible=!0,Ze("#hud").hidden=!1,e.ease=4,s().vol=1,await We("tour")}let Me=new Dt;{let A=new je(new Gi(1.5,40,30),new Gt({color:"#030106"})),O=new je(new In(10,10),new kt({transparent:!0,depthWrite:!1,blending:yi,uniforms:{t:{value:0},a:{value:1}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;uniform float t,a;float n(float x){return sin(x*7.+t)*.5+sin(x*13.-t*1.7)*.3+sin(x*23.+t*2.3)*.2;}void main(){float r=length(q)*3.333,g=atan(q.y,q.x);float k=exp(-max(0.,r-.98)*(2.6+n(g)*.9))*smoothstep(.9,1.,r);k+=.5*exp(-max(0.,r-1.)*1.1)*pow(.5+.5*n(g+r*.15),3.);k*=smoothstep(3.3,1.6,r);gl_FragColor=vec4(mix(vec3(.55,.1,.7),vec3(1.6,.45,.8),exp(-max(0.,r-1.)*3.))*k*a,1.);}"}));Me.add(O,A),Me.h=O,Me.position.copy(ut(0,9,9.4)),i.soleil=Me,i.sunUp=F=>_e(F)}let _e=A=>{Me.h.material.uniforms.t.value+=A,Me.h.quaternion.copy(e.cam.quaternion),Me.scale.setScalar((Me.s??1)*(1+.015*Math.sin(e.t*2.3)))},Ve=()=>t.npcs.baron,Re=A=>At("Baron \xC9teignoir",A,{actor:Ve()});async function E(){if(t.camF=!1,ie.at=[0,-4.6],cn(),await t.walk(r,0,-1.9,"walk"),await h(),g(Ve()),e.look(Ve().g.position.clone().add(new I(0,1.3,1)),1.35),await Re("Un gamin avec une perche. Un mage de poche. Une pilote sans ballon. Un bibelot d\u2019\xE9glise. Paris m\u2019envoie ce qui lui reste."),await x("moufle","Bibelot ?!","angry"),await x("aurele","Rendez les lueurs ! Et dites-moi o\xF9 est mon grand-p\xE8re !","angry"),await Re("Ton\u2026 Non. Il n\u2019y a personne d\u2019autre ici. Il n\u2019y a plus personne."),Ve().play("cast",2),await Re("Moi aussi, j\u2019ai port\xE9 la perche. Soixante ans. Chaque soir, trois cents r\xE9verb\xE8res, par tous les temps. Sais-tu combien de passants ont lev\xE9 les yeux ?"),await x("tison","\u2026A-aucun ?","sad"),await Re("Pas un seul. Alors je leur ai offert la nuit. Maintenant, tous l\xE8vent la t\xEAte."),await x("seraphine","C\u2019est la chose la plus triste que j\u2019aie entendue. Et on va quand m\xEAme vous arr\xEAter."),await m(),Xn(),!await z({foes:["baron"],plate:"b_tour",boss:!0,onBaron:async J=>{J.g.position.y=0,await At("Baron \xC9teignoir","Assez ! Soleil noir, prends-moi tout entier !",{narr:!0})}}))return;let A=Ve();A.set("sad"),Me.s=.6,await h(),g(A),await Re("M\xEAme lui m\u2019abandonne\u2026 Il fait si noir, d\u2019ici."),we("rock"),e.shake=6,await l("Le masque de porcelaine se fend. Derri\xE8re, il y a un vieil homme aux mains couvertes de br\xFBlures de lampe."),e.fx.burst(60,()=>({x:A.g.position.x+(Le()-.5),y:Le()*2.4,z:A.g.position.z,vx:(Le()-.5)*2.4,vy:Le()*2,l:1.2,s:.5,s1:1.4,k:1,c:[.06,.03,.09],a:.7}));let[O,F]=[1.9,.1];t.del("baron");let U=t.npc("baron","augustin",O,F,{solid:1});g(U),t.face(U,r),U.set("sad");let $=(J,Se)=>At(s().aug?"Augustin":"Le vieil homme",J,{actor:U,mood:Se});await o("\u2026Grand-p\xE8re ?","sad"),s().aug=1,await $("Aur\xE8le ? Comme tu as grandi. Tu es venu\u2026 par le fleuve ?","sad"),await o("Tout seul. Tu n\u2019\xE9crivais plus."),await $("J\u2019avais honte, mon petit. Je me sentais devenir invisible, alors j\u2019ai voulu que plus rien ne se voie.","sad"),await x("tison","M-moi aussi, parfois, je me sens invisible. Et puis quelqu\u2019un m\u2019a dit : tu viens ?"),await o("Moi, je levais les yeux. Tous les soirs. Je me disais qu\u2019au bout de la Seine, il y avait ta lumi\xE8re.","smile"),U.set("idle"),await o("Il reste un r\xE9verb\xE8re \xE0 allumer, ce soir. On le fait ensemble ?","smile"),await l("Augustin regarde longuement ses mains. Puis il les pose sur la perche, \xE0 c\xF4t\xE9 de celles du gar\xE7on."),await m(),await b()}async function b(){let A=ut(0,5,3.7),O=["b","c","o"].map(U=>{let $=r.g.position.clone();return $.y+=1.6,_($,T[U].c,1.2)});t.face(r,A),r.play("lamp",3),e.look(A,1.5),Nn("flamme"),await Promise.all(O.map(async(U,$)=>{await Je($*450),await N(U,A,1700)})),we("fire"),e.shake=22,Me.s=.001,ie.lamps.tour=[1,1,1],e.lamps([1,1,1]),e.fx.burst(160,U=>{let $=U*.5;return{x:A.x,y:A.y,z:A.z,vx:Math.cos($)*(3+Le()*5),vy:(Le()-.3)*7,vz:Math.sin($)*4,d:1,l:1.6,s:.7,s1:.05,c:[1,.7+Le()*.2,.3]}}),e.tint(1.15,1.05,.9),await Je(900);let F=Ze("#fade");F.style.background="#fff3d8",F.style.transition="opacity 1.4s",F.style.opacity=1,await Je(1500),s().fin=1,Xn(),await H()}async function H(){Ze("#hud").hidden=!0,r.g.visible=!1,t.clear(),await e.plate("pano"),e.lamps([0],!0),e.ease=.35,e.view={x:1250,y:420,z:1.5},e.want={x:1024,y:560,z:1},t.upd=[F=>{e.lampW[0]>.5&&(Le()<F*.9&&A(),Le()<F*5&&e.fx.emit({x:(Le()-.5)*50,y:4+Le()*6,z:-20-Le()*30,vy:.7,w:2,l:6,s:.5,s1:.1,c:[1,.75,.35],a:.8}))}];let A=()=>{let F=[[1,.5,.2],[.4,.6,1],[1,.4,.7],[.5,1,.6],[1,.85,.4]][Le()*5|0],U=(Le()-.5)*46,$=22+Le()*12,J=-46-Le()*14;we("hit"),e.fx.burst(70,Se=>{let L=Math.acos(1-2*(Se+.5)/70),ae=Se*2.4,V=6+Le();return{x:U,y:$,z:J,vx:Math.sin(L)*Math.cos(ae)*V,vy:Math.cos(L)*V,vz:Math.sin(L)*Math.sin(ae)*V*.4,g:-2.2,d:.9,l:1.7+Le()*.5,s:.7,s1:.15,c:F,a:.42}})};Ze("#fade").style.opacity=0,await Je(1800),await l("Au sommet de la tour, le Grand Phare s\u2019ouvre comme un \u0153il."),e.lamps([1]),we("trans"),await Je(2600),await l("Alors, une \xE0 une, puis par centaines, les lueurs rentrent chez elles."),await l("Cette nuit-l\xE0, dans toutes les rues de Paris, les passants se sont arr\xEAt\xE9s. Et ils ont lev\xE9 les yeux."),await l("Au petit matin, un vieil allumeur et un gar\xE7on ont fait la tourn\xE9e ensemble. Un tout petit mage noir portait l\u2019\xE9chelle."),ie.scene="butte",ie.at=null,cn();let O=rt(`<div class="gen"><div><h2>Lueurs de Lut\xE8ce</h2><p>Aur\xE8le, jeune marinier<br>Tison, petit mage noir<br>S\xE9raphine, a\xE9ronaute<br>Moufle, chim\xE8re de Notre-Dame<br>M\xE8re Cadence, horlog\xE8re<br>Anatole, bouquiniste<br>R\xE9glisse, chat<br>Augustin, allumeur de r\xE9verb\xE8res</p><p>Temps de jeu : ${Math.floor(ie.time/3600)} h ${String(Math.floor(ie.time/60)%60).padStart(2,"0")}</p><h2>Fin</h2><button class="li win cur">Retour au titre</button></div></div>`,Ze("#ui"));await new Promise(F=>{let U=()=>{O.remove(),_t.list=null,F()};O.querySelector("button").onclick=U,_t.list={mv(){},ok:U},window.__auto&&(window.__fini=1,setTimeout(U,400))}),await Ht(!0,800),r.g.visible=!0,e.ease=4,i.title()}let ee=A=>O=>{if(Le()<O*2.2){let F=r.g.position;e.fx.emit({x:F.x+(Le()-.5)*16,y:F.y+4+Le()*3,z:F.z+(Le()-.6)*9,vx:.5+Le()*.6,vy:-.75,w:2.4,l:6,s:.17,k:4,c:Le()<.5?[.8,.35,.1]:[.75,.5,.15],a:1})}A&&A(O)},se=(A,O=3,F=.1)=>U=>{if(Le()<U*O){let $=r.g.position;e.fx.emit({x:$.x+(Le()-.5)*15,y:$.y+Le()*3.5,z:$.z+(Le()-.6)*9,vy:.14,vx:(Le()-.5)*.3,w:.8,l:5,s:F,c:A,a:.7})}},Q=[4.6,8.4,-1.5],Ue=null,Ee=()=>Ue,Pe={butte:{mus:"butte",t:["La Butte Montmartre","Place du Lapin de Lune"],start:[.2,-7.2],ry:qt,plate:"butte",set(){fe(),S(),y(),t.amb=ee(se([1,.6,.35],1.5)),ne(-2,-4.2),M("b1",5.6,16.4,{so:90,macaron:1},3.6),j(-4.4,15.6,4.6),t.npc("serv","serveur",-4.15,-1.1,{ry:.8,talk:async F=>{let U=($,J)=>At("Gaspard",$,{actor:F,mood:J});return s().fin?U("La terrasse est pleine et tout le monde regarde en l\u2019air. Plus personne ne commande !","smile"):s().cad?s().flb?s().cafe?U("On dit que les rats des quais sont en cire. Approchez une flamme, ils fondent."):(s().cafe=1,await U("La place brille, les clients reviennent. Tenez, c\u2019est la maison qui offre.","smile"),v({cafe:2})):U("Le troisi\xE8me r\xE9verb\xE8re de la place ? En haut du grand escalier, devant le moulin. Mes mollets s\u2019en souviennent."):U("Bonsoir, jeune homme. L\u2019Horlogerie Cadence ? C\u2019est juste en face, la maison \xE0 la grande horloge.")}}),t.npc("dame","cadence",-5,15.2,{ry:.5,z:3.6,armed:!0,talk:F=>At("Vieille dame",s().moul?"Le moulin tourne ! La derni\xE8re fois, j\u2019avais encore mes dents.":"Ce moulin n\u2019a plus tourn\xE9 depuis que la lumi\xE8re est partie. Il attend, comme moi.",{actor:F})});let[A,O]=e.m.pts.porte;t.thing(A,O,1.35,"Frapper",async()=>{we("hit"),await $e()},()=>!s().cad),t.thing(A,O,1.35,"Entrer",async()=>{we("door"),await We("atelier")},()=>s().cad),t.exits.push({x:.3,y:-9.3,r:1.5,fn:async()=>{if(s().cad&&!s().flb)return await o("Pas encore. D\u2019abord, les trois r\xE9verb\xE8res de la place."),t.walk(r,.3,-7,"walk");await We("quais",[-.3,-6.8],qt)}}),t.enc=null},async first(){s().b0=1,t.lock++,await Je(900),await h(),await x("tison","Ouf\u2026 ouf\u2026 C\u2019est haut, Montmartre.","sad"),await x("aurele","Horlogerie Cadence\u2026 L\xE0, la maison \xE0 la grande horloge. Allons frapper."),await m(),t.lock--}},atelier:{mus:"atelier",t:["Horlogerie Cadence","Quarante-deux pendules, aucune \xE0 l\u2019heure"],start:[-4.2,-1],ry:1.2,set(){e.lamps([1],!0),ie.lamps.atelier=[1,0,0],t.amb=F=>{let U=ut(...e.m.lamps[0].p);Le()<F*45&&e.fx.flame(U.x+(Le()-.5)*.7,U.y-.4,U.z-.25,.75),se([1,.75,.4],2,.07)(F)};let[A,O]=e.m.exits.butte;t.thing(-5,-1.4,1.5,"Sortir",async()=>{we("door"),await We("butte",[4.9,-.4],.4)}),M("a1",-4.7,3.1,{cafe:1,sels:1}),t.npc("cad","cadence",1.4,2.4,{ry:0,armed:!0,talk:async F=>{let U=($,J)=>At("M\xE8re Cadence",$,{actor:F,mood:J});if(Xn(),Nn("repos"),s().fin)return U("\xC9coute ! Elles sonnent toutes en m\xEAme temps. Soixante ans que j\u2019attends \xE7a.","smile");s().flb?s().mou?s().flo?await U("Quand tu seras devant le Baron, ne regarde pas son masque. Regarde ses mains. On reconna\xEEt toujours quelqu\u2019un \xE0 ses mains.","sad"):await U("Dans les catacombes, les lampes se r\xE9pondent. Quand tu en touches une, regarde ce que font les autres."):await U("Notre-Dame a ses propres gardiens. Lis bien ce qui est grav\xE9 l\xE0-haut, les b\xE2tisseurs ne parlaient jamais pour rien dire."):await U("Asseyez-vous, reprenez des forces. Il vous manque encore des lumi\xE8res sur la place, et l\u2019une d\u2019elles est l\xE0-haut, pr\xE8s du moulin."),Ft("\xC9quipe repos\xE9e"),s().pan||(s().pan=1,await v({festin:1}))}}),t.enc=null}},quais:{mus:"quais",t:["Les quais de Seine","Au pied du ballon"],start:[0,-6.6],ry:qt,set(){S(),y(),t.amb=ee(se([.6,.7,1],2)),ne(3.9,-6,-.3),M("q1",6.1,-3.4,{so:140,croissant:2});let[A,O]=d("libraire");t.npc("anat","libraire",A,O,{ry:.9,label:"Acheter",talk:He}),t.npc("barque","barque",Q[0],Q[1],{z:Q[2],solid:0,noblob:1,ry:.12}),t.npc("pech","pecheur",7,4.5,{ry:qt-.3,talk:$=>At("P\xE8re Goujon",s().fin?"Les poissons voient clair, maintenant. Ils \xE9vitent mon hame\xE7on.":s().tis?s().flb?s().sera?s().mou?s().flo?"Quand le Baron avale la lumi\xE8re, ne faites pas les braves. D\xE9fendez-vous.":"Les squelettes d\u2019en bas ? La pierre les casse, et leur chef n\u2019aime pas les flammes.":"Les mouchettes craignent le feu, et les grands oiseaux craignent l\u2019orage. C\u2019est la Seine qui me l\u2019a dit.":"Entends-tu la demoiselle du ballon ? Elle crie sur des rats depuis dix minutes.":"Montmartre ? Le passage est en bas du quai, devant toi. Puis tu montes. Longtemps.":"Le r\xE9verb\xE8re, petit. Moi, je garde ton bateau.",{actor:$})}),t.npc("enf","enfant",-4.5,-4.3,{ry:.5,talk:async $=>{let J=(L,ae)=>At("Lison",L,{actor:$,mood:ae}),Se=["lu_butte","lu_galerie","lu_cata"].filter(L=>s()[L]).length;return s().rub?J("Elles dorment dans ma lanterne. Elles ronflent un peu.","smile"):Se===3?(await J("Mes trois lucioles ! Tu les as toutes retrouv\xE9es !","smile"),await J("Tiens, c\u2019est mon ruban porte-bonheur. Il va avec ton \xE9charpe."),s().rub=1,v({ruban:1})):s().enf?J(`Tu en as ${Se} sur trois. Un moulin, une cloche, un endroit qui fait peur !`):(s().enf=1,await J("Mes lucioles se sont enfuies quand tout est devenu noir\u2026 Il y en avait trois.","sad"),J("Une aimait les moulins, une aimait les cloches, et la derni\xE8re est la plus courageuse : elle aime les endroits qui font peur."))}}),t.exits.push({x:-.2,y:-9,r:1.35,fn:async()=>{if(!s().tis)return await o("Je ne vois pas \xE0 deux m\xE8tres. D\u2019abord, un peu de lumi\xE8re."),t.walk(r,-.2,-6.8);await We("butte",[.3,-7.4],qt)}});let[F,U]=e.m.exits.cata;if(t.thing(F,U,1.9,"Entrer",async()=>{if(!s().mou)return we("no"),o("La grille des catacombes. Ferm\xE9e \xE0 double tour, et j\u2019aime autant.");we("door"),s().cleo||(s().cleo=1,await l("Moufle tourne la vieille cl\xE9. La grille g\xE9mit et s\u2019ouvre.")),await We("cata")}),Ue=W([["rat","mouchette"],["mouchette","mouchette","rat"],["rat","rat"]],"b_quais"),t.enc=s().tis?Ue:null,s().sera)me();else if(s().flb){let[$,J]=d("seraphine");t.npc("sera","seraphine",$+.6,J-.5,{ry:qt*.5}),t.npc("r1","rat",$+2.2,J-.3,{ry:-qt*.5}),t.npc("r2","rat",$+2,J-1.5,{ry:-qt*.6}),t.exits.push({x:0,y:1.2,r:4.2,fn:async()=>{s().sera||await Ne()}})}}},galerie:{mus:"galerie",t:["Notre-Dame","Galerie des Chim\xE8res"],start:[-5.4,-2.6],ry:1.3,set(){if(y(),S(),t.amb=se([.8,.7,1],3),ne(4.6,-4.8,-.4),M("g1",6.9,1,{cafe:1,so:160}),j(5.6,3.6,1.2),!s().mou){let[A,O,F]=d("socle"),U=t.npc("mou","moufle",A,O,{z:F,ry:0,solid:0,st:"statue",noblob:1});U.rig.stone=1,U.update(1),t.thing(A,O-1.5,1.2,"Lire",async()=>{await l("Sur le socle, une inscription : \xAB Salue d\u2019abord le couchant, \xE0 ta gauche. Puis le levant, \xE0 ta droite. Et finis par le nord, face \xE0 la ville. \xBB")},()=>!s().mou)}t.thing(8,2.4,1.5,"Examiner",()=>l("Une tr\xE8s vieille cloche de bronze, verdie par les pluies."),()=>s().mou),t.thing(-6.6,-2.6,1.3,"Redescendre",()=>We("quais",[-.8,3.6],qt)),t.enc=W([["mouchette","mouchette"],["mouchette","rat","mouchette"]],"b_galerie")}},cata:{mus:"cata",t:["Les catacombes","L\u2019Empire des Ombres"],start:[-6.2,.4],ry:1.2,set(){y(),t.amb=se([.3,1,.85],7,.12),ne(-1.4,-6.6,.2),M("c1",5.7,4,ie.gear.includes("perche2")?{so:400}:{perche2:1}),M("c2",-6.2,4.1,{griffe2:1,macaron:1}),j(5.9,1.2,1.3),e.m.lamps.forEach(U=>{let $=+U.g[1];t.thing(U.p[0],U.p[1],1.35,"Toucher",()=>ue($),()=>!s().porte)}),t.thing(-1.9,4.7,1.2,"Lire",()=>l("Grav\xE9 dans la pierre : \xAB La lampe du milieu ne pense qu\u2019\xE0 elle-m\xEAme. Les deux autres ont toujours un mot pour leur voisine. \xBB En dessous, une fl\xE8che d\xE9signe la droite de l\u2019arche."),()=>!s().porte),R={on:!s().porte},t.upd.push(U=>{if(R.on)for(let $=0;$<3;$++)Le()<U*40&&e.fx.smoke((Le()-.5)*2.6,.2+Le()*2.2,-5.7,1.5,[.02,.01,.04],.75);!s().flo&&Le()<U*50&&e.fx.flame(0,1.35,-7.1,1,T.o.c)}),t.thing(0,5,1.3,"Avancer",async()=>{if(!s().porte)return o("Une ombre \xE9paisse bouche l\u2019arche. Il faut que les trois lampes br\xFBlent en m\xEAme temps.");await Fe()});let[A,O]=e.m.exits.quais;t.thing(-7.2,.6,1.2,"Remonter",()=>We("quais",[5.4,-1.2],-.8)),t.enc=W([["ossifer","mouchette"],["ossifer","ossifer"],["rat","ossifer","rat"]],"b_cata");let F=t.enc;t.enc=()=>s().porte&&Le()<.4||Le()<.25?null:async()=>{let U=[["ossifer","mouchette"],["ossifer","ossifer"],["rat","ossifer","rat"]];if(s().flo)return;let $=await n.run({foes:U[Le()*3|0],plate:"b_cata"});if($==="lose")return q()}}},tour:{mus:"tour",t:["La tour Eiffel","Au sommet, sous le soleil noir"],start:[0,-4.4],ry:qt,set(){e.lamps([0,0,0],!0),y(),t.amb=se([1,.4,.9],8,.12),ne(-3.6,-6.2),e.props.add(Me),Me.s=1,t.upd.push(_e),t.npc("baron","baron",0,1.9,{ry:0,armed:!0,solid:1}),t.exits.push({x:0,y:1.2,r:2.7,fn:E}),t.enc=null,t.thing(0,-7.2,1.2,"Redescendre",async()=>{await vr("Quitter la tour ?",["Retourner aux quais","Rester"],{auto:1})===0&&await We("quais",[0,2.5],0)})}}};async function We(A,O,F){await Ht(!0,380),Ze("#hud").hidden=!1,t.clear(),t.enc=null;let U=Pe[A];ie.scene=A,await e.plate(A),e.m.block=e.m.block.filter(Se=>!Se.id),e.lamps(ie.lamps[A]||[0,0,0],!0),r.g.visible=!0,r.set("idle"),t.z=A==="atelier"?1.12:A==="tour"?1.02:1.3;let $=O||U.start;t.h=0,O&&O[2]&&(t.h=O[2]),U.set(),A==="quais"&&!s().arr&&t.npcs.barque.g.position.copy(ut(7.4,21,-2.1)),t.place($[0],$[1],t.height($[0],$[1],ie.atz&&O===ie.at?ie.atz:0),F??U.ry),e.view.z=t.z*1.12,U.mus,oe(),ie.at=[$[0],$[1]],A!=="atelier"&&cn(),Ze("#bA").textContent="Agir",await Ht(!1,420),A==="quais"&&!s().arr&&(r.g.visible=!1),Lu(...U.t),A==="butte"&&!s().b0&&U.first(),A==="quais"&&!s().arr&&(t.lock++,ye().catch(Se=>console.error("ERR arrivee",Se)).finally(()=>{t.lock--}));let J={butte:["b_butte","atelier"],quais:["b_quais","galerie"],galerie:["b_galerie"],cata:["b_cata"],tour:["b_tour"]}[A]||[];(async()=>{for(let Se of J)await e.load(Se).catch(()=>0)})()}async function he(){Ze("#hud").hidden=!0,r.g.visible=!1,t.clear(),await e.plate("pano"),e.lamps([1],!0),e.ease=.4,e.view={x:1100,y:620,z:1.35},e.want={x:1180,y:520,z:1.05},await Ht(!1,1200),await l("On raconte que dans chaque r\xE9verb\xE8re de Paris habite une lueur."),await l("Une petite flamme vivante, n\xE9e du r\xEAve d\u2019un passant. C\u2019est gr\xE2ce \xE0 elles qu\u2019on appelle Paris la Ville Lumi\xE8re."),await l("Ce soir de d\xE9cembre, un gar\xE7on remonte la Seine, seul sur son bateau, pour la voir enfin de ses propres yeux."),we("off"),e.lamps([0]),e.darkT=.72,we("dark"),await Je(2400),await l("Il arrive une minute trop tard."),await Je(300),e.ease=4,e.darkT=1,await We("quais",[4.3,4.5],qt)}return{go:We,intro:he,objectif:oe,Z:Pe,over:q,lit:c}}var Ot=new Ha(Ze("#jeu"));_t.stage=Ot;var ot=new Za(Ot),Ei=new Ja(Ot),br={S:Ot,F:ot,battle:Ei},D1=JSON.stringify(ie),eo=Uu(br);br.story=eo;Ei.game=br;window.__g={G:ie,S:Ot,F:ot,battle:Ei,story:eo,game:br};var Lc=0,Dc=0,Ka=0;function Fu(i){requestAnimationFrame(Fu);let e=Math.min(.05,(i-Lc)/1e3||.016),t=i-Lc;if(Lc=i,U1(i),!window.__pause){try{Ei.tick?Ei.tick(e*(window.__fast?2:1)):Ot.m&&ot.update(e),Ot.frame(e)}catch(n){console.error("ERR boucle",n)}Ot.m&&!Ze("#ui .titre")&&(ie.time+=e),t<200&&(Ka=Ka*.97+t*.03,Ka>27&&++Dc>120&&(Ot.dpr||2)>1?(Ot.dpr=Math.max(1,(Ot.dpr||Math.min(2,devicePixelRatio))-.25),Ot.resize(),Dc=0):Ka<=27&&(Dc=0))}}var Mr={},Nu=0,Qa=!1;function U1(i){let e=null;try{for(let c of navigator.getGamepads?.()||[])if(c&&c.connected){e=c;break}}catch{}if(!e){Qa&&(Qa=!1,ot.input.x=ot.input.y=0);return}let t=c=>!!e.buttons[c]?.pressed,n=c=>Math.abs(c)<.25?0:c,s=c=>{let u=t(c),d=Mr[c];return Mr[c]=u,u&&!d},r=n(e.axes[0]||0)+(t(15)?1:0)-(t(14)?1:0),a=-n(e.axes[1]||0)+(t(12)?1:0)-(t(13)?1:0),o=Math.hypot(r,a);if(o>1&&(r/=o,a/=o),s(0)&&(Si(),Fs()||(_t.list?_t.list.ok():ot.act())),s(1)&&Ze("#ui .ret")?.click(),s(9)){let c=Ze("#ui .ret");c?c.click():Fc()}let l=_t.list?a>.5||r<-.5?-1:a<-.5||r>.5?1:0:0;l&&(l!==Mr.d||i>Nu)&&(_t.list.mv(l),Nu=i+(l!==Mr.d?380:150)),Mr.d=l,li===null&&(o>0||Qa)&&(ot.input.x=_t.list?0:r,ot.input.y=_t.list?0:a),Qa=o>0}addEventListener("gamepadconnected",()=>Ft("<b>Manette connect\xE9e</b><br>Stick ou croix pour bouger, A pour agir, B pour revenir, Start pour le menu",4200));requestAnimationFrame(Fu);addEventListener("resize",()=>Ot.resize());document.addEventListener("visibilitychange",()=>Iu(document.hidden));var gn={},to=Ze("#joy"),Ou=Ze("#joy i"),li=null,Uc=0,Nc=0;var ku=()=>{if(li!==null)return;let i=(gn.ArrowRight||gn.KeyD?1:0)-(gn.ArrowLeft||gn.KeyA?1:0),e=(gn.ArrowUp||gn.KeyW?1:0)-(gn.ArrowDown||gn.KeyS?1:0),t=Math.hypot(i,e)||1,n=gn.ShiftLeft?.5:1;ot.input.x=_t.list?0:i/t*n,ot.input.y=_t.list?0:e/t*n};addEventListener("keydown",i=>{if(i.repeat&&!/Arrow/.test(i.code))return;gn[i.code]=1;let e=_t.list;if(/Arrow|Space/.test(i.code)&&i.preventDefault(),/Enter|Space|KeyE/.test(i.code)){if(Si(),i.preventDefault(),Fs())return;if(e)return e.ok();ot.act()}else if(e&&/ArrowUp|ArrowLeft|KeyW/.test(i.code))e.mv(-1);else if(e&&/ArrowDown|ArrowRight|KeyS/.test(i.code))e.mv(1);else if(/Escape|KeyM|Backspace/.test(i.code)){let t=Ze("#ui .ret");t?t.click():Fc()}ku()});addEventListener("keyup",i=>{gn[i.code]=0,ku()});addEventListener("blur",()=>{for(let i in gn)gn[i]=0;li=null,to.hidden=!0,ot.input.x=ot.input.y=0});var no=Ze("#jeu");no.addEventListener("pointerdown",i=>{if(Si(),!Fs()){if(Ei.tick){Ei.tap(i.clientX,i.clientY);return}ot.lock||li!==null||(li=i.pointerId,no.setPointerCapture?.(li),Uc=i.clientX,Nc=i.clientY,to.hidden=!1,to.style.transform=`translate(${Uc}px,${Nc}px)`,Ou.style.transform="")}});no.addEventListener("pointermove",i=>{if(i.pointerId!==li)return;let e=i.clientX-Uc,t=i.clientY-Nc,n=Math.hypot(e,t),s=52;n>s&&(e*=s/n,t*=s/n),Ou.style.transform=`translate(${e}px,${t}px)`,ot.input.x=e/s,ot.input.y=-t/s});var N1=i=>{i.pointerId===li&&(li=null,to.hidden=!0,ot.input.x=ot.input.y=0)};for(let i of["pointerup","pointercancel","lostpointercapture"])no.addEventListener(i,N1);Ze("#ui").addEventListener("pointerdown",i=>{Si(),i.target.closest(".bulle")&&Fs()});Ze("#bA").addEventListener("pointerdown",i=>{i.preventDefault(),Si(),Fs()||ot.act()});Ze("#bM").addEventListener("click",()=>Fc());document.addEventListener("contextmenu",i=>i.preventDefault());function Fc(){if(ot.lock||Ei.tick||Ze(".modal"))return;ot.lock++,ot.input.x=ot.input.y=0,we("ok");let i=rt('<div class="modal"><div class="win menu"><nav></nav><section></section></div></div>',Ze("#ui")),e=i.querySelector("nav"),t=i.querySelector("section"),n=()=>{i.remove(),_t.list=null,ot.lock--},s={\u00C9quipe(){t.innerHTML=ie.team.map(l=>{let c=Fn(l),u=ie.party[l],d=ie.gear.filter(h=>qn[h].w===l).map(h=>qn[h].n);return`<article><header><h3>${wn[l].n}</h3><span>${wn[l].r}, niveau ${u.lv}</span></header><div class="jauges"><label>PV ${u.hp}/${c.hp}${Ya(u.hp,c.hp,"pv")}</label><label>PM ${u.pm}/${c.pm}${Ya(u.pm,c.pm,"pm")}</label><label>Exp. ${u.xp}/${ks(u.lv)}${Ya(u.xp,ks(u.lv),"xp")}</label></div><p>Attaque ${c.atk}, magie ${c.mag}, d\xE9fense ${c.def}, vitesse ${c.spd}</p><p>${[wn[l].w,...d].slice(d.length?1:0).join(", ")}</p><p class="pouv">${Ji(l).map(h=>mn[h].n).join(", ")}</p></article>`}).join("")},Objets(){t.innerHTML=`<p class="so">${ie.so} sous</p>`;let l=Object.keys(ie.items);l.length||(t.innerHTML+="<p>Le sac est vide. Anatole, sur les quais, vend de quoi le remplir.</p>");for(let c of l){let u=pn[c],d=rt(`<button class="li"><span>${u.n}<small>${u.d}</small></span><em>\xD7${ie.items[c]}</em></button>`,t);d.onclick=async()=>{let h=f=>{let m=Fn(f),x=ie.party[f];u.hp&&(x.hp=Math.min(m.hp,x.hp+u.hp)),u.pm&&(x.pm=Math.min(m.pm,x.pm+u.pm)),u.rev&&(x.hp=Math.max(x.hp,Math.round(m.hp*.5)))};if(u.all)ie.team.forEach(h);else{i.style.visibility="hidden";let f=await vr(`${u.n} : pour qui ?`,[...ie.team.map(m=>`${wn[m].n} (${ie.party[m].hp}/${Fn(m).hp} PV, ${ie.party[m].pm}/${Fn(m).pm} PM)`),"Annuler"]);if(i.style.visibility="",f>=ie.team.length){s.Objets(),ln(i);return}h(ie.team[f])}oi(c,-1),we("heal"),s.Objets(),ln(i)}}},Qu\u00EAte(){let l=ie.f,c=(u,d,h)=>`<li class="${u?"fait":""}"><b>${d}</b><span>${h}</span></li>`;t.innerHTML=`<p class="so">${Ze("#but").textContent}</p><ul class="quete">${c(l.flb,"Flamme de la Butte",l.flb?"Retrouv\xE9e au moulin de Montmartre":"\xC0 Montmartre, d\u2019apr\xE8s M\xE8re Cadence")}${c(l.flc,"Flamme de la Cit\xE9",l.flc?"Reprise \xE0 la Stryge de suie":"Quelque part \xE0 Notre-Dame")}${c(l.flo,"Flamme des Ombres",l.flo?"Confi\xE9e par le Veilleur d\u2019Os":"Sous la terre de Paris")}${c(l.fin,"Le Grand Phare",l.fin?"Rallum\xE9, avec le Baron":"Au sommet de la tour Eiffel")}${l.enf?c(l.rub,"Les lucioles de Lison",l.rub?"Rendues \xE0 Lison":`${["lu_butte","lu_galerie","lu_cata"].filter(u=>l[u]).length} sur 3 retrouv\xE9es`):""}</ul>`},Options(){t.innerHTML="";let l=(c,u)=>{let d=rt(`<button class="li">${c}</button>`,t);d.onclick=u};l(Cc()?"Couper les bruitages":"Remettre les bruitages",()=>{Pu(!Cc()),s.Options(),ln(i)}),document.fullscreenEnabled&&l(document.fullscreenElement?"Quitter le plein \xE9cran":"Passer en plein \xE9cran",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{Ft("Le plein \xE9cran n\u2019est pas autoris\xE9 ici.")}s.Options(),ln(i)}),l("Retour \xE0 l\u2019\xE9cran-titre",async()=>{n(),ot.lock++,await Ht(!0),ot.lock--,Oc()}),rt('<p class="aide">Au doigt : glisser n\u2019importe o\xF9 sur le d\xE9cor pour marcher ou courir, bouton de droite pour agir. Au clavier : fl\xE8ches, Entr\xE9e, \xC9chap. \xC0 la manette : stick ou croix, A pour agir, B pour revenir, Start pour le menu. La partie se sauvegarde \xE0 chaque changement de lieu et pr\xE8s de R\xE9glisse, le chat \xE0 la queue lumineuse.</p>',t)}},r=null,a=l=>{r=l,[...e.children].forEach(c=>c.classList.toggle("on",c.textContent===l)),s[l](),ln(i)};Object.keys(s).forEach(l=>{let c=rt(`<button>${l}</button>`,e);c.onclick=()=>{we("move"),a(l)}});let o=rt('<button class="ret">Fermer</button>',e);o.onclick=()=>{we("no"),n()},i.onclick=l=>{l.target===i&&n()},a("\xC9quipe")}async function Oc(){Ze("#hud").hidden=!0,ot.clear(),ot.hero.g.visible=!1,ot.lock=1,ot.enc=null,await Ot.plate("pano"),Ot.lamps([1],!0),Ot.ease=.25,Ot.view={x:1130,y:500,z:1},Ot.want={x:1260,y:470,z:1.14};let e=ja(),t=0;ot.upd=[c=>{t+=c,Ot.lampT[0]=.72+.28*Math.sin(t*.5),Math.random()<c*3&&Ot.fx.emit({x:(Math.random()-.5)*50,y:4+Math.random()*6,z:-20-Math.random()*30,vy:.6,w:2,l:7,s:.45,s1:.1,c:[1,.75,.35],a:.7})}];let n=rt('<div class="titre"><div><h1>Lueurs <small>de</small> Lut\xE8ce</h1><p>Une qu\xEAte dans le Paris des r\xE9verb\xE8res</p></div><div class="m"></div></div>',Ze("#ui")),s=n.querySelector(".m"),r=(c,u)=>{let d=rt(`<button class="li win">${c}</button>`,s);d.onclick=async()=>{Si(),we("ok"),_t.list=null,s.remove(),await Ht(!0,600),n.remove(),u()}};e&&r("Continuer",async()=>{yr(e),await eo.go(ie.scene,ie.at),ot.lock=0}),r("Nouvelle partie",async()=>{yr(JSON.parse(D1)),Bs("aurele"),ie.party.aurele.hp=Fn("aurele").hp,oi("croissant",2),await eo.intro(),ot.lock=Math.max(0,ot.lock-1)});let a=()=>{try{return localStorage.getItem("lueurs_nf")==="1"}catch{return!!window.__nofight}};window.__nofight=a();let o=rt('<button class="li win"></button>',s),l=()=>{o.textContent="Combats : "+(window.__nofight?"\xE9vit\xE9s":"activ\xE9s")};l(),o.onclick=()=>{Si(),we("move"),window.__nofight=!window.__nofight;try{localStorage.setItem("lueurs_nf",window.__nofight?"1":"0")}catch{}l()},ln(s),Ze("#charge")?.remove(),await Ht(!1,900)}br.title=Oc;Oc().catch(i=>{console.error("ERR titre",i);let e=Ze("#charge");e&&(e.innerHTML="<p>Le d\xE9cor n\u2019a pas pu se charger. V\xE9rifiez la connexion, puis rechargez la page.</p>")});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
