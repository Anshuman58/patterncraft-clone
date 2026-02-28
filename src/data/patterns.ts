export interface Pattern {
    id: string;
    name: string;
    category: "Gradients" | "Geometric" | "Decorative" | "Animated";
    type: "svg" | "css";
    previewStyle: React.CSSProperties & { [key: string]: any };
    objects?: { style: React.CSSProperties; className?: string }[];
    code: string;
}

export const PATTERNS: Pattern[] = [
    // Geometric
    {
        id: "geo-1",
        name: "Classic Grid",
        category: "Geometric",
        type: "svg",
        previewStyle: {
            backgroundImage: `radial-gradient(#6366f1 0.5px, transparent 0.5px), radial-gradient(#6366f1 0.5px, #ffffff 0.5px)`,
            backgroundSize: "20px 20px",
            backgroundPosition: "0 0, 10px 10px",
        },
        code: `<div class="w-full h-screen" style="background-image: radial-gradient(#6366f1 0.5px, transparent 0.5px), radial-gradient(#6366f1 0.5px, #ffffff 0.5px); background-size: 20px 20px; background-position: 0 0, 10px 10px;"></div>`,
    },
    {
        id: "geo-2",
        name: "Architectural Lines",
        category: "Geometric",
        type: "svg",
        previewStyle: {
            backgroundColor: "#ffffff",
            backgroundImage: "linear-gradient(#f1f5f9 1px, transparent 1px), linear-gradient(90deg, #f1f5f9 1px, transparent 1px)",
            backgroundSize: "40px 40px",
        },
        code: `<div class="w-full h-screen" style="background-color: #ffffff; background-image: linear-gradient(#f1f5f9 1px, transparent 1px), linear-gradient(90deg, #f1f5f9 1px, transparent 1px); background-size: 40px 40px;"></div>`,
    },
    {
        id: "geo-3",
        name: "Diamond Mesh",
        category: "Geometric",
        type: "svg",
        previewStyle: {
            backgroundColor: "#ffffff",
            backgroundImage: "linear-gradient(45deg, #f1f5f9 25%, transparent 25%, transparent 75%, #f1f5f9 75%, #f1f5f9), linear-gradient(45deg, #f1f5f9 25%, transparent 25%, transparent 75%, #f1f5f9 75%, #f1f5f9)",
            backgroundSize: "40px 40px",
            backgroundPosition: "0 0, 20px 20px",
        },
        code: `<div class="w-full h-screen" style="background-image: linear-gradient(45deg, #f1f5f9 25%, transparent 25%, transparent 75%, #f1f5f9 75%, #f1f5f9), linear-gradient(45deg, #f1f5f9 25%, transparent 25%, transparent 75%, #f1f5f9 75%, #f1f5f9); background-size: 40px 40px; background-position: 0 0, 20px 20px;"></div>`,
    },

    // Gradients
    {
        id: "grad-1",
        name: "Indigo Glow",
        category: "Gradients",
        type: "css",
        previewStyle: {
            backgroundImage: "radial-gradient(125% 125% at 50% 10%, #fff 40%, #6366f1 100%)",
        },
        code: `<div class="w-full h-screen" style="background: radial-gradient(125% 125% at 50% 10%, #fff 40%, #6366f1 100%);"></div>`,
    },
    {
        id: "grad-2",
        name: "Sunset Mesh",
        category: "Gradients",
        type: "css",
        previewStyle: {
            backgroundImage: "radial-gradient(at 0% 0%, #fecaca 0px, transparent 50%), radial-gradient(at 100% 0%, #ffedd5 0px, transparent 50%), radial-gradient(at 100% 100%, #fef3c7 0px, transparent 50%), radial-gradient(at 0% 100%, #e0e7ff 0px, transparent 50%)",
            backgroundColor: "#ffffff",
        },
        code: `<div class="w-full h-screen" style="background: radial-gradient(at 0% 0%, #fecaca 0px, transparent 50%), radial-gradient(at 100% 0%, #ffedd5 0px, transparent 50%), radial-gradient(at 100% 100%, #fef3c7 0px, transparent 50%), radial-gradient(at 0% 100%, #e0e7ff 0px, transparent 50%); background-color: #ffffff;"></div>`,
    },
    {
        id: "grad-3",
        name: "Ocean breeze",
        category: "Gradients",
        type: "css",
        previewStyle: {
            backgroundImage: "linear-gradient(to bottom right, #f0f9ff, #e0f2fe, #bae6fd)",
        },
        code: `<div class="w-full h-screen" style="background: linear-gradient(to bottom right, #f0f9ff, #e0f2fe, #bae6fd);"></div>`,
    },

    // Decorative
    {
        id: "deco-1",
        name: "Soft Polka",
        category: "Decorative",
        type: "svg",
        previewStyle: {
            backgroundColor: "#ffffff",
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "24px 24px",
        },
        code: `<div class="w-full h-screen" style="background-color: #ffffff; background-image: radial-gradient(#cbd5e1 1px, transparent 1px); background-size: 24px 24px;"></div>`,
    },
    {
        id: "deco-2",
        name: "Floating Triangles",
        category: "Decorative",
        type: "svg",
        previewStyle: {
            backgroundColor: "#fafafa",
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='32' viewBox='0 0 16 32'%3E%3Cg fill='%236366f1' fill-opacity='0.1'%3E%3Cpath fill-rule='evenodd' d='M0 24 L4 32 L8 24 L12 32 L16 24 L0 24 Z M0 8 L4 0 L8 8 L12 0 L16 8 L0 8 Z'/%3E%3C/g%3E%3C/svg%3E\")",
        },
        code: `<div class="w-full h-screen" style="background-color: #fafafa; background-image: url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2232%22 viewBox=%220 0 16 32%22%3E%3Cg fill=%22%236366f1%22 fill-opacity=%220.1%22%3E%3Cpath fill-rule=%22evenodd%22 d=%22M0 24 L4 32 L8 24 L12 32 L16 24 L0 24 Z M0 8 L4 0 L8 8 L12 0 L16 8 L0 8 Z%22/%3E%3C/g%3E%3C/svg%3E');"></div>`,
    },

    // Animated
    {
        id: "anim-bubble",
        name: "Rising Bubbles",
        category: "Animated",
        type: "css",
        previewStyle: { backgroundColor: "#f0f9ff" },
        objects: [
            { style: { width: '40px', height: '40px', background: 'rgba(99, 102, 241, 0.2)', borderRadius: '50%', left: '10%', animation: 'bubble-rise 4s infinite ease-in' } },
            { style: { width: '60px', height: '60px', background: 'rgba(168, 85, 247, 0.15)', borderRadius: '50%', left: '30%', animation: 'bubble-rise 6s infinite ease-in 1s' } },
            { style: { width: '30px', height: '30px', background: 'rgba(236, 72, 153, 0.2)', borderRadius: '50%', left: '50%', animation: 'bubble-rise 3s infinite ease-in 0.5s' } },
            { style: { width: '50px', height: '50px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '50%', left: '70%', animation: 'bubble-rise 5s infinite ease-in 2s' } },
            { style: { width: '45px', height: '45px', background: 'rgba(168, 85, 247, 0.2)', borderRadius: '50%', left: '90%', animation: 'bubble-rise 7s infinite ease-in 1.5s' } },
        ],
        code: `<div class="relative w-full h-screen bg-[#f0f9ff] overflow-hidden">
  <style>
    @keyframes bubble-rise {
      0% { transform: translateY(100vh) scale(1); opacity: 0; }
      50% { opacity: 1; }
      100% { transform: translateY(-20vh) scale(1.5); opacity: 0; }
    }
  </style>
  <div style="position:absolute; width:40px; height:40px; background:rgba(99,102,241,0.2); border-radius:50%; left:10%; animation:bubble-rise 4s infinite ease-in;"></div>
  <div style="position:absolute; width:60px; height:60px; background:rgba(168,85,247,0.15); border-radius:50%; left:30%; animation:bubble-rise 6s infinite ease-in 1s;"></div>
  <div style="position:absolute; width:30px; height:30px; background:rgba(236,72,153,0.2); border-radius:50%; left:50%; animation:bubble-rise 3s infinite ease-in 0.5s;"></div>
</div>`,
    },
    {
        id: "anim-ball",
        name: "Basketball Court",
        category: "Animated",
        type: "css",
        previewStyle: {
            backgroundColor: "#fff7ed",
            backgroundImage: "linear-gradient(90deg, #fdba74 1px, transparent 1px), linear-gradient(#fdba74 1px, transparent 1px)",
            backgroundSize: "100px 100px"
        },
        objects: [
            {
                style: {
                    width: '50px', height: '50px',
                    background: 'radial-gradient(circle at 30% 30%, #fb923c, #ea580c)',
                    borderRadius: '50%',
                    boxShadow: 'inset -5px -5px 10px rgba(0,0,0,0.2), 0 10px 20px rgba(0,0,0,0.1)',
                    animation: 'bounce-ball 3s infinite linear'
                }
            }
        ],
        code: `<div class="relative w-full h-screen bg-[#fff7ed] overflow-hidden" style="background-image: linear-gradient(90deg, #fdba74 1px, transparent 1px), linear-gradient(#fdba74 1px, transparent 1px); background-size: 100px 100px;">
  <style>
    @keyframes bounce-ball {
      0%, 100% { transform: translate(0, 80vh); }
      25% { transform: translate(25vw, 20vh); }
      50% { transform: translate(50vw, 80vh); }
      75% { transform: translate(75vw, 20vh); }
      100% { transform: translate(100vw, 80vh); }
    }
  </style>
  <div style="position:absolute; width:50px; height:50px; background:radial-gradient(circle at 30% 30%, #fb923c, #ea580c); border-radius:50%; box-shadow:inset -5px -5px 10px rgba(0,0,0,0.2), 0 10px 20px rgba(0,0,0,0.1); animation:bounce-ball 3s infinite linear;"></div>
</div>`,
    },
    {
        id: "anim-birds",
        name: "Sunset Flight",
        category: "Animated",
        type: "css",
        previewStyle: {
            backgroundImage: "linear-gradient(to top, #ff9068, #fd6d6d)",
            backgroundSize: "100% 100%"
        },
        objects: [
            { style: { width: '20px', height: '10px', borderTop: '2px solid #fff', borderRadius: '50% 50% 0 0', left: '-50px', animation: 'travel-horizontal 8s infinite linear' } },
            { style: { width: '15px', height: '8px', borderTop: '2px solid #fff', borderRadius: '50% 50% 0 0', left: '-50px', animation: 'travel-horizontal 10s infinite linear 2s' } },
            { style: { width: '18px', height: '9px', borderTop: '2px solid #fff', borderRadius: '50% 50% 0 0', left: '-50px', animation: 'travel-horizontal 7s infinite linear 1s' } },
            { style: { width: '22px', height: '11px', borderTop: '2px solid #fff', borderRadius: '50% 50% 0 0', left: '-50px', animation: 'travel-horizontal 9s infinite linear 3s' } },
        ],
        code: `<div class="relative w-full h-screen overflow-hidden" style="background: linear-gradient(to top, #ff9068, #fd6d6d);">
  <style>
    @keyframes travel-horizontal {
      0% { transform: translateX(-10vw) translateY(10vh); }
      50% { transform: translateX(50vw) translateY(-5vh); }
      100% { transform: translateX(110vw) translateY(5vh); }
    }
  </style>
  <div style="position:absolute; width:20px; height:10px; border-top:2px solid #fff; border-radius:50% 50% 0 0; left:-50px; animation:travel-horizontal 8s infinite linear;"></div>
  <div style="position:absolute; width:15px; height:8px; border-top:2px solid #fff; border-radius:50% 50% 0 0; left:-50px; animation:travel-horizontal 10s infinite linear 2s;"></div>
</div>`,
    },
    {
        id: "anim-4",
        name: "Glitch Matrix",
        category: "Animated",
        type: "css",
        previewStyle: {
            backgroundColor: "#000000",
            backgroundImage: "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))",
            backgroundSize: "100% 2px, 3px 100%",
            animationName: "bg-glitch",
            animationDuration: "0.2s",
            animationIterationCount: "infinite",
            animationTimingFunction: "steps(2)",
        },
        code: `<div class="relative w-full h-screen bg-black overflow-hidden" style="background-image: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06)); background-size: 100% 2px, 3px 100%;">
  <style>
    @keyframes bg-glitch {
      0% { transform: translate(0); }
      20% { transform: translate(-2px, 2px); }
      40% { transform: translate(-2px, -2px); }
      60% { transform: translate(2px, 2px); }
      80% { transform: translate(2px, -2px); }
      100% { transform: translate(0); }
    }
  </style>
  <div class="absolute inset-0" style="animation: bg-glitch 0.2s infinite steps(2);"></div>
</div>`,
    },
    {
        id: "anim-5",
        name: "Aurora Vortex",
        category: "Animated",
        type: "css",
        previewStyle: {
            backgroundImage: "conic-gradient(from 0deg at 50% 50%, #6366f1, #a855f7, #ec4899, #6366f1)",
            backgroundSize: "100% 100%",
            animationName: "bg-spin-slow",
            animationDuration: "10s",
            animationIterationCount: "infinite",
            animationTimingFunction: "linear",
        },
        code: `<div class="relative w-full h-screen overflow-hidden">
  <style>
    @keyframes bg-spin-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  </style>
  <div class="absolute inset-0" style="background: conic-gradient(from 0deg at 50% 50%, #6366f1, #a855f7, #ec4899, #6366f1); animation: bg-spin-slow 10s infinite linear;"></div>
</div>`,
    },
];
