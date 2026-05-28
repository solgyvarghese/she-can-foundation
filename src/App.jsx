import Mission from "./components/Mission";
import Programs from "./components/Programs";
import SuccessStories from "./components/SuccessStories";
import WhyChooseUs from "./components/WhyChooseUs";
import FAQ from "./components/FAQ";

import { useState, useEffect } from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaArrowUp,
  FaTimes,
} from "react-icons/fa";

function App() {
  const [loading, setLoading] = useState(true);

  const [submitted, setSubmitted] = useState(false);

  const [showVolunteerModal, setShowVolunteerModal] = useState(false);

  const [volunteerSuccess, setVolunteerSuccess] = useState(false);

  // CONTACT FORM STATES

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [message, setMessage] = useState("");

  // VOLUNTEER FORM STATES

  const [volunteerName, setVolunteerName] = useState("");

  const [volunteerEmail, setVolunteerEmail] = useState("");

  const [phone, setPhone] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  // CONTACT FORM SUBMIT

  async function handleSubmit(e) {
    e.preventDefault();

    const formData = {
      name,
      email,
      message,
    };

    try {
      const response = await fetch(
        "http://localhost:5000/contact",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      console.log(data);

      setSubmitted(true);

      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.log(error);
    }
  }

  // VOLUNTEER FORM SUBMIT

  async function handleVolunteerSubmit(e) {
    e.preventDefault();

    const volunteerData = {
      name: volunteerName,
      email: volunteerEmail,
      phone,
    };

    try {
      const response = await fetch(
        "http://localhost:5000/volunteer",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(volunteerData),
        }
      );

      const data = await response.json();

      console.log(data);

      setVolunteerSuccess(true);

      setVolunteerName("");
      setVolunteerEmail("");
      setPhone("");
    } catch (error) {
      console.log(error);
    }
  }

  const impactData = [
    {
      number: "1000",
      text: "Women Empowered",
    },

    {
      number: "500",
      text: "Scholarships",
    },

    {
      number: "50",
      text: "Communities Reached",
    },
  ];

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center bg-gradient-to-br from-pink-500 via-purple-700 to-indigo-950 overflow-hidden">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: 1,
          }}
          className="text-center"
        >
          <motion.h1
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="text-white text-6xl font-bold"
          >
            She Can Foundation
          </motion.h1>

          <p className="text-pink-100 mt-6 text-xl">
            Empowering Women Through Education & Leadership
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-pink-500 via-purple-700 to-indigo-950 min-h-screen overflow-hidden">
      {/* NAVBAR */}

      <nav className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">
          <motion.h1
            whileHover={{ scale: 1.05 }}
            className="text-white text-4xl font-bold"
          >
            She Can Foundation
          </motion.h1>

          <div className="hidden md:flex gap-10 text-white font-semibold text-lg">
            <a href="#home" className="hover:text-pink-200 transition">
              Home
            </a>

            <a href="#impact" className="hover:text-pink-200 transition">
              Impact
            </a>

            <a href="#contact" className="hover:text-pink-200 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}

      <section
        id="home"
        className="pt-40 max-w-7xl mx-auto px-6"
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* LEFT */}

          <motion.div
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="bg-white/10 text-white px-6 py-3 rounded-full inline-block backdrop-blur-xl">
              Empower • Inspire • Lead
            </div>

            <h1 className="text-7xl md:text-8xl font-black text-white leading-tight mt-8">
              Helping Women Build
              <br />
              A Better Future
            </h1>

            <p className="text-pink-100 mt-8 text-xl leading-relaxed">
              Creating opportunities through education,
              leadership and social impact programs for
              women and communities.
            </p>

            <div className="flex gap-6 mt-10">
              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg"
              >
                Learn More
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                onClick={() =>
                  setShowVolunteerModal(true)
                }
                className="border border-white text-white px-8 py-4 rounded-full font-bold text-lg"
              >
                Become Volunteer
              </motion.button>
            </div>
          </motion.div>

          {/* CONTACT CARD */}

          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            id="contact"
            className="bg-white rounded-[40px] p-10 shadow-2xl"
          >
            <h2 className="text-5xl font-bold mb-8">
              Contact Us
            </h2>

            <AnimatePresence>
              {submitted ? (
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.8,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  className="text-center py-10"
                >
                  <div className="text-7xl">🎉</div>

                  <h2 className="text-green-600 text-3xl font-bold mt-4">
                    Form Submitted Successfully
                  </h2>

                  <button
                    onClick={() =>
                      setSubmitted(false)
                    }
                    className="mt-6 bg-purple-700 text-white px-8 py-3 rounded-full"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    className="w-full border border-gray-300 p-5 rounded-2xl text-lg outline-none focus:border-purple-500"
                  />

                  <input
                    type="email"
                    placeholder="Your Email"
                    required
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    className="w-full border border-gray-300 p-5 rounded-2xl text-lg outline-none focus:border-purple-500"
                  />

                  <textarea
                    rows="5"
                    placeholder="Your Message"
                    required
                    value={message}
                    onChange={(e) =>
                      setMessage(e.target.value)
                    }
                    className="w-full border border-gray-300 p-5 rounded-2xl text-lg outline-none focus:border-purple-500"
                  />

                  <motion.button
                    whileHover={{
                      scale: 1.03,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="w-full bg-gradient-to-r from-pink-500 to-purple-700 text-white p-5 rounded-2xl font-bold text-xl"
                  >
                    Submit Message
                  </motion.button>
                </form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* IMPACT CARDS */}

        <div
          id="impact"
          className="grid md:grid-cols-3 gap-8 mt-24"
        >
          {impactData.map((item, index) => (
            <motion.div
              whileHover={{
                y: -10,
              }}
              key={index}
              className="bg-white/10 backdrop-blur-xl rounded-[35px] p-12 text-center border border-white/10"
            >
              <h1 className="text-white text-6xl font-black">
                {item.number}+
              </h1>

              <p className="text-pink-100 mt-5 text-xl">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* COMPONENTS */}

        <Mission />

        <Programs />

        <WhyChooseUs />

        <SuccessStories />

        <FAQ />

        {/* VOLUNTEER SECTION */}

        <section className="mt-28 text-center">
          <motion.h1
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="text-white text-7xl font-black"
          >
            Join Our Mission
          </motion.h1>

          <p className="text-pink-100 mt-6 text-2xl">
            Together we can create stronger communities.
          </p>

          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            onClick={() =>
              setShowVolunteerModal(true)
            }
            className="bg-white text-purple-700 px-12 py-5 rounded-full mt-10 font-bold text-2xl shadow-xl"
          >
            Become A Volunteer
          </motion.button>
        </section>

        {/* FOOTER */}

        <footer className="mt-32 border-t border-white/20 py-16 text-center">
          <div className="flex justify-center gap-8 mb-10">
            <motion.div
              whileHover={{
                scale: 1.2,
                rotate: 10,
              }}
              className="bg-white/10 p-5 rounded-full text-white text-4xl cursor-pointer"
            >
              <FaInstagram />
            </motion.div>

            <motion.div
              whileHover={{
                scale: 1.2,
                rotate: 10,
              }}
              className="bg-white/10 p-5 rounded-full text-white text-4xl cursor-pointer"
            >
              <FaFacebook />
            </motion.div>

            <motion.div
              whileHover={{
                scale: 1.2,
                rotate: 10,
              }}
              className="bg-white/10 p-5 rounded-full text-white text-4xl cursor-pointer"
            >
              <FaLinkedin />
            </motion.div>
          </div>

          <p className="text-pink-100 text-xl">
            Made with ❤️ for social impact
          </p>

          <p className="text-pink-200 mt-4">
            © 2026 She Can Foundation
          </p>
        </footer>
      </section>

      {/* VOLUNTEER MODAL */}

      <AnimatePresence>
        {showVolunteerModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-6"
          >
            <motion.div
              initial={{
                scale: 0.8,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.8,
                opacity: 0,
              }}
              className="bg-white w-full max-w-lg rounded-[35px] p-10 relative"
            >
              <button
                onClick={() => {
                  setShowVolunteerModal(false);
                  setVolunteerSuccess(false);
                }}
                className="absolute top-6 right-6 text-2xl"
              >
                <FaTimes />
              </button>

              <h2 className="text-4xl font-bold mb-8">
                Volunteer Registration
              </h2>

              {volunteerSuccess ? (
                <div className="text-center py-10">
                  <div className="text-6xl">
                    🎉
                  </div>

                  <h2 className="text-green-600 text-3xl font-bold mt-4">
                    Volunteer Registered Successfully
                  </h2>
                </div>
              ) : (
                <form
                  onSubmit={
                    handleVolunteerSubmit
                  }
                  className="space-y-5"
                >
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    value={volunteerName}
                    onChange={(e) =>
                      setVolunteerName(
                        e.target.value
                      )
                    }
                    className="w-full border p-5 rounded-2xl"
                  />

                  <input
                    type="email"
                    placeholder="Email"
                    required
                    value={volunteerEmail}
                    onChange={(e) =>
                      setVolunteerEmail(
                        e.target.value
                      )
                    }
                    className="w-full border p-5 rounded-2xl"
                  />

                  <input
                    type="text"
                    placeholder="Phone Number"
                    required
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                    className="w-full border p-5 rounded-2xl"
                  />

                  <button className="w-full bg-gradient-to-r from-pink-500 to-purple-700 text-white p-5 rounded-2xl font-bold text-xl">
                    Register
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCROLL TO TOP */}

      <a
        href="#home"
        className="fixed bottom-8 right-8 bg-white text-purple-700 p-5 rounded-full shadow-2xl text-2xl"
      >
        <FaArrowUp />
      </a>
    </div>
  );
}

export default App;