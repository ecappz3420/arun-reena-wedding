import { useRef, useState } from "react";
import {
  MapPin,
  CalendarHeart,
  Clock,
  Heart,
  Music,
  Image as ImageIcon,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";

export default function App() {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const containerRef = useRef(null);

  // Parallax scroll setup
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Move the image down slightly and fade it out as you scroll down
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  // Using the local image uploaded by the user
  const imageUrl = "/couple.png";

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-rose-100 font-sans text-gray-800 flex items-center justify-center p-4 sm:p-8 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/50 relative"
      >
        {/* Header Image Section with Parallax */}
        <div className="relative h-80 sm:h-96 w-full bg-pink-200 flex items-center justify-center overflow-hidden">
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4 text-pink-500 z-10">
              <Heart className="w-12 h-12 animate-pulse" fill="currentColor" />
              <p className="font-script text-3xl">Loading our story...</p>
            </div>
          )}
          {imageError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4 text-pink-500 z-10 bg-pink-100 p-6 text-center">
              <ImageIcon className="w-12 h-12" />
              <p className="font-sans font-medium text-lg">
                Please upload your image!
              </p>
              <p className="text-sm text-pink-400">
                Rename your image to <strong>couple.png</strong> and upload it
                to the <strong>public</strong> folder in the file explorer.
              </p>
            </div>
          )}
          <motion.img
            style={{ y: imageY, opacity: imageOpacity }}
            initial={{ scale: 1.1 }}
            animate={{ scale: imageLoaded ? 1 : 1.1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={imageUrl}
            alt="A Arunkumar & S Reena"
            className={`w-full h-full object-cover transition-opacity duration-700 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-20"></div>
        </div>

        {/* Content Section */}
        <div className="px-6 py-10 sm:px-12 sm:py-14 text-center relative z-30 bg-white/60 backdrop-blur-md rounded-t-3xl -mt-8 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-rose-400 font-semibold tracking-widest uppercase text-sm mb-4">
              You are invited to celebrate the wedding of
            </p>
          </motion.div>

          <div className="overflow-hidden py-2">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="font-script text-5xl sm:text-7xl text-rose-600 mb-2"
            >
              A Arunkumar
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4, type: "spring" }}
            className="font-script text-3xl sm:text-4xl text-rose-400 my-2"
          >
            &
          </motion.p>

          <div className="overflow-hidden py-2">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="font-script text-5xl sm:text-7xl text-rose-600 mb-8"
            >
              S Reena
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeInOut" }}
            className="w-24 h-1 bg-rose-200 mx-auto rounded-full mb-10 origin-center"
          ></motion.div>

          {/* Events */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12 overflow-hidden px-2 py-2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                type: "spring",
                bounce: 0.3,
              }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-rose-50/80 backdrop-blur-sm rounded-2xl p-6 border border-rose-100 shadow-sm hover:shadow-md transition-all"
            >
              <h3 className="font-script text-3xl text-rose-500 mb-4">
                Reception
              </h3>
              <div className="flex flex-col space-y-3">
                <div className="flex items-center justify-center space-x-3 text-gray-600">
                  <CalendarHeart className="w-5 h-5 text-rose-400" />
                  <span className="text-lg font-medium">June 16, 2026</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-gray-600">
                  <Clock className="w-5 h-5 text-rose-400" />
                  <span>6:00 PM Onwards</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: 0.4,
                type: "spring",
                bounce: 0.3,
              }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-rose-50/80 backdrop-blur-sm rounded-2xl p-6 border border-rose-100 shadow-sm hover:shadow-md transition-all"
            >
              <h3 className="font-script text-3xl text-rose-500 mb-4">
                Wedding
              </h3>
              <div className="flex flex-col space-y-3">
                <div className="flex items-center justify-center space-x-3 text-gray-600">
                  <CalendarHeart className="w-5 h-5 text-rose-400" />
                  <span className="text-lg font-medium">June 17, 2026</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-gray-600">
                  <Clock className="w-5 h-5 text-rose-400" />
                  <span>9:00 AM to 10:30 AM</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Venue */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-10"
          >
            <h3 className="font-script text-4xl text-rose-600 mb-6">Venue</h3>
            <div className="flex flex-col items-center justify-center text-gray-700 space-y-2 mb-6">
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <MapPin className="w-8 h-8 text-rose-400 mb-2" />
              </motion.div>
              <p className="text-xl font-bold">Jayanthi Narayanan Palace</p>
              <p className="text-lg">(Old GST Road) Irumbuliyur</p>
              <p className="text-lg">Chennai 600059</p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden shadow-md border-2 border-rose-100"
            >
              <iframe
                src="https://maps.google.com/maps?q=Jayanthi%20Narayanan%20Palace,%20Irumbuliyur,%20chennai&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                title="Venue Map"
              ></iframe>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-6"
            >
              <a
                href="https://maps.app.goo.gl/ALs6hdN8LaZMAiH47"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 bg-rose-500 text-white rounded-full font-semibold shadow-lg shadow-rose-200 hover:bg-rose-600 transition-all duration-300 hover:-translate-y-1"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Open in Google Maps
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
            className="mt-12 text-rose-300 flex justify-center space-x-3"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: { type: "spring" },
                },
              }}
            >
              <Heart className="w-6 h-6" fill="currentColor" />
            </motion.div>
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: { type: "spring" },
                },
              }}
            >
              <Heart className="w-8 h-8 text-rose-400" fill="currentColor" />
            </motion.div>
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: { type: "spring" },
                },
              }}
            >
              <Heart className="w-6 h-6" fill="currentColor" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
