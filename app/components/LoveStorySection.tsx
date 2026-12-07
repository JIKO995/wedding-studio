
"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion
} from "framer-motion";

import {
  ShoppingCart,
  Heart,
  MapPin,
  Plane,
  Infinity as InfinityIcon
} from "lucide-react";

import "./love-story.css";

const chapters = [
  {
    year: "Η αρχή της ιστορίας μας",
    title: "Ένα σούπερ μάρκετ, μια γνωριμία",
    icon: ShoppingCart,
    text: "Πριν από έξι χρόνια, η Γεωργία εργαζόταν σε ένα σούπερ μάρκετ και ο Παναγιώτης ήταν πελάτης. Εκείνος πήγε για τα ψώνια του, αλλά τελικά βρήκε κάτι που δεν υπήρχε στη λίστα του. Βρήκε τον άνθρωπό του."
  },
  {
    year: "Τα πρώτα μας βήματα",
    title: "Κάπως έτσι ήρθε η αγάπη",
    icon: Heart,
    text: "Μια απλή γνωριμία εξελίχθηκε σε κάτι πολύ πιο όμορφο. Τα χαμόγελα, οι συζητήσεις και οι μικρές καθημερινές στιγμές έγιναν η αρχή μιας κοινής ζωής, γεμάτης όνειρα και αγάπη."
  },
  {
    year: "Οι ελληνικές μας αποδράσεις",
    title: "Ανακαλύπτοντας την Ελλάδα",
    icon: MapPin,
    text: "Ταξιδέψαμε μαζί, ανακαλύψαμε όμορφα μέρη της Ελλάδας και δημιουργήσαμε αναμνήσεις που θα μας συντροφεύουν για πάντα. Κάθε μικρή απόδραση έγινε ένα ακόμη κεφάλαιο της ιστορίας μας."
  },
  {
    year: "Οι μεγάλες μας περιπέτειες",
    title: "Ο κόσμος είναι πιο όμορφος μαζί",
    icon: Plane,
    text: "Τα ταξίδια μας συνεχίστηκαν πέρα από τα σύνορα της Ελλάδας. Νέες χώρες, διαφορετικοί πολιτισμοί, αμέτρητες εικόνες και εμπειρίες. Όπου κι αν βρεθήκαμε, το πιο όμορφο κομμάτι κάθε ταξιδιού ήταν ότι ήμασταν μαζί."
  },
  {
    year: "26 Ιουνίου 2027",
    title: "Το δικό μας για πάντα",
    icon: InfinityIcon,
    text: "Έπειτα από έξι χρόνια κοινής πορείας, είμαστε έτοιμοι για το πιο σημαντικό ταξίδι της ζωής μας. Ένα ταξίδι χωρίς ημερομηνία επιστροφής. Και θέλουμε όλους τους αγαπημένους μας ανθρώπους δίπλα μας στην αρχή του."
  }
];

export default function LoveStorySection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    restDelta: 0.001
  });

  return (
    <section className="love-story-section" id="story">
      <div className="love-story-shell">

        <motion.div
          className="section-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        >
          <span className="section-kicker">
            OUR LOVE STORY
          </span>

          <h2>Η ιστορία μας</h2>

          <p>
            Μια τυχαία γνωριμία. Ένα χαμόγελο.
            <br />
            Και κάπως έτσι ξεκίνησαν όλα…
          </p>
        </motion.div>

        <motion.div
          className="story-intro-card"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        >
          <div className="story-intro-glow" />

          <div className="story-intro-content">
            <span className="intro-label">
              EVERY LOVE STORY IS BEAUTIFUL
            </span>

            <h3>
              …αλλά η δική μας είναι η αγαπημένη μας.
            </h3>

            <p>
              Λένε πως τα πιο όμορφα πράγματα στη ζωή
              συμβαίνουν όταν δεν τα σχεδιάζεις.
              Η δική μας ιστορία είναι η καλύτερη απόδειξη.
            </p>
          </div>
        </motion.div>

        <div className="timeline" ref={timelineRef}>

          <motion.div
            className="timeline-progress"
            style={{ scaleY: reduceMotion ? 1 : progress }}
            aria-hidden="true"
          />

          {chapters.map((chapter, index) => {
            const Icon = chapter.icon;
            const isLeft = index % 2 === 0;

            return (
              <article
                key={chapter.title}
                className={`timeline-item ${isLeft ? "left" : "right"}`}
              >
                <motion.div
                  className="timeline-dot"
                  initial={reduceMotion ? false : { scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: reduceMotion ? 0 : 0.5 }}
                  aria-hidden="true"
                >
                  <Icon size={22} strokeWidth={1.4} />
                </motion.div>

                <motion.div
                  className="timeline-card"
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 35 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.8,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  whileHover={reduceMotion ? undefined : { y: -5 }}
                >
                  <span className="story-chapter">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="timeline-year">
                    {chapter.year}
                  </span>

                  <h3>{chapter.title}</h3>

                  <p>{chapter.text}</p>
                </motion.div>
              </article>
            );
          })}
        </div>

        <motion.div
          className="story-finale"
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 1 }}
        >
          <Heart
            className="story-heart"
            size={40}
            strokeWidth={1}
            aria-hidden="true"
          />

          <h3>
            Από όλα τα όμορφα μέρη του κόσμου,
            το αγαπημένο μας θα είναι πάντα
            εκεί όπου είμαστε μαζί.
          </h3>

          <p>ΠΑΝΑΓΙΩΤΗΣ & ΓΕΩΡΓΙΑ</p>
        </motion.div>

      </div>
    </section>
  );
}

