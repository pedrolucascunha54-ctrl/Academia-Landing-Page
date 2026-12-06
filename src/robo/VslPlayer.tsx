import { useRef, useState } from "react";
import { Volume2 } from "lucide-react";

// VSL do topo da página do robô: começa tocando mudo (o navegador só deixa assim) e, no primeiro toque,
// volta pro começo com som e mostra os controles.
export default function VslPlayer({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [comSom, setComSom] = useState(false);

  const ligarSom = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.loop = false;
    v.currentTime = 0;
    void v.play();
    setComSom(true);
  };

  return (
    <div className="glass glow-border relative mx-auto aspect-[9/16] w-full max-w-[360px] overflow-hidden rounded-3xl bg-black">
      <video
        ref={ref}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        controls={comSom}
        aria-label="Vídeo: como o Robô Vendedor de Sites funciona"
        className="h-full w-full object-cover"
      />
      {!comSom && (
        <button
          type="button"
          onClick={ligarSom}
          className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/70 via-transparent to-transparent pb-8"
          aria-label="Assistir com som"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-neon px-5 py-3 text-sm font-bold text-[#0f1214] shadow-lg animate-pulse">
            <Volume2 className="h-5 w-5" /> Toque pra assistir com som
          </span>
        </button>
      )}
    </div>
  );
}
