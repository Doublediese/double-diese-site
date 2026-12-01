import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ExternalLink, Send } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdresseEmail from "@/components/AdresseEmail";
import { modeleEconomique as m } from "@/data/modeleEconomique";
import { siteContent } from "@/data/content";

const apparition = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -15% 0px" },
  transition: { duration: 0.8, delay },
});

const Liste = ({ titre, liste }: { titre: string; liste: string[] }) => (
  <div>
    <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-6">{titre}</h2>
    <ul className="space-y-4">
      {liste.map((p) => (
        <li key={p} className="flex gap-4 font-body text-lg text-foreground/85 leading-relaxed">
          <span className="square-dot mt-3 shrink-0" />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ModeleEconomiquePage = () => {
  const base = import.meta.env.BASE_URL;
  const email = siteContent.contact.directContact.email;
  const [imageOk, setImageOk] = useState(true);

  useEffect(() => {
    const avant = document.title;
    document.title = "Nouveau modèle économique, avec DOTS | Double Dièse";
    return () => {
      document.title = avant;
    };
  }, []);

  return (
    <main className="min-h-screen">
      <Header />

      {/* Ouverture */}
      <section className="bg-noir text-ivory pt-36 pb-20 md:pt-44 md:pb-24">
        <div className="container max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <span className="square-dot" />
            <span className="text-primary font-body text-sm tracking-widest uppercase">{m.etiquette}</span>
            <span className="square-dot" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl leading-tight text-ivory mb-10"
          >
            {m.titre}
          </motion.h1>
          <div className="w-24 h-px bg-primary mx-auto mb-10" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif italic text-xl md:text-2xl text-ivory/85 leading-snug"
          >
            {m.pourQui}
          </motion.p>
        </div>
      </section>

      {/* Image commune avec DOTS */}
      {imageOk && (
        <div className="bg-noir">
          <img
            src={`${base}${m.image.fichier}`}
            alt={m.image.alt}
            onError={() => setImageOk(false)}
            className="w-full max-h-[32rem] object-cover"
          />
        </div>
      )}

      {/* Le propos */}
      <section className="py-20 md:py-28 bg-background">
        <motion.div {...apparition()} className="container max-w-3xl">
          {m.paragraphes.map((p) => (
            <p key={p} className="font-body text-lg md:text-xl text-foreground leading-relaxed mb-6">
              {p}
            </p>
          ))}

          <div className="grid sm:grid-cols-2 gap-6 my-12">
            {m.formules.liste.map((f) => (
              <div key={f.nom} className="double-bar">
                <h3 className="font-serif text-2xl text-foreground mb-1">{f.nom}</h3>
                <p className="font-body text-lg text-muted-foreground">{f.texte}</p>
              </div>
            ))}
          </div>

          <div className="border-l-2 border-primary pl-6 space-y-3">
            <p className="font-body text-lg md:text-xl text-foreground/85 leading-relaxed">{m.roles.moi}</p>
            <p className="font-body text-lg md:text-xl text-foreground/85 leading-relaxed">{m.roles.elle}</p>
          </div>
        </motion.div>
      </section>

      {/* Activités et livrables */}
      <section className="py-20 md:py-28 bg-ivory-warm">
        <motion.div {...apparition()} className="container max-w-5xl grid md:grid-cols-2 gap-14">
          <Liste titre={m.activites.titre} liste={m.activites.liste} />
          <Liste titre={m.livrables.titre} liste={m.livrables.liste} />
        </motion.div>
      </section>

      {/* Contact */}
      <section className="py-24 md:py-28 bg-background">
        <motion.div {...apparition()} className="container max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4 mb-10">
            <span className="square-dot" />
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">{m.contact.titre}</h2>
            <span className="square-dot" />
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href={`mailto:${email}?subject=${encodeURIComponent(m.contact.objet)}`}
              className="btn-elegant-filled gap-2 text-base"
            >
              {m.contact.bouton}
              <Send className="w-4 h-4" />
            </a>
            <a
              href={m.contact.lienDots.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-elegant border-primary text-primary hover:bg-primary hover:text-noir gap-2 text-base"
            >
              {m.contact.lienDots.texte}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <p className="text-lg text-foreground">
            <AdresseEmail email={email} sujet={m.contact.objet} />
          </p>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
};

export default ModeleEconomiquePage;
