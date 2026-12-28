// Custom GLSL Post-Processing ShaderPass for The Concordance Protocols:
// - Procedural animated raindrops & refraction on camera lens when outdoors in the rain
// - Subtle anamorphic chromatic aberration & filmic vignette
// - Real-time digital Shroud / Matrix nanoblip glitch distortion (scanlines + RGB split)

export const ConcordancePostShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uRainLens: { value: 0.0 },      // 0 indoors, 1 outdoors in rain
    uGlitch: { value: 0.0 },        // 0 normal, >0 during HAU nanoblip / brownout
    uShroud: { value: 0.0 },        // 0 Echo active, 1 The Shroud active (warm amber shift)
    uChromatic: { value: 0.0014 }   // Subtle anamorphic lens edge aberration
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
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
  `
};

// 100% GPU-Driven Instanced 3D Rain Streaks (0% CPU per-frame vertex loop!)
export function createGPURainMaterial() {
  return {
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.38 }
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      attribute vec3 aOffset;
      attribute float aSpeed;
      attribute float aPhase;
      varying float vAlpha;

      void main() {
        vec3 pos = position;
        // Slight wind slant along X
        pos.x += pos.y * 0.09;
        float fallH = 15.0;
        float y = mod(aOffset.y - uTime * aSpeed + aPhase * fallH, fallH);
        vec3 worldPos = pos + vec3(aOffset.x, y, aOffset.z);
        vAlpha = smoothstep(0.0, 1.4, y) * smoothstep(15.0, 12.0, y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying float vAlpha;
      void main() {
        gl_FragColor = vec4(0.68, 0.80, 0.90, uOpacity * vAlpha);
      }
    `,
    transparent: true,
    depthWrite: false
  };
}

// Custom GLSL Animated Rain-Streaked Architectural Glass
export function createRainGlassMaterial() {
  return {
    uniforms: {
      uTime: { value: 0 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;

      float hash(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      void main() {
        vec2 st = vUv * vec2(22.0, 7.0);
        st.y += uTime * 0.45;
        vec2 id = floor(st);
        vec2 gv = fract(st) - 0.5;
        float n = hash(id);
        float dropY = -sin(uTime * 1.6 + n * 6.283) * 0.32;
        float dropX = (n - 0.5) * 0.55;
        float d = length((gv - vec2(dropX, dropY)) * vec2(1.0, 2.2));
        float streak = smoothstep(0.14, 0.02, d);
        float trail = smoothstep(0.05, 0.0, abs(gv.x - dropX)) * smoothstep(dropY, 0.5, gv.y) * 0.25;
        vec3 tint = vec3(0.58, 0.72, 0.82);
        float alpha = 0.14 + (streak * 0.34 + trail * 0.22);
        gl_FragColor = vec4(tint + vec3(streak * 0.28), alpha);
      }
    `,
    transparent: true,
    depthWrite: false
  };
}

// GPU-Animated Volumetric Street Steam Plumes
export function createSteamMaterial() {
  return {
    uniforms: {
      uTime: { value: 0 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float w1 = sin(vUv.y * 5.0 - uTime * 1.2 + vUv.x * 3.0) * 0.5 + 0.5;
        float w2 = cos(vUv.y * 8.0 - uTime * 1.9 - vUv.x * 4.5) * 0.5 + 0.5;
        float radial = 1.0 - smoothstep(0.0, 0.5, abs(vUv.x - 0.5));
        float vert = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.2, vUv.y);
        float a = radial * vert * (w1 * 0.55 + w2 * 0.45) * 0.18;
        gl_FragColor = vec4(0.84, 0.78, 0.70, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: 2 // THREE.DoubleSide
  };
}
