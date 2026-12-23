import{c as J,r as l,j as e,E as qe,R as $e}from"./index-CFjxxo-w.js";import{v as Me,I as Xe,F as pe,a as ie,b as F,W as Ye,B as ae,S as _e,V as y,c as Ze,U as me,d as xe,e as Ee,M as Je,f as W,L as Ke,g as Qe,h as G,u as et,C as tt,_ as ge,i as st,E as nt,j as te,k as rt,O as ot,T as Ae,l as it,H as k,D as at,m as ct,n as lt,o as Le}from"./Lightformer-DZEQJt0_.js";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt=J("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ut=J("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ht=J("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ft=J("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),Ce=Me>=125?"uv1":"uv2",be=new ae,X=new y;class ce extends Xe{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const s=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],o=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(o),this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(t,2))}applyMatrix4(s){const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(s),o.applyMatrix4(s),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(s){let t;s instanceof Float32Array?t=s:Array.isArray(s)&&(t=new Float32Array(s));const o=new ie(t,6,1);return this.setAttribute("instanceStart",new F(o,3,0)),this.setAttribute("instanceEnd",new F(o,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(s,t=3){let o;s instanceof Float32Array?o=s:Array.isArray(s)&&(o=new Float32Array(s));const r=new ie(o,t*2,1);return this.setAttribute("instanceColorStart",new F(r,t,0)),this.setAttribute("instanceColorEnd",new F(r,t,t)),this}fromWireframeGeometry(s){return this.setPositions(s.attributes.position.array),this}fromEdgesGeometry(s){return this.setPositions(s.attributes.position.array),this}fromMesh(s){return this.fromWireframeGeometry(new Ye(s.geometry)),this}fromLineSegments(s){const t=s.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ae);const s=this.attributes.instanceStart,t=this.attributes.instanceEnd;s!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(s),be.setFromBufferAttribute(t),this.boundingBox.union(be))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _e),this.boundingBox===null&&this.computeBoundingBox();const s=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(s!==void 0&&t!==void 0){const o=this.boundingSphere.center;this.boundingBox.getCenter(o);let r=0;for(let n=0,i=s.count;n<i;n++)X.fromBufferAttribute(s,n),r=Math.max(r,o.distanceToSquared(X)),X.fromBufferAttribute(t,n),r=Math.max(r,o.distanceToSquared(X));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(s){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(s)}}class Ne extends ce{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(s){const t=s.length-3,o=new Float32Array(2*t);for(let r=0;r<t;r+=3)o[2*r]=s[r],o[2*r+1]=s[r+1],o[2*r+2]=s[r+2],o[2*r+3]=s[r+3],o[2*r+4]=s[r+4],o[2*r+5]=s[r+5];return super.setPositions(o),this}setColors(s,t=3){const o=s.length-t,r=new Float32Array(2*o);if(t===3)for(let n=0;n<o;n+=t)r[2*n]=s[n],r[2*n+1]=s[n+1],r[2*n+2]=s[n+2],r[2*n+3]=s[n+3],r[2*n+4]=s[n+4],r[2*n+5]=s[n+5];else for(let n=0;n<o;n+=t)r[2*n]=s[n],r[2*n+1]=s[n+1],r[2*n+2]=s[n+2],r[2*n+3]=s[n+3],r[2*n+4]=s[n+4],r[2*n+5]=s[n+5],r[2*n+6]=s[n+6],r[2*n+7]=s[n+7];return super.setColors(r,t),this}fromLine(s){const t=s.geometry;return this.setPositions(t.attributes.position.array),this}}class le extends Ze{constructor(s){super({type:"LineMaterial",uniforms:me.clone(me.merge([xe.common,xe.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ee(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${Me>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(s)}}const se=new W,ve=new y,ye=new y,w=new W,M=new W,z=new W,ne=new y,re=new Qe,_=new Ke,je=new y,Y=new ae,Z=new _e,B=new W;let I,D;function Se(h,s,t){return B.set(0,0,-s,1).applyMatrix4(h.projectionMatrix),B.multiplyScalar(1/B.w),B.x=D/t.width,B.y=D/t.height,B.applyMatrix4(h.projectionMatrixInverse),B.multiplyScalar(1/B.w),Math.abs(Math.max(B.x,B.y))}function pt(h,s){const t=h.matrixWorld,o=h.geometry,r=o.attributes.instanceStart,n=o.attributes.instanceEnd,i=Math.min(o.instanceCount,r.count);for(let c=0,m=i;c<m;c++){_.start.fromBufferAttribute(r,c),_.end.fromBufferAttribute(n,c),_.applyMatrix4(t);const j=new y,g=new y;I.distanceSqToSegment(_.start,_.end,g,j),g.distanceTo(j)<D*.5&&s.push({point:g,pointOnLine:j,distance:I.origin.distanceTo(g),object:h,face:null,faceIndex:c,uv:null,[Ce]:null})}}function mt(h,s,t){const o=s.projectionMatrix,n=h.material.resolution,i=h.matrixWorld,c=h.geometry,m=c.attributes.instanceStart,j=c.attributes.instanceEnd,g=Math.min(c.instanceCount,m.count),x=-s.near;I.at(1,z),z.w=1,z.applyMatrix4(s.matrixWorldInverse),z.applyMatrix4(o),z.multiplyScalar(1/z.w),z.x*=n.x/2,z.y*=n.y/2,z.z=0,ne.copy(z),re.multiplyMatrices(s.matrixWorldInverse,i);for(let b=0,P=g;b<P;b++){if(w.fromBufferAttribute(m,b),M.fromBufferAttribute(j,b),w.w=1,M.w=1,w.applyMatrix4(re),M.applyMatrix4(re),w.z>x&&M.z>x)continue;if(w.z>x){const f=w.z-M.z,u=(w.z-x)/f;w.lerp(M,u)}else if(M.z>x){const f=M.z-w.z,u=(M.z-x)/f;M.lerp(w,u)}w.applyMatrix4(o),M.applyMatrix4(o),w.multiplyScalar(1/w.w),M.multiplyScalar(1/M.w),w.x*=n.x/2,w.y*=n.y/2,M.x*=n.x/2,M.y*=n.y/2,_.start.copy(w),_.start.z=0,_.end.copy(M),_.end.z=0;const N=_.closestPointToPointParameter(ne,!0);_.at(N,je);const A=G.lerp(w.z,M.z,N),d=A>=-1&&A<=1,T=ne.distanceTo(je)<D*.5;if(d&&T){_.start.fromBufferAttribute(m,b),_.end.fromBufferAttribute(j,b),_.start.applyMatrix4(i),_.end.applyMatrix4(i);const f=new y,u=new y;I.distanceSqToSegment(_.start,_.end,u,f),t.push({point:u,pointOnLine:f,distance:I.origin.distanceTo(u),object:h,face:null,faceIndex:b,uv:null,[Ce]:null})}}}class Pe extends Je{constructor(s=new ce,t=new le({color:Math.random()*16777215})){super(s,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const s=this.geometry,t=s.attributes.instanceStart,o=s.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let i=0,c=0,m=t.count;i<m;i++,c+=2)ve.fromBufferAttribute(t,i),ye.fromBufferAttribute(o,i),r[c]=c===0?0:r[c-1],r[c+1]=r[c]+ve.distanceTo(ye);const n=new ie(r,2,1);return s.setAttribute("instanceDistanceStart",new F(n,1,0)),s.setAttribute("instanceDistanceEnd",new F(n,1,1)),this}raycast(s,t){const o=this.material.worldUnits,r=s.camera;r===null&&!o&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const n=s.params.Line2!==void 0&&s.params.Line2.threshold||0;I=s.ray;const i=this.matrixWorld,c=this.geometry,m=this.material;D=m.linewidth+n,c.boundingSphere===null&&c.computeBoundingSphere(),Z.copy(c.boundingSphere).applyMatrix4(i);let j;if(o)j=D*.5;else{const x=Math.max(r.near,Z.distanceToPoint(I.origin));j=Se(r,x,m.resolution)}if(Z.radius+=j,I.intersectsSphere(Z)===!1)return;c.boundingBox===null&&c.computeBoundingBox(),Y.copy(c.boundingBox).applyMatrix4(i);let g;if(o)g=D*.5;else{const x=Math.max(r.near,Y.distanceToPoint(I.origin));g=Se(r,x,m.resolution)}Y.expandByScalar(g),I.intersectsBox(Y)!==!1&&(o?pt(this,t):mt(this,r,t))}onBeforeRender(s){const t=this.material.uniforms;t&&t.resolution&&(s.getViewport(se),this.material.uniforms.resolution.value.set(se.z,se.w))}}class xt extends Pe{constructor(s=new Ne,t=new le({color:Math.random()*16777215})){super(s,t),this.isLine2=!0,this.type="Line2"}}const gt=l.forwardRef(function({points:s,color:t=16777215,vertexColors:o,linewidth:r,lineWidth:n,segments:i,dashed:c,...m},j){var g,x;const b=et(d=>d.size),P=l.useMemo(()=>i?new Pe:new xt,[i]),[E]=l.useState(()=>new le),N=(o==null||(g=o[0])==null?void 0:g.length)===4?4:3,A=l.useMemo(()=>{const d=i?new ce:new Ne,T=s.map(f=>{const u=Array.isArray(f);return f instanceof y||f instanceof W?[f.x,f.y,f.z]:f instanceof Ee?[f.x,f.y,0]:u&&f.length===3?[f[0],f[1],f[2]]:u&&f.length===2?[f[0],f[1],0]:f});if(d.setPositions(T.flat()),o){t=16777215;const f=o.map(u=>u instanceof tt?u.toArray():u);d.setColors(f.flat(),N)}return d},[s,i,o,N]);return l.useLayoutEffect(()=>{P.computeLineDistances()},[s,P]),l.useLayoutEffect(()=>{c?E.defines.USE_DASH="":delete E.defines.USE_DASH,E.needsUpdate=!0},[c,E]),l.useEffect(()=>()=>{A.dispose(),E.dispose()},[A]),l.createElement("primitive",ge({object:P,ref:j},m),l.createElement("primitive",{object:A,attach:"geometry"}),l.createElement("primitive",ge({object:E,attach:"material",color:t,vertexColors:!!o,resolution:[b.width,b.height],linewidth:(x=r??n)!==null&&x!==void 0?x:1,dashed:c,transparent:N===4},m)))}),oe={poles:{id:"poles",name:"قطبا المغناطيس المقعران (N - S)",role:"توليد مجال مغناطيسي منتظم الكثافة على هيئة أنصاف أقطار في حيز دوران الملف.",examWhy:"علل تقعير الأقطاب: لجعل خطوط الفيض أنصاف أقطار فيكون مستوى الملف موازياً دائماً للفيض (sin 90° = 1)، فيظل عزم الازدواج (BIAN) معتمداً على شدة التيار فقط ويكون التدريج منتظماً."},core:{id:"core",name:"أسطوانة الحديد المطاوع الثابتة",role:"تعمل على تجميع وتركيز خطوط الفيض المغناطيسي داخل الملف (وهي ثابتة لا تدور).",examWhy:"علل وجود قلب حديد مطاوع: لارتفاع نفاذيته المغناطيسية فيزيد كثافة الفيض B وتزداد حساسية الجلفانومتر (S = θ / I)."},coil:{id:"coil",name:"إطار الألومنيوم وملف النحاس الرفيع",role:"يدور الإطار عند مرور التيار في لفات النحاس بتأثير قوتي عزم الازدواج المتضادتين.",examWhy:"يصنع الإطار من الألومنيوم لأنه خفيف وغير مغناطيسي ويساعد على سرعة استقرار المؤشر وتخميد الاهتزاز."},springs:{id:"springs",name:"الملفان الزنبركيان وحوامل العقيق",role:"زوج من البرونز الفسفوري أعلى وأسفل الملف، يرتكز المحور على حوامل من العقيق.",examWhy:"3 وظائف للزنبركين: (1) مدخل ومخرج للتيار، (2) توليد عزم ليّ يعادل عزم الازدواج فيثبت المؤشر، (3) إعادة المؤشر للصفر عند قطع التيار. وحوامل العقيق لتقليل الاحتكاك."},pointer:{id:"pointer",name:"المؤشر الخفيف وتدريج صفر المنتصف",role:"مؤشر ألومنيوم مثبت على الملف يتحرك فوق تدريج منتظم صفره في المنتصف.",examWhy:"علل صفر التدريج في المنتصف: لتحديد اتجاه التيار المستمر (يميناً أو يساراً) بالإضافة لقياس شدته."},shunt:{id:"shunt",name:"مجزئ التيار على التوازي (Rs — تحويل لأميتر)",role:"مقاومة صغيرة جداً توصل على التوازي مع ملف الجلفانومتر ليمر بها معظم التيار الكبير.",examWhy:"يحمي ملف الجلفانومتر من الانصهار ويزيد مدى القياس ويقلل المقاومة الكلية للجهاز فتزداد دقة القياس."}};function we(h,s){const t=new ct,o=1.18,r=2.25,n=.78;if(h)if(s){const c=Math.asin(n/o),m=-Math.cos(c)*o;t.moveTo(-r,-n),t.lineTo(m,-n),t.absarc(0,0,o,Math.PI+c,Math.PI-c,!0),t.lineTo(-r,n),t.closePath()}else t.moveTo(-r,-n),t.lineTo(-1.18,-n),t.lineTo(-1.18,n),t.lineTo(-r,n),t.closePath();else if(s){const c=Math.asin(n/o),m=Math.cos(c)*o;t.moveTo(r,n),t.lineTo(m,n),t.absarc(0,0,o,c,-c,!0),t.lineTo(r,-n),t.closePath()}else t.moveTo(1.18,-n),t.lineTo(r,-n),t.lineTo(r,n),t.lineTo(1.18,n),t.closePath();const i=new lt(t,{depth:1.5,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:3});return i.rotateX(Math.PI/2),i.translate(0,.75,0),i}function bt(h=11,s=.88,t=.86){const o=[];for(let r=0;r<h;r++){const n=(r/(h-1)-.5)*.22,i=.07;o.push(new y(-s+i,-t,n)),o.push(new y(s-i,-t,n)),o.push(new y(s,-t+i,n)),o.push(new y(s,t-i,n)),o.push(new y(s-i,t,n)),o.push(new y(-s+i,t,n)),o.push(new y(-s,t-i,n)),o.push(new y(-s,-t+i,n))}return new Le(o,!1,"catmullrom",.12)}function vt(){const h=[];for(let r=0;r<=140;r++){const n=r/140,i=n*3.5*Math.PI*2,c=.07+n*.28;h.push(new y(Math.cos(i)*c,0,Math.sin(i)*c))}const o=new Le(h);return new Ae(o,120,.014,8,!1)}const yt=({dcMicroAmps:h,scenario:s,shuntConnected:t,exploded:o,showVectors:r,selectedPart:n,onSelectPart:i,onTelemetryUpdate:c})=>{const m=l.useRef(null),j=l.useRef(null),g=l.useRef(null),x=l.useRef(null),b=l.useRef(null),P=l.useRef(null),E=l.useRef(null),N=l.useRef(null),A=l.useRef(null),d=l.useRef([]),T=l.useRef(null),f=l.useRef(null),u=l.useRef({theta:0,omega:0,phase:0,frameCount:0}),O=s!=="flat_poles",Re=l.useMemo(()=>we(!0,O),[O]),Ue=l.useMemo(()=>we(!1,O),[O]),{coilCurve:ze,coilTubeGeom:Be}=l.useMemo(()=>{const a=bt(),C=new Ae(a,360,.022,8,!1);return{coilCurve:a,coilTubeGeom:C}},[]),de=l.useMemo(()=>vt(),[]),Ie=l.useMemo(()=>{const a=[];for(let v=-50;v<=50;v+=5){const p=v/50*52*Math.PI/180,U=v%25===0;a.push({angleRad:p,major:U,label:U?v>0?`+${v}`:`${v}`:void 0})}return a},[]),Te=l.useMemo(()=>{const a=[],C=[-.45,0,.45];if(O){const v=[-.42,-.21,0,.21,.42];C.forEach(L=>{v.forEach(p=>{a.push([[-Math.cos(p)*1.16,L,Math.sin(p)*1.16],[-Math.cos(p)*.72,L,Math.sin(p)*.72]]),a.push([[Math.cos(p)*.72,L,Math.sin(p)*.72],[Math.cos(p)*1.16,L,Math.sin(p)*1.16]])})})}else{const v=[-.5,-.25,0,.25,.5];C.forEach(L=>{v.forEach(p=>{a.push([[-1.16,L,p],[1.16,L,p]])})})}return a},[O]);it((a,C)=>{const v=Math.min(C,.035),L=a.clock.getElapsedTime();let p=h,U=!1;s==="ac_low"?p=42*Math.sin(L*Math.PI*2*1.1):s==="ac_high"?p=45*Math.sin(L*Math.PI*2*28):s==="high_dc_overload"&&(t?(p=40,U=!1):(p=140,U=!0));const K=52*Math.PI/180,Q=p/50,V=s==="ac_high"?1.4:.22,q=4.2,ee=1.45,ue=u.current.theta,Oe=O?1:Math.max(.15,Math.cos(ue)),Ge=Q*K*q*Oe,De=q*ue,ke=(Ge-De-ee*u.current.omega)/V;u.current.omega+=ke*v,u.current.theta+=u.current.omega*v;const $=64*Math.PI/180;if(u.current.theta>$?(u.current.theta=$,u.current.omega=0):u.current.theta<-$&&(u.current.theta=-$,u.current.omega=0),m.current&&(m.current.rotation.y=-u.current.theta),j.current&&g.current&&(j.current.scale.setScalar(1+u.current.theta*.06),g.current.scale.setScalar(1-u.current.theta*.06)),A.current){const S=U?.65+.25*Math.sin(L*10):.04;A.current.emissiveIntensity=G.lerp(A.current.emissiveIntensity,S,.12)}const Fe=p/50*.28;u.current.phase=(u.current.phase+Fe*v+10)%1;const he=Math.abs(p)>1.5;d.current.forEach((S,We)=>{if(S&&(S.visible=he,he)){const He=(u.current.phase+We/d.current.length)%1,Ve=ze.getPointAt(He);S.position.copy(Ve)}});const fe=G.clamp(p/45,-1.3,1.3);if(T.current&&f.current){const S=r&&Math.abs(p)>2;T.current.visible=S,f.current.visible=S,S&&(T.current.scale.z=fe,f.current.scale.z=-fe)}const H=.1;if(x.current&&b.current){const S=o?1.15:0;x.current.position.x=G.lerp(x.current.position.x,-S,H),b.current.position.x=G.lerp(b.current.position.x,S,H)}if(P.current){const S=o?-1.45:0;P.current.position.y=G.lerp(P.current.position.y,S,H)}if(E.current){const S=o?.95:0;E.current.position.y=G.lerp(E.current.position.y,S,H)}if(N.current){const S=o?.55:0;N.current.position.y=G.lerp(N.current.position.y,S,H)}u.current.frameCount++,u.current.frameCount%4===0&&c({instantCurrentUA:p,angleDeg:u.current.theta*180/Math.PI,overheated:U})});const R=a=>n===a;return e.jsxs("group",{position:[0,-.15,0],children:[e.jsxs("mesh",{position:[0,-1.28,0],receiveShadow:!0,children:[e.jsx("boxGeometry",{args:[5.1,.28,3.3]}),e.jsx("meshStandardMaterial",{color:"#23221f",roughness:.75,metalness:.15})]}),e.jsx("group",{position:[-1.4,-1.06,1.32],children:e.jsxs("mesh",{children:[e.jsx("cylinderGeometry",{args:[.11,.11,.22,20]}),e.jsx("meshStandardMaterial",{color:"#b91c1c",roughness:.35,metalness:.3})]})}),e.jsx("group",{position:[1.4,-1.06,1.32],children:e.jsxs("mesh",{children:[e.jsx("cylinderGeometry",{args:[.11,.11,.22,20]}),e.jsx("meshStandardMaterial",{color:"#27272a",roughness:.35,metalness:.3})]})}),t&&e.jsxs("group",{position:[0,-1.02,1.32],onClick:a=>{a.stopPropagation(),i("shunt")},children:[e.jsxs("mesh",{rotation:[0,0,Math.PI/2],children:[e.jsx("cylinderGeometry",{args:[.055,.055,2.7,16]}),e.jsx("meshStandardMaterial",{color:"#b87333",metalness:.85,roughness:.2})]}),e.jsxs("mesh",{rotation:[0,0,Math.PI/2],children:[e.jsx("cylinderGeometry",{args:[.13,.13,.95,20]}),e.jsx("meshStandardMaterial",{color:R("shunt")?"#38bdf8":"#0f766e",metalness:.4,roughness:.35})]}),e.jsx(k,{position:[0,.28,0],center:!0,distanceFactor:8,children:e.jsx("div",{className:"rounded bg-teal-950/90 border border-teal-400/50 px-2 py-0.5 text-[10px] font-bold text-teal-200 whitespace-nowrap pointer-events-none",children:"مجزئ التيار Rs (توازي)"})})]}),e.jsxs("group",{ref:x,onClick:a=>{a.stopPropagation(),i("poles")},children:[e.jsx("mesh",{geometry:Re,castShadow:!0,receiveShadow:!0,children:e.jsx("meshStandardMaterial",{color:R("poles")?"#ef4444":"#b91c1c",roughness:.38,metalness:.35})}),e.jsx(k,{position:[-1.78,.85,0],center:!0,distanceFactor:8,children:e.jsxs("div",{className:"rounded px-2 py-0.5 bg-red-950/90 border border-red-400/40 text-xs font-mono font-bold text-red-100 pointer-events-none",children:["N ",o?"· قطب شمالي مقعر":""]})})]}),e.jsxs("group",{ref:b,onClick:a=>{a.stopPropagation(),i("poles")},children:[e.jsx("mesh",{geometry:Ue,castShadow:!0,receiveShadow:!0,children:e.jsx("meshStandardMaterial",{color:R("poles")?"#3b82f6":"#1d4ed8",roughness:.38,metalness:.35})}),e.jsx(k,{position:[1.78,.85,0],center:!0,distanceFactor:8,children:e.jsxs("div",{className:"rounded px-2 py-0.5 bg-blue-950/90 border border-blue-400/40 text-xs font-mono font-bold text-blue-100 pointer-events-none",children:["S ",o?"· قطب جنوبي مقعر":""]})})]}),e.jsxs("group",{ref:P,onClick:a=>{a.stopPropagation(),i("core")},children:[e.jsxs("mesh",{castShadow:!0,receiveShadow:!0,children:[e.jsx("cylinderGeometry",{args:[.68,.68,1.42,40]}),e.jsx("meshStandardMaterial",{color:R("core")?"#94a3b8":"#525b66",metalness:.88,roughness:.24})]}),e.jsxs("mesh",{position:[0,0,-.82],children:[e.jsx("boxGeometry",{args:[.24,.24,.35]}),e.jsx("meshStandardMaterial",{color:"#334155",metalness:.7,roughness:.4})]}),o&&e.jsx(k,{position:[0,-.95,0],center:!0,distanceFactor:8,children:e.jsx("div",{className:"rounded bg-slate-900/95 border border-slate-500/50 px-2 py-0.5 text-[10px] font-semibold text-slate-100 whitespace-nowrap pointer-events-none",children:"أسطوانة الحديد المطاوع الثابتة"})})]}),r&&Te.map((a,C)=>e.jsx(gt,{points:a,color:O?"#38bdf8":"#f59e0b",lineWidth:1.5,transparent:!0,opacity:.6},C)),e.jsxs("group",{ref:m,children:[e.jsxs("group",{onClick:a=>{a.stopPropagation(),i("coil")},children:[e.jsxs("mesh",{position:[0,.81,0],children:[e.jsx("boxGeometry",{args:[1.66,.06,.26]}),e.jsx("meshStandardMaterial",{color:R("coil")?"#f8fafc":"#cbd5e1",metalness:.85,roughness:.2})]}),e.jsxs("mesh",{position:[0,-.81,0],children:[e.jsx("boxGeometry",{args:[1.66,.06,.26]}),e.jsx("meshStandardMaterial",{color:R("coil")?"#f8fafc":"#cbd5e1",metalness:.85,roughness:.2})]}),e.jsxs("mesh",{position:[-.81,0,0],children:[e.jsx("boxGeometry",{args:[.06,1.66,.26]}),e.jsx("meshStandardMaterial",{color:R("coil")?"#f8fafc":"#cbd5e1",metalness:.85,roughness:.2})]}),e.jsxs("mesh",{position:[.81,0,0],children:[e.jsx("boxGeometry",{args:[.06,1.66,.26]}),e.jsx("meshStandardMaterial",{color:R("coil")?"#f8fafc":"#cbd5e1",metalness:.85,roughness:.2})]}),e.jsx("mesh",{geometry:Be,castShadow:!0,children:e.jsx("meshStandardMaterial",{ref:A,color:"#c86d3b",emissive:"#ff4500",emissiveIntensity:.04,metalness:.82,roughness:.25})}),Array.from({length:14}).map((a,C)=>e.jsxs("mesh",{ref:v=>{d.current[C]=v},children:[e.jsx("sphereGeometry",{args:[.036,10,10]}),e.jsx("meshBasicMaterial",{color:"#fde047"})]},C)),e.jsxs("group",{ref:T,position:[-.88,0,0],children:[e.jsxs("mesh",{position:[0,0,.35],rotation:[Math.PI/2,0,0],children:[e.jsx("cylinderGeometry",{args:[.025,.025,.7,12]}),e.jsx("meshBasicMaterial",{color:"#10b981"})]}),e.jsxs("mesh",{position:[0,0,.75],rotation:[Math.PI/2,0,0],children:[e.jsx("coneGeometry",{args:[.07,.18,14]}),e.jsx("meshBasicMaterial",{color:"#10b981"})]})]}),e.jsxs("group",{ref:f,position:[.88,0,0],children:[e.jsxs("mesh",{position:[0,0,.35],rotation:[Math.PI/2,0,0],children:[e.jsx("cylinderGeometry",{args:[.025,.025,.7,12]}),e.jsx("meshBasicMaterial",{color:"#10b981"})]}),e.jsxs("mesh",{position:[0,0,.75],rotation:[Math.PI/2,0,0],children:[e.jsx("coneGeometry",{args:[.07,.18,14]}),e.jsx("meshBasicMaterial",{color:"#10b981"})]})]})]}),e.jsxs("mesh",{position:[0,.08,0],children:[e.jsx("cylinderGeometry",{args:[.028,.028,2.35,16]}),e.jsx("meshStandardMaterial",{color:"#e2e8f0",metalness:.9,roughness:.15})]}),e.jsxs("group",{ref:N,onClick:a=>{a.stopPropagation(),i("springs")},children:[e.jsx("mesh",{ref:j,geometry:de,position:[0,1,0],children:e.jsx("meshStandardMaterial",{color:R("springs")?"#fcd34d":"#d97706",metalness:.85,roughness:.22})}),e.jsxs("mesh",{position:[0,1.18,0],children:[e.jsx("cylinderGeometry",{args:[.09,.09,.08,18]}),e.jsx("meshPhysicalMaterial",{color:"#9f1239",roughness:.15,metalness:.1,transmission:.35})]}),o&&e.jsx(k,{position:[.65,1.05,0],center:!0,distanceFactor:8,children:e.jsx("div",{className:"rounded bg-amber-950/95 border border-amber-400/50 px-2 py-0.5 text-[10px] font-semibold text-amber-100 whitespace-nowrap pointer-events-none",children:"الملف الزنبركي وحامل العقيق"})})]}),e.jsxs("group",{onClick:a=>{a.stopPropagation(),i("springs")},children:[e.jsx("mesh",{ref:g,geometry:de,position:[0,-.98,0],children:e.jsx("meshStandardMaterial",{color:R("springs")?"#fcd34d":"#d97706",metalness:.85,roughness:.22})}),e.jsxs("mesh",{position:[0,-1.1,0],children:[e.jsx("cylinderGeometry",{args:[.09,.09,.08,18]}),e.jsx("meshPhysicalMaterial",{color:"#9f1239",roughness:.15,metalness:.1})]})]}),e.jsxs("group",{position:[0,1.24,0],onClick:a=>{a.stopPropagation(),i("pointer")},children:[e.jsxs("mesh",{children:[e.jsx("cylinderGeometry",{args:[.07,.07,.06,20]}),e.jsx("meshStandardMaterial",{color:"#d4af37",metalness:.85,roughness:.2})]}),e.jsxs("mesh",{position:[0,.01,.72],rotation:[Math.PI/2,0,0],children:[e.jsx("cylinderGeometry",{args:[.008,.024,1.55,12]}),e.jsx("meshStandardMaterial",{color:"#e11d48",roughness:.3,metalness:.3})]}),e.jsxs("mesh",{position:[0,.01,-.22],children:[e.jsx("sphereGeometry",{args:[.042,14,14]}),e.jsx("meshStandardMaterial",{color:"#94a3b8",metalness:.85,roughness:.2})]})]})]}),e.jsxs("group",{ref:E,position:[0,1.21,0],onClick:a=>{a.stopPropagation(),i("pointer")},children:[e.jsxs("mesh",{rotation:[-Math.PI/2,0,0],receiveShadow:!0,children:[e.jsx("ringGeometry",{args:[1.15,1.72,48,1,-Math.PI*.16,Math.PI*1.32]}),e.jsx("meshStandardMaterial",{color:R("pointer")?"#fef9c3":"#f5f2e8",roughness:.8,side:at})]}),Ie.map((a,C)=>{const v=a.major?1.28:1.36,L=1.52,p=L-v,U=(v+L)/2,K=Math.sin(a.angleRad)*U,Q=Math.cos(a.angleRad)*U,V=1.61,q=Math.sin(a.angleRad)*V,ee=Math.cos(a.angleRad)*V;return e.jsxs("group",{children:[e.jsxs("mesh",{position:[K,.012,Q],rotation:[0,a.angleRad,0],children:[e.jsx("boxGeometry",{args:[a.major?.028:.014,.01,p]}),e.jsx("meshBasicMaterial",{color:a.label==="0"?"#be123c":"#1e293b"})]}),a.label&&e.jsx(k,{position:[q,.03,ee],center:!0,distanceFactor:7,children:e.jsx("span",{className:`font-mono text-[10px] font-bold select-none pointer-events-none ${a.label==="0"?"text-rose-700":"text-slate-800"}`,children:a.label})})]},C)})]})]})},wt=()=>{const[h,s]=l.useState(25),[t,o]=l.useState("dc_normal"),[r,n]=l.useState(!1),[i,c]=l.useState(!1),[m,j]=l.useState(!0),[g,x]=l.useState("poles"),[b,P]=l.useState({instantCurrentUA:25,angleDeg:26,overheated:!1}),E=l.useRef(null),N=()=>{E.current&&E.current.reset()},A=oe[g];return e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"paper-card rounded-xl overflow-hidden",children:[e.jsxs("div",{className:"px-4 sm:px-5 py-3 bg-ground/60 border-b border-line flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-sm sm:text-base font-bold text-ink",children:"معمل الجلفانومتر ذو الملف المتحرك التفاعلي 3D"}),e.jsx("p",{className:"text-xs text-ink-secondary",children:"لف المجسم بالماوس أو اللمس، واضغط على أي جزء في الجهاز لشرح وظيفته وسؤال الامتحان الخاص به."})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsxs("button",{type:"button",onClick:()=>c(d=>!d),className:`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${i?"bg-accent text-paper border-accent":"bg-paper border-line text-ink hover:bg-wash"}`,children:[e.jsx(ut,{className:"w-3.5 h-3.5 stroke-[1.8]"}),e.jsx("span",{children:i?"تجميع الجهاز":"تفكيك الأجزاء"})]}),e.jsxs("button",{type:"button",onClick:()=>j(d=>!d),className:`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${m?"bg-accent-soft border-accent-border text-accent":"bg-paper border-line text-ink-secondary"}`,children:[e.jsx(qe,{className:"w-3.5 h-3.5 stroke-[1.8]"}),e.jsx("span",{children:"الفيض والقوى"})]}),e.jsx("button",{type:"button",onClick:N,"aria-label":"إعادة ضبط زاوية الكاميرا",title:"إعادة ضبط الكاميرا",className:"p-1.5 rounded-lg border border-line bg-paper text-ink-secondary hover:text-ink transition-colors",children:e.jsx($e,{className:"w-3.5 h-3.5 stroke-[1.8]"})})]})]}),e.jsxs("div",{className:"relative h-[390px] sm:h-[460px] w-full bg-[#15181e]",dir:"ltr",children:[e.jsxs(st,{shadows:!0,dpr:[1,2],camera:{position:[0,3.1,4.4],fov:40},gl:{antialias:!0,powerPreference:"high-performance"},children:[e.jsx("color",{attach:"background",args:["#15181e"]}),e.jsx("ambientLight",{intensity:.45}),e.jsx("directionalLight",{position:[4,6,4],intensity:1.35,castShadow:!0,"shadow-mapSize-width":1024,"shadow-mapSize-height":1024}),e.jsx("directionalLight",{position:[-4,3,-2],intensity:.55,color:"#cbd5e1"}),e.jsx(nt,{resolution:128,children:e.jsxs("group",{rotation:[-Math.PI/3,0,1],children:[e.jsx(te,{form:"circle",intensity:3,"rotation-x":Math.PI/2,position:[0,5,-9],scale:2}),e.jsx(te,{form:"rect",intensity:2,"rotation-y":Math.PI/2,position:[-5,1,-1],scale:[10,2,1]}),e.jsx(te,{form:"rect",intensity:1.5,"rotation-y":-Math.PI/2,position:[10,1,0],scale:[10,2,1]})]})}),e.jsx(yt,{dcMicroAmps:h,scenario:t,shuntConnected:r,exploded:i,showVectors:m,selectedPart:g,onSelectPart:x,onTelemetryUpdate:P}),e.jsx(rt,{position:[0,-1.43,0],opacity:.55,scale:10,blur:2.2,far:4}),e.jsx(ot,{ref:E,enablePan:!1,minDistance:2.6,maxDistance:7.5,maxPolarAngle:Math.PI/2-.04})]}),e.jsxs("div",{dir:"rtl",className:"absolute bottom-3 right-3 left-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-950/85 border border-slate-700/70 px-3.5 py-2 text-xs text-slate-200 pointer-events-none",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("span",{children:["شدة التيار بالملف:"," ",e.jsxs("strong",{className:"font-mono text-amber-300",children:[b.instantCurrentUA.toFixed(0)," μA"]})]}),e.jsx("span",{className:"text-slate-600",children:"|"}),e.jsxs("span",{children:["زاوية الانحراف θ:"," ",e.jsxs("strong",{className:"font-mono text-sky-300",children:[b.angleDeg.toFixed(1),"°"]})]})]}),b.overheated?e.jsxs("span",{className:"inline-flex items-center gap-1 text-rose-400 font-bold",children:[e.jsx(ht,{className:"w-3.5 h-3.5"}),"تحذير: حرارة عالية قد تصهر الملف! وصّل مجزئ التيار Rs"]}):e.jsxs("span",{className:"inline-flex items-center gap-1 text-emerald-400 font-medium",children:[e.jsx(dt,{className:"w-3.5 h-3.5"}),Math.abs(b.instantCurrentUA)<.5?"وضع الصفر":t==="ac_low"||t==="ac_high"?"تيار متردد متغير الاتجاه":"اتزان: عزم الازدواج = عزم الليّ"]})]})]}),e.jsxs("div",{className:"p-4 sm:p-5 space-y-5 border-t border-line bg-paper",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-bold text-ink-muted",children:"اختر التجربة أو سيناريو «ماذا يحدث لو» من أسئلة الامتحانات:"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"dc_normal",label:"1. تيار مستمر طبيعي (أقطاب مقعرة)"},{id:"flat_poles",label:"2. ماذا لو الأقطاب مستوية؟"},{id:"ac_low",label:"3. تيار متردد منخفض التردد"},{id:"ac_high",label:"4. تيار متردد عالي التردد"},{id:"high_dc_overload",label:"5. تيار كبير + تحويل لأميتر (Rs)"}].map(d=>e.jsx("button",{type:"button",onClick:()=>{o(d.id),d.id!=="high_dc_overload"&&n(!1)},className:`px-3 py-1.5 rounded-lg text-xs border transition-colors ${t===d.id?"bg-accent text-paper border-accent font-semibold":"bg-ground border-line text-ink-secondary hover:text-ink"}`,children:d.label},d.id))})]}),t==="dc_normal"||t==="flat_poles"?e.jsxs("div",{className:"rounded-lg bg-ground/60 border border-line p-4 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("label",{htmlFor:"galv-current-slider",className:"text-xs sm:text-sm font-bold text-ink",children:["التحكم في شدة واتجاه التيار المستمر (I):"," ",e.jsxs("span",{className:"font-mono text-accent",children:[h>0?`+${h}`:h," μA"]})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("button",{type:"button",onClick:()=>s(d=>-d),className:"rounded-md bg-paper border border-line px-2.5 py-1 text-xs font-medium text-ink hover:bg-wash",children:"عكس الاتجاه (+/-)"}),e.jsx("button",{type:"button",onClick:()=>s(0),className:"rounded-md bg-paper border border-line px-2.5 py-1 text-xs font-medium text-ink-secondary hover:text-ink",children:"قطع التيار (0)"})]})]}),e.jsxs("div",{className:"flex items-center gap-3",dir:"ltr",children:[e.jsx("span",{className:"font-mono text-xs font-semibold text-ink-muted",children:"-50 μA"}),e.jsx("input",{id:"galv-current-slider",type:"range",min:-50,max:50,step:1,value:h,onChange:d=>s(Number(d.target.value)),className:"flex-1 accent-[#1b4965] cursor-pointer"}),e.jsx("span",{className:"font-mono text-xs font-semibold text-ink-muted",children:"+50 μA"})]}),t==="flat_poles"&&e.jsxs("p",{className:"text-xs text-ochre bg-ochre-soft border border-ochre-border rounded-md px-3 py-2 leading-relaxed",children:[e.jsx("strong",{children:"لاحظ الفرق بعينك الآن:"})," عندما أصبحت الأقطاب مستوية صارت خطوط الفيض متوازية بدلاً من أنصاف أقطار، فأصبح عزم الازدواج يقل كلما دار الملف (τ = BIAN cos θ) وفقد التدريج انتظامه!"]})]}):t==="ac_low"?e.jsxs("div",{className:"rounded-lg bg-ochre-soft border border-ochre-border p-3.5 text-xs sm:text-sm text-ochre leading-relaxed",children:[e.jsx("strong",{children:"تفسير المشهد (تيار متردد منخفض التردد):"})," ينعكس اتجاه التيار وعزم الازدواج كل نصف دورة ببطء، فيتذبذب المؤشر يميناً ويساراً حول صفر التدريج ولا يستقر عند قراءة ثابتة."]}):t==="ac_high"?e.jsxs("div",{className:"rounded-lg bg-ochre-soft border border-ochre-border p-3.5 text-xs sm:text-sm text-ochre leading-relaxed",children:[e.jsx("strong",{children:"تفسير المشهد (تيار متردد عالي التردد):"})," تنعكس نبضات التيار في السلك بسرعة كبيرة جداً فلا يستجيب الملف أو المؤشر ويثبت عند الصفر بسبب ",e.jsx("strong",{children:"القصور الذاتي"}),"."]}):e.jsxs("div",{className:"rounded-lg bg-ground/60 border border-line p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"text-xs sm:text-sm font-bold text-ink",children:"إمرار تيار مستمر كبير في الجهاز:"}),e.jsx("p",{className:"text-xs text-ink-secondary leading-relaxed",children:r?"تم توصيل مجزئ التيار Rs على التوازي! مرّ معظم التيار في المجزئ وبرد ملف الجلفانومتر وأصبح الجهاز أميتراً آمناً.":"بدون مجزئ التيار ترتفع حرارة سلك النحاس الرفيع وقد ينصهر ويتلف الزنبركان!"})]}),e.jsxs("button",{type:"button",onClick:()=>{const d=!r;n(d),d&&x("shunt")},className:`shrink-0 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold border transition-colors ${r?"bg-sage-soft border-sage-border text-sage":"bg-rust text-white border-rust"}`,children:[e.jsx(ft,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:r?"فصل مجزئ التيار Rs":"وصّل مجزئ التيار Rs لحماية الملف"})]})]}),e.jsxs("div",{className:"space-y-3 pt-2 border-t border-line",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsx("span",{className:"text-xs font-bold text-ink-muted ml-1",children:"فحص أجزاء التركيب:"}),Object.keys(oe).filter(d=>d!=="shunt"||r).map(d=>e.jsx("button",{type:"button",onClick:()=>x(d),className:`px-2.5 py-1 rounded-md text-xs border transition-colors ${g===d?"bg-accent-soft border-accent-border text-accent font-semibold":"bg-ground border-line text-ink-secondary hover:text-ink"}`,children:oe[d].name.split("(")[0].trim()},d))]}),e.jsxs("div",{className:"rounded-lg bg-ground/55 border border-line p-4 space-y-1.5",children:[e.jsx("div",{className:"text-sm font-bold text-accent",children:A.name}),e.jsxs("p",{className:"text-xs sm:text-sm text-ink leading-relaxed",children:[e.jsx("strong",{children:"الوظيفة:"})," ",A.role]}),e.jsxs("p",{className:"text-xs sm:text-sm text-ink-secondary leading-relaxed",children:[e.jsx("strong",{className:"text-ochre",children:"سؤال الامتحان:"})," ",A.examWhy]})]})]})]})]})})};export{wt as GalvanometerLab3D,wt as default};
