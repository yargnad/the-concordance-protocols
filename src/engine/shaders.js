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

      // 4. Roger Deakins Blade Runner 2049 split-tone grading (cool slate shadows, warm tungsten highlights)
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      vec3 shadowTint = vec3(0.90, 0.96, 1.06);
      vec3 highTint   = vec3(1.06, 0.99, 0.91);
      col *= mix(shadowTint, highTint, smoothstep(0.18, 0.78, luma));

      // 5. The Shroud warm analog shift + subtle scanlines
      if (uShroud > 0.01) {
        float scan = sin(vUv.y * 620.0 + uTime * 4.0) * 0.018 * uShroud;
        col += vec3(0.035, 0.018, -0.012) * uShroud;
        col -= scan;
      }

      // 6. Subtle glitch scanline flash
      if (uGlitch > 0.01) {
        float s = sin(vUv.y * 900.0 + uTime * 40.0) * 0.06 * uGlitch;
        col += vec3(0.08, 0.14, 0.18) * uGlitch - s;
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `
};

// 100% GPU-Driven Procedural Stormy Night Sky Dome (1 draw call, overcast clouds + Zephyr halo + distant lightning)
export function createStormSkyMaterial() {
  return {
    uniforms: {
      uTime: { value: 0 },
      uLightning: { value: 0 }
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uLightning;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.05 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, 0.0, 1.0);

        // Deep stormy slate-indigo sky gradient
        vec3 horizonCol = vec3(0.11, 0.16, 0.22);
        vec3 zenithCol  = vec3(0.03, 0.05, 0.08);
        vec3 col = mix(horizonCol, zenithCol, pow(h, 0.55));

        // Drifting overcast cloud deck
        vec2 cloudUv = d.xz / (h + 0.22) * 0.9 + vec2(uTime * 0.018, uTime * 0.008);
        float clouds = fbm(cloudUv);
        float cloudMask = smoothstep(0.02, 0.45, h);
        vec3 cloudCol = vec3(0.18, 0.24, 0.30) + vec3(0.28, 0.36, 0.44) * uLightning;
        col = mix(col, cloudCol, clouds * 0.62 * cloudMask);

        // Soft atmospheric city/Zephyr halo toward North (-Z)
        float northGlow = pow(max(0.0, dot(normalize(vec3(d.x, d.y * 0.6, d.z)), normalize(vec3(-0.04, 0.22, -1.0)))), 5.0);
        col += vec3(0.16, 0.24, 0.31) * northGlow * (0.65 + clouds * 0.45);

        // Subtle warm amber urban bounce right at horizon
        float urbanBounce = exp(-abs(d.y) * 9.0) * 0.14;
        col += vec3(0.32, 0.20, 0.10) * urbanBounce;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
    side: 1, // THREE.BackSide
    depthWrite: false,
    fog: false
  };
}

// 100% GPU-Driven Floating Golden Dust Motes for Bainbridge Books & Jonas's Apartment
export function createDustMotesMaterial() {
  return {
    uniforms: {
      uTime: { value: 0 }
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      attribute float aPhase;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.35 + aPhase * 6.283) * 0.18;
        p.y += cos(uTime * 0.25 + aPhase * 9.12) * 0.14;
        p.z += sin(uTime * 0.30 + aPhase * 4.71) * 0.18;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(24.0 / max(1.0, -mv.z), 1.5, 5.5);
        vAlpha = 0.25 + 0.35 * sin(uTime * 0.9 + aPhase * 12.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float soft = smoothstep(0.5, 0.05, d);
        gl_FragColor = vec4(1.0, 0.86, 0.62, soft * vAlpha);
      }
    `,
    transparent: true,
    depthWrite: false
  };
}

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

// Photoreal Dark Architectural Rain-Streaked Glass Shader (subtle elongated streaks, zero opaque white dots!)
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

      float hash21(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float streakLayer(vec2 uv, float t, vec2 grid) {
        vec2 st = uv * grid;
        float col = floor(st.x);
        float speed = 0.22 + hash21(vec2(col, 13.7)) * 0.28;
        st.y += t * speed + hash21(vec2(col, 5.1)) * 6.0;
        vec2 id = floor(st);
        vec2 gv = fract(st) - 0.5;
        float n = hash21(id);
        float xOff = (n - 0.5) * 0.55 + sin(st.y * 1.4 + n * 6.28) * 0.08;
        float dx = abs(gv.x - xOff);
        float dropHead = smoothstep(0.055, 0.012, length(vec2(dx * 2.4, (gv.y + 0.22) * 1.1)));
        float trail = smoothstep(0.022, 0.004, dx) * smoothstep(-0.22, 0.45, gv.y) * smoothstep(0.5, 0.15, gv.y) * 0.35;
        return (dropHead * 0.55 + trail) * step(0.45, n);
      }

      void main() {
        float s1 = streakLayer(vUv, uTime, vec2(26.0, 5.5));
        float s2 = streakLayer(vUv + vec2(0.37, 0.19), uTime * 0.82, vec2(44.0, 8.5)) * 0.65;
        float streak = clamp(s1 + s2, 0.0, 1.0);
        vec3 tint = mix(vec3(0.06, 0.10, 0.14), vec3(0.52, 0.66, 0.78), streak * 0.46);
        tint += vec3(0.28, 0.19, 0.09) * streak * (1.0 - vUv.y) * 0.32;
        float alpha = 0.12 + streak * 0.20;
        gl_FragColor = vec4(tint, alpha);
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

// Fresnel-Feathered Soft Volumetric Light-Cone Shader (zero hard geometric edges!)
export function createSoftConeMaterial(r = 1.0, g = 0.72, b = 0.38, opacity = 0.22) {
  return {
    uniforms: {
      uColor: { value: [r, g, b] },
      uOpacity: { value: opacity }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vNormalView = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = mvPos.xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vec3 N = normalize(vNormalView);
        vec3 V = normalize(-vViewPos);
        // Smooth Fresnel fade to 0.0 at silhouette edges
        float edge = pow(abs(dot(N, V)), 2.1);
        // Soft attenuation at bottom (ground) and top (fixture)
        float vert = smoothstep(0.0, 0.42, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
        // Stronger glow near the lamp fixture at top
        float falloff = mix(0.28, 1.0, vUv.y * vUv.y);
        float a = edge * vert * falloff * uOpacity;
        gl_FragColor = vec4(uColor, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: 2, // THREE.AdditiveBlending
    side: 2 // THREE.DoubleSide
  };
}
