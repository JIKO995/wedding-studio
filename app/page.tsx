
"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence
} from "motion/react";

import {
  Heart,
  ArrowDown,
  Menu,
  X,
  MapPin,
  Church,
  GlassWater,
  CalendarDays,
  Clock
} from "lucide-react";

import { db } from "../lib/db";
import LoveStorySection from "./components/LoveStorySection";

const wedding = {
  names: "Παναγιώτης & Γεωργία",
  date: "2027-06-26T19:30:00+03:00",
  dateLabel: "Σάββατο 26 Ιουνίου 2027",
  time: "19:30",
  church: "Ιερός Ναός Παντοκράτορος, Πάτρα",
  venue: "Έπακρον"
};

const navigation = [
  ["home", "Αρχική"],
  ["story", "Η ιστορία μας"],
  ["details", "Ο γάμος"],
  ["gallery", "Οι στιγμές μας"]
];

export default function Home() {
  const [hero, setHero] = useState("");
  const [gallery, setGallery] = useState("");
  const [left, setLeft] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [activePhoto, setActivePhoto] = useState<string | null>(null);

  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 220]);

  useEffect(() => {
    let active = true;

    async function loadWebsite() {
      try {
        const { data } = await db()
          .from("website")
          .select("hero,gallery")
          .eq("id", 1)
          .maybeSingle();

        if (active && data) {
          setHero(data.hero || "");
          setGallery(data.gallery || "");
        }
      } catch {
        // Keep the default visual design.
      }
    }

    loadWebsite();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function tick() {
      setLeft(
        Math.max(
          0,
          Math.floor(
            (new Date(wedding.date).getTime() - Date.now()) / 1000
          )
        )
      );
    }

    tick();

    const interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!open && !activePhoto) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setActivePhoto(null);
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, activePhoto]);

  const photos = gallery
    .split("\n")
    .map((url) => url.trim())
    .filter((url) => {
      try {
        return new URL(url).protocol === "https:";
      } catch {
        return false;
      }
    });

  const countdown: [number, string][] = [
    [Math.floor((left ?? 0) / 86400), "ΗΜΕΡΕΣ"],
    [Math.floor((left ?? 0) / 3600) % 24, "ΩΡΕΣ"],
    [Math.floor((left ?? 0) / 60) % 60, "ΛΕΠΤΑ"],
    [(left ?? 0) % 60, "ΔΕΥΤΕΡΟΛΕΠΤΑ"]
  ];

  return (
    <main className="public">

      {/* NAVIGATION */}

      <nav>
        <a href="#home" className="brand">
          Π & Γ
        </a>

        <button
          className="mobile"
          onClick={() => setMenu(!menu)}
          aria-label="Μενού"
          aria-expanded={menu}
        >
          {menu ? <X /> : <Menu />}
        </button>

        <div className={menu ? "navlinks show" : "navlinks"}>
          {navigation.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* CINEMATIC HERO */}

      <section id="home" className="hero">

        <motion.div
          className="hero-bg"
          style={{
            y: reduceMotion ? 0 : y,
            backgroundImage: hero
              ? `linear-gradient(#14231c66,#14231caa),url(${JSON.stringify(hero)})`
              : undefined
          }}
        />

        <div className="rings" aria-hidden="true" />

        <div className="petals" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <i
              key={i}
              style={{
                left: `${(i * 37) % 100}%`,
                animationDelay: `${-i * 1.3}s`,
                animationDuration: `${10 + (i % 6)}s`
              }}
            />
          ))}
        </div>

        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.4 }}
        >

          <p className="eyebrow">
            THE BEGINNING OF FOREVER
          </p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 1.5 }}
          >
            <h1>
              Παναγιώτης
              <br />

              <span
                style={{
                  fontSize: "0.55em",
                  fontStyle: "italic",
                  color: "#e8d8ae"
                }}
              >
                &
              </span>

              <br />
              Γεωργία
            </h1>
          </motion.div>

          <p className="date">
            26 · 06 · 2027
          </p>

          <p style={{ letterSpacing: 2, fontSize: 13 }}>
            ΣΑΒΒΑΤΟ — 19:30 — ΠΑΤΡΑ
          </p>

          <motion.button
            className="gold"
            whileHover={reduceMotion ? undefined : { scale: 1.06 }}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            onClick={() => setOpen(true)}
          >
            <Heart size={15} strokeWidth={1.5} />
            ΑΝΟΙΞΤΕ ΤΗΝ ΠΡΟΣΚΛΗΣΗ
          </motion.button>

        </motion.div>

        <a
          className="down"
          href="#story"
          aria-label="Διαβάστε την ιστορία μας"
        >
          <ArrowDown />
        </a>

      </section>

      {/* LIVE COUNTDOWN */}

      <div className="countdown">

        {countdown.map(([number, label]) => (
          <div key={label}>

            <AnimatePresence mode="wait" initial={false}>

              <motion.strong
                key={left === null ? "loading" : number}
                initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: reduceMotion ? 0 : 0.15 }}
              >
                {left === null
                  ? "--"
                  : String(number).padStart(2, "0")}
              </motion.strong>

            </AnimatePresence>

            <small>{label}</small>

          </div>
        ))}

      </div>

      {/* ANIMATED LOVE STORY */}

      <LoveStorySection />

      {/* WEDDING DETAILS */}

      <Reveal id="details">

        <p className="eyebrow">
          THE CELEBRATION
        </p>

        <h2>Η μεγάλη μας ημέρα</h2>

        <Heart size={28} strokeWidth={1.2} />

        <p>
          Με μεγάλη χαρά σας προσκαλούμε
          να γιορτάσετε μαζί μας την αρχή
          της κοινής μας ζωής.
        </p>

        <div className="tiles">

          <motion.article
            whileHover={reduceMotion ? undefined : { y: -8 }}
          >

            <Church size={42} strokeWidth={1.1} />

            <h3>Το μυστήριο</h3>

            <p>
              Ιερός Ναός Παντοκράτορος
              <br />
              Πάτρα
            </p>

            <p>
              <CalendarDays size={15} />
              {" "}Σάββατο 26 Ιουνίου 2027
            </p>

            <p>
              <Clock size={15} />
              {" "}19:30
            </p>

            <a
              target="_blank"
              rel="noopener noreferrer"
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(wedding.church)
              }
            >
              <MapPin size={14} />
              {" "}Οδηγίες πρόσβασης
            </a>

          </motion.article>

          <motion.article
            whileHover={reduceMotion ? undefined : { y: -8 }}
          >

            <GlassWater size={42} strokeWidth={1.1} />

            <h3>Η δεξίωση</h3>

            <p>
              Κτήμα Έπακρον
              <br />
              Μετά το μυστήριο
            </p>

            <p>
              Μουσική, χαμόγελα, χορός
              <br />
              και μια αξέχαστη βραδιά.
            </p>

            <a
              target="_blank"
              rel="noopener noreferrer"
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent("Έπακρον Πάτρα")
              }
            >
              <MapPin size={14} />
              {" "}Οδηγίες πρόσβασης
            </a>

          </motion.article>

        </div>

      </Reveal>

      {/* GALLERY */}

      <Reveal id="gallery">

        <p className="eyebrow">
          OUR BEAUTIFUL MEMORIES
        </p>

        <h2>Οι στιγμές μας</h2>

        <p>
          Έξι χρόνια αγάπης.
          <br />
          Αμέτρητα ταξίδια, χαμόγελα
          και αναμνήσεις.
        </p>

        <div className="gallery">

          {photos.map((url, index) => (
            <motion.button
              key={`${url}-${index}`}
              type="button"
              whileHover={reduceMotion ? undefined : { scale: 1.025 }}
              onClick={() => setActivePhoto(url)}
              style={{
                padding: 0,
                overflow: "hidden",
                background: "transparent"
              }}
            >
              <img
                src={url}
                alt={`Ανάμνησή μας ${index + 1}`}
                loading="lazy"
              />
            </motion.button>
          ))}

        </div>

        {photos.length === 0 && (
          <p style={{ fontStyle: "italic" }}>
            Κάθε φωτογραφία και μια ιστορία.
            <br />
            Οι αγαπημένες μας στιγμές θα προστεθούν σύντομα.
          </p>
        )}

      </Reveal>

      {/* ROMANTIC FINALE */}

      <Reveal id="forever">

        <Heart
          size={45}
          strokeWidth={1}
          color="#b7a078"
        />

        <h2 style={{ fontStyle: "italic" }}>
          Το δικό μας για πάντα.
        </h2>

        <p>
          Από όλα τα όμορφα μέρη του κόσμου,
          <br />
          το αγαπημένο μας θα είναι πάντα
          εκεί όπου είμαστε μαζί.
        </p>

        <h3>Παναγιώτης & Γεωργία</h3>

        <p className="eyebrow">
          26 · 06 · 2027
        </p>

      </Reveal>

      {/* FOOTER */}

      <footer>

        <Heart size={16} strokeWidth={1.2} />

        <p style={{ margin: "15px 0" }}>
          Παναγιώτης & Γεωργία
        </p>

        <p>Made with love · 2027</p>

      </footer>

      {/* DIGITAL INVITATION */}

      <AnimatePresence>

        {open && (

          <motion.div
            className="overlay"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >

            <motion.div
              className="invite"
              role="dialog"
              aria-modal="true"
              aria-label="Προσκλητήριο γάμου"
              initial={
                reduceMotion
                  ? false
                  : { rotateX: -45, scale: 0.8, opacity: 0 }
              }
              animate={{
                rotateX: 0,
                scale: 1,
                opacity: 1
              }}
              exit={{
                scale: reduceMotion ? 1 : 0.9,
                opacity: 0
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                ease: [0.22, 1, 0.36, 1]
              }}
              onClick={(event) => event.stopPropagation()}
            >

              <button
                autoFocus
                className="close"
                onClick={() => setOpen(false)}
                aria-label="Κλείσιμο"
              >
                <X />
              </button>

              <Heart
                size={35}
                strokeWidth={1}
                color="#b7a078"
              />

              <p className="eyebrow" style={{ marginTop: 22 }}>
                YOU ARE INVITED
              </p>

              <h2>Παναγιώτης & Γεωργία</h2>

              <p>
                Σας προσκαλούμε
                στον γάμο μας!
              </p>

              <hr
                style={{
                  border: 0,
                  borderTop: "1px solid #d5cdbb",
                  margin: "25px 0"
                }}
              />

              <p>{wedding.dateLabel}</p>

              <h3>{wedding.time}</h3>

              <p>
                Ιερός Ναός Παντοκράτορος
                <br />
                Πάτρα
              </p>

              <p>Θα ακολουθήσει δεξίωση στο Έπακρον.</p>

              <button
                onClick={() => {
                  setOpen(false);
                  document
                    .getElementById("details")
                    ?.scrollIntoView({
                      behavior: reduceMotion ? "auto" : "smooth"
                    });
                }}
              >
                Πληροφορίες γάμου
                <ArrowDown size={16} />
              </button>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

      {/* PHOTO LIGHTBOX */}

      <AnimatePresence>

        {activePhoto && (

          <motion.div
            className="overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Προβολή φωτογραφίας"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            style={{
              background: "#111e",
              zIndex: 100
            }}
          >

            <button
              autoFocus
              aria-label="Κλείσιμο φωτογραφίας"
              onClick={() => setActivePhoto(null)}
              style={{
                position: "absolute",
                right: 20,
                top: 20
              }}
            >
              <X />
            </button>

            <motion.img
              src={activePhoto}
              alt="Φωτογραφία του ζευγαριού"
              initial={reduceMotion ? false : { scale: 0.9 }}
              animate={{ scale: 1 }}
              onClick={(event) => event.stopPropagation()}
              style={{
                maxWidth: "95vw",
                maxHeight: "85vh",
                objectFit: "contain",
                borderRadius: 4
              }}
            />

          </motion.div>

        )}

      </AnimatePresence>

    </main>
  );
}

function Reveal({
  id,
  children
}: {
  id: string;
  children: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className="section"
      initial={reduceMotion ? false : { opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.9,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {children}
    </motion.section>
  );
}
