
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  Moon,
  Stars,
  ArrowRight,
} from "lucide-react";
import "./App.css";

function App() {
  const [opened, setOpened] = useState(false);

  const stars = Array.from({ length: 45 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: 2 + Math.random() * 4,
    delay: Math.random() * 3,
  }));

  return (
    <main className="welcome-page">

      {/* Background stars */}
      <div className="stars-container">
        {stars.map((star) => (
          <motion.span
            key={star.id}
            className="star"
            style={{
              left: star.left,
              top: star.top,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.7, 1.4, 0.7],
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
            }}
          >
            ✦
          </motion.span>
        ))}
      </div>

      {/* Glowing background */}
      <div className="purple-glow glow-one" />
      <div className="purple-glow glow-two" />

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.section
            key="welcome"
            className="welcome-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className="moon-icon"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <Moon size={35} strokeWidth={1} />
            </motion.div>

            <p className="top-text">
              ✨ A LITTLE SOMETHING FROM MY HEART ✨
            </p>

            <h1>
             To Someone Who Holds
<br />
<span>A Special Place in My Heart...</span>
            </h1>

            <div className="heart-divider">
              <span />
              <Heart size={18} fill="#d9a7ff" />
              <span />
            </div>

            <p className="intro-text">
              As we step into another beautiful year, I wish to begin it with a little message for someone who makes my world more special... 
            </p>

            <motion.h2
              className="vismaya-name"
              animate={{
                textShadow: [
                  "0 0 10px #b98bff",
                  "0 0 30px #d9a7ff",
                  "0 0 10px #b98bff",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Vichus ❤️
            </motion.h2>

            <motion.button
              className="surprise-button"
              onClick={() => setOpened(true)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              Open Your Surprise
              <Heart size={18} />
            </motion.button>

            <p className="bottom-note">
              Made with love, just for you.
            </p>
          </motion.section>
        ) : (
          <motion.section
            key="next"
            className="welcome-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Sparkles size={42} color="#e4c4ff" />

            <p className="top-text">A NEW CHAPTER BEGINS</p>

            <h1>
              Happy New
              <br />
              <span>Year 2027!</span>
            </h1>

            <Heart
              size={35}
              fill="#e8baff"
              color="#e8baff"
            />

            <p className="intro-text">
                Vismaya, I don't know what every tomorrow holds,
                but I know one thing — having you in my life 
                makes every tomorrow worth looking forward to.
            </p>

            <p className="bottom-note">
                A little more love, a thousand heartfelt words, and a beautiful surprise await you... ❤️

            </p>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
