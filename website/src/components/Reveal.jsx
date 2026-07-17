import { motion } from "motion/react";

const base = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0 },
};

/** Fades + rises its children into view once, on scroll. */
export default function Reveal({ children, delay = 0, y = 34, className, as = "div" }) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{ hidden: { opacity: 0, y }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

export { base };
